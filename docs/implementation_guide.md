# Secure Express Middleware System - Implementation Guide

This document outlines the steps taken to implement the secure Express.js middleware system, including the core architecture, security features, and the interactive dashboard.

## 1. Project Setup & Architecture
We initialized a standard Node.js project and structured it using the **MVC (Model-View-Controller)** pattern to ensure separation of concerns.
*   **Controllers**: Handle the business logic for incoming requests.
*   **Models**: Manage data operations (in-memory storage for this implementation).
*   **Routes**: Define the API endpoints and map them to controllers.

## 2. Core Middleware Implementation
We developed three custom middlewares to handle cross-cutting concerns:
*   **Logger Middleware**: Intercepts every request to log the HTTP method, URL, and timestamp. This data is printed to the console and stored in memory for the UI dashboard.
*   **Auth Middleware**: Implements security by checking for a specific `x-api-key` header in requests. Unauthorized access is blocked with a 403 Forbidden response.
*   **Error Handler Middleware**: A global error handling function that catches exceptions and sends standardized JSON error responses, preventing server crashes.

## 3. Security Enhancements
To harden the application, we integrated several security measures:
*   **HTTPS**: Configured the server to run over HTTPS using self-signed SSL certificates (`key.pem` and `cert.pem`), ensuring encrypted communication.
*   **Rate Limiting**: Implemented `express-rate-limit` to restrict the number of requests from a single IP address, mitigating brute-force and DoS attacks.
*   **Environment Variables**: Used `dotenv` to manage sensitive configuration like the API Key and Port, keeping them out of the codebase.

## 4. Interactive Dashboard (UI)
We built a frontend dashboard to visualize and interact with the API:
*   **Tech Stack**: Plain HTML, CSS, and JavaScript for a lightweight and fast interface.
*   **User Management**: A form-based interface to perform CRUD operations (Create, Read, Update, Delete) on users without needing external tools like Postman.
*   **Live Logs**: A dedicated section that fetches and displays server logs in real-time, allowing administrators to monitor traffic.
*   **Server Control**: Added a feature to restart the server directly from the UI.

## 5. Testing & Validation
The system was tested using both the built-in Dashboard and command-line tools:
*   **Auth Test**: Verified that requests without the correct API Key are rejected.
*   **CRUD Test**: Confirmed that users can be created, retrieved, updated, and deleted correctly.
*   **Security Test**: Verified that the server runs on HTTPS and that rate limiting blocks excessive requests.
