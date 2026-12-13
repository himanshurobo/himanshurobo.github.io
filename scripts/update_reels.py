"""Auto-update data/social-feed.json with latest @aiwithhimanshurobo Instagram Reels.

Uses the official Instagram Graph API when INSTAGRAM_ACCESS_TOKEN is set in
GitHub Secrets, keeping `pinned` reels intact and updating `latest` cleanly.
"""

from __future__ import annotations

from datetime import datetime
import json
import os
from pathlib import Path
import urllib.request

FEED_PATH = Path(__file__).resolve().parent.parent / "data" / "social-feed.json"


def fetch_instagram_graph_reels(token: str, limit: int = 6) -> list[dict[str, str]]:
    """Fetch latest VIDEO/REELS posts via Instagram Graph API."""
    url = (
        "https://graph.instagram.com/me/media"
        f"?fields=id,caption,media_type,permalink,timestamp&limit=20&access_token={token}"
    )
    with urllib.request.urlopen(url, timeout=20) as resp:
        data = json.loads(resp.read().decode("utf-8"))

    reels: list[dict[str, str]] = []
    for item in data.get("data", []):
        if item.get("media_type") != "VIDEO":
            continue
        permalink = item.get("permalink", "")
        if "/reel/" not in permalink:
            continue
        caption = (item.get("caption") or "").strip()
        first_line = caption.splitlines()[0][:65] if caption else "AI Engineering Reel"
        desc = caption[:140] + ("..." if len(caption) > 140 else "")
        ts = item.get("timestamp", "")[:10]
        try:
            pretty_date = datetime.strptime(ts, "%Y-%m-%d").strftime("%b %d, %Y")
        except ValueError:
            pretty_date = ts
        reels.append(
            {
                "platform": f"Latest Reel · {pretty_date}" if pretty_date else "Latest Reel",
                "title": first_line,
                "description": desc or "Watch on @aiwithhimanshurobo.",
                "url": permalink,
                "reelUrl": permalink,
            }
        )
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

    pinned_urls = {p.get("reelUrl") for p in current.get("pinned", [])}
    current["latest"] = [r for r in latest if r["reelUrl"] not in pinned_urls] or latest
    FEED_PATH.write_text(json.dumps(current, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Updated {len(current['latest'])} latest reels.")


if __name__ == "__main__":
    main()
