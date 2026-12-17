"use client";

import {
  createContext,
  useContext,
  useRef,
  useState,
  type Dispatch,
  type ReactNode,
  type RefObject,
  type SetStateAction,
} from "react";
import { quickActions, services, type ExplorerItem } from "@/constants/services";

const allItems = [...services, ...quickActions];

export function getVisibleItems(query: string): ExplorerItem[] {
  const search = query.trim().toLocaleLowerCase("id");
  return allItems.filter((item) =>
    `${item.title} ${item.description}`.toLocaleLowerCase("id").includes(search),
  );
}

interface ServicesContextValue {
  activeId: string;
  setActiveId: Dispatch<SetStateAction<string>>;
  query: string;
  setQuery: Dispatch<SetStateAction<string>>;
  explorerRef: RefObject<HTMLDivElement | null>;
  selectService: (serviceId: string) => void;
}

const ServicesContext = createContext<ServicesContextValue | null>(null);

interface ServicesProviderProps {
  children: ReactNode;
}

export function ServicesProvider({ children }: ServicesProviderProps) {
  const [activeId, setActiveId] = useState(services[0].id);
  const [query, setQuery] = useState("");
  const explorerRef = useRef<HTMLDivElement>(null);

  function selectService(serviceId: string) {
    if (!getVisibleItems(query).some((item) => item.id === serviceId)) {
      setQuery("");
    }
    setActiveId(serviceId);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    explorerRef.current?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
  }

  return (
    <ServicesContext.Provider value={{ activeId, setActiveId, query, setQuery, explorerRef, selectService }}>
      {children}
    </ServicesContext.Provider>
  );
}

export function useOptionalServices() {
  return useContext(ServicesContext);
}

export function useServices() {
  const context = useOptionalServices();
  if (!context) {
    throw new Error("useServices harus digunakan di dalam ServicesProvider");
  }
  return context;
}
