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
    return savedContent || `#Markdown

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
        return ''; // 使用默认处理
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

  return (
    <div className="markdown-pro">
      <div className="header">
        <Toolbar />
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