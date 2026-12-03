# DriveGo – Car Rental System

## Project Description

DriveGo is a web-based car rental system developed as part of the Server-Side Programming course.

The system allows users to view cars, check vehicle availability, create rental bookings and view booking summaries.

The backend is developed using Node.js and Express, following the MVC architecture.

## Exercise 3 – Models

This exercise extends Exercise 2 by introducing the Models layer.

The Models layer is responsible for saving and retrieving data from a MySQL database.

### Current Progress

- Express server configuration.
- REST API routes.
- Controllers for cars and bookings.
- Car and Booking model classes.
- SQL INSERT and SELECT functions.
- Asynchronous operations using async/await.
- Parameterized SQL queries.

### Pending Integration

- MySQL database connection.
- Updating Controllers to use the Models.
- Testing GET and POST requests using Postman.

## Technologies

- Node.js
- Express.js
- JavaScript
- REST API
- JSON
- MySQL (integration in progress)
- MVC Architecture
- Git & GitHub

## Project Structure

```text
DriveGo/
├── app.js
├── routes/
│   ├── cars.js
│   └── bookings.js
├── controllers/
│   ├── carsController.js
│   └── bookingsController.js
├── models/
│   ├── cars.js
│   └── bookings.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## API Endpoints – Exercise 3

The following table describes the planned API endpoints for Exercise 3.

| HTTP Method | Controller Function | API Endpoint | Response |
|---|---|---|---|
| GET | carsController.getAllCars | /api/cars | List of all cars |
| GET | carsController.getAvailableCars | /api/cars/available | List of available cars |
| GET | bookingsController.getAllBookings | /api/bookings | List of all bookings |
| GET | bookingsController.getBookingsSummary | /api/bookings/summary | Booking summary |
| POST | carsController.addCar | /api/cars | Car creation confirmation and inserted ID |
| POST | bookingsController.addBooking | /api/bookings | Booking creation confirmation and inserted ID |

## Models

### Car Model

| Function | Description |
|---|---|
| constructor() | Initializes a car object |
| save() | Inserts a car into the database |
| getAll() | Retrieves all cars |
| getAvailable() | Retrieves available cars |

### Booking Model

| Function | Description |
|---|---|
| constructor() | Initializes a booking object |
| save() | Inserts a booking into the database |
| getAll() | Retrieves all bookings |
| getSummary() | Retrieves booking statistics by status |

## Architecture

```text
Client
  |
Routes
  |
Controllers
  |
Models
  |
MySQL Database
```

## Installation

```bash
npm install
```

## Running the Server

```bash
node app.js
```

Server address:

http://localhost:3000

## Development Status

Exercise 1 - Routes: Completed

Exercise 2 - Controllers: Completed

Exercise 3 - Models: In Progress

## Academic Project

Server-Side Programming - Cyber

The Academic College of Tel Aviv-Yaffo
