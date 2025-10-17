import SwiftUI
import SwiftData

/**
 * Summary 数据模型 - 表示用户的阅读总结记录
 * 
 * 这个模型存储了用户每次阅读会话结束后写下的感想和总结：
 * - 总结内容文本
 * - 创建时间戳
 * - 与对应书籍的关联关系
 * - 字数统计等辅助信息
 */
@Model
class Summary {
    
    // MARK: - 基本信息
    
    /// 总结内容文本
    /// 用户写下的感想、疑问或感悟
    var content: String
    
    /// 创建时间戳
    /// 记录用户写下这条总结的时间
    var createdDate: Date
    
    /// 总结字数
    /// 用于验证是否满足最少字数要求（如30字）
    var wordCount: Int
    
    /// 阅读会话序号
    /// 表示这是用户阅读这本书的第几次总结
    var sessionNumber: Int
    
    // MARK: - 关联关系
    
    /// 关联的书籍
    /// 每条总结都属于某一本书
    var book: Book?
    
    // MARK: - 初始化方法
    
    /**
     * 创建新总结的初始化方法
     * 
     * @param content: 总结内容文本
     * @param book: 关联的书籍对象
     * @param sessionNumber: 会话序号
     */
    init(content: String, book: Book, sessionNumber: Int) {
        self.content = content
        self.book = book
        self.sessionNumber = sessionNumber
        self.createdDate = Date()
        
        // 计算字数（简单的字符数统计）
        // 对于中文文本，可以考虑更精确的字数统计方法
        self.wordCount = content.count
    }
    
    // MARK: - 计算属性和辅助方法
    
    /**
     * 检查总结是否满足最少字数要求
     * 
     * @param minimumWords: 最少字数要求（默认30字）
     * @return: 是否满足要求
     */
    func meetsMinimumWordRequirement(minimumWords: Int = 30) -> Bool {
        return wordCount >= minimumWords
    }
    
    /**
     * 获取格式化的创建时间字符串
     * 用于在UI中显示
     */
    var formattedCreatedDate: String {
        let formatter = DateFormatter()
        formatter.dateStyle = .medium
        formatter.timeStyle = .short
        formatter.locale = Locale(identifier: "zh_CN")
        return formatter.string(from: createdDate)
    }
    
    /**
     * 获取总结内容的预览文本
     * 用于在列表中显示，限制显示字数
     * 
     * @param maxLength: 最大显示字数（默认50字）
     * @return: 截断后的预览文本
     */
    func getPreviewText(maxLength: Int = 50) -> String {
        if content.count <= maxLength {
            return content
        } else {
            let endIndex = content.index(content.startIndex, offsetBy: maxLength)
            return String(content[..<endIndex]) + "..."
        }
    }
    
    /**
     * 获取字数统计显示文本
     * 例如："45 字"
     */
    var wordCountDisplayText: String {
        return "\(wordCount) 字"
    }
}
