def test_health_ok(client):
    response = client.get("/api/health")
    assert response.status_code == 200
    data = response.get_json()
    assert data["status"] == "ok"
    assert data["components"]["api"]["status"] == "ok"
    assert data["components"]["database"]["status"] == "ok"
