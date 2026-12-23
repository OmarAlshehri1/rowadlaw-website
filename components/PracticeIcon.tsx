import type { practices } from "@/lib/content";

type PracticeId = typeof practices[number]["id"];

const paths: Record<PracticeId, string> = {
  litigation: "M24 7v33M14 41h20M7 14h34M13 14 5 30h16L13 14Zm22 0-8 16h16l-8-16ZM5 30q8 10 16 0m6 0q8 10 16 0",
  companies: "M7 42V13l17-7v36M24 18h17v24M4 42h40M13 18h5m-5 7h5m-5 7h5m13-7h5m-5 7h5",
  arbitration: "M5 20l10-9 9 5 9-5 10 9-8 13-11 8-11-8L5 20Zm10-9 9 5-8 8 5 4 9-7 10 9M13 33l5-5m4 10 5-5m3 3 5-5",
  contracts: "M11 5h19l8 8v30H11V5Zm19 0v9h8M17 20h15m-15 6h15m-15 9 4 3 8-8",
  "real-estate": "M5 22 24 6l19 16M10 19v23h28V19M19 42V28h10v14M14 23h5m10 0h5",
  family: "M24 8a5 5 0 1 0 0 10 5 5 0 0 0 0-10ZM10 20a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm28 0a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM15 42V30a9 9 0 0 1 18 0v12M3 42v-5a7 7 0 0 1 12-5m30 10v-5a7 7 0 0 0-12-5",
  tax: "M9 5h30v38H9V5Zm7 7h16M16 20h4m8 0h4M16 28h4m8 0h4M16 36h4m8 0h4",
  finance: "M4 16 24 5l20 11H4Zm4 5v15m10-15v15m12-15v15m10-15v15M5 38h38M3 43h42",
  ip: "M24 5 41 12v13c0 9-9 15-17 19-8-4-17-10-17-19V12l17-7Zm0 10a7 7 0 0 0-4 13v4h8v-4a7 7 0 0 0-4-13Zm-4 21h8",
  employment: "M5 16h38v26H5V16Zm11 0V8h16v8M5 25q19 10 38 0M21 28h6v7h-6v-7Z",
  government: "M7 43h34M12 43V18h24v25M24 5 8 14h32L24 5Zm-6 19h12m-12 7h12m-9 12v-6h6v6",
  debt: "M7 9h24v32H7V9Zm6 8h12m-12 7h9m-9 7h8M32 21a11 11 0 1 1 0 22m0-16 5 5-5 5m5-5H24",
};

export default function PracticeIcon({id}: {id: PracticeId}) {
  return <svg className="practice-card-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[id]}/></svg>;
}
