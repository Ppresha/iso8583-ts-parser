export type FieldLengthType = 'fixed' | 'llvar' | 'lllvar';

export interface Iso8583FieldDef {
  id: number;
  name: string;
  format: 'n' | 'ans'; // numeric, alphanumeric + special (simplified)
  length: number;      // max length for variable, exact length for fixed
  lengthType: FieldLengthType;
}

export interface ParsedField {
  id: number;
  name: string;
  value: string;
}

export interface Iso8583Message {
  mti: string;
  bitmapHex: string;
  bitmapBinary: string;
  fields: ParsedField[];
}
