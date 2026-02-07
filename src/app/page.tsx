'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getAllGardens, getCurrentUser } from '@/lib/store';
import type { Garden } from '@/lib/types';
import styles from './home.module.css';

export default function HomePage() {
  const router = useRouter();
  const [gardens, setGardens] = useState<Garden[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setGardens(getAllGardens());
    setLoaded(true);
  }, []);

  if (!loaded) return null;

  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <h1 className={styles.title}>A Walled Garden</h1>
        <p className={styles.subtitle}>
          A place to gather the works you love and share them with the world.
        </p>
        <p className={styles.description}>
          Build your garden — curate your favourite books, films, music, and ideas.
          <br />
          Organize them into collections. Save the quotes that stay with you.
          <br />
          Follow the gardens of others.
        </p>
        <div className={styles.actions}>
          <button
            className="btn btn--primary"
            style={{ padding: '0.75rem 2rem', fontSize: 'var(--font-size-lg)' }}
            onClick={() => router.push('/create')}
          >
            Plant Your Garden
          </button>
        </div>
      </header>

      {gardens.length > 0 && (
        <section className={styles.explore}>
          <h2 className={styles.exploreTitle}>Gardens</h2>
          <div className={styles.gardenList}>
            {gardens.map((g) => (
              <a
                key={g.user.handle}
                href={`/${g.user.handle}`}
                className={styles.gardenCard}
              >
                <span className={styles.gardenCardName}>{g.user.displayName}</span>
                <span className={styles.gardenCardHandle}>@{g.user.handle}</span>
                <span className={styles.gardenCardBio}>{g.user.bio}</span>
                <span className={styles.gardenCardMeta}>
                  {g.categories.length} {g.categories.length === 1 ? 'collection' : 'collections'} · {g.categories.reduce((sum, c) => sum + c.works.length, 0)} works · {g.quotes.length} quotes
                </span>
              </a>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
