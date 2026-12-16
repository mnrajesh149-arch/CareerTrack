# CareerTrack – Internship Application Tracker

## 1. Project Description

CareerTrack is a MERN-stack web application designed to help students and job seekers organize and track their internship applications in one place.

Users can manage application details, monitor application statuses, and view an overview of their application progress through a dashboard.

## 2. Features and Functionality

- Dashboard displaying application statistics.
- Add internship and job application details.
- Track application statuses:
  - Applied
  - Interview
  - Selected
  - Rejected
- View application records in a table.
- Search and filter applications.
- Store application data in MongoDB.
- Backend API for application management.
- Input validation and error handling.

*Only describe features as completed if they have been tested in the submitted version.*

## 3. Technologies Used

**Frontend**
- React
- Vite
- JavaScript
- CSS

**Backend**
- Node.js
- Express.js
- REST API

**Database**
- MongoDB
- Mongoose

**Development Tools**
- Visual Studio Code
- Git and GitHub
- Code0

## 4. Application Architecture

CareerTrack follows a client-server architecture.

```text
React Frontend
      |
      | HTTP Requests
      v
Express.js REST API
      |
      v
Controllers and Validation
      |
      v
Mongoose Models
      |
      v
MongoDB Database
```

The React frontend provides the user interface. The Express backend handles API requests, validation, and application management. Mongoose connects the backend to MongoDB.

## 5. Setup and Installation

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or a local MongoDB server
- Git

### Clone the repository

```bash
git clone https://github.com/mnrajesh149-arch/CareerTrack.git
cd CareerTrack
```

### Install backend dependencies

```bash
cd backend
npm install
```

### Configure backend environment variables

Create a `.env` file inside the `backend` folder:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Replace the placeholder with your own MongoDB connection string. Do not upload `.env` or database credentials to GitHub.

### Install frontend dependencies

Open another terminal:

```bash
cd frontend
npm install
```

## 6. Run the Application

### Start the backend

From the `backend` folder:

```bash
npm run dev
```

The backend API runs at:

`http://localhost:5000`

Health check:

`http://localhost:5000/api/health`

### Start the frontend

From the `frontend` folder:

```bash
npm run dev
```

Open the local URL printed by Vite in your browser. The frontend and backend must both be running.

## 7. Screenshots and Demonstration

Add screenshots of the actual working application here.

Suggested screenshots:
- Dashboard
- Add Application form
- Application list
- Search and status filtering
- Successful application creation

Example:

```md
![CareerTrack Dashboard](screenshots/dashboard.png)
![Add Application](screenshots/add-application.png)
```

Create a `screenshots` folder in the repository and add the corresponding images before submitting.

## 8. AI Development Experience – Code0

Code0 was used as an AI-assisted development tool through Visual Studio Code during the development of CareerTrack.

It helped with generating and organizing application code and supporting the implementation of frontend and backend functionality.

AI-generated code was reviewed, run, and checked independently during development. The tool supported development, while implementation decisions, debugging, and verification were carried out as part of the development process.

## 9. Code0 Development Activities

The following activities are supported by the available Code0 task records:

### Task 1: Frontend Dashboard Development
- Used Code0 to help build the CareerTrack frontend dashboard.
- Reviewed the generated React components and interface.
- Independently checked the dashboard by running the frontend locally.
- Outcome: Frontend dashboard and application interface created.

### Task 2: Backend API Foundation
- Used Code0 to help establish the Express and Mongoose backend.
- Reviewed the API routes, validation, and error-handling implementation.
- Independently checked the backend using local API requests and the health endpoint.
- Outcome: Backend foundation and application API created.

*Add three to five genuine Code0 activities in total. Include additional tasks only when they are supported by your actual Code0 history.*

## 10. Future Improvements

- User authentication and individual accounts.
- Analytics and application progress reports.
- Improved application reminders.
- Additional dashboard features.

## 11. Author

Developed as a MERN-stack internship assessment project.

**GitHub:** https://github.com/mnrajesh149-arch/CareerTrack
