import os

import pytest
from rest_framework.test import APIClient

os.environ.setdefault("DJANGO_READ_DOTENV", "False")
os.environ.setdefault("DATABASE_URL", "sqlite:///:memory:")
os.environ.setdefault("USE_S3", "False")


@pytest.fixture
def api_client() -> APIClient:
    return APIClient()
