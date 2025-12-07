#!/usr/bin/env node
import { parseIso8583 } from './parser';

// Example message: MTI + Bitmap + Data
// This is a simplified auth request with fields:
// 2 (PAN, LLVAR), 3, 4, 7, 11, 22, 41, 49

const SAMPLE_MESSAGE =
  '0100' +
  '7220040000808000' + // primary bitmap
  '16' + '4761739001010119' + // DE2: LLVAR length(16) + PAN
  '003000' + // DE3
  '000000004219' + // DE4: 42.19
  '0712173030' + // DE7
  '123456' + // DE11
  '012' + // DE22
  'TERMID01' + // DE41
  '840'; // DE49: USD

const raw = process.argv[2] ?? SAMPLE_MESSAGE;

try {
  const parsed = parseIso8583(raw);
  console.log('Raw message:', raw);
  console.log('\nParsed message:\n');
  console.log(JSON.stringify(parsed, null, 2));
} catch (err) {
  console.error('Failed to parse ISO8583 message:', err);
  process.exit(1);
}
