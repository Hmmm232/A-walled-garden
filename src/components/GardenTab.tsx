'use client';

import { useState } from 'react';
import type { Category, Work } from '@/lib/types';
import ShowMore from './ShowMore';
import styles from './GardenTab.module.css';

interface Props {
  categories: Category[];
  isOwner: boolean;
  onAddCategory?: (name: string, introduction: string) => void;
  onUpdateCategory?: (id: string, name: string, introduction: string) => void;
  onDeleteCategory?: (id: string) => void;
  onAddWork?: (categoryId: string, title: string, creator: string, content: string) => void;
  onUpdateWork?: (categoryId: string, workId: string, title: string, creator: string, content: string) => void;
  onDeleteWork?: (categoryId: string, workId: string) => void;
}

function WorkEntry({
  work,
  isOwner,
  categoryId,
  onUpdate,
  onDelete,
}: {
  work: Work;
  isOwner: boolean;
  categoryId: string;
  onUpdate?: (categoryId: string, workId: string, title: string, creator: string, content: string) => void;
  onDelete?: (categoryId: string, workId: string) => void;
}) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(work.title);
  const [creator, setCreator] = useState(work.creator);
  const [content, setContent] = useState(work.content);

  const handleSave = () => {
    onUpdate?.(categoryId, work.id, title, creator, content);
    setEditing(false);
  };

  const handleCancel = () => {
    setTitle(work.title);
    setCreator(work.creator);
    setContent(work.content);
    setEditing(false);
  };

  if (editing) {
    return (
      <div className={styles.workEdit}>
        <div className={styles.workEditRow}>
          <input
            className="input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Title"
          />
          <input
            className="input"
            value={creator}
            onChange={(e) => setCreator(e.target.value)}
            placeholder="Author / Creator"
          />
        </div>
        <textarea
          className="input input--textarea"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Your thoughts on this work..."
          rows={4}
        />
        <div className={styles.editActions}>
          <button className="btn btn--primary btn--small" onClick={handleSave}>Save</button>
          <button className="btn btn--ghost btn--small" onClick={handleCancel}>Cancel</button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.work}>
      <div className={styles.workHeader}>
        <h4 className={styles.workTitle}>
          {work.title}
          {work.creator && (
            <span className={styles.workCreator}> — {work.creator}</span>
          )}
        </h4>
        {isOwner && (
          <div className={styles.workActions}>
            <button className="btn btn--ghost btn--small" onClick={() => setEditing(true)}>Edit</button>
            <button
              className="btn btn--ghost btn--small btn--danger"
              onClick={() => onDelete?.(categoryId, work.id)}
            >
              Remove
            </button>
          </div>
        )}
      </div>
      {work.content && <ShowMore text={work.content} maxLines={3} />}
    </div>
  );
}

function CategorySection({
  category,
  isOwner,
  onUpdateCategory,
  onDeleteCategory,
  onAddWork,
  onUpdateWork,
  onDeleteWork,
}: {
  category: Category;
  isOwner: boolean;
  onUpdateCategory?: (id: string, name: string, introduction: string) => void;
  onDeleteCategory?: (id: string) => void;
  onAddWork?: (categoryId: string, title: string, creator: string, content: string) => void;
  onUpdateWork?: (categoryId: string, workId: string, title: string, creator: string, content: string) => void;
  onDeleteWork?: (categoryId: string, workId: string) => void;
}) {
  const [editingHeader, setEditingHeader] = useState(false);
  const [catName, setCatName] = useState(category.name);
  const [catIntro, setCatIntro] = useState(category.introduction);
  const [showAddWork, setShowAddWork] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCreator, setNewCreator] = useState('');
  const [newContent, setNewContent] = useState('');

  const handleSaveHeader = () => {
    onUpdateCategory?.(category.id, catName, catIntro);
    setEditingHeader(false);
  };

  const handleCancelHeader = () => {
    setCatName(category.name);
    setCatIntro(category.introduction);
    setEditingHeader(false);
  };

  const handleAddWork = () => {
    if (!newTitle.trim()) return;
    onAddWork?.(category.id, newTitle, newCreator, newContent);
    setNewTitle('');
    setNewCreator('');
    setNewContent('');
    setShowAddWork(false);
  };

  return (
    <section className={styles.category}>
      {editingHeader ? (
        <div className={styles.categoryEdit}>
          <input
            className="input"
            value={catName}
            onChange={(e) => setCatName(e.target.value)}
            placeholder="Collection name"
          />
          <textarea
            className="input input--textarea"
            value={catIntro}
            onChange={(e) => setCatIntro(e.target.value)}
            placeholder="Introduction to this collection (optional)"
            rows={3}
          />
          <div className={styles.editActions}>
            <button className="btn btn--primary btn--small" onClick={handleSaveHeader}>Save</button>
            <button className="btn btn--ghost btn--small" onClick={handleCancelHeader}>Cancel</button>
            <button
              className="btn btn--ghost btn--small btn--danger"
              style={{ marginLeft: 'auto' }}
              onClick={() => onDeleteCategory?.(category.id)}
            >
              Delete Collection
            </button>
          </div>
        </div>
      ) : (
        <div className={styles.categoryHeader}>
          <div className={styles.categoryHeaderText}>
            <h3 className={styles.categoryName}>{category.name}</h3>
            {isOwner && (
              <button
                className="btn btn--ghost btn--small"
                onClick={() => setEditingHeader(true)}
              >
                Edit
              </button>
            )}
          </div>
          {category.introduction && (
            <div className={styles.categoryIntro}>
              <ShowMore text={category.introduction} maxLines={3} />
            </div>
          )}
        </div>
      )}

      <div className={styles.works}>
        {category.works
          .sort((a, b) => a.order - b.order)
          .map((work) => (
            <WorkEntry
              key={work.id}
              work={work}
              isOwner={isOwner}
              categoryId={category.id}
              onUpdate={onUpdateWork}
              onDelete={onDeleteWork}
            />
          ))}
      </div>

      {isOwner && !showAddWork && (
        <button
          className={`btn btn--outline btn--small ${styles.addWorkBtn}`}
          onClick={() => setShowAddWork(true)}
        >
          + Add Work
        </button>
      )}

      {isOwner && showAddWork && (
        <div className={styles.addWorkForm}>
          <div className={styles.workEditRow}>
            <input
              className="input"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Title"
            />
            <input
              className="input"
              value={newCreator}
              onChange={(e) => setNewCreator(e.target.value)}
              placeholder="Author / Creator"
            />
          </div>
          <textarea
            className="input input--textarea"
            value={newContent}
            onChange={(e) => setNewContent(e.target.value)}
            placeholder="Your thoughts on this work..."
            rows={3}
          />
          <div className={styles.editActions}>
            <button className="btn btn--primary btn--small" onClick={handleAddWork}>Add</button>
            <button className="btn btn--ghost btn--small" onClick={() => setShowAddWork(false)}>Cancel</button>
          </div>
        </div>
      )}
    </section>
  );
}

export default function GardenTab({
  categories,
  isOwner,
  onAddCategory,
  onUpdateCategory,
  onDeleteCategory,
  onAddWork,
  onUpdateWork,
  onDeleteWork,
}: Props) {
  const [showAddCategory, setShowAddCategory] = useState(false);
  const [newCatName, setNewCatName] = useState('');
  const [newCatIntro, setNewCatIntro] = useState('');

  const handleAddCategory = () => {
    if (!newCatName.trim()) return;
    onAddCategory?.(newCatName, newCatIntro);
    setNewCatName('');
    setNewCatIntro('');
    setShowAddCategory(false);
  };

  const sorted = [...categories].sort((a, b) => a.order - b.order);

  if (sorted.length === 0 && !isOwner) {
    return (
      <div className={styles.empty}>
        <p className={styles.emptyText}>This garden hasn&apos;t been planted yet.</p>
      </div>
    );
  }

  return (
    <div className={styles.garden}>
      {sorted.map((category) => (
        <CategorySection
          key={category.id}
          category={category}
          isOwner={isOwner}
          onUpdateCategory={onUpdateCategory}
          onDeleteCategory={onDeleteCategory}
          onAddWork={onAddWork}
          onUpdateWork={onUpdateWork}
          onDeleteWork={onDeleteWork}
        />
      ))}

      {isOwner && !showAddCategory && (
        <button
          className={`btn btn--outline ${styles.addCategoryBtn}`}
          onClick={() => setShowAddCategory(true)}
        >
          + Add Collection
        </button>
      )}

      {isOwner && showAddCategory && (
        <div className={styles.addCategoryForm}>
          <h3 className={styles.formTitle}>New Collection</h3>
          <input
            className="input"
            value={newCatName}
            onChange={(e) => setNewCatName(e.target.value)}
            placeholder="Collection name — e.g. &quot;Best Books About Rome&quot;"
          />
          <textarea
            className="input input--textarea"
            value={newCatIntro}
            onChange={(e) => setNewCatIntro(e.target.value)}
            placeholder="Introduction (optional) — tell people what this collection is about"
            rows={3}
          />
          <div className={styles.editActions}>
            <button className="btn btn--primary btn--small" onClick={handleAddCategory}>Create</button>
            <button className="btn btn--ghost btn--small" onClick={() => setShowAddCategory(false)}>Cancel</button>
          </div>
        </div>
      )}

      {isOwner && sorted.length === 0 && !showAddCategory && (
        <div className={styles.emptyOwner}>
          <p className={styles.emptyText}>
            Your garden is empty. Start by creating a collection.
          </p>
        </div>
      )}
    </div>
  );
}
