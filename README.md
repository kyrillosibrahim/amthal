# Amthal

An Arabic quiz app for Proverbs study: players take chapter-based multiple-choice quizzes and see scores and a leaderboard, with an admin panel to manage questions.

![Angular](https://img.shields.io/badge/Angular-9.1-DD0031?style=flat-square&logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3.8-3178C6?style=flat-square&logo=typescript&logoColor=white)
![RxJS](https://img.shields.io/badge/RxJS-6.5-B7178C?style=flat-square&logo=reactivex&logoColor=white)

## ✨ Features

- Player login by name
- Eight chapters ("days"); only chapters activated by the admin are available
- Multiple-choice quiz per chapter with automatic scoring
- Results page with a score message and per-chapter leaderboard
- Admin panel: activate chapters, add and delete questions, view all results
- Arabic (RTL) interface
- No backend: data is stored in the browser's `localStorage`

## 🧰 Tech Stack

- Angular 9, TypeScript, RxJS
- Browser `localStorage` for persistence

## 🚀 Getting Started

```bash
npm install
npm start        # ng serve, http://localhost:4200
npm run build    # production build
```

## ⚙️ Configuration

> **Demo only:** the admin password is hard-coded in `src/app/services/storage.service.ts` as a demo value. Change it before any real use. Because everything runs in the browser, this is not real security.

## 📁 Project Structure

```
src/app/
  components/   login, home, quiz, results, admin
  services/     quiz.service, storage.service
  models/       quiz.model
```

## 👤 Author

**Kyrillos Ibrahim** - Front-End Developer (Angular)

- GitHub: [kyrillosibrahim](https://github.com/kyrillosibrahim)
- LinkedIn: [Kyrillos Ibrahim](https://www.linkedin.com/in/kyrillos-ibrahim-259217255/)
