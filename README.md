# JA Assure™ — Autonomous AI Marketing & Compliance Operating System

<div align="center">

![License](https://img.shields.io/badge/License-Proprietary-002b49.svg)
![Python](https://img.shields.io/badge/Python-3.11%20%7C%203.13-3776AB.svg?logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-0.115+-009688.svg?logo=fastapi&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-14.2-black.svg?logo=next.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-3178C6.svg?logo=typescript&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16%20%2B%20pgvector-4169E1.svg?logo=postgresql&logoColor=white)
![Google Gemini](https://img.shields.io/badge/LLM-Google%20Gemini%202.5-8E75C2.svg?logo=google&logoColor=white)
![Vercel](https://img.shields.io/badge/Frontend-Vercel%20Deployed-000000.svg?logo=vercel&logoColor=white)
![Render](https://img.shields.io/badge/Backend-Render%20Cloud-46E3B7.svg?logo=render&logoColor=white)
![Compliance](https://img.shields.io/badge/MAS%20Audit-4--Step%20Gate%20Passed-10B981.svg)

**A unified, next-generation AI marketing, research, and regulatory compliance operating system purpose-built for Singapore's high-stakes insurance sectors.**

[🌐 Vercel Production Web App](https://japai-git-main-akshnahs-projects.vercel.app/) • [⚡ FastAPI Interactive Swagger](https://japai.onrender.com/docs) • [🐙 GitHub Repository](https://github.com/Akinc5/japai) • [💻 Local Dashboard](http://localhost:3001)

</div>

---

## 📌 Executive Summary & Ideation

In commercial insurance, **generic marketing AI is dangerous**. Generating non-compliant phrases like *"100% covered"*, *"guaranteed claim payout"*, or *"zero-risk protection"* directly breaches **Monetary Authority of Singapore (MAS) Advertising Guidelines** and the **Insurance Code of Conduct**, risking regulatory penalties and license revocation.

**JA Assure™ OS** replaces generic AI wrappers with an **autonomous 11-agent intelligence ecosystem**. It pairs real-time market prospecting (live OpenStreetMap Singapore commercial nodes) and deterministic trend scoring with a **strict 4-step compliance verification gate** and **continuous human-in-the-loop active learning**.

---

## 🏛️ System Architecture

```mermaid
graph TD
    subgraph 1. Intelligence & Opportunity Discovery
        A1[1. Research Agent<br><i>Regulatory & Competitor Scans</i>] --> A2[2. Opportunity Engine<br><i>Deterministic Gap Math</i>]
        A7[7. Industry Event Agent<br><i>SIJE / Maritime Week / SMA</i>] --> A3[3. Campaign Strategy Agent<br><i>Structured Brief Synthesis</i>]
        A2 --> A3
        A8[8. Lead Prospecting Agent<br><i>Live Singapore OSM Query</i>] --> A4[4. Content Agent<br><i>Platform Copywriting</i>]
    end

    subgraph 2. Creative Studio & Repurposing
        A3 --> A4
        A3 --> A5[5. Repurposing Engine<br><i>InsurTech 101 Masterclasses</i>]
        A3 --> A6[6. Visual Creative Studio<br><i>Midjourney Prompts & 5-Slide Carousels</i>]
        A4 --> A9[9. Multilingual Localizer<br><i>Cultural Adaptation: EN/ZH/MS/ID/TA/TH</i>]
    end

    subgraph 3. Compliance & Active Learning
        A4 & A5 & A6 & A8 & A9 --> A10[10. 4-Step MAS Compliance Gate<br><i>Blocklist + Claim Verifier + LLM Judge</i>]
        A10 --> HR[Human Review Queue<br><i>/review & /review/id</i>]
        HR -->|Approve / Edit / Reject| A11[11. Active Learning Lessons Agent<br><i>Few-Shot Injection into Next Prompt</i>]
        A11 -.->|Continuous Optimization Loop| A4 & A5 & A8
    end
```

---

## 🏢 Core Insurance Verticals & Industry Use Cases

| Brand Vertical | Target Audience & Geography | Key Operational Risk Addressed | MAS / Industry Policy Scope |
|---|---|---|---|
| **💎 Jade** | Independent jewellers, goldsmiths, diamond merchants, luxury watch ateliers across *Orchard Road, Chinatown, Bugis*. | Standard retail property policies exclude open-tray snatch theft, off-premises exhibitions (SIJE), and memo goods in transit. | **Jewellers Block Insurance**: Origin-to-destination transit, memo coverage, tailored vault warranties. |
| **🚢 Jaguar Transit** | Freight forwarders, 3PL logistics, maritime cargo owners across *Jurong, Changi, Tuas, Malacca Strait*. | Uninsured cargo impounded during maritime *General Average* salvage claims; air-to-sea multimodal handover gaps. | **Integrated Cargo & Transit**: Instant General Average guarantee bonds, multi-modal seamless transit cover. |
| **🩺 DoctorShield** | Specialist medical practitioners, private clinic directors, locum doctors across *Novena, Mount Elizabeth*. | Corporate vicarious liability for clinic directors under updated MOH governance; telemedicine cross-border gaps. | **Corporate Medical Malpractice & Indemnity**: Entity & locum defense, SMC legal inquiry panel coverage. |

---

## 🤖 The 11 Autonomous Agents & Intelligence Engines

### 1. Research Agent (`/research`)
* **Role**: Ingests regulatory guidelines, policy wordings, and market intelligence into structured provenance chunks.
* **API**: `POST /research/run`
* **Sample Input Statement**:
  ```json
  {
    "brand_slug": "jade",
    "topic": "Singapore SIJE jewellery exhibition security standards"
  }
  ```
* **Sample Engine Response**:
  ```json
  {
    "status": "success",
    "chunks_ingested": 3,
    "sources": [
      {
        "category": "Exhibition & Transit Risks",
        "title": "SIJE Off-Premises Inventory Guidelines",
        "summary": "Standard retail shop policies exclude open-display memo goods and international transit legs without specialized Jewellers Block extensions."
      }
    ]
  }
  ```

---

### 2. Market Opportunity Scoring Agent (`/opportunities`)
* **Role**: Deterministically calculates market gap scores without hallucinated metrics.
* **Scoring Formula**:
  $$\text{Priority Score} = (\text{Competitor Mentions} \times 10) + (\text{Recency Weight} \times 20) + (\text{Coverage Match} \times 30) \quad [\text{Capped at } 100]$$
* **Sample Scored Opportunity Response**:
  ```json
  {
    "opportunity_id": "1259b496-047d-4083-a406-65e1d7a709e1",
    "title": "Protecting Singapore Jewellery Businesses from Unforeseen Damage and Loss",
    "opportunity_type": "Theft, loss and security",
    "score": 64.6,
    "score_breakdown": {
      "competitor_mentions": 2,
      "competitor_mentions_points": 20,
      "recency_weight": 0.73,
      "recency_points": 14.6,
      "coverage_match": 1.0,
      "coverage_points": 30.0,
      "raw_total": 64.6
    },
    "suggested_angle": "Break down a realistic scenario of in-store inventory damage and illustrate how comprehensive block insurance bridges the gap.",
    "suggested_formats": ["linkedin_post", "instagram_carousel"]
  }
  ```

---

### 3. Campaign Strategy & Brief Agent (`/campaigns`)
* **Role**: Converts a validated opportunity into a structured campaign brief adhering to brand guidelines.
* **API**: `POST /campaigns/from-opportunity`
* **Sample Response**:
  ```json
  {
    "campaign_id": "c71a39f1-9872-4b21-a3bf-91b427a1e089",
    "campaign_name": "Jewellery Atelier Asset Protection Campaign",
    "brief": {
      "objective": "Educational authority building for bespoke goldsmiths",
      "target_audience": "Independent luxury jewellers and diamond merchants in Singapore",
      "key_message": "Standard commercial property policies routinely exclude off-premises memo goods; specialized Jewellers Block safeguards daily operations.",
      "cta": "Schedule an atelier risk audit with Jade underwriting specialists."
    },
    "assets_generated": 2
  }
  ```

---

### 4. Multi-Channel Content Agent (`/content`)
* **Role**: Writes high-converting, platform-native copy grounded strictly in verified knowledge chunks.
* **Supported Formats**: `linkedin_post`, `instagram_carousel`, `x_thread`, `email`, `blog_article`.
* **Sample Generated LinkedIn Statement**:
  > *"For independent jewellers along Orchard Road and South Bridge Road, custom inventory represents both major capital outlay and generational artistry.*
  >
  > *Yet, standard commercial property insurance often voids coverage the moment precious stones leave the boutique safe for client viewings or grading.*
  >
  > *Jade Jewellers Block closes these critical operational gaps with true origin-to-destination transit protection. Terms and conditions apply."*

---

### 5. InsurTech 101 Knowledge Repurposing Agent (`/repurpose`)
* **Role**: Ingests dense policy whitepapers and masterclasses, transforming them into a 4-in-1 multi-channel nurture package.
* **Sample Generated 4-Part Kit**:
  1. **LinkedIn Executive Post**: Structured hook, breakdown paragraphs, and hashtags.
  2. **5-Slide Carousel Deck**:
     - *Slide 1 (Hook)*: "Why 80% of Jewellery Boutiques Are Underinsured in Transit"
     - *Slide 2 (The Myth)*: "Assuming General Shop Fire/Theft covers off-premises memo items."
     - *Slide 3 (The Hidden Risk)*: "Open-tray snatch theft exclusions and unattended showcase clauses."
     - *Slide 4 (The Solution)*: "Jade Origin-to-Destination Transit & Memo endorsement."
     - *Slide 5 (CTA)*: "Audit your boutique exposure today."
  3. **X (Twitter) Thread**: 4 connected tweets under 280 characters with compliance disclaimers.
  4. **B2B Outreach Email**: Warm consultative email pitch for decision-makers.

---

### 6. Visual Creative & Carousel Studio Agent (`/visual-studio`)
* **Role**: Formulates high-end visual prompts for generative image engines (Midjourney / DALL-E / Flux) alongside visual direction cues.
* **Sample Hero Prompt Output**:
  ```
  Prompt: Cinematic hyper-realistic macro shot of a master Singapore goldsmith inspecting an unmounted emerald cut diamond with a brass loupe, velvet workshop tray, warm ambient atelier lighting, 8k resolution, photorealistic, depth of field --ar 16:9 --style raw
  Negative Prompt: cartoon, blurry, deformed hands, artificial saturation, text overlay, stock photo watermark
  ```

---

### 7. Industry Event Trigger Agent (`/events`)
* **Role**: Tracks regional insurance and trade calendar dates, deploying 1-click tailored campaigns before major events.
* **Tracked Events**:
  - **SIJE (Singapore International Jewelry Expo)** — Marina Bay Sands
  - **Singapore Maritime Week** — Suntec Singapore Convention Centre
  - **SMA Medical Convention** — Raffles City Convention Centre
* **1-Click Action**: Generates pre-event risk briefings and compliance-checked promotional assets in seconds.

---

### 8. Lead Discovery & Fit Scoring Agent (`/leads`)
* **Dual Modes**:
  1. **Live Singapore OpenStreetMap Query**: Fetches real registered businesses from Singapore Overpass nodes across Orchard, Novena, Jurong, and Chinatown.
  2. **Deterministic ICP Fit Scoring**:
     $$\text{Fit Score} = \text{Category Match (35)} + \text{Company Size (25)} + \text{Location Relevance (20)} + \text{Intent Signals (20)}$$
* **Sample Scored Lead Output**:
  ```json
  {
    "company_name": "Tanglin Fine Jewellers Pte Ltd",
    "location": "Tanglin Shopping Centre, Singapore",
    "category": "High-End Retail & Bespoke Goldsmith",
    "fit_score": 88.5,
    "outreach_status": "submitted_for_review",
    "outreach_body": "Dear Director, as you prepare inventory for the upcoming exhibition season, standard shop insurance leaves entrusted goods exposed..."
  }
  ```

---

### 9. Multilingual Cultural Adaptation Agent (`/localization`)
* **Role**: Deep cultural adaptation (not literal translation) across **English, Simplified Chinese (zh-Hans), Traditional Chinese (zh-Hant), Bahasa Malaysia (ms), Bahasa Indonesia (id), Tamil (ta), and Thai (th)**.
* **Sample Cultural Differentiation**:
  - **English Source**: *"Custom inventory represents artisanal expertise and capital outlay."*
  - **Chinese (zh-Hans)**: *“每一件定制珠宝不仅是资金的投入，更是几代匠人世代传承的心血结晶。”* (Emphasizes family legacy and generational craftsmanship).
  - **Malay (ms)**: *“Stok tersuai bukan sekadar modal perniagaan, tetapi lambang penat lelah dan amanah bernilai tinggi.”* (Emphasizes *amanah* and community trust).

---

### 10. 4-Step MAS Regulatory Compliance Judge Agent (`/review` & `/demo`)
* **The 4-Step Gate**:
  1. **Deterministic Prohibited Blocklist**: Instant regex scan for absolute claims (*"100% covered"*, *"instant payout"*, *"guaranteed victory"*). Blocks with **0 LLM calls**.
  2. **Claim Extraction**: Isolates all checkable coverage claims.
  3. **Knowledge Base Verification**: Checks extracted claims against brand's approved/restricted knowledge chunks.
  4. **LLM Policy Judge**: Audits against MAS Advertising Code and outputs risk level (`pass`, `review`, `block`) and suggested compliant revisions.
* **Sample Compliance Audit Finding**:
  ```json
  {
    "risk_level": "review",
    "outcome": "needs_human_review",
    "detected_issues": [
      {
        "term": "zero-risk guarantee",
        "reason": "Absolute outcome claim violates MAS Advertising Guidelines Section 4.1.",
        "policy_ref": "MAS-ADV-01"
      }
    ],
    "suggested_revision": "Jade Jewellers Block provides purpose-built risk mitigation structured specifically for bespoke ateliers. Terms and conditions apply."
  }
  ```

---

### 11. Active Learning & Lessons Agent (`/optimization` & `/review`)
* **Role**: Ingests human reviewer decisions (approvals, edits, rejections) and dynamically injects few-shot guidance into future agent prompts.
* **Feedback Loop Demonstration**:
  - Reviewer rejects copy with tag `too_salesy` and note *"Focus on advisory tone rather than promotional urgency"*.
  - Next generation prompt automatically includes:
    > *"Past Reviewer Lesson (cited in 50% of decisions): Maintain a consultative, risk-advisory tone rather than promotional urgency."*

---

## 🔗 Live Deployment & Production Links

| Resource | Target Platform | Link / Endpoint |
|---|---|---|
| **Web Dashboard (Production)** | Vercel | [https://japai-git-main-akshnahs-projects.vercel.app/](https://japai-git-main-akshnahs-projects.vercel.app/) |
| **API & Interactive Swagger Docs** | Render Cloud | [https://japai.onrender.com/docs](https://japai.onrender.com/docs) |
| **Backend Health Check** | Render Cloud | [https://japai.onrender.com/health](https://japai.onrender.com/health) |
| **Source Code Repository** | GitHub | [https://github.com/Akinc5/japai](https://github.com/Akinc5/japai) |

---

## 💻 Local Quickstart

### Prerequisites
- Python 3.11+ (or 3.13)
- Node.js 18+
- PostgreSQL 16 (or Docker container on `5432`)
- Google Gemini API Key

### 1. Clone & Configure
```bash
git clone https://github.com/Akinc5/japai.git
cd japai
cp .env.example .env
# Set GEMINI_API_KEY=your_key_here
```

### 2. Start Backend (FastAPI)
```powershell
python -m uvicorn apps.api.main:app --port 8000 --reload
```
* API running at: `http://localhost:8000`
* Swagger docs: `http://localhost:8000/docs`

### 3. Start Frontend (Next.js)
```powershell
cd apps/web
npm install
npm run dev -- -p 3001
```
* Dashboard running at: `http://localhost:3001`

---

## 🧪 Automated Verification Suite

Run all unit, scoring, aggregation, and compliance regression test suites:

```powershell
# Python Tests (Zero LLM Spend)
python -X utf8 -m tests.unit.test_lead_scoring
python -X utf8 -m tests.unit.test_lessons_aggregation
python -X utf8 -m tests.unit.test_brand_rule_scoping
python -X utf8 -m tests.compliance_regression.verify_multilingual_blocklist

# TypeScript Type Check
cd apps/web
npx tsc --noEmit
```

---

## ⚖️ Compliance & Governance Disclaimer

*JA Assure™ AI Marketing & Compliance OS is designed for enterprise insurance marketing workflows under Monetary Authority of Singapore (MAS) Guidelines. All AI-generated outreach, visual assets, and content drafts require final human compliance sign-off via the `/review` workflow prior to public syndication.*


## Interview edition (local browser, no Docker or Node needed)

From the outer repository folder (Windows PowerShell):

```powershell
git pull --ff-only origin main
powershell -ExecutionPolicy Bypass -File .\run-interview-demo.ps1
```

Open http://127.0.0.1:8001/interview . The launcher uses an installed Python 3 runtime (3.11–3.13 recommended), creates a separate virtual environment and sets DATABASE_URL to a local SQLite interview database. It does not touch the main PostgreSQL database. Use the prefilled prohibited claim and click **Check exact text** to demonstrate a real zero-model-call block. Use a clean topic in check-only mode to demonstrate fail-closed review with model calls disabled. Repository recordings are labelled as prior runs, not fresh results; historical verdicts predate the hardening. Live generation is opt-in: set JA_INTERVIEW_LIVE=1 and GEMINI_API_KEY in the server environment before starting. Never expose a key in client code or commit it. The local API is unauthenticated; do not publish it to the internet.

### Full stack (optional)

The complete dashboard is in `japai/apps/web`. For a fresh PostgreSQL demo, from the inner `japai` directory copy .env.example to .env if missing, configure PUBLISHER_MODE=simulation, then:

```sh
docker compose up -d postgres
docker compose run --rm --no-deps api alembic upgrade head
docker compose run --rm --no-deps api python -m db.seed.load_demo_snapshot
docker compose up -d --build api web worker
```

Open http://localhost:3000/demo for the original sandbox or /review for the review queue. The snapshot refuses to replace existing content unless explicitly forced; do not use --force on existing data. Local browser demo uses SQLite and does not load the PostgreSQL snapshot. Full-stack Docker launch was not verified by the interview smoke test.

### Safety changes

The compliance pipeline no longer silently passes when claim extraction or the judge fails or returns malformed output. Deterministic unsupported-claim findings cannot be overridden by a model pass. Blocked or unreviewed versions cannot be approved directly; edits create a new version and run checks again. Incomplete verification is visible and prevents approval. Human approval is not automatic publishing. The actual localization implementation supports English, Simplified Chinese, Malay and Indonesian (four languages); other language claims in the overview are not implemented. These checks are policy screening heuristics, not legal certification. Production authentication, tenant isolation, semantic retrieval, qualified regulatory review and durable quota controls remain roadmap items.
