"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { usePlan } from "./Plan";
import { Bookmark, CalendarDays } from "lucide-react";
export function Logo() {
  return (
    <Link className="display flex gap-2 items-center text-2xl" href="/">
      <img src="/logo.png" alt="" width="28" height="28" />
      FitLog
    </Link>
  );
}
export default function Header() {
  const { plan, saved } = usePlan();
  const mine = usePathname() === "/my-plan";
  return (
    <header className="border-b border-line">
      <div className="wrap flex flex-wrap justify-between items-center gap-y-3 py-5 md:grid md:grid-cols-3">
        <Logo />
        <nav className="flex gap-7 text-sm font-semibold justify-center max-md:order-last max-md:w-full">
          <Link className={!mine ? "text-lime" : "text-muted"} href="/">
            Workout
          </Link>
          <Link className={mine ? "text-lime" : "text-muted"} href="/my-plan">
            My Plan
          </Link>
        </nav>
        <div className="flex gap-2 justify-end text-xs font-bold">
          <Link className="pill bg-lime text-black" href="/my-plan">
            <CalendarDays />
            Plan {plan.length}
          </Link>
          <Link className="pill border border-line" href="/my-plan?tab=saved">
            <Bookmark />
            Saved {saved.length}
          </Link>
        </div>
      </div>
    </header>
  );
}
