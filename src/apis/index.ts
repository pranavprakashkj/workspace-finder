import { Mutex } from 'async-mutex';

// Thread-safe mutex to prevent concurrent write collisions in mock operations
export const apiMutex = new Mutex();

export const mockFetch = async <T>(data: T, delay = 500): Promise<T> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(data);
    }, delay);
  });
};
