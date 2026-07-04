// Абстракция хранилища фотографий.
//
// По умолчанию — локальная папка uploads/ (подходит для VPS).
// Чтобы перейти на облако (Supabase Storage, Cloudinary, S-совместимое):
//   1) реализуйте интерфейс StorageDriver,
//   2) добавьте ветку в getStorage(),
//   3) укажите STORAGE_DRIVER=<имя> в .env.

export type SavedFile = {
  url: string; // публичный URL файла
  key: string; // ключ для удаления
};

export interface StorageDriver {
  save(file: File, prefix: string): Promise<SavedFile>;
  delete(key: string): Promise<void>;
}

import { LocalStorageDriver } from "./local";

export function getStorage(): StorageDriver {
  const driver = process.env.STORAGE_DRIVER ?? "local";
  switch (driver) {
    case "local":
      return new LocalStorageDriver();
    // case "supabase": return new SupabaseStorageDriver();
    // case "cloudinary": return new CloudinaryStorageDriver();
    default:
      throw new Error(`Неизвестный драйвер хранилища: ${driver}`);
  }
}
