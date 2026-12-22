"""Settings read from .env.  Issue: BE-1 (#3); one Settings class in L2-2 (#22)

What goes here:
- class Settings(BaseSettings) from pydantic-settings, with:
      database_url, cors_origins, timezone ("Asia/Kolkata")
      Level 2: jwt_secret, jwt_expire_hours, log_level
- settings = Settings()   # import this object everywhere, never read os.environ directly
"""
