// Late Line, Big Laugh — writes one late-for-work excuse to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry I'm late — my GPS rerouted me through a parade, a flash mob, and a goose with a grudge, and the goose is in charge of my timesheet.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
