import { withAuth } from "next-auth/middleware";

// Все admin-роуты закрыты авторизацией, кроме страницы входа
export default withAuth({
  pages: { signIn: "/admin/login" },
});

export const config = {
  matcher: ["/admin", "/admin/((?!login).*)"],
};
