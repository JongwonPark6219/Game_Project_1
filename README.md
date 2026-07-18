# Obstacle Avoidance Game

A simple 2D browser game built with Phaser 3 and Vite. Move left and right, jump over obstacles, and survive as long as you can.

## Controls

| Key | Action |
|-----|--------|
| A / Left Arrow | Move left |
| D / Right Arrow | Move right |
| Space / Up Arrow | Jump |
| R | Restart (game over screen) |

## Getting started

```bash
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

## Build for production

```bash
npm run build
npm run preview
```

## How to play

Obstacles spawn from the right and move toward you. Jump over them or dodge by moving left and right. Each second you survive adds 1 point. Hit an obstacle and it's game over — press **R** or click **Play Again** to try again.
