import React, { useMemo, useState } from 'react';
import { Check, Copy, Download, FileCode2, Search } from 'lucide-react';
import {
  ALL_ANDROID_PROJECT_FILES,
  downloadAndroidProjectZip,
} from '../../android-source/docsAndExport';
import { AndroidProjectFile } from '../../android-source/gradleAndManifest';
import { ActionButton, CapabilityNote, PanelTitle, SurfacePanel } from '../ui/Primitives';

export function AndroidSourceModule({ notify }: { notify: (msg: string) => void }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | AndroidProjectFile['category']>('All');
  const [selectedPath, setSelectedPath] = useState(ALL_ANDROID_PROJECT_FILES[0].path);
  const [copied, setCopied] = useState(false);
  const [exporting, setExporting] = useState(false);

  const categories: ('All' | AndroidProjectFile['category'])[] = [
    'All',
    'Gradle',
    'Manifest & Res',
    'Core Kotlin',
    'Features 1–12',
    'Features 13–25',
    'Docs',
  ];

  const filteredFiles = useMemo(
    () =>
      ALL_ANDROID_PROJECT_FILES.filter((f) => {
        const matchCat = category === 'All' || f.category === category;
        const matchQuery =
          f.path.toLowerCase().includes(query.toLowerCase()) ||
          f.content.toLowerCase().includes(query.toLowerCase());
        return matchCat && matchQuery;
      }),
    [category, query],
  );

  const activeFile =
    filteredFiles.find((f) => f.path === selectedPath) ||
    filteredFiles[0] ||
    ALL_ANDROID_PROJECT_FILES[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeFile.content);
      setCopied(true);
      notify(`Copied ${activeFile.path}`);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      notify('Copy blocked by browser context');
    }
  };

  const handleDownload = async () => {
    setExporting(true);
    try {
      await downloadAndroidProjectZip();
      notify('Downloaded ColorOS17-Inspired-Alpha24-AndroidProject.zip');
    } finally {
      setExporting(false);
    }
  };

  const lineCount = activeFile.content.split('\n').length;

  return (
    <div className="space-y-6">
      <SurfacePanel>
        <PanelTitle
          title="Native Android Studio Project Explorer"
          description={`${ALL_ANDROID_PROJECT_FILES.length} source, Gradle, resource, and documentation files ready for Android Studio Ladybug+ (JDK 17).`}
          action={
            <ActionButton variant="primary" disabled={exporting} onClick={handleDownload}>
              <Download className="h-3.5 w-3.5" />
              {exporting ? 'Packaging...' : 'Download .zip'}
            </ActionButton>
          }
        />

        <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter files or Kotlin symbols..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`whitespace-nowrap shrink-0 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  category === cat
                    ? 'coloros-accent-bg text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[290px_minmax(0,1fr)]">
          {/* File list */}
          <div className="max-h-[540px] overflow-y-auto thin-scroll rounded-xl border border-slate-200 bg-slate-50/70 p-2 dark:border-slate-800 dark:bg-slate-950/60">
            {filteredFiles.length === 0 ? (
              <p className="p-4 text-center text-xs text-slate-500">No matching files.</p>
            ) : (
              <div className="space-y-1">
                {filteredFiles.map((file) => {
                  const selected = file.path === activeFile.path;
                  const shortName = file.path.split('/').pop() || file.path;
                  const dirHint = file.path.includes('/')
                    ? file.path.slice(0, file.path.lastIndexOf('/'))
                    : 'root';
                  return (
                    <button
                      key={file.path}
                      type="button"
                      onClick={() => setSelectedPath(file.path)}
                      className={`flex w-full items-start gap-2 rounded-lg px-2.5 py-2 text-left transition-colors ${
                        selected
                          ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-white'
                          : 'text-slate-600 hover:bg-white/70 dark:text-slate-400 dark:hover:bg-slate-800/40'
                      }`}
                    >
                      <FileCode2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                      <div className="min-w-0">
                        <div className="truncate font-mono text-[11px] font-medium">
                          {shortName}
                        </div>
                        <div className="truncate text-[10px] text-slate-400">{dirHint}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Code Viewer */}
          <div className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-slate-200 bg-slate-950 text-slate-100 dark:border-slate-800">
            <div className="flex items-center justify-between gap-3 border-b border-slate-800 bg-slate-900 px-4 py-2.5">
              <div className="min-w-0">
                <div className="truncate font-mono text-xs text-slate-100">{activeFile.path}</div>
                <div className="text-[11px] text-slate-400 tabular-nums">
                  {activeFile.category} · {lineCount} lines · {activeFile.language}
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-100 hover:bg-slate-700"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
            <pre className="max-h-[490px] overflow-auto thin-scroll p-4 font-mono text-xs leading-relaxed text-slate-200">
              <code>{activeFile.content}</code>
            </pre>
          </div>
        </div>
      </SurfacePanel>

      <CapabilityNote
        title="Compiling APK & AAB locally"
        detail="Because Gradle, javac, and the Android SDK are not installed in this cloud web container, this project has not been compiled into an APK/AAB here. Download the ZIP, open it in Android Studio with JDK 17, and run ./gradlew assembleDebug or ./gradlew bundleRelease."
      />
    </div>
  );
}
