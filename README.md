# Game Hub

A browser-based game collection built with **Phaser 3** and **Vite**. Launch the app to open a start menu, then pick a game to play.

## Games

| Game | Description |
|------|-------------|
| **Obstacle Avoidance** | Run, jump, and dodge goblins. Survive as long as you can. |
| **Snake** | Eat food, grow longer, and avoid walls and your own tail. |

## Prerequisites

- [Node.js](https://nodejs.org/) 18 or later (includes npm)

Check your install:

```bash
node --version
npm --version
```

## Quick start

```bash
git clone https://github.com/JongwonPark6219/Game_Project_1.git
cd Game_Project_1
npm install
npm run dev
```

Open the URL Vite prints in your browser (typically `http://localhost:5173`).

### Windows PowerShell note

If `npm run dev` fails with a script execution policy error, use one of these instead:

```powershell
npm.cmd run dev
```

Or double-click **`dev.bat`** in the project folder.

To fix PowerShell permanently for your user account (run once):

```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

## Controls

### Menu

- Click a game card to start playing.

### Obstacle Avoidance

| Key | Action |
|-----|--------|
| A / Left Arrow | Move left |
| D / Right Arrow | Move right |
| Space / Up Arrow | Jump |
| Esc | Return to main menu |
| R | Replay (game over screen) |
| M | Main menu (game over screen) |

### Snake

| Key | Action |
|-----|--------|
| Arrow keys / WASD | Change direction |
| Esc | Return to main menu |
| R | Replay (game over screen) |
| M | Main menu (game over screen) |

## Build for production

```bash
npm run build
npm run preview
```

The built files are output to the `dist/` folder.

## Project structure

```
src/
├── config/          # Game settings and game list
├── entities/        # Obstacle Avoidance characters
├── scenes/          # Phaser scenes (menu, games, game over)
└── main.js          # App entry point
```

## Tech stack

- Phaser 3 — 2D game engine
- Vite — dev server and bundler
- Vanilla JavaScript
