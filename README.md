# AURA 2026 // FIFA World Cup Intelligent Stadium Command & Neural Fan OS
### Submission for H2H Prompt War Challenge

An ultra-modern, Generative AI-powered smart application built to revolutionize stadium operations, crowd flow management, multilingual attendee concierge services, step-free ADA accessibility, and volunteer dispatching during the **FIFA World Cup 2026™**.

---

## 🏆 1. Challenge Vertical & Chosen Personas

**Chosen Vertical:** **Smart Stadium & Major Event Operations / AI Fan & Venue Concierge**  
Participants in World Cup host venues face language barriers, navigation bottlenecks, accessibility hurdles, and crowd surges. AURA 2026 solves this by providing a unified **4-Persona Generative AI Operating System**:

1. 🎟️ **Matchday Fan & Attendee Persona**: Multilingual concierge, step-free ADA route wayfinder, and express food pre-ordering.
2. 🛡️ **Stadium Operations Command Persona**: Live 2D/3D digital twin density heatmaps, automated bottleneck re-routing, and emergency PA broadcast synthesis.
3. 🌱 **Green Transit & Sustainability Persona**: Real-time modal split telemetry and Eco-Token carbon pledge gamification.
4. 🤝 **Volunteer & Staff Dispatch Persona**: Dynamic squad positioning and instant mobile Standard Operating Procedure (SOP) playbooks.

---

## 🧠 2. Approach & Contextual Decision Logic

AURA 2026 demonstrates **logical decision-making based on user context**:
- **Contextual Intent Classification**: When a user queries the AI (e.g., *"Step-free wheelchair route to Section 112"* or *"Gate B density at 88%"*), the GenAI decision engine (`src/services/genAiEngine.js`) evaluates venue capacity, turnstile throughput, and current safety levels.
- **Automated Multi-Department Dispatch**: Instead of generic advice, operational queries trigger structured JSON execution protocols that assign specific actions to Security, Guest Services, and Engineering teams simultaneously.
- **Multilingual & Audio Synthesis**: Broadcast announcements and concierge replies are automatically translated across 12+ World Cup languages and can be read aloud using native Web Speech Synthesis (`window.speechSynthesis`).

---

## ⚙️ 3. How the Solution Works

1. **Interactive Stadium Digital Twin (`StadiumHeatmapCanvas.jsx`)**: Renders real-time crowd density across gates, concourses, and transit hubs for MetLife Stadium (NY/NJ), Estadio Azteca (Mexico City), and SoFi Stadium (LA). Color-coded nodes alert operations to queue surges (`≥80%` rose alert).
2. **One-Click Automated Action Dispatch**: Operations directors can click **"EXECUTE AI RESOLUTION"** on active anomalies to instantly trigger digital signage re-routing and volunteer squad deployment.
3. **ADA & Sensory Wayfinder (`FanNexusView.jsx`)**: Calculates optimal walking paths while offering **100% Step-Free Elevator** and **Sensory Quiet Corridor (~38 dB)** toggles.
4. **Interactive Welcome Guide (`WelcomeRoleModal.jsx`)**: First-time visitors receive an intuitive role selection tour upon launch.

---

## 📋 4. Assumptions Made

- **Sensor Integration**: Assumes stadium turnstiles and concourse LiDAR sensors stream JSON telemetry containing entry speed (fans/min) and zone occupancy percentages.
- **Connectivity**: Designed to function with low-latency edge AI processing even under high matchday network density.
- **Transit Verification**: Assumes attendee Metro rail or electric shuttle tickets can be validated via QR code to award Eco-Tokens.

---

## 🔍 5. Evaluation Focus Areas Alignment (H2H Checklist)

### ⭐ High Impact Focus
- **Code Quality**: Clean, modular React component hierarchy (`src/components/`), separated business logic (`src/services/`), and structured venue datasets (`src/data/`).
- **Security**: Safe, client-side state management with zero unsafe `eval()` or unsanitized HTML injection vectors.
- **Testing**: Includes automated unit tests (`src/tests/genAiEngine.test.js`) executable via built-in Node test runner (`npm test`).

### ⭐ Medium Impact Focus
- **Efficiency & Lightweight Repo**: Total repository size is **< 1 MB** (strictly well below the 10 MB limit), using zero heavy third-party UI framework bloat.
- **Accessibility & Inclusive Design**: High-contrast dark theme, ARIA-friendly controls, real-time voice synthesis audio playback (**"🔊 Play Broadcast Audio"**), and built-in step-free ADA wheelchair routing.

### ⭐ Low Impact Focus
- **Premium Design & Usability**: Modern glassmorphism aesthetics, curated Outfit/Inter typography, and interactive micro-animations.

---

## 🚀 6. Getting Started & Running Locally

### Prerequisites
- Node.js (v18+ or v20+)
- Git installed

### Installation & Launch
1. Clone the repository and install dependencies:
   ```powershell
   git clone <github.com/sriram14062007-glitch/curly-tribble>
   cd fifa-wc2026-aura-ai
   npm install
   ```
2. Start the development server:
   ```powershell
   npm run dev
   ```
   Or double-click the included `LAUNCH_AURA_2026.bat` file on Windows.
3. Open **http://localhost:5173** in your web browser.

### Running Automated Tests
To run the built-in logic verification suite:
```powershell
npm test
```
