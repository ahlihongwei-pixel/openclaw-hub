import requests

urls = [
    'http://localhost:9222/json',
    'http://localhost:9222/json/version',
    'http://localhost:9222/'
]

for url in urls:
    try:
        r = requests.get(url, timeout=5)
        print(f"URL: {url}")
        print(f"Status: {r.status_code}")
        print(f"Headers: {r.headers}")
        print(f"Body: {r.text[:500]}")
        print("-" * 50)
    except Exception as e:
        print(f"URL: {url} failed: {e}")
        print("-" * 50)
