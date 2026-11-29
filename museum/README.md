# Portfolio Museum

A walk-through 3D museum of the portfolio, served at `/museum/`. It is plain HTML and ES modules with three.js 0.170 loaded from jsDelivr, with no build step. Jekyll copies this folder as is because none of its files has front matter.

## Rooms

| Key | Room | What hangs there |
|---|---|---|
| 1 | Lobby | Bio, stats, research interests, portrait, **Demo 1: one round of federated learning on a blockchain** |
| 2 | Gallery I · Publications | One generated poster per paper (colour = venue type) |
| 3 | Gallery II · DIN & Web3 Research | Four key papers, DIN wall text, **Demo 2: a DAO rewards an FL contributor** |
| 4 | Gallery III · Skills & Certificates | Skill boards, one frame per certificate programme |
| 5 | Contact | Link plaques and the information desk |

## Updating the content

Everything comes from the existing site pages, so edit those and re-run:

```bash
python3 scripts/build_museum_data.py
```

It reads `_pages/about.md`, `publications.md`, `skills.md`, `moocs.md`, `portfolio.md` and the `author:` block of `_config.yml`, writes `museum/data/*.json`, and prints counts so a parsing miss shows up. `museum/data/scholar.json` is hand-maintained (citations, h-index). The script creates it once and never overwrites it.

## Running locally

```bash
python3 -m http.server 8765    # from the repo root
# open http://localhost:8765/museum/
```

## Useful links

- `?list` gives the whole collection as a plain, searchable list. It's also what browsers without WebGL get.
- `?open=pub-0` opens straight onto a work. The IDs are `pub-<n>` (index in `publications.json`), `cert-<n>`, `skills-<n>`, `link-<key>`, `demo-fl`, `demo-dao`, `portrait` and `bio`.
- `#publications`, `#research`, `#skills` and `#contact` start in that room.
- `?at=x,z,yaw` places the camera (for screenshots).

## Code map (`js/`)

`main.js` boots the museum and runs the HUD and loop. `world.js` holds the rooms, doors, lights and walkable area. `exhibits.js` hangs everything. `art.js` paints the canvas posters, certificates and signs. `controls.js` handles walking and looking. `nav.js` does A* for click-to-walk. `panels.js` drives the detail panel and catalogue. `demo-kit.js` and `demos/*` contain the two demonstrations.
