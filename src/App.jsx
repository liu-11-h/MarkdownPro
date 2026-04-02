import { useState, useEffect, useRef, useMemo } from 'react'
import MarkdownIt from 'markdown-it'
import hljs from 'highlight.js'
import 'highlight.js/styles/github.css'
import './App.css'
import Editor from './components/Editor'
import Preview from './components/Preview'
import Toolbar from './components/Toolbar'

function App() {
  const [markdown, setMarkdown] = useState(() => {
    const savedContent = localStorage.getItem('markdown-content');
    return savedContent || `# Markdown

## 欢迎使用 MarkdownPro

- **实时预览**：支持实时Markdown预览
- **语法高亮**：完整的语法高亮支持
- **多种导出**：支持HTML等格式导出
- **响应式设计**：完美适配各种设备
- **多语言支持**：中英文界面切换

## 快速开始

开始编写您的Markdown文档吧！

\`\`\`javascript
console.log("Hello MarkdownPro!");
\`\`\`

> 这是一个引用示例

## 列表示例

1. 有序列表项1
2. 有序列表项2
3. 有序列表项3

- 无序列表项A
- 无序列表项B
- 无序列表项C

## 格表示例

| 功能 | 状态 | 说明 |
| --- | --- | --- |
| 实时预览 | ✅ | 已完成 |
| 语法高亮 | ✅ | 已完成 |
| 多种导出 | ✅ | 已完成 |
| 响应式设计 | ✅ | 已完成 |
| 多语言支持 | ✅ | 已完成 |


## 祝您使用愉快
`;

  })
  const [html, setHtml] = useState('')
  const textareaRef = useRef(null)
  
  // 缓存MarkdownIt实例
  const md = useMemo(() => {
    return new MarkdownIt({
      html: false,
      highlight: function (str, lang) {
        if (lang && hljs.getLanguage(lang)) {
          try {
            return hljs.highlight(str, { language: lang }).value;
          } catch (__) {}
        }
        // 当语言不支持时，返回转义后的代码
        return str.replace(/[&<>"']/g, function(match) {
          return {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
          }[match];
        });
      }
    });
  }, [])
  
  const lineNumbers = useMemo(() => {
    const lines = markdown.split('\n').length
    return Array.from({ length: lines }, (_, i) => i + 1)
  }, [markdown])

  useEffect(() => {
    setHtml(md.render(markdown))
  }, [markdown, md])

  useEffect(() => {
    localStorage.setItem('markdown-content', markdown)
  }, [markdown])

  // 导出功能
  const handleExport = () => {
    const exportContent = `# Markdown 导出\n\n${markdown}`;
    const blob = new Blob([exportContent], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'document.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  // 清空功能
  const handleClear = () => {
    if (window.confirm('确定要清空所有内容吗？')) {
      setMarkdown('');
    }
  };

  // 重置功能
  const handleReset = () => {
    if (window.confirm('确定要重置为默认内容吗？')) {
      const defaultContent = `# Markdown

## 欢迎使用 MarkdownPro

- **实时预览**：支持实时Markdown预览
- **语法高亮**：完整的语法高亮支持
- **多种导出**：支持HTML等格式导出
- **响应式设计**：完美适配各种设备
- **多语言支持**：中英文界面切换

## 快速开始

开始编写您的Markdown文档吧！

\`\`\`javascript
console.log("Hello MarkdownPro!");
\`\`\`

> 这是一个引用示例

## 列表示例

1. 有序列表项1
2. 有序列表项2
3. 有序列表项3

- 无序列表项A
- 无序列表项B
- 无序列表项C

## 格表示例

| 功能 | 状态 | 说明 |
| --- | --- | --- |
| 实时预览 | ✅ | 已完成 |
| 语法高亮 | ✅ | 已完成 |
| 多种导出 | ✅ | 已完成 |
| 响应式设计 | ✅ | 已完成 |
| 多语言支持 | ✅ | 已完成 |


## 祝您使用愉快
`;
      setMarkdown(defaultContent);
    }
  };

  return (
    <div className="markdown-pro">
      <div className="header">
        <Toolbar 
          onExport={handleExport}
          onClear={handleClear}
          onReset={handleReset}
        />
      </div>
      <div className="editor-container">
        <Editor 
          markdown={markdown} 
          setMarkdown={setMarkdown} 
          lineNumbers={lineNumbers} 
        />
        <Preview html={html} />
      </div>
    </div>
  )
}

export default App