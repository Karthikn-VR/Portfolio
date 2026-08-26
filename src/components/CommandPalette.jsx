export default function CommandPalette({ cmdOpen, cmdQuery, setCmdOpen, filtered }) {
  if (!cmdOpen) return null;

  return (
    <div className="cmd-overlay" onClick={() => setCmdOpen(false)}>
      <div className="cmd-box" onClick={e => e.stopPropagation()}>
        <div className="cmd-input-wrap">
          <span className="cmd-icon">⌘</span>
          <input
            autoFocus
            placeholder="Type a command..."
            value={cmdQuery}
            onChange={e => setCmdQuery(e.target.value)}
            className="cmd-input"
          />
          <span className="cmd-esc" onClick={() => setCmdOpen(false)}>ESC</span>
        </div>
        <div className="cmd-list">
          {filtered.map(c => (
            <button key={c.id} onClick={c.action} className="cmd-item">
              <div className="cmd-item-left">
                <span className="cmd-label">{c.label}</span>
                <span className="cmd-desc">{c.desc}</span>
              </div>
              <span className="cmd-arrow">↗</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
