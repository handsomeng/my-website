import SwiftUI

/**
 * SummaryView - 每日总结模态视图
 * 
 * 这个视图是应用的核心功能之一，负责：
 * 1. 强制用户在每次阅读后写下感想和总结
 * 2. 验证总结内容是否满足最少字数要求
 * 3. 保存总结到数据库并更新阅读进度
 * 4. 提供良好的写作体验和字数统计
 * 
 * 这个功能体现了应用的核心理念：通过写作加深理解，培养深度阅读习惯
 */
struct SummaryView: View {
    
    // MARK: - 传入参数
    
    /// 关联的书籍对象
    let book: Book
    
    /// 完成总结后的回调闭包
    let onCompletion: () -> Void
    
    // MARK: - 环境对象和状态
    
    /// SwiftData模型上下文，用于保存总结
    @Environment(\.modelContext) private var modelContext
    
    /// 控制视图的关闭
    @Environment(\.dismiss) private var dismiss
    
    /// 用户输入的总结内容
    @State private var summaryText: String = ""
    
    /// 是否正在保存
    @State private var isSaving: Bool = false
    
    /// 显示保存成功的提示
    @State private var showingSuccessMessage: Bool = false
    
    // MARK: - 配置常量
    
    /// 最少字数要求
    private let minimumWordCount: Int = 30
    
    /// 推荐字数
    private let recommendedWordCount: Int = 100
    
    // MARK: - 计算属性
    
    /// 当前字数
    private var currentWordCount: Int {
        summaryText.trimmingCharacters(in: .whitespacesAndNewlines).count
    }
    
    /// 是否满足最少字数要求
    private var meetsMinimumRequirement: Bool {
        currentWordCount >= minimumWordCount
    }
    
    /// 字数统计的显示颜色
    private var wordCountColor: Color {
        if currentWordCount < minimumWordCount {
            return .red
        } else if currentWordCount < recommendedWordCount {
            return .orange
        } else {
            return .green
        }
    }
    
    /// 下一个会话序号
    private var nextSessionNumber: Int {
        book.completedSessions + 1
    }
    
    // MARK: - 视图内容
    
    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(spacing: 24) {
                    
                    // 顶部说明区域
                    VStack(spacing: 12) {
                        
                        // 图标和标题
                        VStack(spacing: 8) {
                            Image(systemName: "pencil.and.outline")
                                .font(.largeTitle)
                                .foregroundStyle(.blue.gradient)
                            
                            Text("今日感想")
                                .font(.title)
                                .fontWeight(.bold)
                        }
                        
                        // 书籍信息
                        VStack(spacing: 4) {
                            Text(book.title)
                                .font(.headline)
                            Text("第 \(nextSessionNumber) 次阅读")
                                .font(.subheadline)
                                .foregroundColor(.secondary)
                        }
                        .padding(.horizontal, 16)
                        .padding(.vertical, 8)
                        .background(.gray.opacity(0.1))
                        .clipShape(RoundedRectangle(cornerRadius: 8))
                        
                        // 引导文字
                        Text("记录下你的思考、疑问或感悟，这将帮助加深理解和记忆")
                            .font(.subheadline)
                            .foregroundColor(.secondary)
                            .multilineTextAlignment(.center)
                            .padding(.horizontal, 20)
                    }
                    
                    // 文本输入区域
                    VStack(alignment: .leading, spacing: 12) {
                        
                        // 文本编辑器
                        VStack(alignment: .leading, spacing: 8) {
                            
                            TextEditor(text: $summaryText)
                                .font(.body)
                                .lineSpacing(4)
                                .padding(12)
                                .background(.gray.opacity(0.1))
                                .clipShape(RoundedRectangle(cornerRadius: 12))
                                .frame(minHeight: 200)
                                .overlay(
                                    // 占位符文本
                                    VStack {
                                        if summaryText.isEmpty {
                                            HStack {
                                                VStack(alignment: .leading, spacing: 4) {
                                                    Text("写下至少 \(minimumWordCount) 字的总结...")
                                                        .foregroundColor(.secondary)
                                                        .font(.body)
                                                    Text("例如：今天读到的主要观点、令你印象深刻的内容、产生的疑问等")
                                                        .foregroundColor(.secondary.opacity(0.7))
                                                        .font(.caption)
                                                }
                                                Spacer()
                                            }
                                            .padding(.horizontal, 16)
                                            .padding(.top, 16)
                                            Spacer()
                                        }
                                    }
                                )
                        }
                        
                        // 字数统计和提示
                        HStack {
                            
                            // 字数统计
                            HStack(spacing: 4) {
                                Image(systemName: meetsMinimumRequirement ? "checkmark.circle.fill" : "clock.circle")
                                    .foregroundColor(wordCountColor)
                                    .font(.caption)
                                
                                Text("\(currentWordCount) / \(minimumWordCount)")
                                    .font(.caption)
                                    .foregroundColor(wordCountColor)
                                    .fontWeight(.medium)
                            }
                            
                            Spacer()
                            
                            // 字数建议
                            if currentWordCount > 0 {
                                Text(getWordCountHint())
                                    .font(.caption)
                                    .foregroundColor(.secondary)
                            }
                        }
                        
                        // 进度提示
                        if meetsMinimumRequirement {
                            HStack(spacing: 8) {
                                Image(systemName: "sparkles")
                                    .foregroundColor(.green)
                                    .font(.caption)
                                
                                Text("很好！你可以保存这次总结了")
                                    .font(.caption)
                                    .foregroundColor(.green)
                            }
                        }
                    }
                    .padding(.horizontal, 20)
                    
                    // 操作按钮区域
                    VStack(spacing: 12) {
                        
                        // 主要按钮：保存并记录进度
                        Button(action: {
                            saveSummaryAndUpdateProgress()
                        }) {
                            HStack(spacing: 8) {
                                if isSaving {
                                    ProgressView()
                                        .scaleEffect(0.8)
                                } else {
                                    Image(systemName: "checkmark.circle.fill")
                                        .font(.title3)
                                }
                                
                                Text(isSaving ? "保存中..." : "保存并记录进度")
                                    .font(.headline)
                                    .fontWeight(.semibold)
                            }
                            .foregroundColor(.white)
                            .frame(maxWidth: .infinity)
                            .frame(height: 50)
                            .background(
                                meetsMinimumRequirement && !isSaving ? 
                                .blue.gradient : Color.gray
                            )
                            .clipShape(RoundedRectangle(cornerRadius: 12))
                        }
                        .disabled(!meetsMinimumRequirement || isSaving)
                        .buttonStyle(.plain)
                        
                        // 次要按钮：稍后再写
                        Button(action: {
                            dismiss()
                        }) {
                            Text("稍后再写")
                                .font(.subheadline)
                                .foregroundColor(.secondary)
                        }
                        .disabled(isSaving)
                    }
                    .padding(.horizontal, 20)
                    
                    Spacer(minLength: 20)
                }
                .padding(.top, 20)
            }
            .navigationTitle("记录感想")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .navigationBarLeading) {
                    Button("取消") {
                        dismiss()
                    }
                    .disabled(isSaving)
                }
            }
        }
        .alert("保存成功！", isPresented: $showingSuccessMessage) {
            Button("继续") {
                onCompletion()
                dismiss()
            }
        } message: {
            Text("已记录第 \(nextSessionNumber) 次阅读感想，继续保持这个好习惯！")
        }
    }
    
    // MARK: - 辅助方法
    
    /**
     * 获取字数提示文本
     */
    private func getWordCountHint() -> String {
        if currentWordCount < minimumWordCount {
            let remaining = minimumWordCount - currentWordCount
            return "还需 \(remaining) 字"
        } else if currentWordCount < recommendedWordCount {
            return "不错！可以再详细一些"
        } else {
            return "很棒的总结！"
        }
    }
    
    /**
     * 保存总结并更新阅读进度
     * 这是整个应用的核心业务逻辑之一
     */
    private func saveSummaryAndUpdateProgress() {
        guard meetsMinimumRequirement && !isSaving else { return }
        
        isSaving = true
        
        // 创建新的总结记录
        let newSummary = Summary(
            content: summaryText.trimmingCharacters(in: .whitespacesAndNewlines),
            book: book,
            sessionNumber: nextSessionNumber
        )
        
        // 保存到数据库
        modelContext.insert(newSummary)
        
        // 更新书籍的阅读进度
        book.completeReadingSession(newPosition: book.currentReadingPosition)
        
        do {
            try modelContext.save()
            
            // 保存成功
            print("成功保存总结，会话数：\(book.completedSessions)")
            
            DispatchQueue.main.asyncAfter(deadline: .now() + 0.5) {
                isSaving = false
                showingSuccessMessage = true
            }
            
        } catch {
            // 保存失败
            print("保存总结失败：\(error.localizedDescription)")
            isSaving = false
            
            // 这里可以显示错误提示
            // 为了简化，暂时只打印错误
        }
    }
}

// MARK: - 预览

#Preview {
    let sampleBook = Book(
        title: "深度工作：如何有效使用每一点脑力",
        author: "卡尔·纽波特",
        content: "示例内容...",
        estimatedSessions: 15
    )
    sampleBook.completedSessions = 2
    
    return SummaryView(book: sampleBook) {
        print("总结完成回调")
    }
    .modelContainer(for: [Book.self, Summary.self], inMemory: true)
}
