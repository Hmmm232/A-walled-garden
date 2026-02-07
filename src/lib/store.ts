import { Garden, Category, Work, Quote, ReRec, FollowedUser } from './types';
import { sampleGarden } from './sample-data';

const STORAGE_KEY = 'walled-garden-data';
const CURRENT_USER_KEY = 'walled-garden-current-user';

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

// ---- Persistence ----

function loadAllGardens(): Record<string, Garden> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      // Seed with sample data on first visit
      const seed: Record<string, Garden> = { [sampleGarden.user.handle]: sampleGarden };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
      return seed;
    }
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

function saveAllGardens(gardens: Record<string, Garden>) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(gardens));
}

// ---- Public API ----

export function getGarden(handle: string): Garden | null {
  const gardens = loadAllGardens();
  return gardens[handle] || null;
}

export function getAllGardens(): Garden[] {
  const gardens = loadAllGardens();
  return Object.values(gardens);
}

export function createGarden(handle: string, displayName: string, bio: string): Garden {
  const gardens = loadAllGardens();
  const garden: Garden = {
    user: {
      handle,
      displayName,
      bio,
      createdAt: new Date().toISOString().split('T')[0],
    },
    categories: [],
    quotes: [],
    reRecs: [],
    following: [],
  };
  gardens[handle] = garden;
  saveAllGardens(gardens);
  setCurrentUser(handle);
  return garden;
}

export function updateGarden(handle: string, updates: Partial<Garden>): Garden | null {
  const gardens = loadAllGardens();
  const existing = gardens[handle];
  if (!existing) return null;
  gardens[handle] = { ...existing, ...updates };
  saveAllGardens(gardens);
  return gardens[handle];
}

export function updateUser(handle: string, displayName: string, bio: string): Garden | null {
  const gardens = loadAllGardens();
  const existing = gardens[handle];
  if (!existing) return null;
  existing.user.displayName = displayName;
  existing.user.bio = bio;
  gardens[handle] = existing;
  saveAllGardens(gardens);
  return existing;
}

// ---- Categories ----

export function addCategory(handle: string, name: string, introduction: string): Category | null {
  const gardens = loadAllGardens();
  const garden = gardens[handle];
  if (!garden) return null;
  const category: Category = {
    id: generateId(),
    name,
    introduction,
    order: garden.categories.length,
    works: [],
  };
  garden.categories.push(category);
  saveAllGardens(gardens);
  return category;
}

export function updateCategory(handle: string, categoryId: string, name: string, introduction: string): void {
  const gardens = loadAllGardens();
  const garden = gardens[handle];
  if (!garden) return;
  const cat = garden.categories.find((c) => c.id === categoryId);
  if (!cat) return;
  cat.name = name;
  cat.introduction = introduction;
  saveAllGardens(gardens);
}

export function deleteCategory(handle: string, categoryId: string): void {
  const gardens = loadAllGardens();
  const garden = gardens[handle];
  if (!garden) return;
  garden.categories = garden.categories.filter((c) => c.id !== categoryId);
  saveAllGardens(gardens);
}

// ---- Works ----

export function addWork(
  handle: string,
  categoryId: string,
  title: string,
  creator: string,
  content: string
): Work | null {
  const gardens = loadAllGardens();
  const garden = gardens[handle];
  if (!garden) return null;
  const cat = garden.categories.find((c) => c.id === categoryId);
  if (!cat) return null;
  const work: Work = {
    id: generateId(),
    title,
    creator,
    content,
    order: cat.works.length,
  };
  cat.works.push(work);
  saveAllGardens(gardens);
  return work;
}

export function updateWork(
  handle: string,
  categoryId: string,
  workId: string,
  title: string,
  creator: string,
  content: string
): void {
  const gardens = loadAllGardens();
  const garden = gardens[handle];
  if (!garden) return;
  const cat = garden.categories.find((c) => c.id === categoryId);
  if (!cat) return;
  const work = cat.works.find((w) => w.id === workId);
  if (!work) return;
  work.title = title;
  work.creator = creator;
  work.content = content;
  saveAllGardens(gardens);
}

export function deleteWork(handle: string, categoryId: string, workId: string): void {
  const gardens = loadAllGardens();
  const garden = gardens[handle];
  if (!garden) return;
  const cat = garden.categories.find((c) => c.id === categoryId);
  if (!cat) return;
  cat.works = cat.works.filter((w) => w.id !== workId);
  saveAllGardens(gardens);
}

// ---- Quotes ----

export function addQuote(
  handle: string,
  source: string,
  text: string,
  tags: string[]
): Quote | null {
  const gardens = loadAllGardens();
  const garden = gardens[handle];
  if (!garden) return null;
  const quote: Quote = {
    id: generateId(),
    source,
    text,
    tags,
    starred: false,
  };
  garden.quotes.push(quote);
  saveAllGardens(gardens);
  return quote;
}

export function updateQuote(
  handle: string,
  quoteId: string,
  source: string,
  text: string,
  tags: string[]
): void {
  const gardens = loadAllGardens();
  const garden = gardens[handle];
  if (!garden) return;
  const quote = garden.quotes.find((q) => q.id === quoteId);
  if (!quote) return;
  quote.source = source;
  quote.text = text;
  quote.tags = tags;
  saveAllGardens(gardens);
}

export function toggleQuoteStar(handle: string, quoteId: string): void {
  const gardens = loadAllGardens();
  const garden = gardens[handle];
  if (!garden) return;
  const quote = garden.quotes.find((q) => q.id === quoteId);
  if (!quote) return;
  quote.starred = !quote.starred;
  saveAllGardens(gardens);
}

export function deleteQuote(handle: string, quoteId: string): void {
  const gardens = loadAllGardens();
  const garden = gardens[handle];
  if (!garden) return;
  garden.quotes = garden.quotes.filter((q) => q.id !== quoteId);
  saveAllGardens(gardens);
}

// ---- Re-Recs ----

export function addReRec(
  handle: string,
  recommenderName: string,
  recommenderHandle: string,
  workTitle: string,
  workCreator: string,
  note: string
): ReRec | null {
  const gardens = loadAllGardens();
  const garden = gardens[handle];
  if (!garden) return null;
  const reRec: ReRec = {
    id: generateId(),
    recommenderHandle,
    recommenderName,
    workTitle,
    workCreator,
    note,
  };
  garden.reRecs.push(reRec);
  saveAllGardens(gardens);
  return reRec;
}

export function deleteReRec(handle: string, reRecId: string): void {
  const gardens = loadAllGardens();
  const garden = gardens[handle];
  if (!garden) return;
  garden.reRecs = garden.reRecs.filter((r) => r.id !== reRecId);
  saveAllGardens(gardens);
}

// ---- Following ----

export function addFollowing(handle: string, followedHandle: string, followedName: string): void {
  const gardens = loadAllGardens();
  const garden = gardens[handle];
  if (!garden) return;
  if (garden.following.some((f) => f.handle === followedHandle)) return;
  garden.following.push({ handle: followedHandle, displayName: followedName });
  saveAllGardens(gardens);
}

export function removeFollowing(handle: string, followedHandle: string): void {
  const gardens = loadAllGardens();
  const garden = gardens[handle];
  if (!garden) return;
  garden.following = garden.following.filter((f) => f.handle !== followedHandle);
  saveAllGardens(gardens);
}

// ---- Current User (session) ----

export function setCurrentUser(handle: string): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(CURRENT_USER_KEY, handle);
}

export function getCurrentUser(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(CURRENT_USER_KEY);
}

export function clearCurrentUser(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(CURRENT_USER_KEY);
}
