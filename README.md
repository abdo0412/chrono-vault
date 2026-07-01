# ⌚ ChronoVault — Watch Products Catalog

A single-page Watch Products Catalog application built with **React.js**, **Flask (Python)**, and **MySQL**.

![Tech Stack](https://img.shields.io/badge/React-18-blue) ![Flask](https://img.shields.io/badge/Flask-3.1-green) ![MySQL](https://img.shields.io/badge/MySQL-8+-orange)

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Architecture](#architecture)
3. [Prerequisites](#prerequisites)
4. [Setup & Installation](#setup--installation)
5. [Running the Application](#running-the-application)
6. [API Endpoints](#api-endpoints)
7. [Features](#features)
8. [Project Structure](#project-structure)

---

## Project Overview

ChronoVault is a web application that allows users to:

- **Add a product** — Submit a new watch via a validated form
- **View all products** — Browse all watches in a card-based layout
- **Search products** — Filter watches by name using real-time jQuery-powered search

---

## Architecture

```
┌─────────────────────┐       HTTP/JSON       ┌─────────────────────┐       SQL        ┌──────────┐
│                     │  ◄──────────────────►  │                     │  ◄────────────►  │          │
│   React.js + jQuery │       REST API         │   Flask (Python)    │                  │  MySQL   │
│   (Port 3000)       │                        │   (Port 5000)       │                  │          │
│                     │                        │                     │                  │          │
└─────────────────────┘                        └─────────────────────┘                  └──────────┘
       Front-End                                    Back-End                              Database
```

---

## Prerequisites

Make sure the following are installed on your machine:

| Tool       | Version  | Download Link                          |
|------------|----------|----------------------------------------|
| Python     | 3.8+     | https://www.python.org/downloads/       |
| Node.js    | 16+      | https://nodejs.org/                     |
| MySQL      | 8.0+     | https://dev.mysql.com/downloads/        |
| pip        | latest   | Included with Python                    |
| npm        | latest   | Included with Node.js                   |

---

## Setup & Installation

### 1. Database Setup

Open MySQL and run the setup script:

```bash
mysql -u root -p < database/setup.sql
```

Or open MySQL Workbench / phpMyAdmin and execute the contents of `database/setup.sql`.

This creates the `watch_catalog` database, the `products` table, and inserts 5 sample watches.

### 2. Backend Setup

```bash
cd backend

# Create a virtual environment (recommended)
python -m venv venv

# Activate it
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

**Configure the database connection** by editing `backend/.env`:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=watch_catalog
DB_PORT=3306
```

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install
```

---

## Running the Application

### Start the Backend (Terminal 1)

```bash
cd backend
python app.py
```

The Flask server runs on **http://localhost:5000**

### Start the Frontend (Terminal 2)

```bash
cd frontend
npm start
```

The React app opens on **http://localhost:3000**

> The React dev server proxies API requests to `localhost:5000` automatically (configured in `package.json`).

---

## API Endpoints

| Method | Endpoint               | Description                        |
|--------|------------------------|------------------------------------|
| GET    | `/api/products`        | Get all products                   |
| GET    | `/api/products?search=` | Search products by name           |
| POST   | `/api/products`        | Add a new product                  |
| GET    | `/api/products/<id>`   | Get a single product by ID         |

### POST `/api/products` — Request Body

```json
{
  "name": "Rolex Submariner",
  "description": "Iconic diving watch with...",
  "price": 8950.00,
  "image_url": "https://example.com/image.jpg"
}
```

### Response Format

```json
{
  "success": true,
  "message": "Product added successfully!",
  "product": { ... }
}
```

### Error Response

```json
{
  "success": false,
  "errors": ["Product name is required.", "Price must be a positive number."]
}
```

---

## Features

### Core Features
- ✅ Single-page application with dynamic page switching (React)
- ✅ Add product form with image preview
- ✅ Card-based product display with images, names, descriptions, and prices
- ✅ Responsive design (mobile, tablet, desktop)

### Validation & Error Handling
- ✅ **Front-end validation**: Required fields, min/max length, valid URL format, positive price
- ✅ **Back-end validation**: All fields re-validated server-side with clear error messages
- ✅ **Error handling**: Database connection errors, 404/405/500 HTTP error handlers
- ✅ **User feedback**: Success/error alerts, loading spinners, empty states

### Optional Feature — Search (jQuery)
- ✅ Real-time search using jQuery `$.ajax()` on each keystroke
- ✅ Products whose names **start with** the search term appear first
- ✅ Remaining matching products appear below
- ✅ Clear button to reset search

### UI/UX
- ✅ Luxury dark theme with gold accents
- ✅ Playfair Display + Source Sans 3 typography
- ✅ Smooth animations and hover effects
- ✅ Fallback image for broken URLs
- ✅ Glassmorphism header with blur

---

## Project Structure

```
watch-catalog/
├── database/
│   └── setup.sql              # MySQL schema + seed data
├── backend/
│   ├── app.py                 # Flask application (API routes)
│   ├── requirements.txt       # Python dependencies
│   └── .env                   # Database configuration
├── frontend/
│   ├── public/
│   │   └── index.html         # HTML template (jQuery CDN)
│   ├── src/
│   │   ├── index.js           # React entry point
│   │   ├── App.js             # Main App component
│   │   ├── App.css            # All styles
│   │   └── components/
│   │       ├── Header.js      # Navigation header
│   │       ├── AddProduct.js  # Add product form
│   │       └── ProductList.js # Product cards + search
│   └── package.json           # Node dependencies + proxy
└── README.md                  # This file
```

---

**University:** M'hamed Bougara University, Boumerdes  
**Module:** Web Programming — 3rd Year  
**Academic Year:** 2025/2026
