# 🎓 Mentorship Platform MVP

## 🚀 Overview
A real‑time mentorship platform built with **React + Firebase Firestore**.  
It connects juniors with seniors, tracks mentorship sessions, and maintains mentor profiles.  

This MVP demonstrates a complete mentorship loop: juniors raise requests, seniors accept and complete them, sessions are logged, slots decrement, and employees (admins/coordinators) oversee the system and can add new students.

---

## ✨ Roles & Features

### 👩‍🎓 Junior (Mentee)
- Raise requests for guidance on topics.  
- Track request status (`pending → accepted → completed`).  
- Receive mentorship sessions once seniors complete requests.  

### 👨‍🏫 Senior (Mentor)
- View pending requests assigned to them.  
- Accept requests → **slots decrement automatically** in their profile.  
- Complete requests → sessions logged with timestamps.  
- Leaderboard tracks mentor badges and ratings.  

### 🧑‍💼 Employee (Admin/Coordinator)
- Oversee all requests across juniors and seniors.  
- **Add new students (juniors) into the platform**, ensuring they are registered and can raise requests.  
- Validate mentor profiles and slot allocations.  
- Monitor system integrity and session logs.  
- Ensure dummy/test accounts don’t pollute session data.  
- Can manually adjust slots or ratings in backend for fairness.  

---

## 🛠️ Tech Stack
- **Frontend**: React, CSS  
- **Backend**: Firebase Firestore, Firebase Auth  
- **Database Collections**:  
  - `requests` → junior requests with status transitions  
  - `sessions` → completed mentorship logs  
  - `leaderboard` → mentor stats (badges, ratings)  
  - `profiles` → senior details (slots, skills, UID)  
  - `users` → employee/admin accounts and student records  

---

## 🔄 Flow Diagram
1. Employee adds a new student → stored in `users`.  
2. Junior raises request → stored in `requests`.  
3. Senior logs in → sees pending requests.  
4. Senior accepts → `acceptedAt` timestamp added, **slots decrement**.  
5. Senior completes → `completedAt` timestamp added.  
6. Session logged in `sessions`.  
7. Employee monitors → validates slots, ratings, and overall system integrity.  

---

## ✅ Testing Results
- Multiple requests tested successfully.  
- **Slots decremented correctly (10 → 7 → 6).**  
- Requests and sessions collections updated with timestamps.  
- Dummy seniors excluded from sessions, ensuring data integrity.  
- Employee role confirmed for backend oversight and **student addition**.  

---

## 📸 Demo Script
1. Employee adds a new student in Firestore → `users` collection updated.  
2. Log in as that student → raise a request.  
3. Log in as a senior → see pending request.  
4. Click **Accept** → request status changes to `accepted`, slots decrement.  
5. Click **Complete** → request status changes to `completed`.  
6. Check Firestore:  
   - `requests` updated with timestamps.  
   - `sessions` entry created.  
   - `profiles` slots decremented.  
7. Employee verifies system data and adjusts if needed.  

---

## 🏁 MVP Status
**Complete and demo‑ready.**  
This MVP demonstrates scalability, backend integrity, and recruiter‑ready polish, with clear roles for juniors, seniors, and employees (including student addition capability).
