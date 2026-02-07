'use client';

import { useState } from 'react';
import type { ReRec } from '@/lib/types';
import ShowMore from './ShowMore';
import styles from './ReRecsTab.module.css';

interface Props {
  reRecs: ReRec[];
  isOwner: boolean;
  onAddReRec?: (
    recommenderName: string,
    recommenderHandle: string,
    workTitle: string,
    workCreator: string,
    note: string
  ) => void;
  onDeleteReRec?: (id: string) => void;
}

function ReRecCard({
  reRec,
  isOwner,
  onDelete,
}: {
  reRec: ReRec;
  isOwner: boolean;
  onDelete?: (id: string) => void;
}) {
  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <div>
          <h4 className={styles.workTitle}>
            {reRec.workTitle}
            {reRec.workCreator && (
              <span className={styles.workCreator}> — {reRec.workCreator}</span>
            )}
          </h4>
          <span className={styles.recommender}>
            Recommended by{' '}
            <a href={`/${reRec.recommenderHandle}`} className={styles.recommenderLink}>
              {reRec.recommenderName}
            </a>
          </span>
        </div>
        {isOwner && (
          <button
            className="btn btn--ghost btn--small btn--danger"
            onClick={() => onDelete?.(reRec.id)}
          >
            Remove
          </button>
        )}
      </div>
      {reRec.note && <ShowMore text={reRec.note} maxLines={3} />}
    </div>
  );
}

export default function ReRecsTab({ reRecs, isOwner, onAddReRec, onDeleteReRec }: Props) {
  const [showAdd, setShowAdd] = useState(false);
  const [recName, setRecName] = useState('');
  const [recHandle, setRecHandle] = useState('');
  const [workTitle, setWorkTitle] = useState('');
  const [workCreator, setWorkCreator] = useState('');
  const [note, setNote] = useState('');

  const handleAdd = () => {
    if (!workTitle.trim() || !recName.trim()) return;
    onAddReRec?.(recName, recHandle, workTitle, workCreator, note);
    setRecName('');
    setRecHandle('');
    setWorkTitle('');
    setWorkCreator('');
    setNote('');
    setShowAdd(false);
  };

  if (reRecs.length === 0 && !isOwner) {
    return (
      <div className={styles.empty}>
        <p className={styles.emptyText}>No re-recommendations yet.</p>
      </div>
    );
  }

  return (
    <div className={styles.reRecsTab}>
      <p className={styles.description}>
        Works recommended by others that are worth passing on.
      </p>

      <div className={styles.list}>
        {reRecs.map((reRec) => (
          <ReRecCard
            key={reRec.id}
            reRec={reRec}
            isOwner={isOwner}
            onDelete={onDeleteReRec}
          />
        ))}
      </div>

      {isOwner && !showAdd && (
        <button
          className="btn btn--outline"
          onClick={() => setShowAdd(true)}
          style={{ marginTop: 'var(--space-lg)' }}
        >
          + Add Re-Rec
        </button>
      )}

      {isOwner && showAdd && (
        <div className={styles.addForm}>
          <h3 className={styles.formTitle}>New Re-Recommendation</h3>
          <div className={styles.row}>
            <input
              className="input"
              value={workTitle}
              onChange={(e) => setWorkTitle(e.target.value)}
              placeholder="Work title"
            />
            <input
              className="input"
              value={workCreator}
              onChange={(e) => setWorkCreator(e.target.value)}
              placeholder="Creator"
            />
          </div>
          <div className={styles.row}>
            <input
              className="input"
              value={recName}
              onChange={(e) => setRecName(e.target.value)}
              placeholder="Recommended by (name)"
            />
            <input
              className="input"
              value={recHandle}
              onChange={(e) => setRecHandle(e.target.value)}
              placeholder="Their handle (optional)"
            />
          </div>
          <textarea
            className="input input--textarea"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Why are you sharing this recommendation?"
            rows={3}
          />
          <div className={styles.editActions}>
            <button className="btn btn--primary btn--small" onClick={handleAdd}>Add</button>
            <button className="btn btn--ghost btn--small" onClick={() => setShowAdd(false)}>Cancel</button>
          </div>
        </div>
      )}

      {isOwner && reRecs.length === 0 && !showAdd && (
        <div className={styles.emptyOwner}>
          <p className={styles.emptyText}>
            Share recommendations from others that you think are worth passing on.
          </p>
        </div>
      )}
    </div>
  );
}
