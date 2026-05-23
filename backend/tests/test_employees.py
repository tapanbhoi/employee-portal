def auth_headers(client):
    response = client.post(
        "/api/v1/auth/register",
        json={
            "email": "owner@example.com",
            "full_name": "Owner User",
            "password": "StrongPass123",
        },
    )
    token = response.json()["access_token"]
    return {"Authorization": f"Bearer {token}"}


def test_employee_crud(client):
    headers = auth_headers(client)
    payload = {
        "first_name": "Ava",
        "last_name": "Patel",
        "email": "ava.patel@example.com",
        "department": "Engineering",
        "role": "Backend Engineer",
        "salary": "95000.00",
        "hire_date": "2025-01-15",
        "status": "active",
    }

    created = client.post("/api/v1/employees", json=payload, headers=headers)
    assert created.status_code == 201
    employee_id = created.json()["id"]

    listed = client.get("/api/v1/employees?search=Ava", headers=headers)
    assert listed.status_code == 200
    assert listed.json()["total"] == 1

    updated = client.put(
        f"/api/v1/employees/{employee_id}",
        json={"role": "Senior Backend Engineer"},
        headers=headers,
    )
    assert updated.status_code == 200
    assert updated.json()["role"] == "Senior Backend Engineer"

    deleted = client.delete(f"/api/v1/employees/{employee_id}", headers=headers)
    assert deleted.status_code == 204
