# NetVisor | Network Operations Dashboard

A high-performance, cyberpunk-themed network monitoring dashboard built with **React**, **Three.js**, and **Tailwind CSS**. Designed as a premium portfolio piece to demonstrate skills in 3D data visualization and real-time telemetry.

## 🚀 Features

- **3D Interactive Globe**: Procedurally generated 15-node network graph on a semi-transparent, glowing globe using `React Three Fiber`.
- **Dynamic Traffic Pulses**: Animated "data packets" traveling along arcs between global regions.
- **Real-Time Telemetry**: High-frequency AreaCharts (60ms updates) tracking Network Latency and Packet Loss using `Recharts`.
- **Interactive HUD**: User-responsive elements including node-hover tooltips, dispatch diagnostic notifications, and a terminal-style operational log.
- **Micro-Animations**: Smooth UI transitions powered by `Framer Motion` and high-performance CSS animations.
- **Modern Tech Stack**: React (Vite), TypeScript, Tailwind CSS 4, Lucide Icons.

## 🛠️ Tech Stack

- **Framework**: React 19 (Vite)
- **3D Engine**: Three.js / React Three Fiber
- **Data Visualization**: Recharts
- **Animations**: Framer Motion
- **Styling**: Tailwind CSS 4
- **Icons**: Lucide React

## 📦 Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```

## 🎨 Design Philosophy

Inspired by sci-fi "Control Center" aesthetics, the dashboard uses a custom color palette:
- **Cyber Blue**: `#00f2ff` (Primary actions, nominal status)
- **Cyber Magenta**: `#ff00ff` (Telemetry warnings, critical jobs)
- **Dark Space**: `#050505` (Deep space foundation)

The UI utilizes **glassmorphism** panels and **neon glow** effects to create an expensive, enterprise-grade feel.
