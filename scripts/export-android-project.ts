import fs from 'node:fs';
import path from 'node:path';
import { CORE_KOTLIN_FILES } from '../src/android-source/coreKotlin.ts';
import { FEATURES_PART_1_FILES } from '../src/android-source/featuresPart1.ts';
import { FEATURES_PART_2_FILES } from '../src/android-source/featuresPart2.ts';
import { GRADLE_AND_MANIFEST_FILES } from '../src/android-source/gradleAndManifest.ts';

const outDir = path.resolve(process.cwd(), process.argv[2] || 'android-build');

const files = [
  ...GRADLE_AND_MANIFEST_FILES,
  ...CORE_KOTLIN_FILES,
  ...FEATURES_PART_1_FILES,
  ...FEATURES_PART_2_FILES,
];

fs.rmSync(outDir, { recursive: true, force: true });

for (const file of files) {
  const fullPath = path.join(outDir, file.path);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, file.content, 'utf8');
}

console.log(`Generated ${files.length} Android Studio project files into ${outDir}`);
