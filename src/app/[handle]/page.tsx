'use client';

import { useEffect, useState, useCallback } from 'react';
import { useParams } from 'next/navigation';
import type { Garden, TabId } from '@/lib/types';
import {
  getGarden,
  getCurrentUser,
  updateUser,
  addCategory,
  updateCategory,
  deleteCategory,
  addWork,
  updateWork,
  deleteWork,
  addQuote,
  updateQuote,
  toggleQuoteStar,
  deleteQuote,
  addReRec,
  deleteReRec,
  addFollowing,
  removeFollowing,
} from '@/lib/store';
import ProfileHeader from '@/components/ProfileHeader';
import TabNav from '@/components/TabNav';
import GardenTab from '@/components/GardenTab';
import QuotesTab from '@/components/QuotesTab';
import ReRecsTab from '@/components/ReRecsTab';
import FollowingTab from '@/components/FollowingTab';
import styles from './garden.module.css';

export default function GardenPage() {
  const params = useParams();
  const handle = params.handle as string;
  const [garden, setGarden] = useState<Garden | null>(null);
  const [activeTab, setActiveTab] = useState<TabId>('garden');
  const [isOwner, setIsOwner] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const reload = useCallback(() => {
    const g = getGarden(handle);
    setGarden(g);
  }, [handle]);

  useEffect(() => {
    reload();
    const currentUser = getCurrentUser();
    setIsOwner(currentUser === handle);
    setLoaded(true);
  }, [handle, reload]);

  if (!loaded) return null;

  if (!garden) {
    return (
      <div className={`container ${styles.notFound}`}>
        <h1 className={styles.notFoundTitle}>Garden not found</h1>
        <p className={styles.notFoundText}>
          There is no garden at <strong>@{handle}</strong>.
        </p>
        <a href="/" className="btn btn--outline" style={{ marginTop: 'var(--space-lg)' }}>
          Go home
        </a>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className="container">
        <nav className={styles.topNav}>
          <a href="/" className={styles.siteName}>A Walled Garden</a>
        </nav>

        <ProfileHeader
          user={garden.user}
          isOwner={isOwner}
          onUpdateUser={(displayName, bio) => {
            updateUser(handle, displayName, bio);
            reload();
          }}
        />

        <TabNav activeTab={activeTab} onTabChange={setActiveTab} />

        <main className={styles.content}>
          {activeTab === 'garden' && (
            <GardenTab
              categories={garden.categories}
              isOwner={isOwner}
              onAddCategory={(name, intro) => {
                addCategory(handle, name, intro);
                reload();
              }}
              onUpdateCategory={(id, name, intro) => {
                updateCategory(handle, id, name, intro);
                reload();
              }}
              onDeleteCategory={(id) => {
                deleteCategory(handle, id);
                reload();
              }}
              onAddWork={(catId, title, creator, content) => {
                addWork(handle, catId, title, creator, content);
                reload();
              }}
              onUpdateWork={(catId, workId, title, creator, content) => {
                updateWork(handle, catId, workId, title, creator, content);
                reload();
              }}
              onDeleteWork={(catId, workId) => {
                deleteWork(handle, catId, workId);
                reload();
              }}
            />
          )}

          {activeTab === 'quotes' && (
            <QuotesTab
              quotes={garden.quotes}
              isOwner={isOwner}
              onAddQuote={(source, text, tags) => {
                addQuote(handle, source, text, tags);
                reload();
              }}
              onUpdateQuote={(id, source, text, tags) => {
                updateQuote(handle, id, source, text, tags);
                reload();
              }}
              onToggleStar={(id) => {
                toggleQuoteStar(handle, id);
                reload();
              }}
              onDeleteQuote={(id) => {
                deleteQuote(handle, id);
                reload();
              }}
            />
          )}

          {activeTab === 're-recs' && (
            <ReRecsTab
              reRecs={garden.reRecs}
              isOwner={isOwner}
              onAddReRec={(recName, recHandle, workTitle, workCreator, note) => {
                addReRec(handle, recName, recHandle, workTitle, workCreator, note);
                reload();
              }}
              onDeleteReRec={(id) => {
                deleteReRec(handle, id);
                reload();
              }}
            />
          )}

          {activeTab === 'following' && (
            <FollowingTab
              following={garden.following}
              isOwner={isOwner}
              onAdd={(followHandle, displayName) => {
                addFollowing(handle, followHandle, displayName);
                reload();
              }}
              onRemove={(followHandle) => {
                removeFollowing(handle, followHandle);
                reload();
              }}
            />
          )}
        </main>
      </div>
    </div>
  );
}
