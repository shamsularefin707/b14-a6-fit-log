"use client";
import { useList } from "./Tools";
import Link from "next/link";
import { Photo, Tags, Stats } from "./Lift";
export default function Library({ items }) {
  const { controls, filtered, noResults } = useList(items);
  return (
    <>
      {controls}
      {!filtered.length && noResults}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((lift) => (
          <Link
            key={lift.id}
            href={"/workout/" + lift.id}
            className="card hover:border-lime hover:-translate-y-1"
          >
            <Photo
              lift={lift}
              className="w-full aspect-[16/9] object-[50%_35%]"
            />
            <div className="p-5">
              <Tags lift={lift} />
              <h3 className="mt-3">{lift.name}</h3>
              <p className="text-muted my-2 text-sm">{lift.equipment}</p>
              <div className="mt-4 pt-4 border-t border-line">
                <Stats lift={lift} />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
