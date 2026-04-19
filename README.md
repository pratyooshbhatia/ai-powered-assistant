# AI-Powered Study Companion

## 🎯 Problem Statement
Students struggle to manage study schedules, organize topics, and revise effectively. Study materials are often scattered, and visibility into weak areas is low. **StudyCompanion** is an AI-integrated management system that helps students organize subjects, track tasks, and use AI to generate summaries and study aids.

## ✨ Key Features
*   **Subject & Topic Hierarchy:** Organize your learning into high-level subjects and detailed topics.
*   **Intelligent Task Management:** Create study tasks with deadlines and priorities, categorized by status (Pending, Overdue, Completed).
*   **AI Study Assistant:** Powered by GPT-3.5, generate summaries, practice questions, and flashcards for any topic.
*   **Revision Planner:** Automatically schedule and track revision cycles to improve long-term retention.
*   **Visual Dashboard:** Track your progress with interactive charts (Progress by Subject, Task Distribution).
*   **Global State Management:** Built with React Context API and custom hooks for scalable architecture.

## 🛠️ Tech Stack
*   **Frontend:** React (Vite)
*   **State Management:** Context API & Custom Hooks (`useTasks`, `useSubjects`, `useProgress`)
*   **Visualizations:** Recharts
*   **AI Integration:** Axios (OpenAI API support)
*   **Styling:** Vanilla CSS with a premium glassmorphism theme
*   **Utilities:** `date-fns`, `framer-motion`, `react-calendar`, `react-toastify`

## 🚀 Getting Started

1.  **Install Dependencies:**
    ```bash
    npm install
    ```

2.  **AI Configuration (Optional):**
    Open the **AI Tools** page in the app. You can enter your OpenAI API key there to enable real GPT-powered generation. If left blank, the app uses a **Mock AI mode** so you can still demonstrate the functionality without a key.

3.  **Run Development Server:**
    ```bash
    npm run dev
    ```

## 🏗️ Folder Structure
*   `/src/context`: Global StudyContext for state persistence.
*   `/src/hooks`: Custom hooks for logic separation.
*   `/src/pages`: Feature-rich views for Dashboard, Tasks, Subjects, etc.
*   `/src/services`: AI generation logic.
*   `/src/index.css`: Custom premium design system.
