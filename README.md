# Rudy's Visual Playbook

An interactive, visual dashboard representing your AI-Native Design OS & Playbook. This project is built as a separate human-friendly interface, while keeping the main design skills monorepo pure markdown + runtime engine for AI agents.

---

## 🛠️ Tech Stack
*   **Vite + React** (JavaScript)
*   **Vanilla CSS** (Fluid properties, custom dark theme, and grid systems)
*   **Lucide React** (Clean, minimalist icons)

---

## 🎨 Key Features
1.  **Overview & Conductor Metrics:** Visualizes the 11-Phase Design OS pipeline.
2.  **Organized Component Bookmarks:** A fully searchable and filterable database of your curated design systems, visual references, animation engines, and WebGL shader libraries.
3.  **Anatomy Inspector:** Hover over card sections to view mapped design tokens (`sys.space`, `comp.card`) and layout rules in real time.
4.  **Auto-Spacing Playground:** An interactive demonstration showing how *Prop Independence* prevents layout drift.
5.  **8 Mandatory States Triage:** Toggle a card component through the 8 mandatory states (*Loading shimmer, Empty, Error, Overflow, Partial data, Offline, Disabled, Conflict*) to inspect the visual overrides.

---

## 🚀 Running Locally
1.  Install dependencies:
    ```bash
    npm install
    ```
2.  Start the development server:
    ```bash
    npm run dev
    ```
3.  Build for production:
    ```bash
    npm run build
    ```

---

## 📦 How to Push to GitHub
I have already initialized Git and set your remote to `https://github.com/rudy0Z/rudy-playbook.git`. To push:
1.  Create a blank repository named `rudy-playbook` on your GitHub account (`rudy0Z`).
2.  Run the following command in this directory:
    ```bash
    git push -u origin main
    ```
