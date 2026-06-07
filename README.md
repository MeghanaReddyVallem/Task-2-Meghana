# To-Do List Application

## Description
This project is a simple To-Do List Application developed as part of the Full Stack Development Internship - Week 2 Task. The application allows users to add, view, and delete tasks using RESTful APIs built with Node.js and Express.js.

## Features

- Add new tasks
- View all tasks
- Delete existing tasks
- Input validation
- REST API implementation
- Postman API testing

## Technologies Used

- Node.js
- Express.js
- JavaScript
- REST APIs
- Postman

## APIs Implemented

### GET API
Retrieves all tasks from the application.

### POST API
Adds a new task to the task list.

### DELETE API
Removes a task from the task list.

## Validation

The application validates user input before adding tasks to ensure required fields are not empty.

## Testing

All APIs were tested using Postman to verify functionality and response handling.

## Project Structure

```text
Todo-List/
│
├── public/
├── server.js
├── package.json
├── package-lock.json
├── README.md
└── .gitignore
```

## How to Run

1. Install dependencies:

```bash
npm install
```

2. Start the server:

```bash
node server.js
```

3. Open the application in your browser.

## Learning Outcomes

- Understanding Node.js fundamentals
- Building servers using Express.js
- Creating RESTful APIs
- Implementing GET, POST, and DELETE requests
- Applying input validation
- Testing APIs using Postman
