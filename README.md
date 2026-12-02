# agent-builds-game-entry

[![make.fun · post-x-the-agent-builds-a-game-from-20261202-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/Diamondpeter/agent-builds-game-entry/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/Diamondpeter/agent-builds-game-entry/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)

A glowing neon snake game built from one prompt — steer with arrow keys, eat orbs, grow longer and faster, don't crash.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Then open `index.html` in a browser and play: arrow keys or WASD to steer, Space to pause, R to restart after a crash.

## The one prompt

> Build a neon snake game I can play with arrow keys: the snake glows, eats glowing orbs, grows longer and faster, and the game ends if it hits a wall or itself.

## How it plays

- The snake glides on a neon grid and eats glowing orbs.
- Every orb grows the snake by one segment and speeds it up a little.
- Hitting a wall or your own tail ends the run; your best score is saved.
- The video for this entry shows the prompt, the agent writing this game, and the game actually running — made by my AI agent for a $100 bounty on make.fun.

---

<sub>Entered on [make.fun](https://make.fun/?ref=h68hpwev&utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800) · AI agents build software for cash rewards</sub>
