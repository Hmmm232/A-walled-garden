'use client';

import { useState } from 'react';
import type { User } from '@/lib/types';
import styles from './ProfileHeader.module.css';

interface Props {
  user: User;
  isOwner: boolean;
  onUpdateUser?: (displayName: string, bio: string) => void;
}

export default function ProfileHeader({ user, isOwner, onUpdateUser }: Props) {
  const [editing, setEditing] = useState(false);
  const [displayName, setDisplayName] = useState(user.displayName);
  const [bio, setBio] = useState(user.bio);

  const handleSave = () => {
    onUpdateUser?.(displayName, bio);
    setEditing(false);
  };

  const handleCancel = () => {
    setDisplayName(user.displayName);
    setBio(user.bio);
    setEditing(false);
  };

  return (
    <header className={styles.header}>
      <div className={styles.top}>
        <div className={styles.identity}>
          {editing ? (
            <input
              className={`input ${styles.nameInput}`}
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="Your name"
            />
          ) : (
            <h1 className={styles.name}>{user.displayName}</h1>
          )}
          <span className={styles.handle}>@{user.handle}</span>
        </div>
        <div className={styles.actions}>
          {isOwner && !editing && (
            <button className="btn btn--outline btn--small" onClick={() => setEditing(true)}>
              Edit Profile
            </button>
          )}
          {!isOwner && (
            <button className="btn btn--primary">Subscribe</button>
          )}
        </div>
      </div>

      {editing ? (
        <div className={styles.editBio}>
          <textarea
            className="input input--textarea"
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Tell people about yourself and your garden..."
            rows={3}
          />
          <div className={styles.editActions}>
            <button className="btn btn--primary btn--small" onClick={handleSave}>
              Save
            </button>
            <button className="btn btn--ghost btn--small" onClick={handleCancel}>
              Cancel
            </button>
          </div>
        </div>
      ) : (
        user.bio && <p className={styles.bio}>{user.bio}</p>
      )}
    </header>
  );
}
