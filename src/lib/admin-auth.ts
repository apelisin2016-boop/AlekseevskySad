import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

// Проверка прав в server actions и роутах админки.
// Middleware закрывает страницы, но actions вызываются HTTP-запросом
// напрямую, поэтому проверяем сессию ещё раз.
export async function requireAdmin() {
  const session = await getServerSession(authOptions);
  const role = (session?.user as { role?: string } | undefined)?.role;
  if (!session || role !== "admin") {
    throw new Error("Требуется авторизация администратора");
  }
  return session;
}
