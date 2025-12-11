// src/context/BookingProvider.tsx
import React, { createContext, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export type Booking = {
  id: string; // uuid or timestamp
  doctor: {
    id?: string;
    name?: string;
    specialty?: string;
    hospital?: string;
    rating?: number;
    hourly?: string | number;
  };
  dateLabel: string;
  schedule: string;
  message?: string;
  paid?: boolean;
  createdAt: string;
};

type BookingContextValue = {
  bookings: Booking[];
  loading: boolean;
  addBooking: (b: Omit<Booking, "id" | "createdAt">) => Promise<Booking>;
  removeBooking: (id: string) => Promise<void>;
  clearAll: () => Promise<void>;
};

const STORAGE_KEY = "APP_BOOKINGS_V1";
const BookingContext = createContext<BookingContextValue | undefined>(undefined);

export const BookingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) setBookings(JSON.parse(raw));
      } catch (e) {
        console.warn("Failed to load bookings", e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const persist = async (list: Booking[]) => {
    setBookings(list);
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (e) {
      console.warn("Failed to persist bookings", e);
    }
  };

  const addBooking = async (b: Omit<Booking, "id" | "createdAt">) => {
    const newBooking: Booking = {
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      ...b,
    };
    const next = [newBooking, ...bookings];
    await persist(next);
    return newBooking;
  };

  const removeBooking = async (id: string) => {
    const next = bookings.filter((x) => x.id !== id);
    await persist(next);
  };

  const clearAll = async () => {
    await persist([]);
  };

  return (
    <BookingContext.Provider value={{ bookings, loading, addBooking, removeBooking, clearAll }}>
      {children}
    </BookingContext.Provider>
  );
};

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used inside BookingProvider");
  return ctx;
}
