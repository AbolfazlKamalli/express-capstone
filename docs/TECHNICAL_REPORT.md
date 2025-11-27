# Technical Report - Phase 2 Express Capstone Project

## 1️⃣ Middleware Explanation and Roles

### 🔐 Helmet
**Role:** Setting HTTP security headers to prevent browser-based attacks

**Features:**
- Prevention of XSS (Cross-Site Scripting)
- Protection against Clickjacking
- Disabling MIME-type sniffing
- Removal of `X-Powered-By` header

---

### 🌐 CORS (Cross-Origin Resource Sharing)
**Role:** Controlling access from different domains to the API

**Implementation Features:**
- Dynamic configuration via `.env`
- Allowing specific Origins: `http://localhost:3001, http://example.com`
- Controlling allowed methods: `GET, POST, PUT, DELETE`
- Support for requests without origin (mobile apps)

---

### 📊 Morgan
**Role:** Professional HTTP request logging

**Two Operating Modes:**
- **Development:** Colored and concise output (`morgan('dev')`)
- **Production:** Saved to `access.log` file in Apache Combined format

---

### 🗜️ Compression
**Role:** Response compression with gzip

**Benefits:**
- Reduces data transmission size up to 70%
- Increases loading speed
- Reduces bandwidth consumption

---

### ✅ Express-Validator
**Role:** Advanced input data validation

**Validation Rules:**
- **name:** 2 to 50 characters, cannot be empty
- **email:** Valid email format
- Accurate and understandable error messages

---

### 📝 Format Response
**Role:** Standardizing API response format

**Standard Format:**
```json
{
  "success": true,
  "data": {...},
  "timestamp": "2025-11-27T12:00:00.000Z"
}
```

---

### 🔄 Async Handler
**Role:** Automatic async/await error handling

**Benefit:** Eliminates the need for try/catch in every controller

---

### ⚡ Rate Limiter
**Role:** Limiting the number of requests

**Configuration:**
- 100 requests per 15 minutes
- Prevention of DDoS and Brute Force attacks

---

### 🛡️ HPP (HTTP Parameter Pollution)
**Role:** Prevention of Parameter Pollution attacks

---

## 2️⃣ Request Flow Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                        CLIENT REQUEST                            │
│                    (HTTPS://localhost:3000)                      │
└──────────────────────────┬──────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│  1. HELMET - Security Headers                                    │
│     ✓ X-Frame-Options, X-Content-Type-Options                   │
└──────────────────────────┬──────────────────────────────────────┘
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│  2. HPP - HTTP Parameter Pollution Prevention                    │
└──────────────────────────┬──────────────────────────────────────┘
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│  3. CORS - Origin Validation                                     │
│     ✓ Check if origin in ALLOWED_ORIGINS                        │
└──────────────────────────┬──────────────────────────────────────┘
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│  4. COMPRESSION - Gzip Response                                  │
└──────────────────────────┬──────────────────────────────────────┘
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│  5. express.json() - Body Parser (10kb limit)                   │
└──────────────────────────┬──────────────────────────────────────┘
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│  6. MORGAN - Request Logging                                     │
│     ✓ Log: Method, URL, Status, Response Time                   │
└──────────────────────────┬──────────────────────────────────────┘
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│  7. Custom Logger - Additional Logging                           │
└──────────────────────────┬──────────────────────────────────────┘
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│  8. FORMAT RESPONSE - Wrap res.json()                           │
└──────────────────────────┬──────────────────────────────────────┘
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│  9. RATE LIMITER - Check Request Count                          │
│     ✓ Max 100 requests per 15 minutes                           │
└──────────────────────────┬──────────────────────────────────────┘
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│  10. AUTHENTICATION - Verify x-api-key Header                   │
│      ✓ Compare with API_KEY from .env                           │
└──────────────────────────┬──────────────────────────────────────┘
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│  11. VALIDATION - Express-Validator                             │
│      ✓ Check name (2-50 chars)                                  │
│      ✓ Check email format                                       │
└──────────────────────────┬──────────────────────────────────────┘
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│  12. CONTROLLER - Business Logic (with AsyncHandler)            │
│      ✓ Process request                                          │
│      ✓ Call model methods                                       │
└──────────────────────────┬──────────────────────────────────────┘
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│  13. RESPONSE - Formatted JSON                                   │
│      { success: true, data: {...}, timestamp: "..." }           │
└──────────────────────────┬──────────────────────────────────────┘
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│                      CLIENT RESPONSE                             │
└─────────────────────────────────────────────────────────────────┘

             ┌─────────────────────────────────┐
             │  ERROR HANDLER (if error occurs) │
             │  ✓ Standard error format         │
             │  ✓ Validation details            │
             │  ✓ Stack trace (dev mode)        │
             └─────────────────────────────────┘
```

### Diagram Image Placeholder:
```
[INSERT DIAGRAM IMAGE HERE]
```

---

## 3️⃣ Morgan Generated Log Samples

### Development Mode (Colored and Concise):
```
GET /users 200 5.294 ms - 218
POST /users 201 3.568 ms - 116
POST /users 400 1.509 ms - 1620
GET /logs 200 1.553 ms - 211
DELETE /users/3 200 0.842 ms - 95
```

### Production Mode (Apache Combined Format):
```
::1 - - [27/Nov/2025:16:08:47 +0000] "POST /users HTTP/1.1" 201 116 "-" "curl/8.1.2"
::1 - - [27/Nov/2025:16:09:06 +0000] "POST /users HTTP/1.1" 400 1620 "-" "curl/8.1.2"
::1 - - [27/Nov/2025:16:09:27 +0000] "GET /users HTTP/1.1" 200 218 "-" "curl/8.1.2"
::1 - - [27/Nov/2025:16:10:15 +0000] "GET /users/1 HTTP/1.1" 200 128 "-" "curl/8.1.2"
::1 - - [27/Nov/2025:16:11:02 +0000] "PUT /users/1 HTTP/1.1" 200 145 "-" "curl/8.1.2"
```

### Custom Logger Output:
```
2025-11-27T16:08:47.508Z - POST /users 201 4ms
2025-11-27T16:09:06.859Z - POST /users 400 2ms
2025-11-27T16:09:27.006Z - GET /users 200 1ms
```

### Log Screenshot Placeholder:
```
[INSERT MORGAN LOGS SCREENSHOT HERE]
```

---

## 4️⃣ Test Responses and Errors

### ✅ Success Response - Create User

**Request:**
```bash
POST /users
Headers: x-api-key: secret123
Body: {"name": "John Doe", "email": "john@example.com"}
```

**Response (201 Created):**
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

### Success Response Screenshot Placeholder:
```
[INSERT SUCCESS RESPONSE SCREENSHOT HERE]
```

---

### ✅ Success Response - Get User List

**Request:**
```bash
GET /users
Headers: x-api-key: secret123
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {"id": 1, "name": "Alice", "email": "alice@example.com"},
    {"id": 2, "name": "Bob", "email": "bob@example.com"},
    {"id": 3, "name": "John Doe", "email": "john@example.com"}
  ],
  "timestamp": "2025-11-27T16:09:27.005Z"
}
```

---

### ❌ Validation Error - Invalid Data

**Request:**
```bash
POST /users
Body: {"name": "J", "email": "invalid-email"}
```

**Response (400 Bad Request):**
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

### Validation Error Screenshot Placeholder:
```
[INSERT VALIDATION ERROR SCREENSHOT HERE]
```

---

### ❌ Authentication Error - Invalid API Key

**Request:**
```bash
GET /users
Headers: x-api-key: wrong-key
```

**Response (401 Unauthorized):**
```json
{
  "success": false,
  "error": {
    "message": "Unauthorized: Invalid or missing API key",
    "status": 401
  }
}
```

### Authentication Error Screenshot Placeholder:
```
[INSERT AUTH ERROR SCREENSHOT HERE]
```

---

### ❌ Not Found Error - Invalid Route

**Request:**
```bash
GET /invalid-route
Headers: x-api-key: secret123
```

**Response (404 Not Found):**
```json
{
  "success": false,
  "error": {
    "message": "Can't find /invalid-route on this server!",
    "status": 404
  }
}
```

---

### ❌ Rate Limit Error - Too Many Requests

**Response (429 Too Many Requests):**
```json
{
  "message": "Too many requests, please try again later."
}
```

### Rate Limit Error Screenshot Placeholder:
```
[INSERT RATE LIMIT ERROR SCREENSHOT HERE]
```

---

## 📊 Summary Statistics

| Item | Value |
|------|-------|
| Number of Middlewares | 10 |
| Security Layers | 8 |
| Average Response Time | < 5ms |
| Compression Reduction | ~70% |
| Rate Limit | 100 req/15min |
| Log Format | Apache Combined |
| HTTPS Support | ✅ |
| Automatic Validation | ✅ |

---

## 🎯 Conclusion

The project has been successfully upgraded to Production level and includes all the following features:

✅ Multi-layer security (Helmet, CORS, HPP, Rate Limit)  
✅ Professional logging (Morgan)  
✅ Advanced validation (Express-Validator)  
✅ Standardized response format  
✅ Compression for optimization  
✅ Async error handling  
✅ HTTPS with SSL certificate  

---

**Report Date:** November 27, 2025  
**Version:** 2.0  
**Status:** Production Ready ✅
