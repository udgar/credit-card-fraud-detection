# Fraud Detection System - Frontend

This is the frontend application for the Credit Card Fraud Detection System, built with **Next.js**, **Tailwind CSS**, and **Shadcn UI**.

## Prerequisites

- **Node.js** (v18 or later)
- **Backend Service**: The Spring Boot backend (`cc-fraud-detection`) must be running on port `8080`.

## Getting Started

### 1. Install Dependencies

Navigate to the `frontend` directory and install the required packages:

```bash
cd frontend
npm install
```

### 2. Run the Development Server

Start the application in development mode:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to use the application.

The application proxies API requests to `http://localhost:8080` to communicate with the backend.

### 3. Build for Production

To create an optimized production build:

```bash
npm run build
npm start
```

## Features

- **Fraud Check Form**: Enter card details to assess risk.
- **Real-time Analysis**: Immediate feedback from the backend API.
- **Visual Risk Indicators**: Clear visual cues for Approved (Green) vs Rejected (Red) transactions.
