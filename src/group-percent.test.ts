import { test } from 'vitest';
import assert from 'node:assert/strict';
import { ImageExport } from './image-export';
import type { ReportRow } from './report-columns';
import type { DayConfig } from './types';

const day: DayConfig = { n: 1, type: 'main', hardLevels: 3, specialMission: true };

const row = (dayScore: number | null, status = 'active') =>
  ({ status, dayScore, dayMax: dayScore == null ? null : 11, record: null, participant: {} }) as unknown as ReportRow;

test('درصد گروه: همه کامل یعنی ۱۰۰٪، بدون سقف دونیت', () => {
  assert.equal(ImageExport.getGroupSummary([row(11), row(11)], day).avgPercent, 100);
});

test('درصد گروه: امتیاز گروه از سقف کامل همهٔ اعضای فعال', () => {
  const rows = [row(11), row(6), row(null), row(11, 'frozen'), row(11, 'left')];
  assert.equal(ImageExport.getGroupSummary(rows, day).avgPercent, 52); // ۱۷ از ۳۳
});

test('درصد گروه: روز بدون امتیاز مقدار ندارد', () => {
  const review: DayConfig = { n: 22, type: 'review', hardLevels: 0, specialMission: false };
  assert.equal(ImageExport.getGroupSummary([row(0)], review).avgPercent, null);
});
