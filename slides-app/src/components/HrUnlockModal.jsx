import React, { useEffect, useState } from 'react';

export function HrUnlockModal({ open, onClose, onAttemptUnlock }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;
    setUsername('');
    setPassword('');
    setError('');
    setShowPass(false);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const u = username.trim();
    if (!u || !password) {
      setError('Enter both username and password.');
      return;
    }
    const ok = onAttemptUnlock(u, password);
    if (!ok) {
      setError('Invalid username or password.');
      setPassword('');
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="hr-lock-sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="hr-lock-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="hr-lock-head">
          <div className="hr-lock-seal" aria-hidden="true">🔒</div>
          <div>
            <h2 id="hr-lock-title" className="hr-lock-title">
              Section 01 · HR Round
            </h2>
            <p className="hr-lock-sub">Private 40-question HR prep deck</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="hr-lock-form" autoComplete="off">
          <label className="hr-lock-field">
            <span>Username</span>
            <input
              type="text"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                if (error) setError('');
              }}
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              autoFocus
            />
          </label>

          <label className="hr-lock-field">
            <span>Password</span>
            <div className="hr-pass-wrap">
              <input
                type={showPass ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError('');
                }}
                autoComplete="new-password"
              />
              <button
                type="button"
                className="hr-pass-toggle"
                onClick={() => setShowPass((v) => !v)}
              >
                {showPass ? 'Hide' : 'Show'}
              </button>
            </div>
          </label>

          {error && <div className="hr-lock-error" role="alert">{error}</div>}

          <div className="hr-lock-actions">
            <button type="button" className="w-btn" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="w-btn w-btn-primary">
              Unlock HR Answers
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
