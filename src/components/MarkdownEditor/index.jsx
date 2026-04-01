import React, { useState, useEffect, useMemo, useRef } from 'react';
import MarkdownIt from 'markdown-it';
import hljs from 'highlight.js';
import 'highlight.js/styles/github.css';
import './MarkdownEditor.css';

const MarkdownEditor = ({ 
  initialValue = '', 
  onContentChange, 
  autoSaveKey = null,
  className = ''
}) => {
  const [markdown, setMarkdown] = useState(() => {
    if (autoSaveKey) {
      const savedContent = localStorage.getItem(autoSaveKey);
      return savedContent || initialValue;
    }
    return initialValue;
  });
  
  const [html, setHtml] = useState('');
  const textareaRef = useRef(null);
  const lineNumbersRef = useRef(null);
  
  const md = useMemo(() => {
    return new MarkdownIt({
      html: false,
      highlight: function (str, lang) {
        if (lang && hljs.getLanguage(lang)) {
          try {
            return hljs.highlight(str, { language: lang }).value;
          } catch (__) {}
        }
        return '';
      }
    });
  }, []);
  
  const lineNumbers = useMemo(() => {
    const lines = markdown.split('\n').length;
    return Array.from({ length: lines }, (_, i) => i + 1);
  }, [markdown]);
  
  useEffect(() => {
    const textarea = textareaRef.current;
    const lineNumbers = lineNumbersRef.current;
    if (textarea && lineNumbers) {
      const handleScroll = () => {
        lineNumbers.scrollTop = textarea.scrollTop;
      };
      textarea.addEventListener('scroll', handleScroll);
      return () => textarea.removeEventListener('scroll', handleScroll);
    }
  }, []);
  
  useEffect(() => {
    setHtml(md.render(markdown));
    if (onContentChange) {
      onContentChange(markdown, html);
    }
  }, [markdown, md, onContentChange, html]);
  
  useEffect(() => {
    if (autoSaveKey) {
      localStorage.setItem(autoSaveKey, markdown);
    }
  }, [markdown, autoSaveKey]);
  
  return (
    <div className={`markdown-editor ${className}`}>
      <div className="editor-container">
        <div className="editor-section">
          <div className="line-numbers" ref={lineNumbersRef}>
            {lineNumbers.map(num => (
              <div key={num} className="line-number">{num}</div>
            ))}
          </div>
          <textarea
            ref={textareaRef}
            value={markdown}
            onChange={(e) => setMarkdown(e.target.value)}
            className="markdown-textarea"
            placeholder="在此输入 Markdown 文本..."
          />
        </div>
        <div className="preview-section">
          <div className="markdown-preview" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </div>
    </div>
  );
};

export default MarkdownEditor;