import SwiftUI
import SwiftData

/**
 * DeepRead App - 深读 应用主入口
 * 
 * 这是应用的主入口文件，负责：
 * 1. 配置SwiftData数据模型容器
 * 2. 设置应用的根视图
 * 3. 管理应用级别的状态和配置
 */
@main
struct DeepReadApp: App {
    
    // MARK: - 配置信息
    // 如果需要修改数据存储位置或其他配置，请在此处调整
    
    var body: some Scene {
        WindowGroup {
            ContentView()
        }
        // 配置SwiftData数据模型容器
        // 这里指定了我们要使用的数据模型：Book和Summary
        .modelContainer(for: [Book.self, Summary.self])
    }
}
