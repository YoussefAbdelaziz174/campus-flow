import { useState, useEffect } from 'react';
import { Save, Sun, Moon } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Profile() {
  const { profile, saveProfile } = useApp();
  const [formData, setFormData] = useState(profile);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setFormData(profile);
  }, [profile]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleThemeToggle = async (newTheme) => {
    const updated = { ...formData, theme: newTheme };
    setFormData(updated);
    await saveProfile({ theme: newTheme });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveProfile(formData);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ maxWidth: '680px' }}>
      <div className="page-header">
        <div>
          <h1 className="page-title">Profile & Settings</h1>
          <p className="page-subtitle">Manage your student information and appearance preferences.</p>
        </div>
      </div>

      {/* Theme Preferences Card */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <h3>Appearance</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Choose your preferred theme for Campus Flow.
        </p>
        <div style={{ display: 'flex', gap: '12px', marginTop: '6px' }}>
          <button
            type="button"
            className={`btn ${formData.theme === 'light' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => handleThemeToggle('light')}
          >
            <Sun size={17} /> Light Theme
          </button>
          <button
            type="button"
            className={`btn ${formData.theme === 'dark' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => handleThemeToggle('dark')}
          >
            <Moon size={17} /> Dark Theme
          </button>
        </div>
      </div>

      {/* Profile Info Form */}
      <div className="card">
        <h3>Student Information</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="profile-name">Full Name</label>
            <input
              id="profile-name"
              name="name"
              className="input"
              value={formData.name || ''}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="profile-email">University Email</label>
            <input
              id="profile-email"
              name="email"
              type="email"
              className="input"
              value={formData.email || ''}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="profile-university">Faculty / University</label>
              <input
                id="profile-university"
                name="university"
                className="input"
                value={formData.university || ''}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="profile-major">Major</label>
              <input
                id="profile-major"
                name="major"
                className="input"
                value={formData.major || ''}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="profile-year">Academic Year</label>
            <select
              id="profile-year"
              name="year"
              className="select"
              value={formData.year || '1st Year'}
              onChange={handleChange}
            >
              <option value="1st Year">1st Year</option>
              <option value="2nd Year">2nd Year</option>
              <option value="3rd Year">3rd Year</option>
              <option value="4th Year">4th Year</option>
            </select>
          </div>

          <button type="submit" className="btn btn-primary" disabled={saving}>
            <Save size={17} />
            {saving ? 'Saving...' : 'Save Profile'}
          </button>
        </form>
      </div>
    </div>
  );
}
