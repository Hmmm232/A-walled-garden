'use client';

import type { TabId } from '@/lib/types';
import styles from './TabNav.module.css';

interface Props {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
}

const tabs: { id: TabId; label: string }[] = [
  { id: 'garden', label: 'Garden' },
  { id: 'quotes', label: 'Quotes' },
  { id: 're-recs', label: 'Re-Recs' },
  { id: 'following', label: 'Following' },
];

export default function TabNav({ activeTab, onTabChange }: Props) {
  return (
    <nav className={styles.nav}>
      <div className={styles.tabs}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`${styles.tab} ${activeTab === tab.id ? styles.active : ''}`}
            onClick={() => onTabChange(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </nav>
  );
}
