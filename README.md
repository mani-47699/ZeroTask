# ZeroTask

A simple full-stack task management application built using JavaScript, Node.js, Express.js and SQLite.

## Screenshot

![ZeroTask Application](screenshot.png)

## Features

- Create, view and delete tasks
- Persistent storage using SQLite
- REST API-based client-server communication
- Automatic database and table creation
- Input validation and database error handling
- Clean, dark-themed user interface

## Technology Stack

- Frontend: HTML, CSS, JavaScript
- Backend: Node.js, Express.js
- Database: SQLite
- Communication: REST APIs, Fetch API

## System Architecture

    Frontend (HTML, CSS, JavaScript)
                  |
              REST API
                  |
         Node.js + Express.js
                  |
            SQLite Database

## REST API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | / | Check server status |
| GET | /tasks | Retrieve all tasks |
| POST | /tasks | Create a new task |
| DELETE | /tasks/:id | Delete a task |

## Installation and Setup

Prerequisite: Node.js and npm.

1. Clone or download this repository.

2. Navigate to the Backend directory:

   ```bash
   cd Backend
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the backend server:

   ```bash
   node Server.js
   ```

5. Open Frontend/index.html in your browser.

The backend runs at http://localhost:3000.

The SQLite database is automatically created when the server starts.

## Learning Outcomes

- Full-stack application development
- REST API implementation
- Frontend and backend integration
- SQL queries and database management
- Asynchronous JavaScript
- Persistent data storage

## Author

Manikanta Swaminatha
