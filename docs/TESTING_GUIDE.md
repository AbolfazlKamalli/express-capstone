# Testing Guide - Phase 2 Implementation

## Important: Server runs on HTTPS

The server is configured to run on **HTTPS** (port 3000), not HTTP. You must use `https://` in all requests and the `-k` flag in curl to bypass certificate verification for self-signed certificates.

## Start the Server

```bash
node index.js
```

Output should show:

```
Secure Server running at https://localhost:3000
```

## Test Commands (Use HTTPS!)

### 1. ✅ Valid User Creation

```bash
curl -k -X POST https://localhost:3000/users \
  -H "Content-Type: application/json" \
  -H "x-api-key: secret123" \
  -d '{"name": "John Doe", "email": "john@example.com"}'
```

**Expected Response** (201 Created):

```json
{
  "success": true,
  "data": {
    "id": 3,
    "name": "John Doe",
    "email": "john@example.com"
  },
  "timestamp": "2025-11-27T16:08:47.508Z"
}
```

### 2. ✅ Validation Error Test

```bash
curl -k -X POST https://localhost:3000/users \
  -H "Content-Type: application/json" \
  -H "x-api-key: secret123" \
  -d '{"name": "J", "email": "invalid-email"}'
```

**Expected Response** (400 Bad Request):

```json
{
  "success": false,
  "error": {
    "message": "Validation failed",
    "status": 400,
    "details": [
      {
        "field": "name",
        "message": "Name must be between 2 and 50 characters",
        "value": "J"
      },
      {
        "field": "email",
        "message": "Must be a valid email address",
        "value": "invalid-email"
      }
    ]
  }
}
```

### 3. ✅ Get All Users

```bash
curl -k https://localhost:3000/users \
  -H "x-api-key: secret123"
```

**Expected Response** (200 OK):

```json
{
  "success": true,
  "data": [
    { "id": 1, "name": "Alice", "email": "alice@example.com" },
    { "id": 2, "name": "Bob", "email": "bob@example.com" },
    { "id": 3, "name": "John Doe", "email": "john@example.com" }
  ],
  "timestamp": "2025-11-27T16:09:27.005Z"
}
```

### 4. Get User by ID

```bash
curl -k https://localhost:3000/users/1 \
  -H "x-api-key: secret123"
```

**Expected Response** (200 OK):

```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "Alice",
    "email": "alice@example.com"
  },
  "timestamp": "2025-11-27T..."
}
```

### 5. Update User

```bash
curl -k -X PUT https://localhost:3000/users/1 \
  -H "Content-Type: application/json" \
  -H "x-api-key: secret123" \
  -d '{"name": "Alice Updated", "email": "alice.updated@example.com"}'
```

### 6. Delete User

```bash
curl -k -X DELETE https://localhost:3000/users/3 \
  -H "x-api-key: secret123"
```

### 7. ❌ Missing API Key Test

```bash
curl -k https://localhost:3000/users
```

**Expected Response** (401 Unauthorized):

```json
{
  "success": false,
  "error": {
    "message": "Unauthorized: Invalid or missing API key",
    "status": 401
  }
}
```

### 8. ❌ Invalid Route Test

```bash
curl -k https://localhost:3000/invalid-route \
  -H "x-api-key: secret123"
```

**Expected Response** (404 Not Found):

```json
{
  "success": false,
  "error": {
    "message": "Can't find /invalid-route on this server!",
    "status": 404
  }
}
```

### 9. Get Logs

```bash
curl -k https://localhost:3000/logs \
  -H "x-api-key: secret123"
```

## Common Issue: "Empty reply from server"

If you see `curl: (52) Empty reply from server`, it means you're using `http://` instead of `https://`.

**Wrong:**

```bash
curl http://localhost:3000/users  # ❌ Won't work
```

**Correct:**

```bash
curl -k https://localhost:3000/users  # ✅ Works
```

## Why HTTPS?

The server is configured with HTTPS using self-signed certificates (`key.pem` and `cert.pem`). This is a security feature. The `-k` flag in curl tells it to accept the self-signed certificate.

## Middleware Features Being Tested

1. ✅ **Morgan Logging** - See colored output in terminal
2. ✅ **Compression** - Responses are gzip compressed
3. ✅ **Express Validator** - Detailed validation errors
4. ✅ **Response Formatting** - All responses have `success`, `data`, `timestamp`
5. ✅ **Error Handling** - Standardized error format
6. ✅ **CORS** - Dynamic origin checking
7. ✅ **Rate Limiting** - Try making 101 requests in 15 minutes
8. ✅ **Helmet** - Security headers (check with browser dev tools)
9. ✅ **AsyncHandler** - Clean async error handling in controllers

## Production Testing

For production with valid SSL certificates, you can remove the `-k` flag:

```bash
curl https://your-domain.com/users -H "x-api-key: secret123"
```

## Summary

✅ All Phase 2 features are working correctly:

- Professional logging with Morgan
- Response compression
- Advanced validation with express-validator
- Standardized response format
- Dynamic CORS configuration
- Enhanced error handling
- Async error wrapper
