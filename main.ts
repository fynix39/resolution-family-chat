// Six minutes past midnight, one stray thumb on a seven-year-old
// beach photo, and the resolution is not just broken — it has
// been added to the family group chat.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const confession =
  "I resolved to stop checking my ex's profile. At 12:06 I liked her 2019 beach photo; her mum has since added me to the family chat and asked about Easter.";

const destination = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(destination, { recursive: true });
const target = join(destination, "entry.txt");
writeFileSync(target, confession + "\n", "utf8");
chmodSync(target, 0o644);
