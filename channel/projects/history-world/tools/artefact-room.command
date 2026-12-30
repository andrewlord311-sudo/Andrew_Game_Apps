#!/bin/bash
# Double-click to play the Roman artefact room on this Mac. Close the window to stop it.
cd "$(dirname "$0")/../../../.." || exit 1
URL=http://localhost:8791/history/places/roman-town/artefacts/
echo "The artefact room is at $URL"
echo "To stop: close this window."
(sleep 1; open "$URL") &
exec python3 -m http.server 8791 --bind 127.0.0.1 >/dev/null 2>&1
