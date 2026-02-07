export interface User {
  handle: string;
  displayName: string;
  bio: string;
  createdAt: string;
}

export interface Work {
  id: string;
  title: string;
  creator: string;
  content: string;
  order: number;
}

export interface Category {
  id: string;
  name: string;
  introduction: string;
  order: number;
  works: Work[];
}

export interface Quote {
  id: string;
  source: string;
  text: string;
  tags: string[];
  starred: boolean;
}

export interface ReRec {
  id: string;
  recommenderHandle: string;
  recommenderName: string;
  workTitle: string;
  workCreator: string;
  note: string;
}

export interface FollowedUser {
  handle: string;
  displayName: string;
}

export interface Garden {
  user: User;
  categories: Category[];
  quotes: Quote[];
  reRecs: ReRec[];
  following: FollowedUser[];
}

export type TabId = 'garden' | 'quotes' | 're-recs' | 'following';
