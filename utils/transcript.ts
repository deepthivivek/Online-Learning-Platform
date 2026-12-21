import { TranscriptSegment } from '@/types/lms';
import { formatTimecode } from '@/utils/format';

/**
 * Finds the active transcript segment for a given playback time.
 * Keeps the most recently started segment active across small gaps and
 * holds the final segment active when playback reaches or exceeds durationSec.
 */
export function findActiveTranscriptSegment(
  transcript: TranscriptSegment[],
  timeSec: number
): TranscriptSegment | null {
  if (!Array.isArray(transcript) || transcript.length === 0) return null;
  if (!Number.isFinite(timeSec) || timeSec < 0) return transcript[0];

  const exact = transcript.find(
    (seg) => timeSec >= seg.startSec && timeSec < seg.endSec
  );
  if (exact) return exact;

  const last = transcript[transcript.length - 1];
  if (timeSec >= last.startSec) return last;

  let latestStarted: TranscriptSegment | null = null;
  for (const seg of transcript) {
    if (seg.startSec <= timeSec) {
      latestStarted = seg;
    } else {
      break;
    }
  }
  return latestStarted ?? transcript[0];
}

export function filterTranscriptSegments(
  transcript: TranscriptSegment[],
  query: string
): TranscriptSegment[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return transcript;
  return transcript.filter(
    (seg) =>
      seg.text.toLowerCase().includes(normalized) ||
      formatTimecode(seg.startSec).includes(normalized)
  );
}

export function formatVttTimestamp(totalSeconds: number): string {
  const safe = Number.isFinite(totalSeconds) && totalSeconds > 0 ? totalSeconds : 0;
  const totalMs = Math.floor(safe * 1000);
  const hours = Math.floor(totalMs / 3_600_000);
  const mins = Math.floor((totalMs % 3_600_000) / 60_000);
  const secs = Math.floor((totalMs % 60_000) / 1000);
  const ms = totalMs % 1000;
  return `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${String(ms).padStart(3, '0')}`;
}

export function formatTranscriptPlainText(
  lessonTitle: string,
  transcript: TranscriptSegment[]
): string {
  const header = `${lessonTitle}\n${'='.repeat(Math.min(60, Math.max(12, lessonTitle.length)))}\n`;
  const body = transcript
    .map((seg) => `[${formatTimecode(seg.startSec)}] ${seg.text}`)
    .join('\n');
  return `${header}\n${body}\n`;
}

export function formatTranscriptWebVtt(transcript: TranscriptSegment[]): string {
  const cues = transcript
    .map(
      (seg, idx) =>
        `${idx + 1}\n${formatVttTimestamp(seg.startSec)} --> ${formatVttTimestamp(
          Math.max(seg.endSec, seg.startSec + 1)
        )}\n${seg.text}`
    )
    .join('\n\n');
  return `WEBVTT\n\n${cues}\n`;
}

export function slugifyFilename(value: string): string {
  const cleaned = value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
  return cleaned || 'lesson-transcript';
}

export async function copyTextSafely(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to textarea fallback when clipboard API is blocked in iframes
    }
  }
  if (typeof document === 'undefined') return false;
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function downloadTextFile(filename: string, content: string, mimeType: string): void {
  if (typeof document === 'undefined' || typeof URL === 'undefined') return;
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.rel = 'noopener';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
