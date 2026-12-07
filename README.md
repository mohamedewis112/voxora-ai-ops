# 📞 Voxora AI — Sales & Customer Operations Platform

[![Status](https://img.shields.io/badge/status-active%20development-166534)](https://github.com/mohamedewis112/voxora-ai-ops/tree/feat/full-ops-integration)
[![Live](https://img.shields.io/badge/preview-voxora--ai--ops.vercel.app-000000?logo=vercel)](https://voxora-ai-ops.vercel.app)
![Next.js](https://img.shields.io/badge/Next.js-000000?logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?logo=prisma&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?logo=supabase&logoColor=white)

A standalone, reusable platform for running **sales and customer service with humans and AI together**. [Daleely](https://www.daleely.online) is its first real integration — kept behind an isolated integration layer so no Daleely logic lives inside the Voxora core.

---

## 📂 Where the code is

`main` is a clean entry point. **The full implementation lives on [`feat/full-ops-integration`](https://github.com/mohamedewis112/voxora-ai-ops/tree/feat/full-ops-integration).**

---

## ✨ Features

- **Leads & sales team** — automatic lead entry, phone normalization, and fair distribution across agents
- **Follow-ups & call states** — busy / no-answer / switched-off never hide a business; only confirmed states can
- **Owner linking & safe duplicate merge** — duplicates are merged into a canonical record and hidden reversibly, never deleted
- **WhatsApp queue & AI bot queue**
- **Timeline + full audit log** for every important change
- **Telephony** — pluggable provider: mock for UI work, Asterisk bridge for real calls
- **Local AI** — Ollama / Qwen, Whisper.cpp speech-to-text, Piper Arabic text-to-speech

---

## 🏗️ Architecture

```text
Daleely Web / App (independent)
        │
        ├── Supabase (source of truth)
        │       ├── listings / user_profiles / notifications
        │       └── voxora_* operational tables
        │
        └── Voxora AI (this repository)
                ├── Auth + server-only Supabase integration
                ├── Sales · Leads · Owner Linking · Duplicate Merge
                ├── AI Bot Queue · WhatsApp Queue · Audit
                ├── TelephonyProvider (mock | asterisk)
                └── Local AI adapters (Ollama/Qwen · Whisper.cpp · Piper)
```

If Voxora goes offline, Daleely's website and app keep running normally.

### Safety rules
- No automated hard-delete of any listing
- Every hide stores the previous visibility so it can be restored
- Merges fill missing fields without overwriting populated ones
- Every important mutation is written to `voxora_audit_logs`

---

## 🛠️ Stack

Next.js · TypeScript · Tailwind CSS · shadcn/ui · Prisma · Supabase (PostgreSQL) · Asterisk · Ollama · Whisper.cpp · Piper TTS

---

## 👤 Author

**Mohamed Mahmoud Ewis** — [GitHub profile](https://github.com/mohamedewis112)
