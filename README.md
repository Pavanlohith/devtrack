# DevTrack - Personal Productivity Dashboard

React + Node.js + MongoDB app with no login.

## Features

- Dashboard summary
- To-do list with tick mark
- Problems solved tracker using count
- Job application tracker
- Date-wise graphs using Recharts
- Almost all fields optional

## Run Backend

```bash
cd server
npm install
cp .env.example .env
npm run dev
```

MongoDB should run locally, or replace `MONGO_URI` with MongoDB Atlas URL.

## Run Frontend

```bash
cd client
npm install
npm run dev
```

Open Vite URL in browser.

## Required Fields

Task: title

Problems: count

Jobs: company
