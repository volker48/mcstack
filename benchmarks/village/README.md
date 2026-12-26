# Brookvale

A stylized first-person walk across a bridge to an inn. Run `pnpm install --frozen-lockfile --ignore-scripts` here and install Chromium with `pnpm exec playwright install chromium` if missing. Serve this directory locally with `python3 -m http.server 8000 --bind 127.0.0.1` to play. W and S walk along the path, left and right arrows turn, R restarts.

Run `pnpm capture` to exercise controls and write five views and twelve consecutive walking frames to `captures/`. The route uses fixed simulation steps. Capture time includes screenshot overhead and cannot measure gameplay speed. Keep gameplay, capture code and dependencies fixed across trials. Edit visuals.js and add local visual modules or assets as needed.
