import { site } from "@/lib/site";

// Заметка о сорте от лица питомника — «мы»/безлично, без личных имён (§0).
export function GrowerNote({ note }: { note: string }) {
  return (
    <div className="oz-note">
      <span className="lab">О сорте</span>
      <p>{note}</p>
      <div className="oz-note-sign">
        Наблюдения с нашей площадки под Череповцом, сезоны {site.foundedYear}–{new Date().getFullYear()}
      </div>
    </div>
  );
}
