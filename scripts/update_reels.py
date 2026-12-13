"""Auto-update data/social-feed.json with latest @aiwithhimanshurobo Instagram Reels.

Uses the official Instagram Graph API when INSTAGRAM_ACCESS_TOKEN is set in
GitHub Secrets, keeping `pinned` URLs intact and updating `latest` Reel URLs.
"""

from __future__ import annotations

import json
import os
from pathlib import Path
import urllib.request

FEED_PATH = Path(__file__).resolve().parent.parent / "data" / "social-feed.json"


def fetch_instagram_graph_reels(token: str, limit: int = 6) -> list[str]:
    """Fetch latest Reel permalinks via Instagram Graph API."""
    url = (
        "https://graph.instagram.com/me/media"
        f"?fields=id,media_type,permalink&limit=20&access_token={token}"
    )
    with urllib.request.urlopen(url, timeout=20) as resp:
        data = json.loads(resp.read().decode("utf-8"))

    reels: list[str] = []
    for item in data.get("data", []):
        if item.get("media_type") != "VIDEO":
            continue
        permalink = item.get("permalink", "")
        if "/reel/" not in permalink:
            continue
        reels.append(permalink)
        if len(reels) >= limit:
            break
    return reels


def main() -> None:
    token = os.environ.get("INSTAGRAM_ACCESS_TOKEN", "").strip()
    if not token:
        print("INSTAGRAM_ACCESS_TOKEN not set; keeping existing data/social-feed.json.")
        return

    current = json.loads(FEED_PATH.read_text(encoding="utf-8"))
    latest = fetch_instagram_graph_reels(token)
    if not latest:
        print("No new reels returned; keeping existing feed.")
        return

    pinned_urls = set(current.get("pinned", []))
    current["latest"] = [u for u in latest if u not in pinned_urls] or latest
    FEED_PATH.write_text(json.dumps(current, indent=2) + "\n", encoding="utf-8")
    print(f"Updated {len(current['latest'])} latest reels.")


if __name__ == "__main__":
    main()
