import { ISO8583_FIELDS } from './iso8583Fields';
import { Iso8583Message, ParsedField, Iso8583FieldDef } from './types';

export const hexToBinary = (hex: string): string => {
  return hex
    .split('')
    .map((char) => parseInt(char, 16).toString(2).padStart(4, '0'))
    .join('');
};

export const getActiveFieldsFromBitmap = (bitmapHex: string): number[] => {
  const bits = hexToBinary(bitmapHex);
  const fields: number[] = [];

  for (let i = 0; i < bits.length; i++) {
    if (bits[i] === '1') {
      // Bits are 1-indexed in ISO 8583
      fields.push(i + 1);
    }
  }

  // NOTE: We’re ignoring secondary bitmaps for v0.1 (bit 1 = secondary indicator)
  return fields;
};

const parseFieldValue = (
  def: Iso8583FieldDef,
  data: string,
  offset: number
): { value: string; newOffset: number } => {
  let value = '';
  let newOffset = offset;

  switch (def.lengthType) {
    case 'fixed': {
      const end = offset + def.length;
      value = data.slice(offset, end);
      newOffset = end;
      break;
    }

    case 'llvar': {
      const lenStr = data.slice(offset, offset + 2);
      const length = parseInt(lenStr, 10);
      const start = offset + 2;
      const end = start + length;
      value = data.slice(start, end);
      newOffset = end;
      break;
    }

    case 'lllvar': {
      const lenStr = data.slice(offset, offset + 3);
      const length = parseInt(lenStr, 10);
      const start = offset + 3;
      const end = start + length;
      value = data.slice(start, end);
      newOffset = end;
      break;
    }
  }

  return { value, newOffset };
};

export const parseIso8583 = (raw: string): Iso8583Message => {
  if (raw.length < 20) {
    throw new Error('Message too short to contain MTI and primary bitmap.');
  }

  const mti = raw.slice(0, 4);
  const bitmapHex = raw.slice(4, 20);
  const bitmapBinary = hexToBinary(bitmapHex);
  const data = raw.slice(20);

  const activeFields = getActiveFieldsFromBitmap(bitmapHex);
  const fields: ParsedField[] = [];

  let offset = 0;

  // Skip bit 1 (secondary bitmap indicator) for v0.1
  for (const fieldNo of activeFields) {
    if (fieldNo === 1) continue;

    const def: Iso8583FieldDef | undefined = ISO8583_FIELDS[fieldNo];
    if (!def) {
      // For unknown/unconfigured fields, you can either:
      // - skip
      // - throw
      // - or log (for now we just skip)
      continue;
    }

    const { value, newOffset } = parseFieldValue(def, data, offset);

    fields.push({
      id: def.id,
      name: def.name,
      value
    });

    offset = newOffset;
  }

  return {
    mti,
    bitmapHex,
    bitmapBinary,
    fields
  };
};
