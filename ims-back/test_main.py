from fastapi.testclient import TestClient
import pytest

# Because this file is in the same package (i.e. in same directory with a __init__.py file)
# as main, you can use relative imports to import the object app from the main module
# from .main import app
from main import app

client = TestClient(app)


def test_create_item():
    response = client.post(
        "/products/",
        headers={"X-Token": "averyhardtoguesstokenvalue"},
        json={"id": 4, "name": "Snickers", "quantity": 11, "price": 12.3},
    )
    assert response.status_code == 200
    assert response.json() == {
        "id": 4,
        "name": "Snickers",
        "quantity": 11,
        "price": 12.3
    }


def test_read_item():
    response = client.get("/products", headers={"X-Token": "secret-token"})
    assert response.status_code == 200
    assert len(response.json()) > 0;


def test_delete_item():
    response = client.delete(
        "/products/3",
        headers={"X-Token": "averyhardtoguesstokenvalue"}
    )
    assert response.status_code == 200
    assert response.json() == {"message": "Item deleted successfully"}