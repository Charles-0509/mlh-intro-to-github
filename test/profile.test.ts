import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { defaultProfile, formatProfileCard } from "../src/profile.ts";

describe("formatProfileCard", () => {
  it("formats name, GitHub handle, event, and skills cleanly", () => {
    const output = formatProfileCard(defaultProfile);
    assert.match(output, /Charles Smith \(@Charles-0509\)/);
    assert.match(output, /Open Source Week/);
    assert.match(output, /TypeScript, JavaScript/);
  });
});
