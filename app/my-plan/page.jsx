import { workouts } from "../../lib/api";
import Log from "../../components/Log";
export default async function MyPlan({ searchParams }) {
  const tab = (await searchParams).tab === "saved" ? "saved" : "plan";
  return (
    <div className="wrap pt-12">
      <h1>My Plan</h1>
      <p className="text-muted mt-3">
        Cap of five lifts for today. Finish them, then load more.
      </p>
      <Log items={await workouts()} tab={tab} key={tab} />
    </div>
  );
}
