# Sales Savvy

Full-stack E-Commerce application built with React, Spring Boot, and MySQL.

## Features

*   **JWT Authentication**: Secure login and registration.
*   **Role-Based Access**: Specialized admin dashboard and permissions.
*   **eCommerce Flow**: Browse products, manage cart, place orders, view order history.
*   **Modern UI**: Built with React 18 and a custom responsive dark theme.

## Backend Setup (Spring Boot)

1. Ensure **MySQL** is running locally on port `3306`.
2. Configure credentials in `backend/src/main/resources/application.properties`.
    * Default expects user: `root`, password: `password`.
3. Open terminal in the `backend` directory.
4. Run:
   ```bash
   mvn spring-boot:run
   ```
5. The API starts on `http://localhost:8080`.
6. Use default admin account:
   * **Username**: `admin`
   * **Password**: `ajjay1234`

## Frontend Setup (React)

Note: Make sure Node.js is installed.

1. Open terminal in the `frontend` directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```
4. Access the web app at `http://localhost:5173`.
