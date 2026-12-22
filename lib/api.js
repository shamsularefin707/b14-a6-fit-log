import snapshot from "./workouts.json";
const hosts = ["api.abcz.workers.dev", "api.api-store.workers.dev"];
function valid(x) {
  return (
    Number.isInteger(x?.id) &&
    x.name &&
    Array.isArray(x.muscleGroups) &&
    Array.isArray(x.instructions) &&
    Number.isFinite(x.duration) &&
    Number.isFinite(x.caloriesBurned)
  );
}
async function request(host, id) {
  const response = await fetch(
    "https://" + host + "/api/fitlog" + (id ? "/" + id : ""),
    { cache: "no-store", signal: AbortSignal.timeout(4000) },
  );
  if (!response.ok) throw Error("Workout API unavailable");
  const data = await response.json();
  if (
    id
      ? valid(data) && data.id === id
      : Array.isArray(data) && data.length && data.every(valid)
  )
    return data;
  throw Error("Unexpected workout data");
}
export async function workouts(id) {
  try {
    return await Promise.any(hosts.map((host) => request(host, id)));
  } catch {
    return id ? snapshot.find((x) => x.id === id) : snapshot;
  }
}
