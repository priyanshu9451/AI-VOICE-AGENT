# AI Task Manager

## Project Overview

**AI Task Manager** is a modern, intuitive web application designed to streamline task management using AI-driven automation. It allows users to create, track, and organize tasks efficiently while providing predictive insights to optimize productivity. The application is built with a full-stack JavaScript approach (MERN stack) and emphasizes clean UI/UX, responsive design, and seamless user experience.

---

## Key Features

- **Task Management**: Create, update, and delete tasks with ease.
- **Categorization**: Organize tasks into custom lists (e.g., Work, Personal, Urgent).
- **Notes & Details**: Add detailed notes to each task for better context.
- **AI Automation**: Smart suggestions for task prioritization and reminders.
- **Responsive UI**: Fully responsive design compatible with mobile and desktop.
- **Real-time Updates**: Tasks update instantly without page reloads.
- **Future Scalability**: Designed to integrate advanced AI modules and third-party APIs.

---

## 🛠️ Technologies Used

| Layer            | Technology                           |
| ---------------- | ------------------------------------ |
| **Frontend** | React.js, TailwindCSS, Axios         |
| **Backend** | Node.js, Express.js                  |
| **Database** | MongoDB                              |
| **AI/Automation**| JavaScript (Custom Logic)            |
| **Dev Tools** | VSCode, Postman, Git                 |

<br>

## 📁 Project Structure
<img width="201" height="371" alt="Screenshot 2025-09-16 133703" src="https://github.com/user-attachments/assets/cae75a38-3aa3-4f5a-8254-7f810e5ad931" />

```bash
AI-Task-Manager/
│
├─ backend/               # Node.js + Express server
│   ├─ models/            # MongoDB schema models
│   ├─ routes/            # API routes
│   └─ controllers/       # Business logic for API
│
├─ frontend/              # React app
│   ├─ components/        # Reusable UI components
│   ├─ pages/             # Page-level components
│   ├─ services/          # API services (Axios)
│   └─ styles/            # CSS/Tailwind styles
│
├─ README.md              # Project documentation
├─ package.json           # Dependencies
└─ .gitignore

⚙️ Installation & Setup
Prerequisites
Node.js

MongoDB
```
1. Clone the repository
```bash
git clone [https://github.com/yourusername/ai-task-manager.git](https://github.com/yourusername/ai-task-manager.git)
cd ai-task-manager
```
2. Install dependencies
Backend:
```bash
cd backend
npm install
```
3. Configure environment variables
Create a .env file in the backend/ directory with the following content:
```bash
MONGO_URI=<Your MongoDB URI>
PORT=5000
```
<br>

🚀 Run the Application
Backend:
```bash
node index.js
```
Frontend: 
```bash
npm run dev
```
The app should now be running at http://localhost:3000.

<br>

📝 Usage
Adding a Task: Click Add Task, fill in the title, category, and notes, then click Save.

Editing/Deleting a Task: Click the edit/delete icon next to the task.

Categorizing Tasks: Select or create a custom category to filter tasks.

AI Automation: The system can suggest priority tasks based on due dates and importance.

<br>

📈 Future Enhancements
Integration with calendar and email services.

Advanced AI analytics for productivity trends.

Notifications and reminders for tasks.

Collaborative task management with team features.

<br>

📸 Screenshots
<img width="1083" height="542" alt="Screenshot 2025-09-16 133510" src="https://github.com/user-attachments/assets/bd69bd07-939d-4e76-a584-dda9de931836" />
<img width="1097" height="393" alt="Screenshot 2025-09-16 133523" src="https://github.com/user-attachments/assets/f27a0e79-d921-48fa-8bd8-bc2c156a1d0c" />


<br>

<br>

👤 About the Developer
Priyanshu Bhatt – B.Tech Student at NIET Greater Noida

Passionate about web development, AI integration, and building intuitive applications. Experienced in MERN stack, Laravel, Vue.js, and advanced UI/UX design.
























