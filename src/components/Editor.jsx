import React, { useRef, useEffect } from 'react';

const Editor = ({ markdown, setMarkdown, lineNumbers }) => {
  const textareaRef = useRef(null);
  const lineNumbersRef = useRef(null);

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

  return (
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
  );
};

export default Editor;