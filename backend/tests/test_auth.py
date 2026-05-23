def test_register_and_login(client):
    payload = {
        "email": "admin@example.com",
        "full_name": "Admin User",
        "password": "StrongPass123",
    }
    register = client.post("/api/v1/auth/register", json=payload)

    assert register.status_code == 201
    assert register.json()["access_token"]

    login = client.post(
        "/api/v1/auth/login",
        json={"email": payload["email"], "password": payload["password"]},
    )

    assert login.status_code == 200
    assert login.json()["user"]["email"] == payload["email"]
