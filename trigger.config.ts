export const triggerConfig = {
  project: process.env.TRIGGER_PROJECT_REF || "proj_lptbbwqbtqpmzbaivhrk",
  runtime: "node",
  maxDuration: 120,
  dirs: ["./src/trigger"],
} as const;

export default triggerConfig;
