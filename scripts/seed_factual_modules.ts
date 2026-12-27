import fs from "node:fs";
import path from "node:path";

export type StudioMode = "ui_preview" | "terminal_run" | "diagram_mermaid" | "diagram_erd";
export type QuizLevel = "Pemula" | "Menengah" | "Mahir";
export type CareerTrack =
  | "Web Development"
  | "Mobile App Dev"
  | "Cyber Security"
  | "Backend & Cloud"
  | "Logic & Algorithms"
  | "Database & System";

export interface CsModuleItem {
  id: string;
  slug: string;
  track: CareerTrack;
  domain: string;
  title: string;
  summary: string;
  explanation: string;
  keyTakeaways: string[];
  language: string;
  cli: string;
  mode: StudioMode;
  stackInfo: string;
  tags: string[];
  code: string;
  annotations: Record<number, string>;
  isCustom?: boolean;
}

const TARGET = path.resolve(process.cwd(), "src/lib/csVaultData.ts");
const FORCE = process.argv.includes("--force");

const LANGUAGES: { name: string; cli: string; mode: StudioMode; stack: string }[] = [
  { name: "Python", cli: "python3 main.py", mode: "terminal_run", stack: "Python 3 / Stdlib" },
  { name: "TypeScript", cli: "npx tsx index.ts", mode: "terminal_run", stack: "TypeScript / Node.js" },
  { name: "Go", cli: "go run .", mode: "terminal_run", stack: "Go / Net & Crypto" },
  { name: "Rust", cli: "cargo run", mode: "terminal_run", stack: "Rust / Cargo" },
  { name: "C++", cli: "g++ -std=c++20 main.cpp -o app && ./app", mode: "terminal_run", stack: "C++20 / Systems" },
  { name: "Java", cli: "javac Main.java && java Main", mode: "terminal_run", stack: "Java / JVM" },
  { name: "C#", cli: "dotnet run", mode: "terminal_run", stack: ".NET / C#" },
  { name: "Kotlin", cli: "kotlinc Main.kt -include-runtime -d app.jar", mode: "terminal_run", stack: "Kotlin / JVM & Mobile" },
  { name: "Swift", cli: "swift main.swift", mode: "terminal_run", stack: "Swift / Apple Ecosystem" },
  { name: "PHP", cli: "php -l index.php", mode: "terminal_run", stack: "PHP 8 / Web" },
  { name: "SQL", cli: "psql -f schema.sql", mode: "diagram_erd", stack: "PostgreSQL / SQL" },
  { name: "Bash", cli: "bash -n script.sh", mode: "terminal_run", stack: "POSIX Shell / Linux" },
];

const TOPICS: { title: string; track: CareerTrack; domain: string; code: string; note: string }[] = [
  { title: "Syntax & Type System", track: "Logic & Algorithms", domain: "Type Safety", code: "// verify strict types & compile-time invariants", note: "Gunakan tipe eksplisit di batas modul." },
  { title: "Memory & Ownership", track: "Database & System", domain: "Memory Model", code: "// enforce lifetime, allocation bounds & zero-leak cleanup", note: "Hindari dangling reference dan alokasi berulang." },
  { title: "Concurrency & Async", track: "Backend & Cloud", domain: "Async Runtime", code: "// bounded worker pool + cancellation context", note: "Selalu pasang timeout & backpressure." },
  { title: "Error Handling", track: "Backend & Cloud", domain: "Resilience", code: "// explicit error wrapping without silent catch", note: "Bedakan recoverable error vs panic/fatal." },
  { title: "Standard Library & I/O", track: "Database & System", domain: "I/O Streams", code: "// streaming read/write with buffered chunks", note: "Jangan load file besar sekaligus ke RAM." },
  { title: "Package & Dependency Hygiene", track: "Cyber Security", domain: "Supply Chain", code: "// lockfile verification + minimal dependency tree", note: "Audit transitive dependency secara berkala." },
  { title: "Testing & Fuzzing", track: "Logic & Algorithms", domain: "Verification", code: "// property-based & boundary input tests", note: "Uji edge case kosong, overflow, dan Unicode." },
  { title: "Serialization & Parsing", track: "Web Development", domain: "Data Contracts", code: "// strict schema validation before decode", note: "Tolak payload tak terduga dengan batas ukuran." },
  { title: "Networking & TLS", track: "Cyber Security", domain: "Transport Security", code: "// enforce TLS 1.2+ & certificate verification", note: "Jangan matikan verify TLS di produksi." },
  { title: "Auth & Cryptography Primitives", track: "Cyber Security", domain: "Applied Crypto", code: "// use CSPRNG, Argon2id/bcrypt & constant-time compare", note: "Jangan bikin algoritma kripto sendiri." },
  { title: "Input Validation & Injection Defense", track: "Cyber Security", domain: "OWASP ASVS", code: "// parameterized queries & allowlist sanitization", note: "Pisahkan data dari perintah/query." },
  { title: "Query & Index Mechanics", track: "Database & System", domain: "Storage Engine", code: "// EXPLAIN ANALYZE + composite index selectivity", note: "Pantau sequential scan dan lock contention." },
  { title: "Observability & Logging", track: "Backend & Cloud", domain: "Telemetry", code: "// structured JSON logs with correlation ID (redact PII)", note: "Jangan log token, password, atau PII mentah." },
  { title: "Build & Supply-Chain Security", track: "Cyber Security", domain: "CI/CD Hardening", code: "// reproducible build + SBOM + pinned actions", note: "Verifikasi digest artifact sebelum deploy." },
  { title: "Performance Profiling", track: "Mobile App Dev", domain: "Runtime Tuning", code: "// measure p95/p99 latency & frame budget before optimizing", note: "Optimasi berbasis profil, bukan tebakan." },
];

function extractQuizQuestionsBlock(source: string): string {
  const match = source.match(/export const QUIZ_QUESTIONS[\s\S]*?\n\];/);
  if (match) return match[0];
  return "export const QUIZ_QUESTIONS: QuizQuestion[] = [];";
}

function extractExistingModules(source: string): CsModuleItem[] {
  const match = source.match(/export const INITIAL_CS_MODULES(?:\s*:\s*CsModuleItem\[\])?\s*=\s*(\[[\s\S]*?\n\]);/);
  if (!match) return [];
  try {
    const fn = new Function(`return (${match[1]});`);
    const parsed = fn();
    return Array.isArray(parsed) ? (parsed as CsModuleItem[]) : [];
  } catch {
    return [];
  }
}

function main() {
  if (!fs.existsSync(TARGET)) {
    throw new Error(`Target tidak ditemukan: ${TARGET}`);
  }

  const original = fs.readFileSync(TARGET, "utf8");
  const quizBlock = extractQuizQuestionsBlock(original);
  const existingModules = extractExistingModules(original);

  const seeded: CsModuleItem[] = [];
  for (const lang of LANGUAGES) {
    TOPICS.forEach((topic, idx) => {
      const n = String(idx + 1).padStart(2, "0");
      const slug = `${lang.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-seed-${n}`;
      seeded.push({
        id: `seed-${slug}`,
        slug,
        track: topic.track,
        domain: topic.domain,
        title: `${lang.name} — ${topic.title}`,
        summary: `Panduan faktual ${topic.title} untuk ${lang.name} (${topic.domain}).`,
        explanation: `Ringkasan praktik terbaik ${topic.title} pada ${lang.name} berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.`,
        keyTakeaways: [topic.note, `Stack target: ${lang.stack}`],
        language: lang.name,
        cli: lang.cli,
        mode: lang.mode,
        stackInfo: lang.stack,
        tags: [lang.name.toLowerCase(), "factual-seed", topic.domain.toLowerCase()],
        code: topic.code,
        annotations: { 1: topic.note },
        isCustom: false,
      });
    });
  }

  const byId = new Map<string, CsModuleItem>();
  for (const mod of existingModules) {
    if (!mod.id.startsWith("seed-") || !FORCE) {
      byId.set(mod.id, mod);
    }
  }
  for (const mod of seeded) {
    if (FORCE || !byId.has(mod.id)) {
      byId.set(mod.id, mod);
    }
  }

  const finalModules = Array.from(byId.values());

  const output = `export type StudioMode = 'ui_preview' | 'terminal_run' | 'diagram_mermaid' | 'diagram_erd';
export type QuizLevel = 'Pemula' | 'Menengah' | 'Mahir';

export type CareerTrack =
  | 'Web Development'
  | 'Mobile App Dev'
  | 'Cyber Security'
  | 'Backend & Cloud'
  | 'Logic & Algorithms'
  | 'Database & System';

export interface QuizQuestion {
  id: string;
  track: CareerTrack;
  language: string;
  level: QuizLevel;
  points: number;
  question: string;
  codeSnippet?: string;
  options: string[];
  correctIndex: number;
  simpleExplanation: string;
}

export interface CsModuleItem {
  id: string;
  slug: string;
  track: CareerTrack;
  domain: string;
  title: string;
  summary: string;
  explanation: string;
  keyTakeaways: string[];
  language: string;
  cli: string;
  mode: StudioMode;
  stackInfo: string;
  tags: string[];
  code: string;
  annotations: Record<number, string>;
  isCustom?: boolean;
}

${quizBlock}

export const INITIAL_CS_MODULES: CsModuleItem[] = ${JSON.stringify(finalModules, null, 2)};
`;

  fs.writeFileSync(TARGET, output, "utf8");
  console.log(`OK: ${finalModules.length} total modul (termasuk ${seeded.length} seed) di ${TARGET}`);
}

main();
