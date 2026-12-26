// Đăng nhập phía server (route handler, server component).
import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import { SESSION_COOKIE, SESSION_DAYS, Session, signSession, verifySession } from "@/lib/session";

export const ADMIN_ROLE = "ADMIN";
export const CUSTOMER_ROLE = "CUSTOMER";

export const hashPassword = (password: string) => bcrypt.hash(password, 10);
export const checkPassword = (password: string, hash: string) => bcrypt.compare(password, hash);

export const getSession = () => verifySession(cookies().get(SESSION_COOKIE)?.value);

const cookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production" && process.env.INSECURE_COOKIE !== "1",
  path: process.env.NEXT_PUBLIC_BASE_PATH || "/",
};

export const startSession = async (session: Session) => {
  cookies().set(SESSION_COOKIE, await signSession(session), {
    ...cookieOptions,
    maxAge: SESSION_DAYS * 24 * 60 * 60,
  });
};

export const endSession = () => {
  cookies().set(SESSION_COOKIE, "", { ...cookieOptions, maxAge: 0 });
};
