import SwiftUI
import UniformTypeIdentifiers

/**
 * FilePickerView - 文件选择器视图
 * 
 * 这个视图提供了一个用户友好的文件选择界面，专门用于：
 * 1. 让用户从设备中选择.txt文本文件
 * 2. 读取文件内容并传递给父视图
 * 3. 处理文件读取过程中的错误情况
 * 
 * MVP阶段只支持.txt纯文本文件，后续可以扩展支持ePub格式
 */
struct FilePickerView: UIViewControllerRepresentable {
    
    // MARK: - 配置参数
    
    /// 回调闭包，当文件选择完成后调用
    /// 参数1: 文件内容（String）
    /// 参数2: 文件名（String）
    let onFileSelected: (String, String) -> Void
    
    // MARK: - UIViewControllerRepresentable 实现
    
    /**
     * 创建UIDocumentPickerViewController实例
     * 配置为只允许选择纯文本文件
     */
    func makeUIViewController(context: Context) -> UIDocumentPickerViewController {
        // 创建文档选择器，指定允许的文件类型
        let picker = UIDocumentPickerViewController(
            forOpeningContentTypes: [
                UTType.plainText,  // .txt文件
                UTType.text        // 其他文本文件
            ]
        )
        
        // 设置代理
        picker.delegate = context.coordinator
        
        // 允许选择多个文件（暂时设为false，因为一次只能读一本书）
        picker.allowsMultipleSelection = false
        
        // 设置模态展示样式
        picker.modalPresentationStyle = .formSheet
        
        return picker
    }
    
    /**
     * 更新视图控制器（当前不需要更新）
     */
    func updateUIViewController(_ uiViewController: UIDocumentPickerViewController, context: Context) {
        // 当前不需要更新操作
    }
    
    /**
     * 创建协调器来处理文档选择的回调
     */
    func makeCoordinator() -> Coordinator {
        Coordinator(self)
    }
    
    // MARK: - 协调器类
    
    /**
     * 协调器类 - 处理UIDocumentPickerViewController的代理方法
     */
    class Coordinator: NSObject, UIDocumentPickerDelegate {
        
        /// 父视图引用
        let parent: FilePickerView
        
        init(_ parent: FilePickerView) {
            self.parent = parent
        }
        
        /**
         * 当用户选择了文件后调用
         * 负责读取文件内容并通过回调传递给父视图
         */
        func documentPicker(_ controller: UIDocumentPickerViewController, didPickDocumentsAt urls: [URL]) {
            
            // 确保有选中的文件
            guard let selectedURL = urls.first else {
                print("错误：没有选中任何文件")
                return
            }
            
            // 获取文件名
            let fileName = selectedURL.lastPathComponent
            
            // 开始访问安全作用域资源
            guard selectedURL.startAccessingSecurityScopedResource() else {
                print("错误：无法访问选中的文件")
                return
            }
            
            // 确保在完成后停止访问
            defer {
                selectedURL.stopAccessingSecurityScopedResource()
            }
            
            do {
                // 读取文件内容
                let fileContent = try String(contentsOf: selectedURL, encoding: .utf8)
                
                // 验证文件内容不为空
                guard !fileContent.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty else {
                    print("错误：选中的文件为空")
                    return
                }
                
                print("成功读取文件：\(fileName)，内容长度：\(fileContent.count)字符")
                
                // 通过回调传递文件内容
                DispatchQueue.main.async {
                    self.parent.onFileSelected(fileContent, fileName)
                }
                
            } catch {
                print("读取文件失败：\(error.localizedDescription)")
                
                // 可以在这里添加用户友好的错误提示
                // 例如显示Alert或Toast消息
            }
        }
        
        /**
         * 当用户取消文件选择时调用
         */
        func documentPickerWasCancelled(_ controller: UIDocumentPickerViewController) {
            print("用户取消了文件选择")
            // 可以在这里添加取消操作的处理逻辑
        }
    }
}

// MARK: - 预览

/**
 * SwiftUI预览
 * 提供一个简单的测试环境来预览文件选择器
 */
#Preview {
    struct FilePickerPreview: View {
        @State private var showingPicker = false
        @State private var selectedContent = ""
        @State private var selectedFileName = ""
        
        var body: some View {
            VStack(spacing: 20) {
                
                Button("选择文本文件") {
                    showingPicker = true
                }
                .buttonStyle(.borderedProminent)
                
                if !selectedFileName.isEmpty {
                    VStack(alignment: .leading, spacing: 8) {
                        Text("已选择文件：\(selectedFileName)")
                            .font(.headline)
                        
                        Text("内容长度：\(selectedContent.count) 字符")
                            .font(.subheadline)
                            .foregroundColor(.secondary)
                        
                        if selectedContent.count > 0 {
                            Text("内容预览：")
                                .font(.subheadline)
                                .fontWeight(.semibold)
                            
                            Text(String(selectedContent.prefix(200)) + "...")
                                .font(.caption)
                                .padding()
                                .background(.gray.opacity(0.1))
                                .clipShape(RoundedRectangle(cornerRadius: 8))
                        }
                    }
                    .padding()
                }
                
                Spacer()
            }
            .padding()
            .sheet(isPresented: $showingPicker) {
                FilePickerView { content, fileName in
                    selectedContent = content
                    selectedFileName = fileName
                    showingPicker = false
                }
            }
        }
    }
    
    return FilePickerPreview()
}
