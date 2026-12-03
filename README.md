# Missions & Sidequests

A phone app that turns real-life goals into a role-playing game: finish tasks in real life and your character levels up. I built it to make slow progress on personal goals feel rewarding day to day.

## Who it's for
Anyone who struggles to stick with long-term goals and is motivated by visible progress.

## What it does
- Sets eight starting traits, such as discipline and empathy, from a short personality quiz.
- Lets you rebalance them within a fixed budget, then locks them. After that they only rise by doing things.
- Gives you one main mission with checkpoints and a growing list of side quests across health, wealth, relationships and lifestyle.
- Asks for a note, and optionally a photo, before you claim points for a quest.
- Charts your traits and keeps a logbook.
- Suggests new quests with AI on request. You approve or dismiss each one.

## What goes wrong without it
Progress on big goals is slow and invisible, so motivation fades before results show.

## How it's built
- React and TypeScript with Vite; installable on a phone.
- All data stays on the device. No server or account.
- Quest suggestions use Anthropic's Claude with structured output, checked before they enter the game. Players supply their own key; without one, the app uses 12 starter quests.

## How to run it
```
npm install
npm run dev
```
