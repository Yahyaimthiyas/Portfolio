# 🌌 Galaxy Portfolio

A futuristic, interactive portfolio website built with Next.js 16, TailwindCSS, and MongoDB.
Features a command-line interface (Terminal), 3D animations, and a secure backend for messaging.

![Portfolio Preview](public/hero-preview.png)

## 🚀 Features

*   **Immersive UI**: Glassmorphism, 3D Warp Effects, and Sound Design.
*   **Interactive Terminal**: A fully functional command line hidden in the UI.
    *   Command: `help` to see available tools.
    *   Command: `login` (Hidden) for admin access.
*   **Secure Backend**:
    *   **MongoDB Integration**: Stores messages and admin credentials.
    *   **JWT Authentication**: Secure API routes.
    *   **Submission Tokens**: Every contact form message gets a unique digital receipt token.

## 🛠️ Installation

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/yourusername/portfolio.git
    cd portfolio
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Setup Environment Variables**:
    Create a `.env.local` file in the root directory:
    ```env
    MONGODB_URI=mongodb://localhost:27017/portfolio
    JWT_SECRET=your-super-secret-key-123
    ```

4.  **Run the application**:
    ```bash
    npm run dev
    ```
    Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🔐 Admin Access

This portfolio includes a hidden Admin layer.

1.  Open the **Terminal** (click the code icon).
2.  Type `login <password>`. 
    *   *Default Password*: `admin123` (Change this in MongoDB for production!).
3.  Once authenticated, type `inbox` to view encrypted messages from the database.

## 📂 Project Structure

*   `/app`: Next.js App Router pages and API routes.
*   `/components`: React components (Terminal, Hero, etc.).
*   `/lib`: Database connection helpers.
*   `/models`: Mongoose schemas (Admin, Message).

---
*Built by Yahya Imthiyas*
