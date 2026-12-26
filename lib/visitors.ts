import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const visitorsFile = path.join(process.cwd(), ".data", "visitors.json");
const abacusBase = "https://abacus.jasoncameron.dev";
const abacusPath = "/avibega23-portfolio/visitors";

let writeQueue = Promise.resolve();
let fileStoreAvailable: boolean | null = null;

type VisitorsFile = {
  count: number;
};

function enqueue<T>(task: () => Promise<T>) {
  const run = writeQueue.then(task, task);
  writeQueue = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}

async function readFileCount() {
  try {
    const raw = await readFile(visitorsFile, "utf8");
    const parsed = JSON.parse(raw) as VisitorsFile;
    return Number.isFinite(parsed.count) ? Math.max(0, Math.floor(parsed.count)) : 0;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return 0;
    throw error;
  }
}

async function writeFileCount(count: number) {
  await mkdir(path.dirname(visitorsFile), { recursive: true });
  await writeFile(visitorsFile, `${JSON.stringify({ count })}\n`, "utf8");
}

async function readAbacusCount(increment: boolean) {
  const action = increment ? "hit" : "get";
  const response = await fetch(`${abacusBase}/${action}${abacusPath}`, {
    cache: "no-store",
    signal: AbortSignal.timeout(4000),
  });

  if (!increment && response.status === 404) return 0;
  if (!response.ok) throw new Error("Visitor count unavailable");

  const payload = (await response.json()) as { value?: number };
  if (typeof payload.value !== "number" || !Number.isFinite(payload.value)) {
    throw new Error("Visitor count unavailable");
  }

  return Math.max(0, Math.floor(payload.value));
}

async function canUseFileStore() {
  if (fileStoreAvailable !== null) return fileStoreAvailable;

  try {
    await mkdir(path.dirname(visitorsFile), { recursive: true });
    fileStoreAvailable = true;
  } catch {
    fileStoreAvailable = false;
  }

  return fileStoreAvailable;
}

export async function readVisitorCount() {
  if (await canUseFileStore()) {
    try {
      return await readFileCount();
    } catch {
      fileStoreAvailable = false;
    }
  }

  return readAbacusCount(false);
}

export async function recordVisitor() {
  if (await canUseFileStore()) {
    try {
      return await enqueue(async () => {
        const count = (await readFileCount()) + 1;
        await writeFileCount(count);
        return count;
      });
    } catch {
      fileStoreAvailable = false;
    }
  }

  return readAbacusCount(true);
}
