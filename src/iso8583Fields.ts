import { Iso8583FieldDef } from './types';

export const ISO8583_FIELDS: Record<number, Iso8583FieldDef> = {
  2: {
    id: 2,
    name: 'Primary Account Number',
    format: 'n',
    length: 19,
    lengthType: 'llvar'
  },
  3: {
    id: 3,
    name: 'Processing Code',
    format: 'n',
    length: 6,
    lengthType: 'fixed'
  },
  4: {
    id: 4,
    name: 'Amount, Transaction',
    format: 'n',
    length: 12,
    lengthType: 'fixed'
  },
  7: {
    id: 7,
    name: 'Transmission Date & Time',
    format: 'n',
    length: 10,
    lengthType: 'fixed'
  },
  11: {
    id: 11,
    name: 'Systems Trace Audit Number (STAN)',
    format: 'n',
    length: 6,
    lengthType: 'fixed'
  },
  22: {
    id: 22,
    name: 'POS Entry Mode',
    format: 'n',
    length: 3,
    lengthType: 'fixed'
  },
  32: {
    id: 32,
    name: 'Acquiring Institution Identification Code',
    format: 'n',
    length: 11,
    lengthType: 'llvar'
  },
  38: {
    id: 38,
    name: 'Authorization Identification Response',
    format: 'ans',
    length: 6,
    lengthType: 'fixed'
  },
  41: {
    id: 41,
    name: 'Card Acceptor Terminal Identification',
    format: 'ans',
    length: 8,
    lengthType: 'fixed'
  },
  49: {
    id: 49,
    name: 'Currency Code, Transaction',
    format: 'n',
    length: 3,
    lengthType: 'fixed'
  }
};
