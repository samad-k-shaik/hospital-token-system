"""One consistent JSON error format for every API response."""
from typing import Any
from fastapi import Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from starlette.exceptions import HTTPException as StarletteHTTPException

class AppError(Exception):
    def __init__(self, code: str, message: str, status_code: int, fields: dict[str, str] | None = None):
        self.code=code; self.message=message; self.status_code=status_code; self.fields=fields or {}

def error_body(code: str, message: str, fields: dict[str, Any] | None = None):
    return {"error":{"code":code,"message":message,"fields":fields or {}}}

async def app_error_handler(request: Request, exc: AppError):
    return JSONResponse(status_code=exc.status_code, content=error_body(exc.code, exc.message, exc.fields))

async def http_error_handler(request: Request, exc: StarletteHTTPException):
    return JSONResponse(status_code=exc.status_code, content=error_body(f"HTTP_{exc.status_code}", str(exc.detail), {}))

async def validation_error_handler(request: Request, exc: RequestValidationError):
    fields={".".join(str(x) for x in item["loc"] if x not in {"body","query","path"}):item["msg"] for item in exc.errors()}
    return JSONResponse(status_code=422, content=error_body("VALIDATION_ERROR", "Please check the submitted fields.", fields))

async def unexpected_error_handler(request: Request, exc: Exception):
    return JSONResponse(status_code=500, content=error_body("INTERNAL_ERROR", "An unexpected error occurred.", {}))
