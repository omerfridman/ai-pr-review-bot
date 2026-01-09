import React, { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

export function ProfileCard() {
  const { t } = useTranslation();
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const greeting = useMemo(() => `Hello, ${name || 'friend'}`, [name]);

  const handleSave = () => {
    setError(null);
    if (!name.trim()) {
      setError('Please enter a name');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setToast('Profile updated!');
    }, 300);
  };

  const handleCancel = () => {
    setName('');
    setToast(null);
    setError(null);
  };

  return (
    <div style={{ border: '1px solid #ccc', padding: 16, maxWidth: 320 }}>
      <h2>{t('profile.title')}</h2>
      <p>{greeting}</p>
      <label style={{ display: 'block', marginBottom: 8 }}>
        {t('profile.nameLabel')}
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Loading..."
          style={{ width: '100%', marginTop: 4 }}
        />
      </label>
      {error ? (
        <div style={{ color: 'red', marginBottom: 8 }}>{error}</div>
      ) : null}
      <div style={{ display: 'flex', gap: 8 }}>
        <button onClick={handleSave} disabled={loading}>
          {t('common.save')}
        </button>
        <button onClick={handleCancel}>Cancel</button>
      </div>
      {toast ? (
        <div style={{ color: 'green', marginTop: 8 }}>{toast}</div>
      ) : null}
      {!toast && !error ? (
        <div style={{ marginTop: 8, fontSize: 12 }}>
          {t('errors.required')}
        </div>
      ) : null}
    </div>
  );
}

