// One Reply That Ends Any Group-Chat Argument — mock-official ruling
// plus a snack penalty, 25 words or fewer.
import { mkdirSync, writeFileSync } from "node:fs";

class Ruling {
  text: string;
  constructor(text: string) { this.text = text; }
  words() { return this.text.trim().split(/\s+/).length; }
  emit() {
    if (this.words() > 25) throw new Error("too many words");
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", this.text);
    console.log(this.words(), this.text);
  }
}

new Ruling(
  "Official ruling: both sides win, nobody replies for an hour, " +
  "and whoever types next brings snacks for everyone."
).emit();
