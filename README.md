# 🚀 New Addon: Applications & Utility Branch

## Overview
This branch introduces secure utilities and data‑handling add‑ons for the mentorship platform. It focuses on **safe imports, environment‑based configuration, and seed updates**, ensuring recruiter‑ready hygiene while showcasing hackathon‑level innovation.

---

## ✨ Features
- 🔒 Environment‑based configuration for safer imports (`importData.js`, `uploadProfiles.js`)
- ⚡ Updated seed script (`seed.cjs`) for streamlined data initialization
- 🛡️ Secure refactor to remove hardcoded values and enforce `.env` usage
- 🧩 Utility enhancements designed for extensibility in hackathon demos and production setups

---

## 📜 Commit Saga
- **`refactor: reintroduce safe importData.js and uploadProfiles.js using env variables`**  
  → Migrated scripts to use environment variables, eliminating hardcoded secrets.
- **`chore: update seed.cjs`**  
  → Updated seeding logic for consistent test/demo data.
- **Earlier groundwork commits**  
  → Established base utilities for addon integration.

---

## ⚙️ Setup Instructions
1. Clone the repository:
   ```bash
   git clone <repo-url>
   cd react-crash-2024
   git checkout new-addon-applications-and-utility
