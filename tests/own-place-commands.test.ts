import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { ownPlaceCommandsOf, PROJECT_SETTINGS_PATH, settingsOf } from "../src/shared/projectFiles";

// docs/testing.md, "A local heavy run's place": an app build from before ownPlaceCommands reads a settings file naming
// it as faulty, so this repository's settings file lists none and every other setting in it still applies.
it("sets no ownPlaceCommands list in its settings file, so every setting in it applies", () => {
  const text = readFileSync(new URL(`../${PROJECT_SETTINGS_PATH}`, import.meta.url), "utf8");

  expect(ownPlaceCommandsOf(text)).toEqual([]);
  expect(settingsOf({ text })).toEqual({ settings: {} });
});
