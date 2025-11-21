# Secure Express Middleware API System

This project is a secure and modular API system built with Express.js. It demonstrates the implementation of a real-world backend architecture using the MVC pattern, custom middlewares, and security best practices. It also includes a frontend dashboard for testing the API and viewing server logs.

## Features

*   **MVC Architecture**: Organized structure with Models, Views (JSON responses), and Controllers.
*   **Interactive UI Dashboard**:
    *   **User Management**: Visual interface to Create, Read, Update, and Delete users.
    *   **Live Server Logs**: Real-time display of server logs on the dashboard.
    *   **Server Control**: Ability to restart the server directly from the UI.
*   **Custom Middlewares**:
    *   `logger`: Logs request details to the console and stores them for the UI.
    *   `auth`: Secures endpoints using an API Key.
    *   `errorHandler`: Standardized global error handling.
*   **Security**:
    *   **HTTPS**: Secure server using self-signed SSL certificates.
    *   **Rate Limiting**: Protects against brute-force attacks and abuse.
    *   **Environment Variables**: Sensitive configuration managed via `.env`.
*   **CRUD Operations**: Full Create, Read, Update, Delete functionality for Users.

## Prerequisites

*   Node.js (v14 or higher)
*   npm (Node Package Manager)

## Installation

1.  Clone the repository or navigate to the project directory.
2.  Install the dependencies:

    ```bash
    npm install
    ```

## Configuration

1.  **Environment Variables**:
    The project uses a `.env` file for configuration. Create a `.env` file in the root directory (if not present) and add your configuration:

    ```env
    PORT=3000
    API_KEY=your_secure_api_key_here
    NODE_ENV=development
    ```

2.  **SSL Certificates**:
    The project requires SSL certificates for HTTPS. Self-signed certificates (`key.pem` and `cert.pem`) are included/generated for development purposes. **Note:** These are ignored by git for security in a real production environment, but may be generated locally.

## Running the Project

Start the secure server:

```bash
node index.js
```

You should see the output:
`Secure Server running at https://localhost:3000`

## Using the Dashboard

1.  Open your browser and navigate to `https://localhost:3000`.
2.  You may see a security warning because of the self-signed certificate. Proceed by clicking "Advanced" -> "Proceed to localhost (unsafe)".
3.  Enter your API Key (configured in `.env`) in the top right corner.
4.  Use the **User Management** panel on the left to test API endpoints.
5.  View real-time request logs in the **Server Logs** panel on the right.

## Testing the API (CLI)

You can also test the API using **curl** or **Postman**.

**Base URL**: `https://localhost:3000`

### Authentication
All endpoints require the `x-api-key` header.

### Examples

**1. Get All Users**
```bash
curl -k -H "x-api-key: <YOUR_API_KEY>" https://localhost:3000/users
```

**2. Create User**
```bash
curl -k -X POST -H "x-api-key: <YOUR_API_KEY>" -H "Content-Type: application/json" -d '{"name": "Charlie", "email": "charlie@example.com"}' https://localhost:3000/users
```

## Project Structure

```
express-capstone/
├── controllers/    # Request logic
├── middleware/     # Custom middlewares (auth, logger, error)
├── models/         # Data operations
├── public/         # Frontend UI (HTML, CSS, JS)
├── routes/         # API route definitions
├── utils/          # Utility functions (log storage)
├── index.js        # Entry point
├── .env            # Environment variables (excluded from git)
├── key.pem         # SSL Key (excluded from git)
├── cert.pem        # SSL Certificate (excluded from git)
└── package.json    # Dependencies
```
