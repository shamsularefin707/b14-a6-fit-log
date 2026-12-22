"use client";
import { usePlan } from "./Plan";
import { Plus, Bookmark, Check } from "lucide-react";
export default function Actions({ id }) {
  const { ready, plan, saved, add } = usePlan();
  const planned = plan.includes(id),
    kept = saved.includes(id),
    full = plan.length >= 5;
  return (
    <div className="flex flex-wrap gap-3 mt-7">
      <button
        className="btn"
        disabled={!ready || planned || full}
        onClick={() => add("plan", id)}
      >
        {planned ? <Check /> : <Plus />}
        {planned
          ? "In today's plan"
          : full
            ? "Plan full (5/5)"
            : "Add to today's plan"}
      </button>
      <button
        className="btn outlineBtn"
        disabled={!ready || kept}
        onClick={() => add("saved", id)}
      >
        <Bookmark />
        {kept ? "Saved" : "Save for later"}
      </button>
    </div>
  );
}
