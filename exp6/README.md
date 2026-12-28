# Student Management REST API

## Description
Node.js, Express aur MongoDB se bana REST API jo students ka CRUD operation karta hai.

## Tech Stack
- Node.js
- Express.js
- MongoDB (Mongoose)
- Postman (testing)

## Setup
1. Repository clone karo
2. `npm install` chalao
3. MongoDB start karo (local ya Atlas)
4. `node server.js` chalao

## API Endpoints
| Method | Endpoint          | Description        |
|--------|-------------------|--------------------|
| POST   | /students         | Naya student add   |
| GET    | /students         | Saare students     |
| PUT    | /students/:id     | Student update     |
| DELETE | /students/:id     | Student delete     |