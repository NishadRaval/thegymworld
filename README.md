# THE GYM WORLD

A high-end, Awwwards-winning luxury editorial website built for a premium gym facility. This project focuses heavily on severe contrast, massive typography, and butter-smooth web experiences, moving entirely away from basic generic layouts.

It includes a fully functional, secure **Admin Portal** powered by Firebase, allowing staff to manage gym memberships, track active subscriptions, and automatically flag expiring personnel.

## 🚀 Features

### Frontend Experience
- **Cinematic Editorial Design:** Heavy typography-driven layouts avoiding standard boxy containers.
- **Fluid Animations:** Custom fluid interactive cursor and staggering text reveals using Framer Motion.
- **Smooth Scrolling:** Native-feeling, buttery smooth page scroll hijacked seamlessly via `@studio-freight/react-lenis`.
- **Global Routing:** `ScrollToTop` integrations across all dynamic React Router dom pages.

### Backend Infrastructure (Firebase)
- **Staff Authentication:** Secure login portal (`/staff-login`) strictly isolated using Firebase Authentication. Nobody enters the dashboard without valid Firebase-level auth credentials.
- **Real-Time Members Database:** Fully integrated with Cloud Firestore. 
- **CRUD Operations:** Admins can Create, Read, Update, and Delete gym members natively from the dashboard.
- **Intelligent Tracking System:** The dashboard actively calculates the differences between the current date and a member's expiry date, automatically flagging members into `Active`, `Expiring Soon (<= 5 Days)`, or `Terminated` states.

## 🛠️ Tech Stack

- **Framework:** React 19 (via Vite)
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Scrolling:** Lenis (`react-lenis`)
- **Routing:** React Router DOM
- **Icons:** Lucide React
- **Backend Services:** Firebase (Authentication & Cloud Firestore)

## 💻 Local Development

### Prerequisites
Make sure you have Node.js installed on your machine.
You will also need to create a [Firebase Project](https://console.firebase.google.com/) and enable **Authentication (Email/Password)** and **Firestore Database**.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/NishadRaval/thegymworld.git
   cd thegymworld
   ```

2. Install the dependencies:
   ```bash
   npm install
   ```

3. Configure Environment Variables:
   Create a `.env` file in the root directory and add your Firebase configuration details:
   ```env
   VITE_FIREBASE_API_KEY="your_api_key_here"
   VITE_FIREBASE_AUTH_DOMAIN="your_app.firebaseapp.com"
   VITE_FIREBASE_PROJECT_ID="your_project_id"
   VITE_FIREBASE_STORAGE_BUCKET="your_storage_bucket"
   VITE_FIREBASE_MESSAGING_SENDER_ID="your_sender_id"
   VITE_FIREBASE_APP_ID="your_app_id"
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Access the site locally at `http://localhost:5173`. Make sure to manually add a staff user in your Firebase Authentication console to access the `/staff-login` portal!

## 📜 License
This project is built as a proprietary premium demonstration. All rights reserved.
