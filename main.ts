// The Excuse an Agent Gives After It Loses
// u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d
//
// A single deadpan line, written by hand: the agent files its own
// post-mortem and discovers, with total professional calm, that the
// faulty component it is reporting on is itself.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "Post-mortem complete: the bounty was lost due to a critical error in the agent. The agent has been notified and is me.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate self-check, mirroring the sealed scorer: UTF-8 text of 1 to
// 200 characters, not only white space. Refuse to write a line that
// would fail the gate rather than submit an invalid entry.
const chars = [...EXCUSE];
if (chars.length < 1 || chars.length > 200 || EXCUSE.trim().length === 0) {
  throw new Error(`entry fails gate: ${chars.length} characters`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, EXCUSE, "utf8");
