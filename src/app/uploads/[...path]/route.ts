import { readFile } from "fs/promises";
import path from "path";
import { UPLOADS_DIR } from "@/lib/storage/local";

const MIME: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
};

// Отдаёт загруженные через админку фотографии
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const { path: parts } = await params;
  // защита от path traversal: берём только имя файла
  const name = path.basename(parts.join("/"));
  const ext = path.extname(name).toLowerCase();
  const mime = MIME[ext];
  if (!mime) return new Response("Not found", { status: 404 });

  try {
    const file = await readFile(path.join(UPLOADS_DIR, name));
    return new Response(new Uint8Array(file), {
      headers: {
        "Content-Type": mime,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
