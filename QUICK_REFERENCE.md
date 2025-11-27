# Quick Reference - Correct Testing Commands

## 🔴 IMPORTANT: Use HTTPS, not HTTP!

Your server runs on **HTTPS**. Always use `https://` and the `-k` flag.

## ✅ Correct Commands

```bash
# GET all users
curl -k https://localhost:3000/users -H "x-api-key: secret123"

# POST create user (valid)
curl -k -X POST https://localhost:3000/users \
  -H "Content-Type: application/json" \
  -H "x-api-key: secret123" \
  -d '{"name": "John Doe", "email": "john@example.com"}'

# POST create user (validation error)
curl -k -X POST https://localhost:3000/users \
  -H "Content-Type: application/json" \
  -H "x-api-key: secret123" \
  -d '{"name": "J", "email": "invalid-email"}'
```

## ❌ Wrong Commands (These will fail with "Empty reply")

```bash
# Missing https and -k flag
curl http://localhost:3000/users -H "x-api-key: secret123"

# Using http instead of https
curl -X POST http://localhost:3000/users ...
```

## Why?

The error `curl: (52) Empty reply from server` happens because:

- Server is running on HTTPS (port 3000)
- You're trying to connect with HTTP
- HTTP and HTTPS are different protocols on the same port

## Solution

Always use:

1. `https://` (not `http://`)
2. `-k` flag (to accept self-signed certificate)
3. Your API key header: `-H "x-api-key: secret123"`
