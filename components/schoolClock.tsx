"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { nextSchoolMidnight, schoolDay } from "@/utils/schoolDay";

const Day = createContext<string | null>(null);

// Start with the page's render day for hydration. The browser advances the
// shared clock without a network request, even after a suspended tab resumes.
export function SchoolClock({
  initialDay,
  children,
}: {
  initialDay: string;
  children: ReactNode;
}) {
  const [day, setDay] = useState(initialDay);
  useEffect(() => {
    let timer: number;
    function sync() {
      window.clearTimeout(timer);
      const now = new Date();
      setDay(schoolDay(now));
      timer = window.setTimeout(
        sync,
        nextSchoolMidnight(now) - now.getTime() + 100,
      );
    }
    sync();
    window.addEventListener("pageshow", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("pageshow", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);
  return <Day.Provider value={day}>{children}</Day.Provider>;
}

export function useSchoolDay() {
  return useContext(Day) ?? schoolDay();
}

export function useSchoolDate() {
  return new Date(useSchoolDay() + "T12:00:00Z");
}

export function SchoolYear() {
  return useSchoolDay().slice(0, 4);
}
