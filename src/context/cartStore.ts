import type { CartItem } from "@/lib/types";

const STORAGE_KEY = "mdf_cart_v1";

type Listener = () => void;

const EMPTY_ITEMS: CartItem[] = [];

let items: CartItem[] = EMPTY_ITEMS;
let listeners: Listener[] = [];
let hydrated = false;

function loadFromStorage(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as CartItem[]) : [];
  } catch {
    return [];
  }
}

function persist() {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // localStorage indisponível (modo privado, quota excedida, etc.)
  }
}

function emit() {
  listeners.forEach((listener) => listener());
}

export function subscribe(listener: Listener): () => void {
  listeners.push(listener);
  return () => {
    listeners = listeners.filter((l) => l !== listener);
  };
}

export function getSnapshot(): CartItem[] {
  if (!hydrated) {
    items = loadFromStorage();
    hydrated = true;
  }
  return items;
}

export function getServerSnapshot(): CartItem[] {
  return EMPTY_ITEMS;
}

export function setItems(updater: CartItem[] | ((prev: CartItem[]) => CartItem[])): void {
  items = typeof updater === "function" ? (updater as (prev: CartItem[]) => CartItem[])(items) : updater;
  persist();
  emit();
}
