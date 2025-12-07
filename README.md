# iso8583-ts-parser

A tiny TypeScript library that parses **ISO 8583** messages into human-readable JSON.

Built as a companion to my X thread on ISO 8583 – the 40-year-old protocol that still runs most card payments today.

> Engineer by trade, writer by accident, father by plot twist.  
> I fix broken fintech dreams for a living. #FinTech #AlwaysLearning

---

## 🚀 What this does

- Takes a raw ISO 8583 message string (MTI + bitmap + data)
- Parses:
  - MTI (Message Type Indicator)
  - Primary bitmap (hex + binary)
  - A subset of common Data Elements (DE2, DE3, DE4, DE7, DE11, DE22, DE32, DE38, DE41, DE49)
- Outputs structured JSON you can actually read and debug.

This is **not** meant to be a production-grade library (yet).  
It’s a learning and teaching tool for engineers who want to understand the guts of card payments.

---

## 📦 Install

```bash
git clone https://github.com/<your-handle>/iso8583-ts-parser.git
cd iso8583-ts-parser
npm install
npm run build
