<div align="center">

<!-- Animated Hero Banner -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:3b82f6,50:8b5cf6,100:ec4899&height=220&section=header&text=VisualLearn&fontSize=70&fontColor=ffffff&fontAlignY=38&desc=Learn%20Through%20Exploration&descAlignY=58&descSize=20&animation=fadeIn" width="100%" />

<!-- Typing Headline -->
<a href="https://git.io/typing-svg">
  <img src="https://readme-typing-svg.demolab.com?font=Plus+Jakarta+Sans&weight=700&size=26&duration=3000&pause=900&color=8B5CF6&center=true&vCenter=true&width=850&lines=3D+Interactive+Learning+Platform+%F0%9F%A7%A0;Five+Subjects.+One+Canvas.+Infinite+Curiosity.;Powered+by+React+Three+Fiber+%2B+Gemini+AI;Explore+%E2%80%A2+Ask+%E2%80%A2+Master" alt="Typing SVG" />
</a>

<!-- Status Badges -->
<p>
  <img src="https://img.shields.io/badge/Status-Actively%20Building-3b82f6?style=for-the-badge&labelColor=0f172a&logo=rocket&logoColor=white" />
  <img src="https://img.shields.io/badge/Made%20with-React%2019-61dafb?style=for-the-badge&labelColor=0f172a&logo=react&logoColor=61dafb" />
  <img src="https://img.shields.io/badge/PRs-Welcome-8b5cf6?style=for-the-badge&labelColor=0f172a&logo=git&logoColor=white" />
  <img src="https://img.shields.io/badge/License-MIT-ec4899?style=for-the-badge&labelColor=0f172a&logo=opensourceinitiative&logoColor=white" />
</p>

<p>
  <a href="#-the-vision"><img src="https://img.shields.io/badge/🧭_Vision-0f172a?style=flat-square&color=0f172a" /></a>
  <a href="#-features"><img src="https://img.shields.io/badge/✨_Features-0f172a?style=flat-square&color=0f172a" /></a>
  <a href="#-tech-stack"><img src="https://img.shields.io/badge/🛠️_Tech_Stack-0f172a?style=flat-square&color=0f172a" /></a>
  <a href="#-quick-start"><img src="https://img.shields.io/badge/🚀_Quick_Start-0f172a?style=flat-square&color=0f172a" /></a>
  <a href="#-architecture"><img src="https://img.shields.io/badge/🏗️_Architecture-0f172a?style=flat-square&color=0f172a" /></a>
</p>

</div>

---

## 🧭 The Vision

> **VisualLearn** turns textbook abstractions into things you can *touch, rotate, and question*.
> Five subjects live on one WebGL canvas, each backed by a real 3D engine and a Gemini-powered tutor
> that **sees what you see** and teaches from that shared context.

```mermaid
mindmap
  root((VisualLearn))
    Biology
      Working Anatomy
      Clickable Organs
      Labelling Mode
    Chemistry
      Periodic Table
      Reaction Lab
      VSEPR & Molecules
    Physics
      Force Simulations
      Field Visualizations
    Mathematics
      Parametric 3D Geometry
      Live Formula Graphs
    Programming
      Logic Puzzles
      Build-a-Game Quests
    Lumina AI
      Context-Aware Tutor
      Sarcastic Sidekick "Agent B"
```

---

## ✨ Features

| Subject | What you get | 3D Powered |
| :--- | :--- | :---: |
| 🧬 **Biology** | Anatomy studio with clickable organs, labelling mode & clinical callouts | ✅ |
| ⚗️ **Chemistry** | Interactive periodic table, VSEPR geometry, reaction lab, molecule viewer | ✅ |
| ⚛️ **Physics** | Live simulations with tweakable variables and real-world analogies | ✅ |
| 📐 **Mathematics** | Parabolas, derivatives, matrix transforms & solids as parametric scenes | ✅ |
| 💻 **Programming** | Puzzle-driven logic practice with game-building quests | ✅ |
| 🤖 **Lumina AI** | Gemini tutor aware of your exact `model_id` + `selected_component` | — |
| 😂 **Agent B** | A sarcastic commentator that roasts Lumina after every answer | — |
| 📝 **Quiz Engine** | Subject-wise quizzes, score tracking & performance modals | — |

<details>
<summary><b>🔬 Go deeper — what makes the AI different?</b></summary>

<br />

Every message carries a **canvas state payload** to the model:

```jsonc
{
  "model_id": "heart_anatomical",
  "selected_component": "Left Ventricle (cardiac muscle)",
  "current_lesson": "Working Anatomy",
  "student_action": "clicked left ventricle in heart model"
}
```

Lumina is instructed to **never** answer generically — it grounds every response in the exact object
you clicked, then ends with a challenge question, cross-module link, or *"go deeper"* prompt.

</details>

---

## 🛠️ Tech Stack

<div align="center">

**Frontend**

<img src="https://skillicons.dev/icons?i=react,ts,js,vite,tailwind,html,css&theme=dark&perline=7" />

**3D & Rendering**

<img src="https://skillicons.dev/icons?i=threejs&theme=dark" />
&nbsp;
<img src="https://img.shields.io/badge/React_Three_Fiber-0f172a?style=for-the-badge&logo=three.js&logoColor=white" />
<img src="https://img.shields.io/badge/Drei-0f172a?style=for-the-badge&logo=three.js&logoColor=white" />
<img src="https://img.shields.io/badge/Rapier_Physics-0f172a?style=for-the-badge&logo=gamephysics&logoColor=white" />

**AI & Tooling**

<img src="https://skillicons.dev/icons?i=ai,git,github,netlify,eslint,postcss,vscode&theme=dark&perline=7" />
&nbsp;
<img src="https://img.shields.io/badge/Gemini_2.5_Flash-0f172a?style=for-the-badge&logo=googlegemini&logoColor=8E75B2" />

</div>

<br />

<div align="center">

| Layer | Choice | Why |
| :--- | :--- | :--- |
| ⚛️ UI | **React 19 + TypeScript** | Concurrent rendering, typed props |
| ⚡ Build | **Vite 8** | Instant HMR, tiny production bundles |
| 🌐 3D | **Three.js + React Three Fiber** | Declarative scene graph, composable meshes |
| 🎨 Styling | **Tailwind CSS 3** | Utility-first, dark-mode-first design |
| 🧠 AI | **Google Gemini 2.5 Flash** | Vision-style context, fast streaming |
| 🧭 Routing | **React Router 7** | Nested, animated route transitions |
| ☁️ Deploy | **Netlify** | SPA redirects + edge CDN out of the box |

</div>

---

## 🚀 Quick Start

```bash
# 1. Clone
git clone https://github.com/Pranay277/Visual_Learn.git
cd Visual_Learn

# 2. Install
npm install

# 3. Configure — create .env at the project root
echo "VITE_GEMINI_API_KEY=your_gemini_api_key_here" > .env

# 4. Run
npm run dev        # http://localhost:5173
npm run build      # production bundle → dist/
npm run lint       # eslint sanity pass
```

> 🔐 The Gemini key is read from `import.meta.env.VITE_GEMINI_API_KEY` — never commit `.env`.

---

## 🏗️ Architecture

```mermaid
flowchart LR
    subgraph Client["🌐 Browser (Vite SPA)"]
        UI["React 19 + Tailwind"]
        R3F["React Three Fiber Canvas"]
        RT["React Router 7"]
    end

    subgraph State["🧠 App Context"]
        LC["LuminaContext"]
        CTX["canvasContextRef (useRef)"]
        HIST["chatHistoryRef"]
    end

    subgraph AI["🤖 Gemini API"]
        G1["Lumina Tutor"]
        G2["Agent B - Commentator"]
    end

    subgraph Data["📦 Local Assets"]
        MODELS["FBX Organ Models"]
        MOL["Molecule / Element Data"]
        SIMS["Simulation & Concept Data"]
    end

    UI --> RT
    RT --> R3F
    R3F -- "onSelect / onParamChange" --> CTX
    CTX --> LC
    UI -- "sendMessage()" --> HIST
    HIST -- "context payload" --> G1
    G1 --> G2
    G1 --> UI
    G2 --> UI
    R3F --> MODELS
    R3F --> MOL
    R3F --> SIMS
```

---

## 📁 Project Structure

```text
Visual_Learn/
├─ src/
│  ├─ components/
│  │  ├─ 3d/            # CanvasSetup & shared WebGL scaffolding
│  │  ├─ ai/            # CopilotDrawer, FloatingAIButton
│  │  └─ layout/        # MainLayout, nav, shell
│  ├─ pages/            # Home landing
│  ├─ quiz/             # QuizModal, engine, performance, YouTube recs
│  ├─ subjects/
│  │  ├─ biology/       # Anatomy scenes + organ data
│  │  ├─ chemistry/     # Periodic table, reaction & VSEPR labs
│  │  ├─ physics/       # Simulation scenes
│  │  ├─ maths/         # Concept-driven parametric scenes
│  │  └─ programming/   # Puzzles & game quests
│  ├─ types/            # Shared TS contracts
│  ├─ App.tsx           # Routes + Lumina AI context provider
│  └─ main.tsx
├─ public/
│  ├─ models/biology/   # High-detail FBX organ models + PBR textures
│  └─ assets/organic/   # Molecule renders
├─ netlify.toml         # SPA redirect config
└─ vite.config.js
```

---

## 📊 Live Project Metrics

<div align="center">

<img height="165em" src="https://github-readme-stats.vercel.app/api?username=Pranay277&show_icons=true&theme=tokyonight&hide_border=true&include_all_commits=true&count_private=true&bg_color=0f172a&title_color=8b5cf6&icon_color=3b82f6" />
<img height="165em" src="https://github-readme-stats.vercel.app/api/top-langs/?username=Pranay277&layout=compact&theme=tokyonight&hide_border=true&bg_color=0f172a&title_color=8b5cf6&langs_count=8" />

<br />

<img src="https://github-readme-streak-stats.herokuapp.com/?user=Pranay277&theme=tokyonight&hide_border=true&background=0f172a&ring=8b5cf6&fire=ec4899&currStreakLabel=8b5cf6" />

<br />

<img src="https://github-readme-activity-graph.vercel.app/graph?username=Pranay277&theme=tokyo-night&hide_border=true&bg_color=0f172a&color=8b5cf6&line=3b82f6&point=ec4899" width="95%" />

<br /><br />

<img src="https://github-profile-trophy.vercel.app/?username=Pranay277&theme=tokyonight&no-frame=true&no-bg=true&column=7&margin-w=12&margin-h=12" width="95%" />

</div>

---

## 🗺️ Roadmap

- [x] Five subject dashboards with working 3D canvases
- [x] Context-aware Gemini tutor (Lumina) + Agent B commentator
- [x] Quiz engine with score tracking
- [ ] Auth + cloud-synced progress
- [ ] Mobile gesture controls for touch devices
- [ ] More organ models & cell-level biology scenes
- [ ] Adaptive difficulty quizzes via AI
- [ ] Multiplayer "study room" canvas

---

## 🤝 Contributing

Contributions make open source magical. 🪄

1. **Fork** the repo
2. **Branch** → `git checkout -b feat/your-idea`
3. **Commit** → `git commit -m "feat: add your idea"`
4. **Push** → `git push origin feat/your-idea`
5. **Open a PR** — describe the *why*, not just the *what*

Please run `npm run lint` before opening a PR.

---

## 📄 License

Distributed under the **MIT License**. See `LICENSE` for details.

<br />

<div align="center">

### ⭐ If VisualLearn made learning click, drop a star — it fuels the next scene.

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:ec4899,50:8b5cf6,100:3b82f6&height=140&section=footer&text=Explore%20%E2%80%A2%20Ask%20%E2%80%A2%20Master&fontSize=28&fontColor=ffffff&animation=fadeIn" width="100%" />

<sub>Built with curiosity, caffeine, and a lot of <code>&lt;Canvas /&gt;</code> tags.</sub>

</div>
