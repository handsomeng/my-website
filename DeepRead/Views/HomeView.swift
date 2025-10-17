import SwiftUI
import SwiftData

/**
 * HomeView - 应用主页视图
 * 
 * 这是应用的核心视图，负责显示两种主要状态：
 * 1. 空状态：当用户没有正在阅读的书时，引导用户导入第一本书
 * 2. 阅读中状态：显示当前书籍信息、阅读进度，提供继续阅读的入口
 * 
 * 这个视图体现了应用的核心理念："一次只读一本书，直到读完为止"
 */
struct HomeView: View {
    
    // MARK: - 传入参数
    
    /// 当前正在阅读的书籍（可能为nil）
    let currentBook: Book?
    
    // MARK: - 环境对象和状态
    
    /// SwiftData模型上下文，用于数据库操作
    @Environment(\.modelContext) private var modelContext
    
    /// 控制文件选择器的显示状态
    @State private var showingFilePicker = false
    
    /// 控制完成书籍确认对话框的显示状态
    @State private var showingCompletionAlert = false
    
    /// 控制阅读视图的显示状态
    @State private var showingReadingView = false
    
    // MARK: - 视图内容
    
    var body: some View {
        ScrollView {
            VStack(spacing: 32) {
                
                // 根据当前状态显示不同的内容
                if let book = currentBook {
                    // 状态B: 有正在阅读的书
                    readingStateView(book: book)
                } else {
                    // 状态A: 空状态（没有正在阅读的书）
                    emptyStateView()
                }
                
            }
            .padding(.horizontal, 24)
            .padding(.top, 40)
        }
        .sheet(isPresented: $showingFilePicker) {
            FilePickerView { selectedFileData, fileName in
                handleFileSelection(data: selectedFileData, fileName: fileName)
            }
        }
        .sheet(isPresented: $showingReadingView) {
            if let book = currentBook {
                ReadingView(book: book)
            }
        }
        .alert("完成这本书？", isPresented: $showingCompletionAlert) {
            Button("取消", role: .cancel) { }
            Button("确认完成", role: .destructive) {
                completeCurrentBook()
            }
        } message: {
            Text("确认已经读完这本书了吗？完成后可以开始阅读新的书籍。")
        }
    }
    
    // MARK: - 空状态视图（状态A）
    
    /**
     * 空状态视图 - 当用户没有正在阅读的书时显示
     * 
     * 包含：
     * - 欢迎图标和文字
     * - 引导用户导入第一本书的按钮
     */
    @ViewBuilder
    private func emptyStateView() -> some View {
        VStack(spacing: 24) {
            
            // 顶部间距
            Spacer()
                .frame(height: 60)
            
            // 主图标
            Image(systemName: "books.vertical.fill")
                .font(.system(size: 80))
                .foregroundStyle(.blue.gradient)
                .symbolEffect(.pulse.byLayer, options: .repeating)
            
            // 主标题
            VStack(spacing: 8) {
                Text("开启你的深度阅读之旅")
                    .font(.title)
                    .fontWeight(.bold)
                    .multilineTextAlignment(.center)
                
                Text("一次只读一本书，直到读完为止")
                    .font(.title3)
                    .foregroundColor(.secondary)
                    .multilineTextAlignment(.center)
            }
            
            // 功能说明
            VStack(spacing: 16) {
                featureRow(icon: "target", title: "专注阅读", description: "同时只能阅读一本书，培养专注习惯")
                featureRow(icon: "pencil.and.outline", title: "记录感想", description: "每次阅读后写下总结，加深理解")
                featureRow(icon: "chart.line.uptrend.xyaxis", title: "追踪进度", description: "可视化阅读进度，见证成长历程")
            }
            .padding(.vertical, 24)
            
            // 主要操作按钮
            Button(action: {
                showingFilePicker = true
            }) {
                HStack(spacing: 12) {
                    Image(systemName: "plus.circle.fill")
                        .font(.title2)
                    Text("开始第一本书")
                        .font(.title3)
                        .fontWeight(.semibold)
                }
                .foregroundColor(.white)
                .frame(maxWidth: .infinity)
                .frame(height: 56)
                .background(.blue.gradient)
                .clipShape(RoundedRectangle(cornerRadius: 16))
            }
            .buttonStyle(.plain)
            
            Spacer()
        }
    }
    
    // MARK: - 阅读中状态视图（状态B）
    
    /**
     * 阅读中状态视图 - 当用户有正在阅读的书时显示
     * 
     * 包含：
     * - 书籍封面（占位图）
     * - 书名和作者
     * - 阅读进度条和文字
     * - 继续阅读按钮
     * - 完成书籍按钮
     */
    @ViewBuilder
    private func readingStateView(book: Book) -> some View {
        VStack(spacing: 24) {
            
            // 书籍封面区域
            VStack(spacing: 16) {
                // 封面图片（当前使用占位图，后续可以从ePub文件中提取）
                RoundedRectangle(cornerRadius: 12)
                    .fill(.blue.gradient.opacity(0.1))
                    .frame(width: 120, height: 160)
                    .overlay {
                        if let coverData = book.coverImageData,
                           let uiImage = UIImage(data: coverData) {
                            Image(uiImage: uiImage)
                                .resizable()
                                .aspectRatio(contentMode: .fill)
                                .clipShape(RoundedRectangle(cornerRadius: 12))
                        } else {
                            // 占位图标
                            Image(systemName: "book.fill")
                                .font(.system(size: 40))
                                .foregroundColor(.blue)
                        }
                    }
                
                // 书名和作者
                VStack(spacing: 4) {
                    Text(book.title)
                        .font(.title2)
                        .fontWeight(.bold)
                        .multilineTextAlignment(.center)
                    
                    Text(book.author)
                        .font(.subheadline)
                        .foregroundColor(.secondary)
                }
            }
            
            // 阅读进度区域
            VStack(spacing: 12) {
                
                // 进度条
                VStack(alignment: .leading, spacing: 8) {
                    HStack {
                        Text("阅读进度")
                            .font(.headline)
                        Spacer()
                        Text("\(Int(book.sessionProgressPercentage * 100))%")
                            .font(.headline)
                            .foregroundColor(.blue)
                    }
                    
                    ProgressView(value: book.sessionProgressPercentage)
                        .progressViewStyle(LinearProgressViewStyle(tint: .blue))
                        .scaleEffect(y: 2)
                }
                
                // 进度文字描述
                Text(book.progressDisplayText)
                    .font(.subheadline)
                    .foregroundColor(.secondary)
                
                // 最后阅读时间
                Text("最后阅读：\(book.lastReadDate.formatted(date: .abbreviated, time: .shortened))")
                    .font(.caption)
                    .foregroundColor(.secondary)
            }
            .padding(.vertical, 16)
            .padding(.horizontal, 20)
            .background(.gray.opacity(0.1))
            .clipShape(RoundedRectangle(cornerRadius: 12))
            
            // 操作按钮区域
            VStack(spacing: 12) {
                
                // 主要按钮：继续阅读
                Button(action: {
                    showingReadingView = true
                }) {
                    HStack(spacing: 12) {
                        Image(systemName: "book.pages")
                            .font(.title2)
                        Text("继续阅读")
                            .font(.title3)
                            .fontWeight(.semibold)
                    }
                    .foregroundColor(.white)
                    .frame(maxWidth: .infinity)
                    .frame(height: 56)
                    .background(.blue.gradient)
                    .clipShape(RoundedRectangle(cornerRadius: 16))
                }
                .buttonStyle(.plain)
                
                // 次要按钮：完成本书
                Button(action: {
                    showingCompletionAlert = true
                }) {
                    Text("完成本书")
                        .font(.subheadline)
                        .foregroundColor(.orange)
                }
                .buttonStyle(.plain)
            }
            
            Spacer()
        }
    }
    
    // MARK: - 辅助视图组件
    
    /**
     * 功能介绍行组件
     * 用于在空状态中展示应用的核心功能
     */
    @ViewBuilder
    private func featureRow(icon: String, title: String, description: String) -> some View {
        HStack(spacing: 16) {
            Image(systemName: icon)
                .font(.title2)
                .foregroundColor(.blue)
                .frame(width: 24)
            
            VStack(alignment: .leading, spacing: 2) {
                Text(title)
                    .font(.headline)
                Text(description)
                    .font(.subheadline)
                    .foregroundColor(.secondary)
            }
            
            Spacer()
        }
    }
    
    // MARK: - 业务逻辑方法
    
    /**
     * 处理文件选择结果
     * 当用户通过文件选择器选择了一个.txt文件后调用
     */
    private func handleFileSelection(data: String, fileName: String) {
        // 从文件名中提取书名（移除.txt扩展名）
        let bookTitle = fileName.replacingOccurrences(of: ".txt", with: "")
        
        // 创建新的书籍对象
        let newBook = Book(
            title: bookTitle,
            author: "未知作者", // MVP阶段暂时使用默认作者
            content: data,
            estimatedSessions: max(10, data.count / 1000) // 根据内容长度估算会话数
        )
        
        // 保存到数据库
        modelContext.insert(newBook)
        
        do {
            try modelContext.save()
            print("成功导入书籍：\(bookTitle)")
        } catch {
            print("保存书籍失败：\(error.localizedDescription)")
        }
    }
    
    /**
     * 完成当前书籍
     * 将当前书籍标记为已完成，这样用户就可以开始新的书籍了
     */
    private func completeCurrentBook() {
        guard let book = currentBook else { return }
        
        book.isCompleted = true
        book.lastReadDate = Date()
        
        do {
            try modelContext.save()
            print("成功完成书籍：\(book.title)")
        } catch {
            print("完成书籍失败：\(error.localizedDescription)")
        }
    }
}

// MARK: - 预览

#Preview("空状态") {
    HomeView(currentBook: nil)
        .modelContainer(for: [Book.self, Summary.self], inMemory: true)
}

#Preview("阅读中状态") {
    let sampleBook = Book(
        title: "深度工作：如何有效使用每一点脑力",
        author: "卡尔·纽波特",
        content: "这是一本关于如何在信息时代进行深度工作的书籍内容...",
        estimatedSessions: 15
    )
    sampleBook.completedSessions = 3
    
    return HomeView(currentBook: sampleBook)
        .modelContainer(for: [Book.self, Summary.self], inMemory: true)
}
