# 🦁 ALPHA AI

> **THE ULTIMATE UNIFIED INTELLIGENCE PLATFORM**
>
> *Think deeper, code faster, and create freely with the world's top AI models in one futuristic neural interface.*

![ALPHA AI Banner](public/ALPHA_AI_BRAND_LOGO.png)

<div align="center">

[![License: MIT](https://img.shields.io/badge/License-MIT-success.svg?style=for-the-badge&logo=opensource&logoColor=white)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-Ultra-3178C6.svg?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-Neural-61DAFB.svg?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Supabase](https://img.shields.io/badge/Supabase-Backend-3ECF8E.svg?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)
[![Vite](https://img.shields.io/badge/Vite-Velocity-646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind](https://img.shields.io/badge/Tailwind-Aesthetics-06B6D4.svg?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Android](https://img.shields.io/badge/Android-Native-3DDC84.svg?style=for-the-badge&logo=android&logoColor=white)](https://developer.android.com/)
[![Windows](https://img.shields.io/badge/Windows-Desktop-0078D6.svg?style=for-the-badge&logo=windows&logoColor=white)](https://electronjs.org/)
[![iOS](https://img.shields.io/badge/iOS-Coming_Soon-000000.svg?style=for-the-badge&logo=apple&logoColor=white)](https://developer.apple.com/)

[**🚀 LAUNCH SYSTEM**](https://irfan-alpha-ai.netlify.app/) • [**🟢 LIVE DEMO**](https://irfan-alpha-ai.netlify.app/) • [**🐛 REPORT BUG**](https://github.com/shaik-irfan-basha/alpha-ai/issues) • [**💡 REQUEST FEATURE**](https://github.com/shaik-irfan-basha/alpha-ai/issues)

</div>

---

## 🌌 SYSTEM OVERVIEW

**ALPHA AI** is not just an AI wrapper—it is a **Next-Gen Neural Hub** engineered for power users, developers, and visionaries.

Built by **Shaik Irfan Basha**, this platform unifies the bleeding edge of artificial intelligence into a single, **glass-morphic command center**. Forget switching tabs. Orchestrate **GPT**, **Claude**, **Gemini**, and open-source titans like **Llama** and **DeepSeek** from one cohesive, high-performance interface.

### ✨ PRIME DIRECTIVES
*   **Unified Intelligence**: Access 10+ frontier models in a single dashboard.
*   **JARVIS Superchat**: The "God Mode" engine that queries multiple models simultaneously and synthesizes a master response.
*   **Zero Friction**: No subscriptions, no separate billings. Pure intelligence.
*   **Deep Privacy**: End-to-end Row Level Security (RLS) policies.
*   **Voice Command**: Full speech-to-text and text-to-speech integration.

---

## 🤖 NEURAL ARSENAL (SUPPORTED MODELS)

We provide direct, optimized access to the planet's most powerful cognitive engines:

| 🧠 Model | 🏗️ Provider | 🎯 Specialization | 🔋 Status |
| :--- | :--- | :--- | :--- |
| **GPT-4o** | OpenAI | Flagship Multimodal, Vision, Speed | 🟢 **ONLINE** |
| **Claude 3 Haiku** | Anthropic | Fast, Intelligent Coding | 🟢 **ONLINE** |
| **Gemini 1.5 Flash** | Google | Fast Multimodal, Long Context | 🟢 **ONLINE** |
| **Llama 3.3 70B** | Meta | Open Source SOTA via Groq | 🟢 **ONLINE** |
| **DeepSeek V3** | DeepSeek | Advanced Coding, Math | 🟢 **ONLINE** |
| **Grok 4** | xAI | Advanced Reasoning, Real-time | 🟢 **ONLINE** |
| **Mistral Large** | Mistral AI | European SOTA, Multilingual | 🟢 **ONLINE** |
| **Qwen 2.5 72B** | Alibaba | Coding, Math, Asian Languages | 🟢 **ONLINE** |
| **MiniMax M2** | MiniMax | Fast Agentic Model | 🟢 **ONLINE** |
| **Nvidia Nemotron** | Nvidia | Powerful Open-Source Reasoning | 🟢 **ONLINE** |

---

## 🚀 CORE SYSTEMS

### 🧠 **JARVIS Synthesis Engine**
The crown jewel of ALPHA AI. When you engage JARVIS, you aren't talking to a chatbot. You are commanding a council of AI experts.
1.  **Orchestration**: JARVIS dispatches your prompt to multiple selected models (e.g., GPT + Claude + Llama).
2.  **Analysis**: It captures verified responses from each engine.
3.  **Synthesis**: A final meta-layer aggregates the best insights into a single, comprehensive "Master Response".

> *Ideal for: Complex Code Review, Medical Diagnosis, Legal Analysis, and Multi-perspective Research.*

### 🎙️ **Voice Command Center**
*   **Input**: Whisper-grade speech-to-text for dictating complex prompts.
*   **Output**: Neural text-to-speech playback for hands-free consumption.
*   **Interface**: Visual audioizers that react to voice amplitude in real-time.

### 🎨 **Ultra-Premium UI/UX**
*   **Glassmorphism**: Authentic frosted glass aesthetics with dynamic blurring.
*   **Holographic HUD**: Data visualizations that float in 3D space.
*   **Particle Physics**: Background systems that react to cursor movement and system load.
*   **60FPS Motion**: Silky smooth Framer Motion transitions for every interaction.

---

## 🛠️ TECHNICAL ARCHITECTURE

ALPHA AI is engineered on a modern, high-performance stack designed for speed, scalability, and developer experience.

```mermaid
graph TD
    User[👩‍💻 User] -->|HTTPS + WSS| CDN[⚡ Vercel Edge Network]
    CDN --> Frontend[⚛️ React + Vite App]
    
    subgraph "CLIENT LAYER"
        Frontend --> Auth[🔐 Supabase Auth]
        Frontend --> Store[📦 Zustand State]
        Frontend --> UI[🎨 Tailwind + Framer]
    end
    
    subgraph "SERVERLESS LAYER"
        Frontend --> Edge[🌩️ Supabase Edge Functions]
        Edge --> Proxy[🔄 API Proxy]
        Proxy --> RLS[🛡️ Row Level Security]
    end
    
    subgraph "INTELLIGENCE LAYER"
        Proxy --> OpenAI[🤖 OpenAI API]
        Proxy --> Anthropic[🧠 Anthropic API]
        Proxy --> Google[🌐 Google Vertex]
        Proxy --> OR[🔗 OpenRouter Gateway]
    end
    
    Edge --> DB[(🗄️ Supabase Postgres)]
```

### **Frontend**
*   **Framework**: React 18 + TypeScript
*   **Build System**: Vite (Next-gen frontend tooling)
*   **Styling**: Tailwind CSS + Custom CSS Modules
*   **Animation**: Framer Motion + Canvas API
*   **State Management**: React Context + Hooks

### **Backend**
*   **Database**: PostgreSQL (via Supabase)
*   **Auth**: Supabase Auth (JWT + RLS)
*   **Compute**: Deno Edge Functions (TypeScript)
*   **Storage**: Supabase Storage (Buckets)

---

## 📂 PROJECT STRUCTURE

Understanding the neural architecture of ALPHA AI:

```bash
```bash
src/
├── app/            # 🌍 Global app setup (App.tsx, main.tsx, styles)
├── features/       # 🚀 Feature-Based Modules (Auth, Chat, Jarvis)
│   ├── auth/       # Authentication logic & UI
│   ├── chat/       # Chat interface & state
│   └── jarvis/     # JARVIS AI synthesis engine
├── shared/         # 🧱 Reusable Building Blocks
│   ├── components/ # Molecular components (Header, Footer)
│   ├── ui/         # Atomic Shadcn UI components
│   ├── hooks/      # Shared React hooks
│   └── lib/        # Core utilities
└── ...
```

### 📂 Root Directory
*   `scripts/` - Maintenance & automation scripts
*   `docs/` - System documentation & guides
*   `public/` - Static assets
*   `config/` (Partial) - Config files kept in root for build stability

---

## 💻 DEPLOYMENT PROTOCOL

Ready to initialize your own instance of ALPHA AI? Follow this protocol.

### 📋 Prerequisites
*   Node.js (v18+)
*   npm or pnpm
*   A Supabase Project
*   API Keys (OpenRouter, OpenAI, Google, etc.)

### 1. Initialize Repository
```bash
git clone https://github.com/shaik-irfan-basha/alpha-ai.git
cd alpha-ai
```

### 2. Install Dependencies
```bash
npm install
# or
pnpm install
```

### 3. Configure Environment
Create a `.env` file in the root directory:
```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Database Migration
Run the SQL migration located in `supabase/schema.sql` via the Supabase SQL Editor. This sets up:
*   `profiles` table
*   `chats` and `messages` tables
*   `jarvis_runs` archives
*   Row Level Security (RLS) policies

### 5. Deploy Edge Functions
Deploy the serverless backend logic:
```bash
npx supabase functions deploy app_845ce27aff_jarvis_query --no-verify-jwt
npx supabase functions deploy app_845ce27aff_openrouter_proxy --no-verify-jwt
```

### 6. Set API Secrets
Securely store your API keys in the backend vault:
```bash
# Required: At least one AI provider
npx supabase secrets set OPENROUTER_API_KEY=sk-or-v1-xxx

# Optional: Direct API access (recommended for better rate limits)
npx supabase secrets set GEMINI_API_KEY=AIzaXXX,AIzaYYY  # Multiple keys for rotation
npx supabase secrets set OPENAI_API_KEY=sk-proj-XXX
npx supabase secrets set DEEPSEEK_API_KEY=sk-XXX
npx supabase secrets set GROQ_API_KEY=gsk_XXX
```

### 7. Ignite System
LM
```bash
npm run dev
```
Assess the interface at `http://localhost:5173`. ✨

---

## 🐛 SYSTEM DIAGNOSTICS (TROUBLESHOOTING)

| ⚠️ Pattern | 🔍 Root Cause | 🛠️ Fix Protocol |
| :--- | :--- | :--- |
| **"Neural Bridge Failed"** | OpenRouter Proxy Error | Ensure direct API keys are set in Supabase Secrets. |
| **Interface Lag** | GPU Acceleration | Update browser drivers. We use heavy WebGL effects. |
| **Auth Rejection** | Invalid Token | Check `VITE_SUPABASE_URL` and `ANON_KEY` in `.env`. |
| **"Quota Exceeded"** | API Limit | Rotate API keys or upgrade provider tier. |

---

## 🤝 ALLIANCE (CONTRIBUTING)

The ALPHA AI initiative welcomes collaborators.
1.  **Fork** the repository.
2.  **Branch** for your feature (`git checkout -b feature/NeuralUpgrade`).
3.  **Commit** your enhancements.
4.  **Push** to the origin.
5.  **Open** a Pull Request.

---

## 📜 LICENSE

Distributed under the **MIT License**. Open source and free forever.

---

## 👤 ARCHITECT

**Shaik Irfan Basha**

*   📧 **Comm Link**: [muhammadirfanbasha@gmail.com](mailto:muhammadirfanbasha@gmail.com)
*   🐙 **GitHub**: [@shaik-irfan-basha](https://github.com/shaik-irfan-basha)
*   💼 **LinkedIn**: [Shaik Irfan Basha](https://www.linkedin.com/in/shaik-irfan-basha)

---

<div align="center">

**DESIGNED FOR THE FUTURE.**
*(c) 2024-2026 ALPHA AI. All rights reserved.*

</div>
