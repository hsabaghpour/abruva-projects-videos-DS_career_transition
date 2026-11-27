# rest_api.py: a REST API is plain HTTP, here with requests
import requests

# The library example (an imaginary API, to show the 4 methods)
BASE = "https://library.example.com/api"

def library_examples():
    book = requests.get(f"{BASE}/books/123").json()        # GET
    requests.post(f"{BASE}/loans", json={"book_id": 123})  # POST
    requests.put(f"{BASE}/loans/7", json={"days": 14})     # PUT
    requests.delete(f"{BASE}/loans/7")                     # DELETE

# A real REST API you can run (Open-Meteo, no key needed)
r = requests.get(
    "https://api.open-meteo.com/v1/forecast",
    params={"latitude": 48.85, "longitude": 2.35,
            "current": "temperature_2m"},
)
print(r.status_code)                          # 200 = OK
print(r.json()["current"]["temperature_2m"])  # from the JSON
