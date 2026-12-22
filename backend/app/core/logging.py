"""Request logging and request IDs.  Issue: L2-2 (#22), Level 2

Level 2 plan:
- Middleware that gives every request an ID (X-Request-ID header)
- One log line per request: method, path, status, time in ms, request ID
- Never log passwords, tokens or phone numbers
"""
