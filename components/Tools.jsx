"use client";
import { useState } from "react";
import { Search, ChevronDown } from "lucide-react";
export function useList(items) {
  const [query, search] = useState("");
  const [sort, order] = useState("duration");
  const filtered = items
    .filter((x) =>
      [x.name, ...x.muscleGroups]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
    )
    .sort((a, b) =>
      sort === "duration" ? a.duration - b.duration : b[sort] - a[sort],
    );
  const controls = (
    <div className="flex flex-wrap items-center gap-3 my-6 text-sm">
      <label className="flex items-center gap-2 border border-line rounded-lg px-3 py-2 text-muted max-sm:w-full">
        <Search />
        <input
          className="w-full min-w-0 text-white"
          type="search"
          placeholder="Search workouts or tags"
          value={query}
          onChange={(e) => search(e.target.value)}
        />
      </label>
      <label className="ml-auto flex items-center gap-2 relative text-muted">
        Sort By
        <select
          className="appearance-none bg-panel text-white pl-3 pr-9 py-2 rounded-lg border border-line"
          value={sort}
          onChange={(e) => order(e.target.value)}
        >
          <option value="duration">Duration</option>
          <option value="caloriesBurned">Calories</option>
          <option value="rating">Rating</option>
        </select>
        <ChevronDown className="absolute right-2 pointer-events-none" />
      </label>
    </div>
  );
  return {
    filtered,
    controls,
    noResults: (
      <p>
        No matching workouts.{" "}
        <button className="text-lime" onClick={() => search("")}>
          Clear search
        </button>
      </p>
    ),
  };
}
