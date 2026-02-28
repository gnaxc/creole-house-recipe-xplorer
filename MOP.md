# How-To MOP

My Step by Step Method of Procedure to assist with the setup, Configuration, and build out. This is very complicated process but if it's broken down into bit size chucks, it's manageable.  :)

## 1. Local Setup
NOTE: My environment variables:
Node version:  24.12.0 
NPM version: 11.6.2 
/home/gdevops/.npm-global/lib 
└── firebase-tools@15.7.0 
RHEL 10 - Linux sandcrawler 6.12.0-124.39.1.el10_1.x86_64
=========================================================

Open terminal and go to project folder:

cd ~/Projects/"JSCRIPT 320 B"/creole-house-recipe-xplorer

Install dependencies:

npm install
Start development server:
npm run dev

Open browser:
http://localhost:5173

or run npm run dev -- --host 

## 2. Run Tests

Run unit tests:
npm test

## 3. Build Project

Create production build:
npm run build
Verify build folder exists:
ls dist


## 4. Firebase Setup

Login to Firebase:

firebase login
Initialize hosting:
firebase init hosting
Select:
Create new project
Project ID: creole-house-recipe-xplorer
Public directory:dist
Configure as single page app:Yes
Automatic GitHub deploy:No

## 5. Deploy Application

Build project:npm run build
Deploy:firebase deploy

Copy Hosting URL.

## 6. Update README

Update with any new details from class.

## 7. GitHub Setup (CLI)

Login to GitHub:
gh auth login
Verify login:
gh auth status

## 8. Initialize Git Repository

git init
git branch -M main
git add .
git commit -m "initial commit"


## 9. Create GitHub Repository

gh repo create creole-house-recipe-xplorer \
--public \
--source=. \
--remote=origin \
--push


## 10. Create Feature Branch

git checkout -b feature-final-project


## 11. Commit README Changes

git add README.md
git commit -m "update readme and deployment url"
git push -u origin feature-final-project


## 12. Create Pull Request

gh pr create \
--base main \
--head feature-final-project \
--title "Final Project Updates" \
--body "Final submission updates"


## 13. Merge Pull Request
NOTE: I used this to fix some issues I had but it is not needed in the class because I'll send the details off to Chris for grading.

gh pr merge --merge --delete-branch


## 14. Sync Local Repository

git checkout main
git pull origin main


## 15. Verify Repository

git status
git branch
git log --oneline


## 16. Create Submission Zip

NOTE:  This is only needed if Instructor requires it to be uploaded. I think we can do PR.

zip -r final-project.zip . \
-x "node_modules/*" \
-x "dist/*" \
-x ".git/*"

## 17. Update Web App

To update what’s live on your Firebase web app, you just build again and deploy again

cd ~/Projects/"JSCRIPT 320 B"/creole-house-recipe-xplorer
firebase login
npm run build
firebase deploy

Because I had this issue.  Here are the steps for:
If deploy updates the wrong site

See what project you’re using:

firebase projects:list
firebase use

If needed, switch:

firebase use <YOUR_FIREBASE_PROJECT_ID>

Then deploy again:

firebase deploy