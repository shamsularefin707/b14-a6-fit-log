import { Clock, Flame, Star } from "lucide-react";
import images from "../lib/workouts.json";
export function Photo({ lift, className }) {
  const local = images.some((x) => x.id === lift.id && x.image === lift.image);
  return (
    <img
      className={"object-cover " + className}
      src={local ? "/" + lift.id + ".jpg" : lift.image}
      alt={lift.name}
    />
  );
}
export function Tags({ lift }) {
  return (
    <div className="flex flex-wrap gap-2">
      {lift.muscleGroups.map((tag) => (
        <span
          className="rounded-full bg-lime/10 text-lime text-[10px] tracking-wider font-bold uppercase px-3 py-1"
          key={tag}
        >
          {tag}
        </span>
      ))}
    </div>
  );
}
export function Stats({ lift }) {
  return (
    <div className="stats">
      <span>
        <Clock />
        {lift.duration} min
      </span>
      <span>
        <Flame />
        {lift.caloriesBurned} kcal
      </span>
      <span>
        <Star />
        {lift.rating}
      </span>
    </div>
  );
}
