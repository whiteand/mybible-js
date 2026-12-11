import { describe, expect, it } from "vitest";
import { readBibleModule } from "./index.ts";


describe("node entry", () => {
  it("exports the Node API", () => {
    expect(readBibleModule).toBeTypeOf("function");
  });
});
