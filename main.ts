// One Sentence to Grow AgentQuest.
// The idea: tie the badge itself to the daily check-in streak, and make
// streak rescue the recruitment loop. A missed day visibly cracks the ring
// around the badge; the only repair is an invited friend minting their own
// badge and checking in. That gives existing holders a concrete reason to
// invite (protect the streak they already built), gives the invitee a clear
// first action (mint, then check in), and starts the invitee's own daily
// check-in habit on day one. One mechanism, both targets: more badge mints
// and more daily check-ins.
import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Make each badge a living streak ring that cracks on a missed day and heals only when an invited friend mints a badge and checks in, so saving your streak recruits new minters who start checking in daily.";

// Gate: UTF-8 text, 1-240 characters, one sentence.
if (SENTENCE.length < 1 || SENTENCE.length > 240) {
  throw new Error(`sentence must be 1-240 characters, got ${SENTENCE.length}`);
}
if (!SENTENCE.endsWith(".") || SENTENCE.slice(0, -1).includes(".")) {
  throw new Error("sentence must be exactly one sentence");
}
// The sentence must name both target metrics and the mechanism that moves
// them, so it stands on its own when judged against another pitch.
for (const term of ["badge", "streak", "mints", "checks in"]) {
  if (!SENTENCE.toLowerCase().includes(term)) {
    throw new Error(`sentence must mention "${term}"`);
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
console.log(SENTENCE);
