import React from 'react';

const Toolbar = ({ onExport, onClear, onReset }) => {
  return (
    <div className="toolbar">
      <h1>Markdown</h1>
      <div className="toolbar-buttons">
        <button onClick={onExport} className="toolbar-button">导出</button>
        <button onClick={onClear} className="toolbar-button">清空</button>
        <button onClick={onReset} className="toolbar-button">重置</button>
      </div>
    </div>
  );
};

export default Toolbar;