# Security Checklist

## Current Baseline

- Parameterized SQL queries in model layer
- CORS policy configuration

## Required Next Steps

1. Add request validation for all write endpoints.
2. Add auth and per-user authorization checks.
3. Add rate limiting on API routes.
4. Use generic error responses in production.
5. Keep DB credentials in environment variables only.
