<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# StressSense-AI

StressSense AI is an interactive web application built with React, Vite, and Tailwind CSS. It serves as a dashboard and demonstration for a multimodal stress detection system. Rather than relying on a single metric, it intelligently combines simulated physiological data, self-reporting, and real-time computer vision to predict user stress levels.

This repository contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/bca11a01-089c-40b7-a656-fbcb8c824035

## Run Locally

**Prerequisites:** Node.js

1. Install dependencies:
   ```bash
   npm install
   ```
2. Set the `GEMINI_API_KEY` in `.env.local` to your Gemini API key:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```
3. Run the app:
   ```bash
   npm run dev
   ```
