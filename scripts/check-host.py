"""Check the live HTTPS policy and the branded missing page with GET requests."""
from pathlib import Path
from urllib.error import HTTPError
from urllib.request import urlopen

ROOT = Path(__file__).resolve().parents[1]
SITE = "https://gamedrawer.lauterstar.com"


def check(path, status):
    try:
        response = urlopen(SITE + path, timeout=15)
    except HTTPError as error:
        response = error
    with response:
        errors = []
        if response.status != status or response.url != SITE + path:
            errors.append(f"Unexpected response {response.status} at {response.url}")
        if status == 404 and b"<title>Page Not Found - GameDrawer</title>" not in response.read():
            errors.append("Missing GameDrawer error page")
        policy = ROOT / "deploy/gamedrawer-https.conf"
        for line in policy.read_text().splitlines():
            if line.startswith("add_header "):
                _, name, value = line.split(" ", 2)
                expected = value.removesuffix(" always;").strip('"')
                if response.headers.get_all(name) != [expected]:
                    errors.append(f"Check {name}")
        return errors


if __name__ == "__main__":
    failed = False
    for path, status in [("/", 200), ("/audit/missing-page", 404)]:
        issues = check(path, status)
        print(path, ", ".join(issues) if issues else "OK")
        failed |= bool(issues)
    raise SystemExit(int(failed))
