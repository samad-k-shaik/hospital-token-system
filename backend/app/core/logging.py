"""Request logging middleware with a safe correlation ID."""
import logging
import time
from uuid import UUID, uuid4
from starlette.middleware.base import BaseHTTPMiddleware
from starlette.requests import Request

logger = logging.getLogger("hospital_token.http")

def request_id(value: str | None) -> str:
    try: return str(UUID(value)) if value else str(uuid4())
    except ValueError: return str(uuid4())

class RequestLoggingMiddleware(BaseHTTPMiddleware):
    async def dispatch(self, request: Request, call_next):
        rid=request_id(request.headers.get("X-Request-ID")); started=time.perf_counter()
        try:
            response=await call_next(request)
            status=response.status_code
        except Exception:
            status=500; raise
        finally:
            elapsed=(time.perf_counter()-started)*1000
            logger.info("request method=%s path=%s status=%s duration_ms=%.2f request_id=%s",request.method,request.url.path,status,elapsed,rid)
        response.headers["X-Request-ID"]=rid
        return response
