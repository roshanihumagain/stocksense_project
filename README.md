
# StockSense

StockSense is a backend application built with NestJS, TypeScript, and MongoDB. It is being developed as part of a software development sprint.

## Technologies Used

- NestJS
- TypeScript
- MongoDB
- Mongoose
- bcryptjs
- class-validator
- class-transformer

## Features

- User registration API
- Input validation using DTOs
- Password hashing using bcrypt
- MongoDB database integration
- Duplicate email checking

## Project Setup

Install dependencies:

```bash
npm install
```

## Environment Configuration

Create a `.env` file in the root directory:

```env
MONGODB_URI=mongodb://localhost:27017/stocksense
```

## Run the Application

Development mode:

```bash
npm run start:dev
```

The application runs on port 3000 by default unless configured otherwise.

## API Endpoint

User registration:

```http
POST /users/register
```

## Project Status

Currently under development.
