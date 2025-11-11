from pydantic import AliasChoices, Field
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    app_name: str = "ScentWise"
    environment: str = "development"
    database_url: str = Field(
        default="postgresql+asyncpg://postgres:postgres@localhost:5432/scentwise",
        validation_alias=AliasChoices("SCENTWISE_DATABASE_URL", "DATABASE_URL"),
    )
    secret_key: str = "change-me"


settings = Settings()
