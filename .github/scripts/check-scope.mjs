import { execFileSync } from "node:child_process";

function scope(base, head) {
  if (![base, head].every(ref => /^[a-f0-9]{40}$/.test(ref ?? ""))) return "full";

  // Include both sides of a rename, even when a website file moves into docs.
  let paths;
  try {
    paths = execFileSync("git", ["diff", "--no-renames", "--name-only", "-z", base, head, "--"], {
      encoding: "utf8",
    }).split("\0").filter(Boolean);
  } catch {
    return "full";
  }
  const code = paths.filter(path => !/^(?:[^/]+\.md|docs\/.+\.md|\.github\/release\.yml)$/.test(path));
  if (code.length === 0) return "docs";
  if (code.every(path => path.startsWith("mcp/") || path === "tests/mcp.test.ts")) return "mcp";
  return "full";
}

console.log(scope(process.argv[2], process.argv[3]));
