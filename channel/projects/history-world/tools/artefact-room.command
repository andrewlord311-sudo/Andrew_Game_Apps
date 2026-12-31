#!/bin/bash
# Double-click to play the artefact rooms on this Mac. Close the window to stop them.
cd "$(dirname "$0")/../../../.." || exit 1
URL=http://localhost:8791/channel/projects/history-world/tools/artefact-rooms.html
echo "All the artefact rooms are at $URL"
echo "To stop: close this window."
(sleep 1; open "$URL") &
exec python3 -m http.server 8791 --bind 127.0.0.1 >/dev/null 2>&1
