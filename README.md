# Vivek Kumar — macOS Liquid Glass 3D Portfolio

An interactive **macOS Tahoe / Sequoia-inspired 3D Elevated Liquid Glass** portfolio built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **Native CSS Modules + Lightning CSS** (zero Tailwind CSS).

## Highlights

- **3D Elevated Liquid Glass UI**: Multi-tier spatial depth shadows, optical glass bevels, interactive pointer parallax wallpaper & floor grid, and 3D hover lift across cards, widgets, icons, and Dock.
- **macOS Desktop Experience**:
  - **Menu Bar**: Brand menu, active-app dynamic menus, `Open to Work` status pill, Wi-Fi, Battery, Spotlight (`⌘K`), Control Center, Notification Center, and live clock.
  - **Desktop Widgets & Icons**: Live analog clock, snapshot metrics, profile card, featured project launcher, and clickable desktop shortcuts (`Portfolio HD`, `Projects`, `About_Me.md`, `Resume.pdf`, `Terminal.zsh`).
  - **Window Management**: Drag, 8-direction resize, minimize with state preservation, maximize/zoom, double-click title bar zoom, and hover **Move & Resize** tiling (`Left`, `Right`, `Center`, `Fill`).
  - **Smart Auto-Transparency**: Liquid Glass transparency automatically turns **Off** (switching to high-contrast solid surfaces) whenever 2 or more windows are open simultaneously, and restores cleanly when 0–1 windows remain open.
  - **Default Welcome Banner**: Non-blocking Welcome notification on startup with one-click navigation to Projects and Experience.
  - **Site-Wide Finder Search**: Search across the entire website—pages, 12 projects, 10 career experiences, education, skills, links, and OS actions—with Quick Look preview and one-click navigation.
- **Interactive Portfolio Apps**:
  - **Finder**: Site-wide search, Quick Look inspector, Grid/List views, Back/Forward history.
  - **Notes (About & Experience)**: Bio, LinkedIn career timeline, Chandigarh University & Diploma education/honors, and "About This Mac" specs.
  - **Safari**: Tabbed case-study viewer for all 12 projects with Reader View toggle.
  - **Activity Monitor**: Engineering skill telemetry across Mobile, Web, Backend, and Design/Payments.
  - **Terminal**: Interactive zsh CLI (`help`, `neofetch`, `projects`, `whoami`, `open <app>`, `theme dark|light`, `glass clear|tinted`, `wallpaper`, `clear`).
  - **Mail**, **Preview (Printable Resume PDF)**, **System Settings**, **Trash**, **Launchpad**, **Mission Control**, and **Lock Screen**.
- **Responsive Mobile Fallback**: Adapts to an iOS/iPadOS Liquid Glass home screen (`<= 768px`) with Dynamic Island status bar, Spotlight pill, app grid, Dock, and full-screen app sheets.

## Customization

Edit **`src/data/portfolio.ts`** to customize identity details, avatar (`public/images/logo.jpg`), bio, projects, work experience, education, skills, and social links.

## Development & Production

```bash
npm install
npm run dev      # Start Next.js Turbopack dev server
npm run lint     # Run ESLint
npm run build    # Build production bundle with Lightning CSS
npm run start    # Start production server
```
