"""Sync dashboard_data.json -> dashboard_data.js so file:// opening works offline too."""
from pathlib import Path

root = Path(__file__).resolve().parent
raw = (root / "dashboard_data.json").read_text(encoding="utf-8")
(root / "dashboard_data.js").write_text(
    f"// Auto-synced from dashboard_data.json\nwindow.DASHBOARD_DATA = {raw};\n",
    encoding="utf-8",
)
print("Synced dashboard_data.js successfully.")
