'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createGarden, getGarden } from '@/lib/store';
import styles from './create.module.css';

export default function CreatePage() {
  const router = useRouter();
  const [handle, setHandle] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [bio, setBio] = useState('');
  const [error, setError] = useState('');

  const sanitizeHandle = (value: string) => {
    return value.toLowerCase().replace(/[^a-z0-9_-]/g, '');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const cleanHandle = sanitizeHandle(handle);
    if (!cleanHandle) {
      setError('Please choose a handle.');
      return;
    }
    if (cleanHandle.length < 3) {
      setError('Handle must be at least 3 characters.');
      return;
    }
    if (!displayName.trim()) {
      setError('Please enter a display name.');
      return;
    }

    // Check if handle is already taken
    if (getGarden(cleanHandle)) {
      setError('That handle is already taken. Try another.');
      return;
    }

    createGarden(cleanHandle, displayName.trim(), bio.trim());
    router.push(`/${cleanHandle}`);
  };

  return (
    <div className={styles.page}>
      <div className={`container container--narrow`}>
        <nav className={styles.topNav}>
          <a href="/" className={styles.siteName}>A Walled Garden</a>
        </nav>

        <div className={styles.formWrapper}>
          <h1 className={styles.title}>Plant Your Garden</h1>
          <p className={styles.subtitle}>
            Choose a handle, give yourself a name, and start curating.
          </p>

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.field}>
              <label className="label" htmlFor="handle">
                Handle
              </label>
              <div className={styles.handleInput}>
                <span className={styles.handlePrefix}>@</span>
                <input
                  id="handle"
                  className={`input ${styles.handleField}`}
                  value={handle}
                  onChange={(e) => setHandle(sanitizeHandle(e.target.value))}
                  placeholder="yourname"
                  maxLength={30}
                  autoFocus
                />
              </div>
              <span className={styles.hint}>
                Lowercase letters, numbers, hyphens, and underscores only.
              </span>
            </div>

            <div className={styles.field}>
              <label className="label" htmlFor="displayName">
                Display Name
              </label>
              <input
                id="displayName"
                className="input"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="How you want to be known"
                maxLength={60}
              />
            </div>

            <div className={styles.field}>
              <label className="label" htmlFor="bio">
                Bio <span className={styles.optional}>(optional)</span>
              </label>
              <textarea
                id="bio"
                className="input input--textarea"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="A few words about yourself and what your garden is about..."
                rows={3}
                maxLength={500}
              />
            </div>

            {error && <p className={styles.error}>{error}</p>}

            <button type="submit" className={`btn btn--primary ${styles.submitBtn}`}>
              Create My Garden
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
