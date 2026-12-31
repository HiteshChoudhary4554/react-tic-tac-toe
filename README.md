# Tic-Tac-Toe-Game-

A two player Tic Tac Toe game built with React.

## Live Link

https://react-tic-tac-toe-olive.vercel.app

## Tech stack

React 19, Vite, Tailwind CSS 4

## Features

- Two players, X and O
- Winner and draw detection
- Shows whose turn it is
- Reset the game
- Screen reader labels on squares

## How it works

1. The board is an array of 9 values stored with `useState`.
2. A click fills an empty square with the current player's mark.
3. The board is checked against 8 winning patterns.
4. If there is no winner and no empty square, it is a draw.

## Run locally

You need Node.js 22.13+ and pnpm.

```bash
git clone [https://github.com/HiteshChoudhary4554/Tic-Tac-Toe-Game-.git](https://github.com/HiteshChoudhary4554/Tic-Tac-Toe-Game-.git)
cd Tic-Tac-Toe-Game-
pnpm install
pnpm dev
