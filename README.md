# Breathe ESG - Analyst Dashboard (Frontend)

## Overview
This is the frontend client for the Breathe ESG data pipeline. Built with React and Vite, it serves as an interactive dashboard for Data Analysts and Sustainability Leads to review, correct, and approve multi-source ESG (Environmental, Social, and Governance) data before it is finalized for auditing.

**Live Deployment:** [https://breathe-esg-frontend-ivory.vercel.app/]

## Core Features
* **Decoupled Architecture:** Communicates asynchronously with the Django REST API backend.
* **Deterministic Status Workflows:** Visualizes data across three core states: `PENDING`, `FLAGGED`, and `APPROVED`.
* **Rapid Correction UI:** Allows analysts to seamlessly fix anomalies in flagged records (e.g., zero-distance flights or missing facility IDs) via lightweight prompt interventions.
* **Real-time Patching:** Uses `PATCH` requests to update the database state instantly without requiring full page reloads.

## Tech Stack
* **Framework:** React + Vite
* **HTTP Client:** Axios
* **Deployment:** Vercel Edge Network

## Local Setup

1. **Clone the repository:**
   ```bash
   git clone <https://github.com/deepakG18/breathe-esg-frontend>
   cd breathe-esg-frontend

2. **Install dependencies:**
   ```bash
   npm install

3. **Run the development server:**
   ```bash
   npm run dev 
    
The application will be available at http://localhost:5173.