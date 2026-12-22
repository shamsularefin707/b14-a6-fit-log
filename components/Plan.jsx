"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { toast, Toaster } from "sonner";
const Context = createContext(null);
export const usePlan = () => useContext(Context);
const empty = { plan: [], saved: [], done: [] };
const key = "fitlog-v1";
export default function Plan({ children }) {
  const [data, set] = useState(empty);
  const [ready, loaded] = useState(false);
  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(key));
      if (
        stored &&
        Object.keys(empty).every(
          (k) => Array.isArray(stored[k]) && stored[k].every(Number.isInteger),
        )
      )
        set(stored);
    } catch {
      toast.warning("Could not restore your plan.");
    }
    loaded(true);
  }, []);
  function change(patch, message) {
    const next = { ...data, ...patch };
    set(next);
    toast.success(message);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      toast.warning("Changes only last until refresh.");
    }
  }
  function add(type, id) {
    if (data[type].includes(id)) return toast.info("Already added");
    if (type === "plan" && data.plan.length >= 5)
      return toast.warning("Five lifts maximum");
    change(
      { [type]: [...data[type], id] },
      type === "plan" ? "Added to today's plan" : "Saved for later",
    );
  }
  function remove(type, id) {
    const patch = { [type]: data[type].filter((i) => i !== id) };
    if (type === "plan") patch.done = data.done.filter((i) => i !== id);
    change(patch, type === "plan" ? "Removed from plan" : "Removed from saved");
  }
  function toggle(id) {
    const done = data.done.includes(id);
    change(
      { done: done ? data.done.filter((i) => i !== id) : [...data.done, id] },
      done ? "Marked as pending" : "Workout completed!",
    );
  }
  return (
    <Context.Provider value={{ ...data, ready, add, remove, toggle }}>
      {children}
      <Toaster theme="dark" richColors position="bottom-center" />
    </Context.Provider>
  );
}
