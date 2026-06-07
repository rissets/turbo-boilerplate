import pytest
from django.contrib.auth import get_user_model
from django.urls import reverse
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken

User = get_user_model()


@pytest.mark.django_db
def test_register_creates_user_and_returns_tokens(api_client):
    response = api_client.post(
        reverse("register"),
        {
            "email": "ada@example.com",
            "password": "Str0ng-test-pass!",
            "firstName": "Ada",
            "lastName": "Lovelace",
        },
        format="json",
    )

    assert response.status_code == status.HTTP_201_CREATED
    assert response.data["user"]["email"] == "ada@example.com"
    assert response.data["user"]["firstName"] == "Ada"
    assert "access" in response.data["tokens"]
    assert User.objects.filter(email="ada@example.com").exists()


@pytest.mark.django_db
def test_login_returns_user_and_tokens(api_client):
    User.objects.create_user(
        email="grace@example.com",
        password="Str0ng-test-pass!",
        first_name="Grace",
        last_name="Hopper",
    )

    response = api_client.post(
        reverse("login"),
        {"email": "grace@example.com", "password": "Str0ng-test-pass!"},
        format="json",
    )

    assert response.status_code == status.HTTP_200_OK
    assert response.data["user"]["email"] == "grace@example.com"
    assert "refresh" in response.data["tokens"]


@pytest.mark.django_db
def test_me_requires_authentication(api_client):
    response = api_client.get(reverse("me"))

    assert response.status_code == status.HTTP_401_UNAUTHORIZED


@pytest.mark.django_db
def test_me_returns_authenticated_user(api_client):
    user = User.objects.create_user(
        email="katherine@example.com",
        password="Str0ng-test-pass!",
        first_name="Katherine",
        last_name="Johnson",
    )
    api_client.force_authenticate(user=user)

    response = api_client.get(reverse("me"))

    assert response.status_code == status.HTTP_200_OK
    assert response.data == {
        "id": str(user.id),
        "email": "katherine@example.com",
        "firstName": "Katherine",
        "lastName": "Johnson",
        "isStaff": False,
    }


@pytest.mark.django_db
def test_logout_blacklists_refresh_token(api_client):
    user = User.objects.create_user(email="logout@example.com", password="Str0ng-test-pass!")
    api_client.force_authenticate(user=user)
    refresh = RefreshToken.for_user(user)

    response = api_client.post(reverse("logout"), {"refresh": str(refresh)}, format="json")

    assert response.status_code == status.HTTP_204_NO_CONTENT
