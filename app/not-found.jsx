import Link from "next/link";
export default function Missing() {
  return (
    <div className="py-32 text-center">
      <h1 className="text-lime">404</h1>
      <h2 className="my-6">Page not found</h2>
      <Link className="btn" href="/">
        Go to workouts
      </Link>
    </div>
  );
}
