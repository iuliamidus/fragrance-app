from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    app_name: str = "ScentWise"
    environment: str = "development"
    database_url: str = "postgresql+asyncpg://postgres:postgres@localhost:5432/scentwise"
    secret_key: str = "change-me"

    class Config:
        env_prefix = "SCENTWISE_"
        env_file = ".env"


settings = Settings()
