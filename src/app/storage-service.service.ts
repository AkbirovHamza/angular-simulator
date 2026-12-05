import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class StorageServiceService {
  setItem<T>(key: string, value: T): void {
    const newValue = JSON.stringify(value);
    localStorage.setItem(key, newValue);
  }

  getItem<T>(key: string): T | null {
    const value = localStorage.getItem(key);

    if (value === null) {
      return null;
    }

    return JSON.parse(value) as T;
  }

  removeItem(key: string): void {
    localStorage.removeItem(key);
  }

  clear(): void {
    localStorage.clear();
  }
}
