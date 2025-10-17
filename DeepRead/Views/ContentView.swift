import SwiftUI
import SwiftData

/**
 * ContentView - 应用的主容器视图
 * 
 * 这个视图负责：
 * 1. 管理应用的整体导航结构
 * 2. 根据当前状态决定显示哪个主要视图
 * 3. 处理应用级别的状态管理
 * 
 * 目前的实现很简单，主要展示HomeView
 * 后续可以在这里添加导航栏、标签栏等导航元素
 */
struct ContentView: View {
    
    // MARK: - 环境对象
    
    /// SwiftData模型上下文，用于数据库操作
    @Environment(\.modelContext) private var modelContext
    
    // MARK: - 状态管理
    
    /// 查询当前正在阅读的书籍
    /// 使用@Query自动获取未完成的书籍（应该最多只有一本）
    @Query(filter: #Predicate<Book> { book in
        !book.isCompleted
    }) private var activeBooks: [Book]
    
    // MARK: - 计算属性
    
    /// 获取当前正在阅读的书籍
    /// 根据"一次只读一本书"的规则，这应该最多返回一本书
    private var currentBook: Book? {
        return activeBooks.first
    }
    
    /// 判断当前是否处于"空状态"（没有正在阅读的书）
    private var isEmptyState: Bool {
        return currentBook == nil
    }
    
    // MARK: - 视图内容
    
    var body: some View {
        NavigationStack {
            // 根据当前状态显示相应的视图
            HomeView(currentBook: currentBook)
                .navigationTitle("深读 DeepRead")
                .navigationBarTitleDisplayMode(.automatic)
        }
        // 添加调试信息（仅在开发阶段使用）
        .onAppear {
            debugPrint("ContentView appeared")
            debugPrint("Active books count: \(activeBooks.count)")
            if let book = currentBook {
                debugPrint("Current book: \(book.title)")
            } else {
                debugPrint("No active book found")
            }
        }
    }
}

// MARK: - 预览

/**
 * SwiftUI预览配置
 * 提供了空状态和有书状态的预览
 */
#Preview("空状态") {
    ContentView()
        .modelContainer(for: [Book.self, Summary.self], inMemory: true)
}

#Preview("有书状态") {
    // 创建一个用于预览的临时数据容器
    let config = ModelConfiguration(isStoredInMemoryOnly: true)
    let container = try! ModelContainer(for: Book.self, Summary.self, configurations: config)
    
    // 添加示例数据
    let sampleBook = Book(
        title: "深度工作",
        author: "卡尔·纽波特",
        content: "这是一本关于如何在信息时代进行深度工作的书籍...",
        estimatedSessions: 15
    )
    container.mainContext.insert(sampleBook)
    
    return ContentView()
        .modelContainer(container)
}
