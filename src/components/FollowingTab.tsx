'use client';

import { useState } from 'react';
import type { FollowedUser } from '@/lib/types';
import styles from './FollowingTab.module.css';

interface Props {
  following: FollowedUser[];
  isOwner: boolean;
  onAdd?: (handle: string, displayName: string) => void;
  onRemove?: (handle: string) => void;
}

export default function FollowingTab({ following, isOwner, onAdd, onRemove }: Props) {
  const [showAdd, setShowAdd] = useState(false);
  const [newHandle, setNewHandle] = useState('');
  const [newName, setNewName] = useState('');

  const handleAdd = () => {
    if (!newHandle.trim() || !newName.trim()) return;
    onAdd?.(newHandle.trim().toLowerCase(), newName.trim());
    setNewHandle('');
    setNewName('');
    setShowAdd(false);
  };

  if (following.length === 0 && !isOwner) {
    return (
      <div className={styles.empty}>
        <p className={styles.emptyText}>Not following anyone yet.</p>
      </div>
    );
  }

  return (
    <div className={styles.followingTab}>
      <div className={styles.list}>
        {following.map((user) => (
          <div key={user.handle} className={styles.card}>
            <a href={`/${user.handle}`} className={styles.userLink}>
              <span className={styles.initial}>
                {user.displayName.charAt(0).toUpperCase()}
              </span>
              <div className={styles.userInfo}>
                <span className={styles.userName}>{user.displayName}</span>
                <span className={styles.userHandle}>@{user.handle}</span>
              </div>
            </a>
            {isOwner && (
              <button
                className="btn btn--ghost btn--small btn--danger"
                onClick={() => onRemove?.(user.handle)}
              >
                Unfollow
              </button>
            )}
          </div>
        ))}
      </div>

      {isOwner && !showAdd && (
        <button
          className="btn btn--outline"
          onClick={() => setShowAdd(true)}
          style={{ marginTop: 'var(--space-lg)' }}
        >
          + Follow Someone
        </button>
      )}

      {isOwner && showAdd && (
        <div className={styles.addForm}>
          <div className={styles.row}>
            <div>
              <label className="label">Display Name</label>
              <input
                className="input"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Their name"
              />
            </div>
            <div>
              <label className="label">Handle</label>
              <input
                className="input"
                value={newHandle}
                onChange={(e) => setNewHandle(e.target.value)}
                placeholder="Their handle"
              />
            </div>
          </div>
          <div className={styles.editActions}>
            <button className="btn btn--primary btn--small" onClick={handleAdd}>Add</button>
            <button className="btn btn--ghost btn--small" onClick={() => setShowAdd(false)}>Cancel</button>
          </div>
        </div>
      )}

      {isOwner && following.length === 0 && !showAdd && (
        <div className={styles.emptyOwner}>
          <p className={styles.emptyText}>Follow other gardens to keep track of them here.</p>
        </div>
      )}
    </div>
  );
}
