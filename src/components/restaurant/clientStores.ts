/**
 * Client-side external stores for values that depend on browser APIs
 * (Date, etc.) and must not cause hydration mismatches.
 *
 * Pattern: store value starts as the server snapshot value (null / ''),
 * then gets updated via useEffect after hydration, which triggers
 * useSyncExternalStore to re-render with the real value.
 */
import { isRestaurantOpen } from './data';

// ─── Open Status Store ────────────────────────────────────────────
let openValue: boolean | null = null;
const openListeners = new Set<() => void>();

function subscribeOpen(listener: () => void) {
  openListeners.add(listener);
  return () => { openListeners.delete(listener); };
}

function getOpenSnapshot() {
  return openValue;
}

function getOpenServerSnapshot() {
  return null;
}

function updateOpenValue() {
  const newVal = isRestaurantOpen();
  if (newVal !== openValue) {
    openValue = newVal;
    openListeners.forEach((l) => l());
  }
}

let openIntervalId: ReturnType<typeof setInterval> | null = null;

function startOpenInterval() {
  if (openIntervalId) return;
  openIntervalId = setInterval(updateOpenValue, 60000);
}

/** Call inside useEffect to initialise the open-status store. */
export function initOpenStore() {
  updateOpenValue();
  startOpenInterval();
}

export { subscribeOpen, getOpenSnapshot, getOpenServerSnapshot };

// ─── Today Key Store ──────────────────────────────────────────────
let todayKeyValue = '';
const todayKeyListeners = new Set<() => void>();

const DAY_KEYS = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];

function subscribeTodayKey(listener: () => void) {
  todayKeyListeners.add(listener);
  return () => { todayKeyListeners.delete(listener); };
}

function getTodayKeySnapshot() {
  return todayKeyValue;
}

function getTodayKeyServerSnapshot() {
  return '';
}

function updateTodayKeyValue() {
  const newVal = DAY_KEYS[new Date().getDay()];
  if (newVal !== todayKeyValue) {
    todayKeyValue = newVal;
    todayKeyListeners.forEach((l) => l());
  }
}

/** Call inside useEffect to initialise the today-key store. */
export function initTodayKeyStore() {
  updateTodayKeyValue();
}

export { subscribeTodayKey, getTodayKeySnapshot, getTodayKeyServerSnapshot };

// ─── Year Store (for footer copyright) ────────────────────────────
function getYearSnapshot() {
  return new Date().getFullYear();
}

function getYearServerSnapshot() {
  return 0;
}

const emptySubscribe = () => () => {};

export { getYearSnapshot, getYearServerSnapshot, emptySubscribe };
