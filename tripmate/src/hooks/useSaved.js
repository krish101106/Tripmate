import { createContext, useContext } from "react";
export const Saved = createContext(null);
export const useSaved = () => useContext(Saved);
