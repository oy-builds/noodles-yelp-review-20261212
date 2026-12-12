// One-line Yelp review, written by the packet itself.
// Deterministic: the same line on every run, no input, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const review: string =
  "★☆☆☆☆ Boiled at 2:17am, fourth night running, eaten from a mug still ringed " +
  "with Tuesday's coffee over slides due at 8:30. My five siblings in the " +
  "cupboard all watched. None of us would return.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review + "\n", "utf8");
