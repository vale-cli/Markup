// Holds the native styles to the shared core: each has every core rule
// under its name, at its level and with its default, or says why not in
// core.json, which also names a rule raised to error where the processor
// stops on what it finds. A rule of any style also needs a case that fires and one
// that doesn't.
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import YAML from "yaml";

const here = dirname(fileURLToPath(import.meta.url));
const pkg = join(here, "..", "Markup");
const styles = join(pkg, "styles");
const policy = JSON.parse(readFileSync(join(here, "core.json"), "utf8"));

const rule = (style, name) => {
  const file = join(styles, style, `${name}.yml`);
  return existsSync(file) ? YAML.parse(readFileSync(file, "utf8")) : undefined;
};
const names = (style) =>
  readdirSync(join(styles, style)).filter((f) => f.endsWith(".yml")).map((f) => f.slice(0, -4));

// The level a rule ends up with, through the rules it extends.
const level = (style, name) => {
  for (let depth = 0; depth < 10; depth++) {
    const r = rule(style, name);
    if (!r) return undefined;
    if (r.level) return r.level;
    if (!String(r.extends).includes(".")) return "warning";
    [style, name] = String(r.extends).split(".");
  }
};

// What the package's own configuration switches off.
const off = new Set();
for (const line of readFileSync(join(pkg, ".vale.ini"), "utf8").split("\n")) {
  const m = line.match(/^\s*([\w-]+\.[\w-]+)\s*=\s*NO\s*$/);
  if (m) off.add(m[1]);
}

const core = { ...policy.named };
for (const name of names("Markup")) core[name] = level("Markup", name);

const native = readdirSync(styles).filter((s) => s.endsWith("Lint"));
const problems = [];

for (const style of native) {
  for (const [name, want] of Object.entries(core)) {
    const reason = policy.without[style]?.[name];
    if (!rule(style, name)) {
      if (!reason) problems.push(`${style} has no ${name}, and core.json doesn't say why`);
      continue;
    }
    if (reason) problems.push(`${style}.${name} exists, and core.json says it can't`);
    const got = level(style, name);
    if (got !== want && !(`${style}.${name}` in (policy.raised ?? {}))) {
      problems.push(`${style}.${name} is ${got}; the core's is ${want}`);
    }
    const isOff = off.has(`${style}.${name}`);
    const wantOff = policy.off.includes(name) || `${style}.${name}` in policy.switched;
    if (isOff !== wantOff) {
      problems.push(`${style}.${name} is ${isOff ? "off" : "on"} by default; the core's is ${wantOff ? "off" : "on"}`);
    }
  }
}

for (const style of readdirSync(styles).filter((s) => s !== "config")) {
  for (const name of names(style)) {
    const tests = rule(style, name).tests ?? [];
    const fires = tests.some((t) => String(t.want ?? "").trim() !== "");
    const clean = tests.some((t) => String(t.want ?? "").trim() === "");
    if (!fires || !clean) problems.push(`${style}.${name} needs a case that fires and one that doesn't`);
  }
}

for (const p of problems) console.log(`not ok  ${p}`);
console.log(`${problems.length ? "FAIL" : "ok  "} ${native.length} native styles hold to ${Object.keys(core).length} core rules`);
process.exit(problems.length ? 1 : 0);
