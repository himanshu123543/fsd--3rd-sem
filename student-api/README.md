# Student Records REST API

A REST API to manage student records, built with Node.js, Express.js, and MongoDB (Mongoose).

## Features
- Add, view, update, and delete student records
- Filter students by minimum age
- Email must be unique
- Age must be at least 18
- Proper error messages and HTTP status codes

## Tech Stack
- Node.js
- Express.js
- MongoDB with Mongoose
- dotenv

## Setup

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd student-api
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root folder (copy from `.env.example`):
   ```
   MONGO_URI=mongodb://127.0.0.1:27017/studentDB
   PORT=3000
   ```

4. Start the server:
   ```bash
   npm start
   ```

## API Endpoints

| Method | Route            | Description                              | Success Status |
|--------|------------------|------------------------------------------|----------------|
| POST   | /students        | Add a new student                        | 201 Created    |
| GET    | /students        | Get all students (optional `?minAge=20`) | 200 OK         |
| GET    | /students/:id    | Get a student by ID                      | 200 OK         |
| PUT    | /students/:id    | Update a student's details               | 200 OK         |
| DELETE | /students/:id    | Delete a student                         | 200 OK         |

## Sample Request Body (POST / PUT)

```json
{
  "name": "Rahul Sharma",
  "email": "rahul@example.com",
  "age": 20,
  "course": "Computer Science"
}
```

## Error Responses
- `400 Bad Request`: Validation error, duplicate email, or invalid ID format
- `404 Not Found`: Student not found, or unknown route
- `500 Internal Server Error`: Unexpected server error