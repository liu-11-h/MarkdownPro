import React from 'react';

const Preview = ({ html }) => {
  return (
    <div className="preview-section">
      <div className="markdown-preview" dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
};

export default Preview;