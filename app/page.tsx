import fs from "node:fs";
import path from "node:path";
import HomePage, { type CvLink } from "@/components/HomePage";
import { settings } from "@/lib/projects";
import { BASE_PATH } from "@/lib/site-config";

const publicDir = path.join(process.cwd(), "public");

const cvFiles = fs
  .readdirSync(publicDir)
  .filter((file) => /^cv.*\.pdf$/i.test(file))
  .sort();

const configuredCvs = settings.cvs ?? [];

const availableCvs: CvLink[] = [
  ...configuredCvs
    .filter((entry) => cvFiles.includes(entry.file))
    .map((entry) => ({
      file: entry.file,
      href: `${BASE_PATH}/${entry.file}`,
      label: entry.label
    })),
  ...cvFiles
    .filter((file) => !configuredCvs.some((entry) => entry.file === file))
    .map((file) => ({ file, href: `${BASE_PATH}/${file}`, label: null }))
];

export default function Page() {
  return <HomePage availableCvs={availableCvs} />;
}
