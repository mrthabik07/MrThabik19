"use client";
import { createContext, useContext } from "react";
import type { FilmBus } from "@/lib/bus";

export interface FilmApi { bus: FilmBus; scrollToEnd: () => void }
export const FilmContext = createContext<FilmApi | null>(null);
export const useFilm = () => {
  const c = useContext(FilmContext);
  if (!c) throw new Error("useFilm outside <Film>");
  return c;
};
