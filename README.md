# 🤟 ASL Sign Language Translator

> **Real-time American Sign Language finger-spelling translator** — translates hand gestures into letters, words, and sentences using your webcam.

<!-- TODO: Add a screenshot or GIF demo of the app here -->
<!-- ![Demo](demo.gif) -->

---

## 🎯 Project Purpose

This project is a **browser-based, real-time ASL (American Sign Language) finger-spelling translator**. It uses your computer's webcam to detect hand gestures and translate them into the English alphabet (A–Z), letter by letter, building up words and sentences on screen.

The goal is to bridge the communication gap between sign language users and non-signers, creating an accessible tool that runs entirely in the browser with **zero installation** — no Python, no backend, no servers required.

---

## 👥 Team & Academic Context

> **This project was created as part of a school exercise.**

| Detail | Info |
|--------|------|
| **Course / Class** | `Software Enginring Methods` |
| **School / Institution** | `VAMK` |
| **Team Members** | `George Boukouvalas, Tadvin Masud` |
| **Academic Year** | `Spring 2026` |
|

---

## ✨ Features

- **🖐️ Full 26-Letter Alphabet** — Detects all letters A through Z using static hand poses
- **📹 Real-Time Camera Feed** — Live webcam with hand skeleton overlay and joint visualization
- **🔤 Text Builder** — Automatically builds words as you spell letter by letter
- **📊 Confidence Meter** — Visual confidence bar showing detection accuracy per frame
- **⚡ FPS Counter** — Real-time frames-per-second display
- **📋 History Strip** — Scrolling ticker showing recently detected letters
- **⌨️ Text Controls** — Space, Backspace, Undo Word, Reset, and Copy-to-Clipboard buttons
- **⌨️ Keyboard Shortcuts** — `Space` to add space, `Backspace` to delete, `Escape` to reset
- **🎨 Modern Dark UI** — Premium glassmorphism design with smooth animations and Inter/JetBrains Mono typography
- **🌐 Zero Installation** — Runs entirely in the browser via CDN-loaded libraries

---

## 🛠️ Technology Stack

| Technology | Purpose | Version / Source |
|-----------|---------|-----------------|
| **[MediaPipe Hands](https://google.github.io/mediapipe/solutions/hands)** | Real-time hand detection & 21-landmark tracking | `@mediapipe/hands` via CDN |
| **[MediaPipe Camera Utils](https://google.github.io/mediapipe/solutions/camera_utils)** | Webcam capture & frame management | `@mediapipe/camera_utils` via CDN |
| **[MediaPipe Drawing Utils](https://google.github.io/mediapipe/solutions/drawing_utils)** | Rendering hand skeletons & landmarks on canvas | `@mediapipe/drawing_utils` via CDN |
| **[Fingerpose](https://github.com/andypotato/fingerpose)** | Gesture recognition — curl & direction matching | `fingerpose@0.1.0` via CDN |
| **HTML5 / CSS3 / JavaScript** | Frontend structure, styling, and application logic | Vanilla (no frameworks) |
| **[Google Fonts](https://fonts.google.com/)** | Typography — Inter (UI) + JetBrains Mono (data) | CDN |

### No Backend Required
The entire application runs **client-side in the browser**. All machine learning inference happens locally on the user's device using MediaPipe's WebAssembly/WebGL runtime. No data is sent to any server.

---

## ⚙️ How It Works

The translation pipeline has **4 stages** that run on every video frame:

```
┌──────────────┐    ┌──────────────────┐    ┌─────────────────┐    ┌──────────────┐
│   📹 WEBCAM   │ →  │  🖐️ MEDIAPIPE    │ →  │  🤌 FINGERPOSE   │ →  │  🔤 OUTPUT    │
│  Camera Feed  │    │  Hand Detection  │    │ Gesture Matching │    │ Letter/Text  │
└──────────────┘    └──────────────────┘    └─────────────────┘    └──────────────┘
```

### Stage 1: Camera Capture
The webcam captures video frames at 640×480 resolution using MediaPipe's Camera Utils.

### Stage 2: Hand Detection (MediaPipe Hands)
Each frame is processed by **MediaPipe Hands**, a pre-trained ML model that detects hands and extracts **21 3D landmark points** (fingertips, joints, wrist). These landmarks are the raw x, y, z coordinates of every joint in the hand.

### Stage 3: Gesture Recognition (Fingerpose)
The 21 landmark coordinates are fed into **Fingerpose**, which analyzes:
- **Curl state** of each finger: `NoCurl` (straight), `HalfCurl` (bent), `FullCurl` (closed)
- **Direction** of each finger: `VerticalUp`, `HorizontalLeft`, `DiagonalUpRight`, etc.

Fingerpose scores every potential letter against the current hand pose using weighted rules defined in `gestures.js`. The highest-scoring match above the confidence threshold (8.5/10) becomes the detected letter.

### Stage 4: Post-Processing & Disambiguation
Some letter pairs are too similar for Fingerpose alone (e.g., R vs U, C vs O). The app applies **raw landmark-based spatial checks** to disambiguate:
- **R vs U** — Measures horizontal gap between fingertips vs finger bases to detect crossing
- **C vs O** — Measures thumb-to-index tip distance to detect open arc vs closed circle

### Stage 5: Stability & Text Output
A detected letter must remain **stable for 6 consecutive frames** before being added to the text. After a letter is added, an **800ms cooldown** prevents duplicate rapid-fire insertions.

---

## 🚀 Getting Started

### Prerequisites
- A **modern web browser** (Chrome, Edge, Firefox — Chrome recommended for best MediaPipe performance)
- A **webcam** (built-in or external)
- A **local web server** (required for webcam access — browsers block camera on `file://` URLs)

### Installation & Running

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR-USERNAME/SAT0RU.git
   cd SAT0RU
   ```

2. **Start a local server** (choose one):
   
   **Option A — VS Code Live Server (easiest):**
   - Install the [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension
   - Right-click `index.html` → **"Open with Live Server"**
   
   **Option B — Python:**
   ```bash
   python -m http.server 8000
   ```
   Then open `http://localhost:8000` in your browser.
   
   **Option C — Node.js:**
   ```bash
   npx serve .
   ```

3. **Allow camera access** when your browser asks for permission.

4. **Start signing!** Position your hand in front of the webcam and perform gestures.

---

## 📂 Project Structure

```
SAT0RU/
├── index.html       # Main application — UI layout + hand tracking + gesture recognition logic
├── gestures.js      # All 26 letter gesture definitions (curl, direction, weights)
├── myStyles.css     # Complete UI styling — dark theme, glassmorphism, animations
├── README.md        # This file
└── package-lock.json
```

| File | Lines | Description |
|------|-------|-------------|
| `index.html` | ~437 | HTML structure + all JavaScript logic (MediaPipe setup, Fingerpose integration, text management, UI updates) |
| `gestures.js` | ~711 | 26 gesture definitions with weighted curl/direction rules per finger |
| `myStyles.css` | ~600+ | Dark theme CSS with glassmorphism panels, confidence bar, animations, responsive grid |

---

## 🤟 Gesture Reference Guide

### How to Read This Guide

Each letter shows the exact finger position you need to make:
- 🔼 = **Extended straight up** (NoCurl)
- ↗️ = **Extended at an angle** (diagonal/sideways)
- ➡️ = **Pointing sideways** (horizontal)
- 🪝 = **Half-bent / hooked** (HalfCurl)
- ✊ = **Fully curled into palm** (FullCurl)

> [!IMPORTANT]
> Letters **J, P, Q, S, and Z** are marked with ⚡**CUSTOM** because they use **non-standard gestures** designed specifically for reliable detection by the camera system. They do **NOT** match traditional ASL for those letters. This is intentional — the standard ASL gestures for these letters are either motion-based (J, Z) or too similar to other letters for a camera to distinguish reliably (S, P, Q).

---

### Gesture Family Overview

```
┌─────────────────────────────────────────────────────────────────────┐
│                    FINGER PATTERN FAMILIES                          │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  ✊ CLOSED FIST (all 4 fingers curled, thumb varies):               │
│     A = fist + thumb UP                                             │
│     E = fist (half-bent fingers) + thumb folded                     │
│     M = fist + thumb FULLY HIDDEN under fingers                     │
│     N = fist + thumb PEEKING sideways                               │
│     T = fist + thumb POKING UP between index & middle               │
│                                                                     │
│  ☝️ ONE FINGER UP:                                                  │
│     D = INDEX only up         (thumb half-curled)                   │
│     I = PINKY only up         (thumb curled)                        │
│  ⚡ Q = MIDDLE only up        (everything else curled)  [CUSTOM]    │
│     X = INDEX half-bent/hook  (everything else curled)              │
│                                                                     │
│  ✌️ TWO FINGERS UP:                                                 │
│     U = INDEX + MIDDLE up     (parallel, straight up)               │
│     V = INDEX + MIDDLE up     (spread apart, diagonal)              │
│     K = INDEX + MIDDLE up     (+ thumb extended up too)             │
│     R = INDEX + MIDDLE up     (crossed/overlapping)                 │
│  ⚡ S = INDEX + PINKY up      (rock on / horns 🤘)      [CUSTOM]    │
│  ⚡ P = RING + PINKY up       (last two fingers)        [CUSTOM]    │
│  ⚡ J = MIDDLE + RING up      (center two fingers)      [CUSTOM]    │
│                                                                     │
│  🤟 THREE FINGERS UP:                                               │
│     W = INDEX + MIDDLE + RING up     (pinky + thumb curled)         │
│     F = MIDDLE + RING + PINKY up     (index + thumb curled/circle)  │
│  ⚡ Z = THUMB + RING + PINKY out     (index + middle curled) [CUSTOM]│
│                                                                     │
│  🖐 FOUR FINGERS UP:                                                │
│     B = All four fingers up   (thumb folded in)                     │
│                                                                     │
│  👉 HORIZONTAL / SIDEWAYS:                                          │
│     G = INDEX pointing sideways       (+ thumb sideways)            │
│     H = INDEX + MIDDLE pointing sideways                            │
│     L = INDEX up + THUMB sideways     (L-shape)                     │
│                                                                     │
│  👌 CURVED / CIRCLE:                                                │
│     C = Wide open arc (fingers + thumb curve, gap between)          │
│     O = Tight closed circle (fingertips touching thumb)             │
│                                                                     │
│  🤙 THUMB + PINKY:                                                  │
│     Y = THUMB out + PINKY up (middle 3 curled, "hang loose")        │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

---

### Detailed Instructions Per Letter

#### A — Closed Fist, Thumb Up
| Thumb | Index | Middle | Ring | Pinky |
|-------|-------|--------|------|-------|
| 🔼 Up | ✊ Curled | ✊ Curled | ✊ Curled | ✊ Curled |

Make a tight fist. Stick your thumb straight up alongside your index finger.

---

#### B — Flat Open Hand
| Thumb | Index | Middle | Ring | Pinky |
|-------|-------|--------|------|-------|
| 🪝 Folded | 🔼 Up | 🔼 Up | 🔼 Up | 🔼 Up |

All four fingers straight up, held together. Thumb folded across your palm.

---

#### C — Wide Open Arc
| Thumb | Index | Middle | Ring | Pinky |
|-------|-------|--------|------|-------|
| ↗️ Sideways | ↗️ Curved | ↗️ Curved | ↗️ Curved | ↗️ Curved |

Curve all fingers and thumb into a wide "C" shape (like gripping a large cup). Keep a visible gap between thumb and fingers. Hand faces sideways.

---

#### D — Index Finger Up
| Thumb | Index | Middle | Ring | Pinky |
|-------|-------|--------|------|-------|
| 🪝 Bent | 🔼 Up | ✊ Curled | ✊ Curled | ✊ Curled |

Point your index finger straight up. Curl middle, ring, and pinky. Thumb touches the curled middle finger.

---

#### E — Bent Fist (Claw)
| Thumb | Index | Middle | Ring | Pinky |
|-------|-------|--------|------|-------|
| 🪝 Folded | 🪝 Half-bent | 🪝 Half-bent | 🪝 Half-bent | 🪝 Half-bent |

Bend all four fingers at the middle knuckle (claw shape) — not a full tight fist. Thumb folds across the front.

---

#### F — Three Fingers Up, Index-Thumb Circle
| Thumb | Index | Middle | Ring | Pinky |
|-------|-------|--------|------|-------|
| 🪝 Circle | ✊ Circle | 🔼 Up | 🔼 Up | 🔼 Up |

Touch index fingertip to thumb tip forming a circle. Extend middle, ring, and pinky straight up.

---

#### G — Index + Thumb Sideways
| Thumb | Index | Middle | Ring | Pinky |
|-------|-------|--------|------|-------|
| ➡️ Sideways | ➡️ Sideways | ✊ Curled | ✊ Curled | ✊ Curled |

Point index finger and thumb both sideways (horizontally). Curl everything else into a fist.

---

#### H — Two Fingers Sideways
| Thumb | Index | Middle | Ring | Pinky |
|-------|-------|--------|------|-------|
| ✊ Curled | ➡️ Sideways | ➡️ Sideways | ✊ Curled | ✊ Curled |

Point index and middle fingers sideways together. Curl ring, pinky, and thumb.

---

#### I — Pinky Up Only
| Thumb | Index | Middle | Ring | Pinky |
|-------|-------|--------|------|-------|
| ✊ Curled | ✊ Curled | ✊ Curled | ✊ Curled | 🔼 Up |

Make a fist. Extend only your pinky finger straight up.

---

#### ⚡ J — Center Two Fingers Up (CUSTOM)
| Thumb | Index | Middle | Ring | Pinky |
|-------|-------|--------|------|-------|
| ✊ Curled | ✊ Curled | 🔼 Up | 🔼 Up | ✊ Curled |

Curl index and pinky into your palm. Extend only your **middle and ring** fingers straight up. Curl thumb. Only the two center fingers should be visible.

---

#### K — Index + Middle + Thumb Up
| Thumb | Index | Middle | Ring | Pinky |
|-------|-------|--------|------|-------|
| 🔼 Up | 🔼 Up | 🔼 Up | ✊ Curled | ✊ Curled |

Extend index and middle straight up. Extend thumb up too, pressing it against the middle finger. Curl ring and pinky.

---

#### L — L-Shape (Index Up, Thumb Sideways)
| Thumb | Index | Middle | Ring | Pinky |
|-------|-------|--------|------|-------|
| ➡️ Sideways | 🔼 Up | ✊ Curled | ✊ Curled | ✊ Curled |

Index finger points straight up. Thumb extends sideways forming an "L" shape. Curl middle, ring, and pinky.

---

#### M — Fist, Thumb Fully Hidden
| Thumb | Index | Middle | Ring | Pinky |
|-------|-------|--------|------|-------|
| ✊ Hidden | ✊ Curled | ✊ Curled | ✊ Curled | ✊ Curled |

A tight fist with your thumb completely tucked under index, middle, and ring fingers. No part of thumb visible.

---

#### N — Fist, Thumb Peeking Sideways
| Thumb | Index | Middle | Ring | Pinky |
|-------|-------|--------|------|-------|
| 🪝 Sideways | ✊ Curled | ✊ Curled | ✊ Curled | ✊ Curled |

Make a fist. Let your thumb peek out sideways between your middle and ring fingers.

---

#### O — Tight Closed Circle
| Thumb | Index | Middle | Ring | Pinky |
|-------|-------|--------|------|-------|
| 🪝 Touching | 🪝 Curved | 🪝 Curved | 🪝 Curved | 🪝 Curved |

Curve all fingers and thumb inward to form a tight "O" circle. All fingertips touch or nearly touch the thumb tip.

---

#### ⚡ P — Ring + Pinky Up (CUSTOM)
| Thumb | Index | Middle | Ring | Pinky |
|-------|-------|--------|------|-------|
| ✊ Curled | ✊ Curled | ✊ Curled | 🔼 Up | 🔼 Up |

Curl index, middle, and thumb into your palm. Extend only your **ring and pinky** fingers straight up (your last two fingers).

---

#### ⚡ Q — Middle Finger Only Up (CUSTOM)
| Thumb | Index | Middle | Ring | Pinky |
|-------|-------|--------|------|-------|
| ✊ Curled | ✊ Curled | 🔼 Up | ✊ Curled | ✊ Curled |

Make a fist. Extend only your **middle finger** straight up. Keep everything else curled.

---

#### R — Index + Middle Crossed
| Thumb | Index | Middle | Ring | Pinky |
|-------|-------|--------|------|-------|
| ✊ Curled | 🔼 Up | 🔼↗️ Crossed | ✊ Curled | ✊ Curled |

Extend index and middle upward, but **cross your middle finger behind/over your index** (like a "fingers crossed" gesture). Curl everything else.

---

#### ⚡ S — Index + Pinky Up / "Rock On" 🤘 (CUSTOM)
| Thumb | Index | Middle | Ring | Pinky |
|-------|-------|--------|------|-------|
| ✊ Curled | 🔼 Up | ✊ Curled | ✊ Curled | 🔼 Up |

Curl middle and ring into your palm. Curl thumb down. Extend **index and pinky** straight up. You're making the "rock on" / "devil horns" 🤘 sign.

---

#### T — Tight Fist, Thumb Poking Up
| Thumb | Index | Middle | Ring | Pinky |
|-------|-------|--------|------|-------|
| 🪝 Poking Up | ✊ Curled | ✊ Curled | ✊ Curled | ✊ Curled |

Make a very tight fist. Push your thumb up so it pokes between your curled index and middle fingers, pointing upward.

---

#### U — Index + Middle Up, Parallel
| Thumb | Index | Middle | Ring | Pinky |
|-------|-------|--------|------|-------|
| ✊ Curled | 🔼 Up | 🔼 Up | ✊ Curled | ✊ Curled |

Extend index and middle straight up, held **close together and parallel** (both pointing straight up, no spread).

---

#### V — Peace Sign (Index + Middle Spread)
| Thumb | Index | Middle | Ring | Pinky |
|-------|-------|--------|------|-------|
| ✊ Curled | ↗️ Diagonal | ↗️ Diagonal | ✊ Curled | ✊ Curled |

Peace/victory sign — index and middle extended upward and **spread apart in a V-shape**.

---

#### W — Three Fingers Up
| Thumb | Index | Middle | Ring | Pinky |
|-------|-------|--------|------|-------|
| ✊ Curled | 🔼 Up | 🔼 Up | 🔼 Up | ✊ Curled |

Extend index, middle, and ring fingers straight up (like showing number 3). Curl pinky and thumb.

---

#### X — Index Finger Hooked
| Thumb | Index | Middle | Ring | Pinky |
|-------|-------|--------|------|-------|
| ✊ Curled | 🪝 Hooked | ✊ Curled | ✊ Curled | ✊ Curled |

Make a fist. Bend your index finger into a **hook/crooked shape** at the middle knuckle — half-bent, not straight and not fully curled.

---

#### Y — "Hang Loose" / Shaka 🤙
| Thumb | Index | Middle | Ring | Pinky |
|-------|-------|--------|------|-------|
| ↗️ Out | ✊ Curled | ✊ Curled | ✊ Curled | 🔼 Up |

Extend thumb outward to the side. Extend pinky straight up. Curl index, middle, and ring. The "hang loose" / "shaka" 🤙 sign.

---

#### ⚡ Z — Thumb + Ring + Pinky Out (CUSTOM)
| Thumb | Index | Middle | Ring | Pinky |
|-------|-------|--------|------|-------|
| ↗️ Out | ✊ Curled | ✊ Curled | 🔼 Up | 🔼 Up |

Curl index and middle into your palm. Extend **ring and pinky** straight up. Extend **thumb** outward (diagonal/sideways). Like the P gesture but with your thumb also sticking out.

---

### Master Summary Table

| Letter | Type | Thumb | Index | Middle | Ring | Pinky | Quick Description |
|--------|------|-------|-------|--------|------|-------|-------------------|
| **A** | ASL | 🔼 Up | ✊ | ✊ | ✊ | ✊ | Fist + thumb up |
| **B** | ASL | 🪝 | 🔼 Up | 🔼 Up | 🔼 Up | 🔼 Up | Flat hand, all 4 up |
| **C** | ASL | ↗️ | ↗️ | ↗️ | ↗️ | ↗️ | Wide open arc sideways |
| **D** | ASL | 🪝 | 🔼 Up | ✊ | ✊ | ✊ | Index only up |
| **E** | ASL | 🪝 | 🪝 | 🪝 | 🪝 | 🪝 | All fingers half-bent |
| **F** | ASL | 🪝 | ✊ | 🔼 Up | 🔼 Up | 🔼 Up | 3 up, index-thumb circle |
| **G** | ASL | ➡️ | ➡️ | ✊ | ✊ | ✊ | Index + thumb sideways |
| **H** | ASL | ✊ | ➡️ | ➡️ | ✊ | ✊ | Two fingers sideways |
| **I** | ASL | ✊ | ✊ | ✊ | ✊ | 🔼 Up | Pinky only up |
| **J** | ⚡ | ✊ | ✊ | 🔼 Up | 🔼 Up | ✊ | Center two fingers |
| **K** | ASL | 🔼 Up | 🔼 Up | 🔼 Up | ✊ | ✊ | Index+middle+thumb up |
| **L** | ASL | ➡️ | 🔼 Up | ✊ | ✊ | ✊ | L-shape |
| **M** | ASL | ✊ | ✊ | ✊ | ✊ | ✊ | Fist, thumb hidden |
| **N** | ASL | 🪝→ | ✊ | ✊ | ✊ | ✊ | Fist, thumb peeking |
| **O** | ASL | 🪝 | 🪝 | 🪝 | 🪝 | 🪝 | Tight closed circle |
| **P** | ⚡ | ✊ | ✊ | ✊ | 🔼 Up | 🔼 Up | Ring + pinky up |
| **Q** | ⚡ | ✊ | ✊ | 🔼 Up | ✊ | ✊ | Middle only up |
| **R** | ASL | ✊ | 🔼 Up | ↗️ X | ✊ | ✊ | Fingers crossed |
| **S** | ⚡ | ✊ | 🔼 Up | ✊ | ✊ | 🔼 Up | Rock on 🤘 |
| **T** | ASL | 🪝↑ | ✊ | ✊ | ✊ | ✊ | Fist, thumb poking up |
| **U** | ASL | ✊ | 🔼 Up | 🔼 Up | ✊ | ✊ | Two fingers parallel |
| **V** | ASL | ✊ | ↗️ | ↗️ | ✊ | ✊ | Peace sign ✌️ |
| **W** | ASL | ✊ | 🔼 Up | 🔼 Up | 🔼 Up | ✊ | Three fingers up |
| **X** | ASL | ✊ | 🪝 | ✊ | ✊ | ✊ | Index hooked |
| **Y** | ASL | ↗️ | ✊ | ✊ | ✊ | 🔼 Up | Hang loose 🤙 |
| **Z** | ⚡ | ↗️ | ✊ | ✊ | 🔼 Up | 🔼 Up | Thumb+ring+pinky out |

---

## 💡 Tips for Best Detection

1. **Lighting** — Use good, even lighting. Avoid backlighting (window behind you).
2. **Background** — A plain, uncluttered background helps hand detection.
3. **Distance** — Position your hand 30–60 cm (1–2 feet) from the camera.
4. **Stability** — Hold each gesture steady for about 1 second — the system needs 6 stable frames to register a letter.
5. **Palm facing camera** — Keep your palm facing the webcam for best landmark accuracy.
6. **Single hand** — The system tracks one hand at a time for maximum accuracy.

---

## 🔧 Configuration

Key parameters in `index.html` that you can adjust:

| Parameter | Default | Description |
|-----------|---------|-------------|
| `STABLE_THRESHOLD` | `6` | Number of consecutive frames a letter must be detected before adding to text |
| `COOLDOWN_MS` | `800` | Milliseconds between letter additions (prevents duplicates) |
| `minDetectionConfidence` | `0.7` | MediaPipe minimum hand detection confidence |
| `minTrackingConfidence` | `0.5` | MediaPipe minimum tracking confidence |
| Confidence threshold | `8.5` | Fingerpose minimum gesture match score (out of 10) |

---

## 🙏 Credits & Acknowledgments

### Original Repository
This project was built on top of the **[SAT0RU](https://github.com/reinesana/SAT0RU)** repository by **[@reinesana](https://github.com/reinesana)**, which was originally a cursed technique visualizer based on the anime series *Jujutsu Kaisen (呪術廻戦)*, using MediaPipe and Three.js to create interactive visual effects triggered by hand gestures.

We repurposed the MediaPipe hand-tracking foundation to build a full ASL sign language translator.

### Libraries & Frameworks
- **[MediaPipe](https://mediapipe.dev/)** by Google — Hand detection and landmark tracking
- **[Fingerpose](https://github.com/andypotato/fingerpose)** by [@andypotato](https://github.com/andypotato) — Gesture recognition engine
- **[Google Fonts](https://fonts.google.com/)** — Inter and JetBrains Mono typefaces

### AI Assistance
This project was built with the assistance of **AI coding tools** for gesture definition optimization, UI design, and code development.

---

## 📄 License

This project is for **educational purposes** as part of a school exercise. Please refer to the [original SAT0RU repository](https://github.com/reinesana/SAT0RU) for licensing information regarding the base code.

---

<div align="center">

**🤟 ASL Sign Language Translator**

*Real-time finger-spelling recognition powered by MediaPipe + Fingerpose*

Made with ❤️ for accessibility

</div>
