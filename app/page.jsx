import { ArrowDown } from "lucide-react";
import { Suspense } from "react";
import Loading from "./loading";
import { workouts } from "../lib/api";
import Library from "../components/Library";
async function Results() {
  return <Library items={await workouts()} />;
}
export default function Home() {
  return (
    <>
      <section className="border-b border-line bg-[#101112]">
        <div className="wrap flex flex-col sm:flex-row items-center justify-between gap-6 py-10 md:py-14">
          <div>
            <div className="text-lime font-bold text-xs tracking-[.22em] mb-5">
              WORKOUT LIBRARY
            </div>
            <h1>
              Train with intent.
              <br />
              Log every set<span className="text-lime">.</span>
            </h1>
            <p className="max-w-lg my-6 text-muted">
              FitLog is a dark, no-nonsense gym companion: pick a lift, lock it
              into today's plan, and watch the week's work add up.
            </p>
            <a href="#library" className="btn">
              BROWSE WORKOUTS <ArrowDown />
            </a>
          </div>
          <img
            className="w-56 sm:w-[33%] max-w-[360px]"
            src="/banner.png"
            alt="Anatomy illustration of a preacher curl"
          />
        </div>
      </section>
      <section className="wrap pt-12" id="library">
        <h2>The Library</h2>
        <p className="text-muted mt-2">
          Twelve lifts covering every major muscle group.
        </p>
        <Suspense fallback={<Loading />}>
          <Results />
        </Suspense>
      </section>
    </>
  );
}
