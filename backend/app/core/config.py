"""Application settings loaded from environment variables and ``.env``.

What goes here:
- class Settings(BaseSettings) from pydantic-settings, with:
      database_url, cors_origins, timezone ("Asia/Kolkata")
      Level 2: jwt_secret, jwt_expire_hours, log_level
- settings = Settings()   # import this object everywhere, never read os.environ directly
"""

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    database_url: str = "sqlite:///./hospital_tokens.db"
    cors_origins: list[str] = ["http://localhost:5173"]
    timezone: str = "Asia/Kolkata"
    log_level: str = "INFO"
    jwt_secret: str = "development-only-change-me-please-use-env-secret"
    jwt_expire_hours: int = 8

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")


settings = Settings()
