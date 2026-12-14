import { describe, expect, it } from "vitest";
import { parseEnv } from "./env";

describe("parseEnv", () => {
  it("accepts an empty environment in phase A", () => {
    expect(parseEnv({})).toEqual({ APP_ENV: "local", ENABLE_SIMULATION_ADMIN: false });
  });

  it("parses the simulation flag", () => {
    expect(parseEnv({ ENABLE_SIMULATION_ADMIN: "true" }).ENABLE_SIMULATION_ADMIN).toBe(true);
  });

  it("rejects an unknown APP_ENV", () => {
    expect(() => parseEnv({ APP_ENV: "prod" })).toThrow(/Invalid environment/);
  });
});
