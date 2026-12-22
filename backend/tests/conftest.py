"""Shared pytest fixtures.  Issue: BE-1 (#3), BE-8 (#10)

- a test database (separate from your dev database), tables created before tests
- client: fastapi.testclient.TestClient(app)
- hospital_a, hospital_b: two registered hospitals with their Hospital IDs
- helper headers(hospital) -> {"X-Hospital-ID": ...}
"""
