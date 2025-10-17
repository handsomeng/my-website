import SwiftUI

/**
 * ReadingView - 阅读视图
 * 
 * 这是应用的核心阅读界面，负责：
 * 1. 显示书籍内容（MVP阶段支持纯文本）
 * 2. 跟踪用户的阅读位置
 * 3. 提供"今日读完"功能，触发总结写作
 * 4. 自动保存阅读进度
 * 
 * MVP版本使用简单的ScrollView + Text来显示文本内容
 * 后续可以集成专业的ePub阅读库来增强体验
 */
struct ReadingView: View {
    
    // MARK: - 传入参数
    
    /// 要阅读的书籍对象
    let book: Book
    
    // MARK: - 环境对象和状态
    
    /// SwiftData模型上下文，用于保存阅读进度
    @Environment(\.modelContext) private var modelContext
    
    /// 控制视图的关闭
    @Environment(\.dismiss) private var dismiss
    
    /// 控制总结模态窗口的显示
    @State private var showingSummaryView = false
    
    /// 当前滚动位置（用于跟踪阅读进度）
    @State private var scrollPosition: CGFloat = 0
    
    /// 文本内容的总高度
    @State private var contentHeight: CGFloat = 0
    
    /// 当前可见区域的高度
    @State private var visibleHeight: CGFloat = 0
    
    // MARK: - 计算属性
    
    /// 计算当前阅读进度百分比
    private var readingProgress: Double {
        guard contentHeight > visibleHeight else { return 0 }
        let progress = scrollPosition / (contentHeight - visibleHeight)
        return max(0, min(1, progress))
    }
    
    /// 根据进度计算当前字符位置
    private var currentCharacterPosition: Int {
        let position = Int(Double(book.fullContent.count) * readingProgress)
        return min(position, book.fullContent.count)
    }
    
    // MARK: - 视图内容
    
    var body: some View {
        NavigationStack {
            ZStack {
                // 主要阅读区域
                ScrollViewReader { proxy in
                    ScrollView {
                        VStack(alignment: .leading, spacing: 0) {
                            
                            // 书籍标题区域
                            VStack(alignment: .leading, spacing: 8) {
                                Text(book.title)
                                    .font(.title)
                                    .fontWeight(.bold)
                                
                                Text("作者：\(book.author)")
                                    .font(.subheadline)
                                    .foregroundColor(.secondary)
                                
                                Divider()
                                    .padding(.vertical, 16)
                            }
                            .padding(.horizontal, 20)
                            .id("top")
                            
                            // 主要文本内容
                            Text(book.fullContent)
                                .font(.body)
                                .lineSpacing(6)
                                .padding(.horizontal, 20)
                                .padding(.bottom, 100) // 为底部浮动按钮留出空间
                                .background(
                                    // 用于测量内容高度的背景视图
                                    GeometryReader { geometry in
                                        Color.clear
                                            .onAppear {
                                                contentHeight = geometry.size.height
                                            }
                                            .onChange(of: geometry.size.height) { _, newHeight in
                                                contentHeight = newHeight
                                            }
                                    }
                                )
                        }
                    }
                    .background(
                        // 用于测量可见区域高度的背景视图
                        GeometryReader { geometry in
                            Color.clear
                                .onAppear {
                                    visibleHeight = geometry.size.height
                                }
                                .onChange(of: geometry.size.height) { _, newHeight in
                                    visibleHeight = newHeight
                                }
                        }
                    )
                    .onAppear {
                        // 滚动到用户上次阅读的位置
                        let targetProgress = Double(book.currentReadingPosition) / Double(book.fullContent.count)
                        if targetProgress > 0 {
                            DispatchQueue.main.asyncAfter(deadline: .now() + 0.1) {
                                withAnimation {
                                    // 这里可以根据上次的阅读位置来滚动
                                    // 简化实现：暂时滚动到顶部
                                    proxy.scrollTo("top", anchor: .top)
                                }
                            }
                        }
                    }
                }
                
                // 底部浮动按钮区域
                VStack {
                    Spacer()
                    
                    HStack {
                        // 阅读进度指示器
                        HStack(spacing: 8) {
                            Image(systemName: "book.pages")
                                .font(.caption)
                                .foregroundColor(.secondary)
                            
                            Text("\(Int(readingProgress * 100))%")
                                .font(.caption)
                                .foregroundColor(.secondary)
                        }
                        .padding(.horizontal, 12)
                        .padding(.vertical, 6)
                        .background(.ultraThinMaterial)
                        .clipShape(Capsule())
                        
                        Spacer()
                        
                        // "今日读完"浮动按钮
                        Button(action: {
                            // 保存当前阅读位置
                            saveCurrentReadingProgress()
                            // 显示总结视图
                            showingSummaryView = true
                        }) {
                            HStack(spacing: 8) {
                                Image(systemName: "pencil.circle.fill")
                                    .font(.title3)
                                Text("今日读完，记录感想")
                                    .font(.subheadline)
                                    .fontWeight(.medium)
                            }
                            .foregroundColor(.white)
                            .padding(.horizontal, 16)
                            .padding(.vertical, 12)
                            .background(.blue.gradient)
                            .clipShape(Capsule())
                            .shadow(color: .blue.opacity(0.3), radius: 8, x: 0, y: 4)
                        }
                        .buttonStyle(.plain)
                    }
                    .padding(.horizontal, 20)
                    .padding(.bottom, 34) // 为底部安全区域留出空间
                }
            }
            .navigationTitle("阅读中")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .navigationBarLeading) {
                    Button("关闭") {
                        // 保存阅读进度后关闭
                        saveCurrentReadingProgress()
                        dismiss()
                    }
                }
                
                ToolbarItem(placement: .navigationBarTrailing) {
                    // 显示当前阅读进度
                    Text("\(Int(readingProgress * 100))%")
                        .font(.caption)
                        .foregroundColor(.secondary)
                }
            }
        }
        .sheet(isPresented: $showingSummaryView) {
            SummaryView(book: book) {
                // 总结完成后的回调
                dismiss() // 关闭阅读视图，返回主页
            }
        }
    }
    
    // MARK: - 辅助方法
    
    /**
     * 保存当前阅读进度
     * 将用户当前的阅读位置保存到数据库
     */
    private func saveCurrentReadingProgress() {
        book.currentReadingPosition = currentCharacterPosition
        book.lastReadDate = Date()
        
        do {
            try modelContext.save()
            print("已保存阅读进度：\(currentCharacterPosition)/\(book.totalCharacterCount)")
        } catch {
            print("保存阅读进度失败：\(error.localizedDescription)")
        }
    }
}

// MARK: - 预览

#Preview {
    let sampleBook = Book(
        title: "深度工作：如何有效使用每一点脑力",
        author: "卡尔·纽波特",
        content: """
        在这个信息爆炸的时代，我们面临着前所未有的挑战。各种社交媒体、即时通讯工具、以及无休止的电子邮件不断地分散着我们的注意力。

        深度工作是一种技能，它让我们能够快速掌握复杂的信息，并能在短时间内产出高质量的成果。这种技能在我们目前的经济环境中变得越来越宝贵。

        然而，这种技能也变得越来越稀少。这正是深度工作变得如此有价值的原因。培养这项技能，并将其融入你的工作生活，是21世纪获得成功的关键。

        本书将教你如何掌握这项技能，并将其应用到你的职业生涯中，从而实现前所未有的生产力和成就感。

        第一章：深度工作的价值

        在我们深入探讨如何培养深度工作的能力之前，我们需要先理解为什么这种能力在当今的经济环境中如此重要。

        当前的经济形势正在发生根本性的变化。技术的快速发展正在重新定义"有价值的技能"。在这个新的经济环境中，三种人将获得特别的优势：

        1. 高技能工作者
        2. 超级明星
        3. 所有者

        如果你不能进入这三个群体中的任何一个，你可能会发现，随着技术和全球化的持续推进，你的处境会变得越来越困难。

        好消息是，培养深度工作的能力可以帮助你进入前两个群体。这种能力让你能够快速学习复杂的技能，并在你的领域中脱颖而出。
        """,
        estimatedSessions: 15
    )
    
    return ReadingView(book: sampleBook)
        .modelContainer(for: [Book.self, Summary.self], inMemory: true)
}
