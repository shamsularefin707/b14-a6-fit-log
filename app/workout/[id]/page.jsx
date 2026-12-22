import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { workouts } from "../../../lib/api";
import { Tags, Photo } from "../../../components/Lift";
import Actions from "../../../components/Actions";
export default async function Detail({ params }) {
  const { id } = await params;
  if (!/^[1-9]\d{0,6}$/.test(id)) notFound();
  const lift = await workouts(Number(id));
  if (!lift) notFound();
  const specs = {
    equipment: lift.equipment,
    difficulty: lift.difficulty,
    sets: lift.sets,
    reps: lift.reps,
    duration: lift.duration + " min",
    calories: lift.caloriesBurned + " kcal",
    rating: lift.rating,
  };
  return (
    <div className="wrap">
      <Link
        href="/#library"
        className="my-7 inline-flex gap-2 items-center text-muted hover:text-lime"
      >
        <ArrowLeft />
        Back to library
      </Link>
      <div className="grid md:grid-cols-2 gap-8 lg:gap-14 items-start">
        <Photo
          lift={lift}
          className="w-full aspect-[5/6] max-md:aspect-square rounded-2xl"
        />
        <div>
          <Tags lift={lift} />
          <h1 className="my-4 text-4xl lg:text-5xl">{lift.name}</h1>
          <p className="text-muted">{lift.description}</p>
          <dl className="card my-6 divide-y divide-line">
            {Object.entries(specs).map(([key, value]) => (
              <div
                key={key}
                className="flex items-center justify-between px-5 py-2 gap-2"
              >
                <dt className="uppercase text-xs tracking-widest text-muted">
                  {key}
                </dt>
                <dd className="font-semibold text-sm text-right">{value}</dd>
              </div>
            ))}
          </dl>
          <h3>Instructions</h3>
          <ol className="list-decimal pl-5 space-y-3 mt-4 text-sm text-gray-300 marker:text-lime">
            {lift.instructions.map((step) => (
              <li key={step} className="pl-2">
                {step}
              </li>
            ))}
          </ol>
          <Actions id={lift.id} />
        </div>
      </div>
    </div>
  );
}
