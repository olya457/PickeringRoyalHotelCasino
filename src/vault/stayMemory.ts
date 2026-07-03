import {useCallback, useEffect, useState} from 'react';
import {NativeModules, TurboModuleRegistry} from 'react-native';
import {defaultStayMemory} from '../ledger/resortRecords';
import type {StayMemory} from '../ledger/resortTypes';

declare const require: (name: string) => any;

type StoreShape = {
  getItem: (key: string) => Promise<string | null>;
  setItem: (key: string, value: string) => Promise<void>;
  removeItem: (key: string) => Promise<void>;
};

const memoryPocket = new Map<string, string>();

const fallbackStore: StoreShape = {
  getItem: async key => memoryPocket.get(key) ?? null,
  setItem: async (key, value) => {
    memoryPocket.set(key, value);
  },
  removeItem: async key => {
    memoryPocket.delete(key);
  },
};

let cachedStore: StoreShape | null = null;

const readTurboModule = (name: string) => {
  try {
    return TurboModuleRegistry?.get?.(name);
  } catch {
    return null;
  }
};

const hasNativeAsyncStorage = () =>
  Boolean(
    readTurboModule('PlatformLocalStorage') ||
      readTurboModule('RNC_AsyncSQLiteDBStorage') ||
      readTurboModule('RNCAsyncStorage') ||
      readTurboModule('AsyncSQLiteDBStorage') ||
      readTurboModule('AsyncLocalStorage') ||
      NativeModules.PlatformLocalStorage ||
      NativeModules.RNC_AsyncSQLiteDBStorage ||
      NativeModules.RNCAsyncStorage ||
      NativeModules.AsyncSQLiteDBStorage ||
      NativeModules.AsyncLocalStorage,
  );

const resolveStore = (): StoreShape => {
  if (cachedStore) {
    return cachedStore;
  }

  if (!hasNativeAsyncStorage()) {
    cachedStore = fallbackStore;
    return cachedStore;
  }

  try {
    const loaded = require('@react-native-async-storage/async-storage');
    cachedStore = loaded.default ?? loaded;
  } catch {
    cachedStore = fallbackStore;
  }

  return cachedStore ?? fallbackStore;
};

const stayMemoryKey = 'velvet_guest_companion_memory_v1';

export const hydrateStayMemory = async (): Promise<StayMemory> => {
  try {
    const stored = await resolveStore().getItem(stayMemoryKey);

    if (!stored) {
      return defaultStayMemory;
    }

    const parsed = JSON.parse(stored);

    return {
      ...defaultStayMemory,
      ...parsed,
      roomClimate: {
        ...defaultStayMemory.roomClimate,
        ...parsed.roomClimate,
      },
      roomLighting: {
        ...defaultStayMemory.roomLighting,
        ...parsed.roomLighting,
      },
    };
  } catch {
    return defaultStayMemory;
  }
};

export const preserveStayMemory = async (memory: StayMemory) => {
  await resolveStore().setItem(stayMemoryKey, JSON.stringify(memory));
};

export const clearStayMemory = async () => {
  await resolveStore().removeItem(stayMemoryKey);
};

export const useStayMemory = () => {
  const [memory, setMemory] = useState<StayMemory>(defaultStayMemory);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let mounted = true;

    hydrateStayMemory().then(value => {
      if (mounted) {
        setMemory(value);
        setReady(true);
      }
    });

    return () => {
      mounted = false;
    };
  }, []);

  const updateMemory = useCallback(
    (recipe: Partial<StayMemory> | ((current: StayMemory) => StayMemory)) => {
      setMemory(current => {
        const next =
          typeof recipe === 'function'
            ? recipe(current)
            : {
                ...current,
                ...recipe,
              };

        preserveStayMemory(next);

        return next;
      });
    },
    [],
  );

  return {
    memory,
    ready,
    updateMemory,
  };
};
