"""Copy GameDrawer's publishable files to a new directory outside the source tree."""
import argparse
import hashlib
import re
import shutil
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PUBLIC_FILES = {
    "index.html", "about.html", "accessibility.html", "updates.html", "support.html",
    "press.html", "privacy.html", "terms.html", "404.html", "robots.txt", "sitemap.xml",
    "llms.txt"
}


def reviewed_images(files):
    manifest = (ROOT / "scripts/public-images.sha256").read_text().splitlines()
    images = {}
    for line in manifest:
        digest, name = line.split("  ")
        if name not in files or hashlib.sha256((ROOT / name).read_bytes()).hexdigest() != digest:
            raise ValueError(f"Missing or changed image. Review {name} against IMAGE-RIGHTS.md.")
        images[name] = digest

    # Check direct references too, so a new image cannot silently disappear.
    for name in PUBLIC_FILES | public_code(files):
        for ref in re.findall(r"assets/images/[\w./-]+", (ROOT / name).read_text()):
            if ref not in images:
                raise ValueError(f"Unreviewed image in {name}: {ref}")
    return set(images)


def public_code(files):
    return {name for name in files if Path(name).parent == Path("assets")
            and Path(name).suffix in {".js", ".css"}}


def prepare(target):
    if target == ROOT or ROOT in target.parents:
        raise ValueError("Choose a new directory outside the source checkout.")
    files = subprocess.check_output(["git", "ls-files", "-z"], cwd=ROOT).decode().split("\0")
    public = PUBLIC_FILES | public_code(files) | reviewed_images(files)
    target.mkdir(parents=True, exist_ok=False)
    for name in sorted(public):
        destination = target / name
        destination.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(ROOT / name, destination)
    shutil.copyfile(ROOT / "deploy/gamedrawer.htaccess", target / ".htaccess")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("directory", type=Path)
    prepare(parser.parse_args().directory.resolve())
