import { twMerge } from "tailwind-merge";
import { clsx, type ClassValue } from "clsx";
import type { AuthState } from "@/features/auth/types";

export const cn = (...args: ClassValue[]): string => {
  return twMerge(clsx(args));
};

export const allowRoute = (route: string, authState: AuthState) => {
  const authRoutes = ["/browse", "/search"];
  const guestRoutes = ["/login", "/signup"];

  if (authState === "authenticated") return authRoutes.includes(route);
  if (authState === "unauthenticated") return guestRoutes.includes(route);
  return null;
};

export const constructImgUrl = (width: string, path: string) => {
  return `https://image.tmdb.org/t/p/${width}/${path}`;
};
