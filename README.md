# 🍲 Global Kitchen - Recipe Explorer

A modern, responsive React application built with **Vite** that allows users to explore a variety of delicious recipes fetched from the **FreeAPI** ecosystem.

## Features

- **Dynamic Data Fetching:** Utilizes top-level await to fetch real-time meal data.
- **Structured Grid Layout:** A clean, organized UI that adapts to different screen sizes.
- **Smart Text Truncation:** Uses CSS Line Clamping to keep recipe descriptions consistent and neat.
- **Responsive Design:** Optimized for mobile, tablet, and desktop views.
- **Direct Links:** Includes quick access to YouTube tutorials and original recipe sources[cite: 1].

## Tech Stack

- **Framework:** [React](https://reactjs.org/)[cite: 1]
- **Build Tool:** [Vite](https://vitejs.dev/)[cite: 1]
- **Styling:** CSS3 (Custom Grid & Flexbox)[cite: 1]
- **API:** [FreeAPI.app](https://freeapi.app/) (Public Meals Endpoint)[cite: 1]

## Installation

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/your-username/global-kitchen.git](https://github.com/your-username/global-kitchen.git)
   cd global-kitchen

2.  **Install Dependency**
     ```bash
     pnpm install
     ```

3. **Run Developnment Server**
   ```bash
   pnpm dev
   ```

## 📂 Project Structure
├── src/
│   ├── App.jsx    # Main application logic & API fetching
│   ├── App.css    # Modern Grid-based styling
│   └── main.jsx   # Entry point
├── public/        # Static assets
└── index.html     # HTML template   

##  API Reference
This project uses the following endpoint from FreeAPI:
https://api.freeapi.app/api/v1/public/meals

[https://api.freeapi.app/]