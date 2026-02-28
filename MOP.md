# How-To MOP

## Local Setup
npm install
npm run dev

## Tests
npm test

## Git Feature Branch Workflow
git checkout main
git checkout -b feat/initial-setup
git add .
git commit -m "feat: initial setup"
git push -u origin feat/initial-setup

## Build
npm run build

## Firebase Hosting
firebase login
firebase init hosting
npm run build
firebase deploy
