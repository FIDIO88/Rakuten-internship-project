"use server";
import { Theme } from "@providers/ThemeProvider";
import { cookies } from "next/headers";
export async function setThemeCookie(theme: Theme) {
  const cookieStore = await cookies();
  await cookieStore.set("theme", theme, {
    httpOnly: true,
    maxAge: 60 * 60 * 24 * 365, // 1 year
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
  });
}
