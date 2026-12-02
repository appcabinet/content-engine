#!/usr/bin/env node
// Scans /broll for video clips, probes each with ffprobe, grabs three stills,
// and writes /broll/catalog.json. Descriptions and tags are left for Claude to
// fill in from the stills; entries whose file hasn't changed keep theirs.
//
// Usage: node .claude/skills/broll/scripts/index.mjs [broll-dir]

import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join, relative, sep } from "node:path";

const ROOT = process.argv[2] ?? join(process.cwd(), "broll");
const CATALOG = join(ROOT, "catalog.json");
const THUMBS = join(ROOT, ".thumbs");
const VIDEO = /\.(mp4|mov|m4v|mkv|webm|mxf|avi)$/i;

if (!existsSync(ROOT)) {
  console.error(`✗ ${ROOT} does not exist`);
  process.exit(1);
}

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    if (e.name.startsWith(".")) return [];
    const p = join(dir, e.name);
    return e.isDirectory() ? walk(p) : VIDEO.test(e.name) ? [p] : [];
  });
}

function probe(file) {
  const out = execFileSync("ffprobe", [
    "-v", "error", "-print_format", "json", "-show_format", "-show_streams", file,
  ]);
  const { format, streams } = JSON.parse(out);
  const v = streams.find((s) => s.codec_type === "video") ?? {};
  const [num, den] = (v.avg_frame_rate ?? "0/1").split("/").map(Number);
  return {
    duration: Math.round(Number(format.duration ?? 0) * 100) / 100,
    width: v.width ?? null,
    height: v.height ?? null,
    fps: den ? Math.round((num / den) * 100) / 100 : null,
    codec: v.codec_name ?? null,
    audio: streams.some((s) => s.codec_type === "audio"),
  };
}

function stills(file, id, duration) {
  const dir = join(THUMBS, id);
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  return [0.1, 0.5, 0.9].map((t, i) => {
    const out = join(dir, `${i + 1}.jpg`);
    execFileSync("ffmpeg", [
      "-v", "error", "-y", "-ss", String(duration * t), "-i", file,
      "-frames:v", "1", "-vf", "scale=640:-2", "-q:v", "4", out,
    ]);
    return relative(ROOT, out);
  });
}

const previous = existsSync(CATALOG) ? JSON.parse(readFileSync(CATALOG, "utf8")) : { clips: [] };
const byPath = new Map(previous.clips.map((c) => [c.path, c]));

let added = 0, updated = 0, kept = 0;
const clips = walk(ROOT).sort().map((file) => {
  const path = relative(ROOT, file);
  const { size, mtimeMs } = statSync(file);
  const old = byPath.get(path);
  if (old && old.size === size && old.mtime === Math.round(mtimeMs)) {
    kept++;
    return old;
  }
  old ? updated++ : added++;
  const id = path.replace(/\.[^.]+$/, "").replaceAll(sep, "__");
  const meta = probe(file);
  return {
    id,
    path,
    category: path.includes(sep) ? path.split(sep)[0] : null,
    ...meta,
    orientation: meta.width && meta.height ? (meta.width >= meta.height ? "landscape" : "portrait") : null,
    size,
    mtime: Math.round(mtimeMs),
    stills: stills(file, id, meta.duration),
    // Filled in by Claude from the stills (see SKILL.md).
    description: old?.description ?? null,
    tags: old?.tags ?? [],
    shot: old?.shot ?? null,
    mood: old?.mood ?? null,
    credit: old?.credit ?? null,
  };
});

const removed = previous.clips.filter((c) => !clips.some((n) => n.path === c.path));
for (const c of removed) rmSync(join(THUMBS, c.id), { recursive: true, force: true });

writeFileSync(CATALOG, JSON.stringify({ updated: new Date().toISOString(), clips }, null, 2) + "\n");

const pending = clips.filter((c) => !c.description).map((c) => c.id);
console.log(JSON.stringify({ total: clips.length, added, updated, kept, removed: removed.length, needsDescription: pending }, null, 2));
