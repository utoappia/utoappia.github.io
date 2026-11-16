# utoappia.github.io

Studio site for **Utoappia**, served by GitHub Pages at <https://utoappia.github.io/>.
Plain HTML/CSS/JS — no build step. The deploy workflow in `.github/workflows/` publishes the repo root on every push to `main`.

| File | Purpose |
| --- | --- |
| `index.html` | The whole site: hero, apps, approach, contact |
| `assets/css/style.css` | Styles (light + dark, follows the device) |
| `assets/js/main.js` | EN / 繁中 toggle, scroll reveal |
| `assets/img/` | App icons, Board Game Coach game icons, screenshots, OG image |
| `app-ads.txt` | AdMob / ad-network authorization — **must stay at the repo root** |
| `404.html` | Not-found page |

## Editing

- **Copy / translations:** English text lives in the HTML; the Chinese version of each element is in its `data-zh` attribute. The language follows the browser (`zh*` → 中文), the header toggle (remembered), or `?lang=zh` / `?lang=en`.
- **Add an app:** copy one `<article class="app">` block in `index.html`. Alternate `app-flip` to keep the zig-zag layout, and set `--accent` to one of `--teal`, `--crimson`, `--gold`, `--jade`.
- **Board Game Coach availability:** each game tile has a dot — `avail both` (iOS + Android), `avail android`, or `avail soon`. Update it when a game ships, and update the "Apps on the stores" stat.

Preview locally: `python3 -m http.server` in this folder, then open <http://localhost:8000>.
