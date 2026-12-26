// Cookie phiên đăng nhập (JWT ký bằng AUTH_SECRET). Chạy được cả trong middleware.
import { SignJWT, jwtVerify } from "jose";

export const SESSION_COOKIE = "wonders_session";
export const SESSION_DAYS = 7;

export interface Session {
  userId: string;
  email: string;
  name: string;
  role: string;
}

const secret = () => {
  const value = process.env.AUTH_SECRET;
  if (!value || value.length < 32) throw new Error("AUTH_SECRET phải có ít nhất 32 ký tự");
  return new TextEncoder().encode(value);
};

export const signSession = (session: Session) =>
  new SignJWT({ ...session })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_DAYS}d`)
    .sign(secret());

export const verifySession = async (token?: string): Promise<Session | null> => {
  if (!token) return null;
  const key = secret();
  try {
    const { payload } = await jwtVerify(token, key, { algorithms: ["HS256"] });
    return payload as unknown as Session;
  } catch {
    return null;
  }
};
