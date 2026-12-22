"use client";
import Link from "next/link";
import { Dumbbell, Clock, Flame, Check, X, ArrowRight } from "lucide-react";
import { usePlan } from "./Plan";
import { Photo, Stats } from "./Lift";
import { useList } from "./Tools";
import Loading from "../app/loading";
export default function Log({ items, tab }) {
  const state = usePlan();
  const planned = items.filter((x) => state.plan.includes(x.id));
  const list = items.filter((x) => state[tab].includes(x.id));
  const { controls, filtered, noResults } = useList(list);
  const sum = (key) => planned.reduce((total, x) => total + x[key], 0);
  const metrics = [
    ["Exercises", planned.length, Dumbbell],
    ["Minutes", sum("duration"), Clock],
    ["Calories", sum("caloriesBurned"), Flame],
  ];
  if (!state.ready) return <Loading />;
  return (
    <>
      <div className="grid grid-cols-3 gap-2 sm:gap-5 my-8">
        {metrics.map(([label, value, Icon]) => (
          <div className="card p-3 sm:p-6" key={label}>
            <p className="text-muted text-xs sm:text-sm">{label}</p>
            <div className="flex items-center gap-2 mt-2">
              <Icon className="text-lime" />
              <strong className="display text-2xl sm:text-4xl">{value}</strong>
            </div>
          </div>
        ))}
      </div>
      <nav className="flex gap-7 border-b border-line font-semibold">
        {[
          ["plan", "Today's Plan"],
          ["saved", "Saved"],
        ].map(([id, label]) => (
          <Link
            className={
              "pb-3 " +
              (tab === id ? "text-lime border-b-2 border-lime" : "text-muted")
            }
            href={id === "plan" ? "/my-plan" : "/my-plan?tab=saved"}
            key={id}
          >
            {label} ({state[id].length})
          </Link>
        ))}
      </nav>
      {!list.length ? (
        <div className="card text-center py-16 px-4 mt-7">
          <Dumbbell className="mx-auto mb-4 text-lime size-9" />
          <h3>Nothing here yet</h3>
          <p className="text-muted my-4">
            Browse the library and add a lift to get today moving.
          </p>
          <Link href="/" className="btn">
            Go to workouts <ArrowRight />
          </Link>
        </div>
      ) : (
        <>
          {controls}
          {!filtered.length && noResults}
          <div className="space-y-4">
            {filtered.map((lift) => {
              const done = tab === "plan" && state.done.includes(lift.id);
              return (
                <article
                  key={lift.id}
                  className="card flex flex-wrap gap-4 p-4 items-center"
                >
                  <Photo
                    lift={lift}
                    className="size-20 sm:size-28 rounded-lg"
                  />
                  <div className="flex-1 min-w-[155px]">
                    <h3 className={done ? "line-through text-lime" : ""}>
                      {lift.name}
                    </h3>
                    <p className="text-muted text-sm my-2">{lift.equipment}</p>
                    <Stats lift={lift} />
                  </div>
                  <div className="flex flex-wrap items-center gap-2 max-md:w-full">
                    <Link
                      className="btn outlineBtn"
                      href={"/workout/" + lift.id}
                    >
                      View Details
                    </Link>
                    {tab === "plan" && (
                      <button
                        className="btn"
                        aria-pressed={done}
                        onClick={() => state.toggle(lift.id)}
                      >
                        <Check />
                        {done ? "Done · Undo" : "Mark as Done"}
                      </button>
                    )}
                    <button
                      className="p-2 hover:text-red-400"
                      aria-label={"Remove " + lift.name}
                      onClick={() => state.remove(tab, lift.id)}
                    >
                      <X />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </>
      )}
    </>
  );
}
