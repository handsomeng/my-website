import SwiftUI
import SwiftData

/**
 * Book 数据模型 - 表示用户正在阅读的书籍
 * 
 * 这个模型存储了书籍的所有必要信息：
 * - 基本元数据（书名、作者等）
 * - 阅读进度信息
 * - 书籍内容（MVP阶段存储纯文本）
 * - 与总结记录的关联关系
 */
@Model
class Book {
    
    // MARK: - 基本信息
    
    /// 书籍标题
    var title: String
    
    /// 作者姓名
    var author: String
    
    /// 书籍封面图片数据（可选）
    /// MVP阶段可以为空，后续可以从ePub文件中提取
    @Attribute(.externalStorage)
    var coverImageData: Data?
    
    /// 书籍完整内容（MVP阶段存储.txt文件的全部文本）
    @Attribute(.externalStorage)
    var fullContent: String
    
    // MARK: - 阅读进度信息
    
    /// 当前阅读位置（字符索引）
    /// 用于记录用户读到了文本的哪个位置
    var currentReadingPosition: Int
    
    /// 总字符数
    /// 用于计算阅读进度百分比
    var totalCharacterCount: Int
    
    /// 已完成的阅读会话数量
    /// 每次用户写总结并保存，这个数值+1
    var completedSessions: Int
    
    /// 预计总会话数
    /// 可以根据书籍长度和用户阅读习惯来估算
    var estimatedTotalSessions: Int
    
    /// 阅读开始时间
    var startDate: Date
    
    /// 最后一次阅读时间
    var lastReadDate: Date
    
    /// 是否已完成阅读
    var isCompleted: Bool
    
    // MARK: - 关联关系
    
    /// 与这本书相关的所有阅读总结
    /// 使用@Relationship建立一对多关系
    @Relationship(deleteRule: .cascade, inverse: \Summary.book)
    var summaries: [Summary] = []
    
    // MARK: - 初始化方法
    
    /**
     * 创建新书籍的初始化方法
     * 
     * @param title: 书名
     * @param author: 作者（可选，默认为"未知作者"）
     * @param content: 书籍完整内容
     * @param estimatedSessions: 预计阅读会话数（可选，默认为10）
     */
    init(title: String, 
         author: String = "未知作者", 
         content: String, 
         estimatedSessions: Int = 10) {
        self.title = title
        self.author = author
        self.fullContent = content
        self.totalCharacterCount = content.count
        
        // 初始化进度相关属性
        self.currentReadingPosition = 0
        self.completedSessions = 0
        self.estimatedTotalSessions = estimatedSessions
        
        // 初始化时间戳
        let now = Date()
        self.startDate = now
        self.lastReadDate = now
        
        // 初始状态
        self.isCompleted = false
        self.coverImageData = nil
    }
    
    // MARK: - 计算属性
    
    /**
     * 计算当前阅读进度百分比
     * 返回0.0到1.0之间的值
     */
    var readingProgressPercentage: Double {
        guard totalCharacterCount > 0 else { return 0.0 }
        return Double(currentReadingPosition) / Double(totalCharacterCount)
    }
    
    /**
     * 计算会话完成进度百分比
     * 基于已完成会话数和预计总会话数
     */
    var sessionProgressPercentage: Double {
        guard estimatedTotalSessions > 0 else { return 0.0 }
        return Double(completedSessions) / Double(estimatedTotalSessions)
    }
    
    /**
     * 获取用于显示的进度文本
     * 例如："已完成 3 / 10 次阅读"
     */
    var progressDisplayText: String {
        return "已完成 \(completedSessions) / \(estimatedTotalSessions) 次阅读"
    }
    
    /**
     * 更新阅读进度的方法
     * 在用户完成一次阅读会话并写完总结后调用
     */
    func completeReadingSession(newPosition: Int) {
        self.currentReadingPosition = newPosition
        self.completedSessions += 1
        self.lastReadDate = Date()
        
        // 如果已经读到结尾，标记为完成
        if newPosition >= totalCharacterCount {
            self.isCompleted = true
        }
    }
}
