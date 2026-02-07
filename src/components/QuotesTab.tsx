'use client';

import { useState } from 'react';
import type { Quote } from '@/lib/types';
import styles from './QuotesTab.module.css';

interface Props {
  quotes: Quote[];
  isOwner: boolean;
  onAddQuote?: (source: string, text: string, tags: string[]) => void;
  onUpdateQuote?: (id: string, source: string, text: string, tags: string[]) => void;
  onToggleStar?: (id: string) => void;
  onDeleteQuote?: (id: string) => void;
}

function QuoteCard({
  quote,
  isOwner,
  onUpdate,
  onToggleStar,
  onDelete,
}: {
  quote: Quote;
  isOwner: boolean;
  onUpdate?: (id: string, source: string, text: string, tags: string[]) => void;
  onToggleStar?: (id: string) => void;
  onDelete?: (id: string) => void;
}) {
  const [editing, setEditing] = useState(false);
  const [source, setSource] = useState(quote.source);
  const [text, setText] = useState(quote.text);
  const [tagsStr, setTagsStr] = useState(quote.tags.join(', '));

  const handleSave = () => {
    const tags = tagsStr
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
    onUpdate?.(quote.id, source, text, tags);
    setEditing(false);
  };

  const handleCancel = () => {
    setSource(quote.source);
    setText(quote.text);
    setTagsStr(quote.tags.join(', '));
    setEditing(false);
  };

  if (editing) {
    return (
      <div className={styles.quoteEdit}>
        <input
          className="input"
          value={source}
          onChange={(e) => setSource(e.target.value)}
          placeholder="Source — e.g. &quot;Meditations, Marcus Aurelius&quot;"
        />
        <textarea
          className="input input--textarea"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="The quote itself..."
          rows={5}
        />
        <input
          className="input"
          value={tagsStr}
          onChange={(e) => setTagsStr(e.target.value)}
          placeholder="Tags (comma separated) — e.g. &quot;poetry, philosophy&quot;"
        />
        <div className={styles.editActions}>
          <button className="btn btn--primary btn--small" onClick={handleSave}>Save</button>
          <button className="btn btn--ghost btn--small" onClick={handleCancel}>Cancel</button>
        </div>
      </div>
    );
  }

  return (
    <blockquote className={styles.quote}>
      <div className={styles.quoteSource}>{quote.source}</div>
      <div className={styles.quoteText}>
        {quote.text.split('\n').map((line, i) => (
          <span key={i}>
            {line}
            {i < quote.text.split('\n').length - 1 && <br />}
          </span>
        ))}
      </div>
      <div className={styles.quoteFooter}>
        {quote.tags.length > 0 && (
          <span className={styles.quoteTags}>
            {quote.tags.map((t) => `(${t})`).join(' ')}
          </span>
        )}
        <div className={styles.quoteActions}>
          <button
            className={`${styles.starBtn} ${quote.starred ? styles.starred : ''}`}
            onClick={() => onToggleStar?.(quote.id)}
            title={quote.starred ? 'Unstar' : 'Star'}
          >
            {quote.starred ? '\u2605' : '\u2606'}
          </button>
          {isOwner && (
            <>
              <button className="btn btn--ghost btn--small" onClick={() => setEditing(true)}>Edit</button>
              <button
                className="btn btn--ghost btn--small btn--danger"
                onClick={() => onDelete?.(quote.id)}
              >
                Remove
              </button>
            </>
          )}
        </div>
      </div>
    </blockquote>
  );
}

export default function QuotesTab({
  quotes,
  isOwner,
  onAddQuote,
  onUpdateQuote,
  onToggleStar,
  onDeleteQuote,
}: Props) {
  const [showAdd, setShowAdd] = useState(false);
  const [newSource, setNewSource] = useState('');
  const [newText, setNewText] = useState('');
  const [newTags, setNewTags] = useState('');

  const handleAdd = () => {
    if (!newText.trim()) return;
    const tags = newTags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
    onAddQuote?.(newSource, newText, tags);
    setNewSource('');
    setNewText('');
    setNewTags('');
    setShowAdd(false);
  };

  if (quotes.length === 0 && !isOwner) {
    return (
      <div className={styles.empty}>
        <p className={styles.emptyText}>No quotes collected yet.</p>
      </div>
    );
  }

  return (
    <div className={styles.quotesTab}>
      <div className={styles.quotesList}>
        {quotes.map((quote) => (
          <QuoteCard
            key={quote.id}
            quote={quote}
            isOwner={isOwner}
            onUpdate={onUpdateQuote}
            onToggleStar={onToggleStar}
            onDelete={onDeleteQuote}
          />
        ))}
      </div>

      {isOwner && !showAdd && (
        <button
          className="btn btn--outline"
          onClick={() => setShowAdd(true)}
          style={{ marginTop: 'var(--space-lg)' }}
        >
          + Add Quote
        </button>
      )}

      {isOwner && showAdd && (
        <div className={styles.addForm}>
          <h3 className={styles.formTitle}>New Quote</h3>
          <input
            className="input"
            value={newSource}
            onChange={(e) => setNewSource(e.target.value)}
            placeholder="Source — e.g. &quot;Meditations, Marcus Aurelius&quot;"
          />
          <textarea
            className="input input--textarea"
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
            placeholder="The quote itself..."
            rows={5}
          />
          <input
            className="input"
            value={newTags}
            onChange={(e) => setNewTags(e.target.value)}
            placeholder="Tags (comma separated)"
          />
          <div className={styles.editActions}>
            <button className="btn btn--primary btn--small" onClick={handleAdd}>Add</button>
            <button className="btn btn--ghost btn--small" onClick={() => setShowAdd(false)}>Cancel</button>
          </div>
        </div>
      )}

      {isOwner && quotes.length === 0 && !showAdd && (
        <div className={styles.emptyOwner}>
          <p className={styles.emptyText}>Save the quotes that stay with you.</p>
        </div>
      )}
    </div>
  );
}
