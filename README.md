# Philoxenia Lite

Philoxenia Lite is a lightweight property management dashboard designed for small boutique rentals or villa managers.

The goal of this project is to demonstrate full-stack development skills using a simple architecture that can be easily cloned and executed locally without any external services such as databases.

All data is stored locally using JSON files, allowing recruiters or developers to run the application immediately after cloning the repository.

---

# Project Goals

This project was created as a portfolio project for a Computer Science student.

The main goals are:

- Demonstrate full-stack web development
- Show clean project architecture
- Implement CRUD operations
- Handle file-based data storage
- Provide a simple but realistic business use case
- Make the project extremely easy to run locally

No database or AI services are used.

---

# Tech Stack

Frontend
- React

Backend
- Node.js
- Express

Storage
- JSON file storage (no database)

Tools
- npm
- REST API
- File system (Node.js fs module)

---

# Core Features

## Public Property Page

Visitors can view available rental properties.

Features:
- property cards
- amenities display
- property filtering
- property details

Example amenities:
- Pool
- WiFi
- Sea View
- Parking

---

## Booking Request System

Visitors can submit a booking request.

Booking form fields:

- Guest Name
- Email
- Property
- Check-in date
- Check-out date

Booking requests are saved inside:


---

## Admin Authentication (Mock)

A simple admin login system allows the property manager to access the dashboard.

Credentials:

Email:admin@philoxenia.gr

Password:admin123


Authentication is simple and intended only for demonstration purposes.

---

## Admin Dashboard

The admin dashboard allows the property manager to manage bookings.

Features:

Booking table showing:

- Guest Name
- Property
- Check-in
- Status

Booking status options:

- Pending
- Approved
- Rejected

Admin actions:

- Approve booking
- Reject booking
- Delete booking

---

## Property Management (CRUD)

The admin can manage rental properties.

Actions available:

- Add property
- Edit property
- Delete property
- View all properties

Properties are stored in: backend/data/properties.json

---

## Analytics Cards

The dashboard includes simple analytics metrics such as:

- Total bookings
- Pending bookings
- Approved bookings

These values are calculated dynamically from the JSON data files.

---

# Project Structure

philoxenia-lite
│
├── backend
│ │
│ ├── server.js
│ │
│ ├── routes
│ │ ├── bookings.js
│ │ └── properties.js
│ │
│ ├── services
│ │ └── fileStorage.js
│ │
│ └── data
│ ├── properties.json
│ └── bookings.json
│
├── frontend
│ │
│ ├── src
│ │ ├── pages
│ │ ├── components
│ │ └── services
│ │
│ └── public
│
├── package.json
├── README.md
└── .gitignore


---

# Seed Data

The project should include initial seed data so the dashboard is not empty when the application runs.

Example properties:
Villa Blue - Mykonos
Santorini Sunset Room - Santorini
Athens Riviera Apartment - Athens


Example bookings should also exist with status "Pending".

---

# Installation

Clone the repository:
git clone https://github.com/yourusername/philoxenia-lite.git


Enter the project directory: cd philoxenia-lite


Install dependencies: npm install


---

# Running the Application

Start both frontend and backend with one command:
npm run dev


The application should run on:

Frontend:http://localhost:3000

Backend API:
http://localhost:5000


---

# Example Workflow

1. User visits the property page
2. User browses available villas
3. User submits a booking request
4. Booking is saved to the JSON file
5. Admin logs into the dashboard
6. Admin approves or rejects the booking

---

# Future Improvements

Possible improvements:

- Calendar availability view
- Booking conflict detection
- Image uploads for properties
- Improved authentication
- Deployment with Docker

---

# License

This project is open-source and available under the MIT License.


