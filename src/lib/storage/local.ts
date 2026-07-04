import { mkdir, unlink, writeFile } from "fs/promises";
import { randomBytes } from "crypto";
import path from "path";
import type { SavedFile, StorageDriver } from "./index";

// Файлы лежат в ./uploads (вне public, чтобы работало и в standalone-сборке)
// и отдаются роутом /uploads/[...path].
export const UPLOADS_DIR = path.join(process.cwd(), "uploads");

const ALLOWED_EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif", ".gif", ".svg"]);

export class LocalStorageDriver implements StorageDriver {
  async save(file: File, prefix: string): Promise<SavedFile> {
    const ext = path.extname(file.name).toLowerCase() || ".jpg";
    if (!ALLOWED_EXT.has(ext)) {
      throw new Error("Допустимы только изображения (jpg, png, webp, avif, gif, svg)");
    }
    const name = `${prefix}-${Date.now()}-${randomBytes(4).toString("hex")}${ext}`;
    await mkdir(UPLOADS_DIR, { recursive: true });
    const buffer = Buffer.from(await file.arrayBuffer());
    await writeFile(path.join(UPLOADS_DIR, name), buffer);
    return { url: `/uploads/${name}`, key: name };
  }

  async delete(key: string): Promise<void> {
    // ключ — только имя файла; защищаемся от выхода из папки
    const safe = path.basename(key);
    try {
      await unlink(path.join(UPLOADS_DIR, safe));
    } catch {
      // файла уже нет — не считаем ошибкой
    }
  }
}
