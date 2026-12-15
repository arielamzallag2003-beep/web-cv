"""Vérifie les données du CV puis calcule les chiffres affichés en haut du site.

Usage : python3 scripts/check_and_stats.py data/cv.json build/stats.json
Échoue (code 1) au moindre problème, ce qui bloque la construction et le déploiement en CI.
"""
import json
import sys
from datetime import date

data = json.load(open(sys.argv[1], encoding="utf-8"))
errors = []

def langs(v, where):
    """Un texte est soit une chaîne neutre, soit un dict avec fr ET en non vides."""
    if isinstance(v, str):
        return [v]
    if not isinstance(v, dict) or not v.get("fr") or not v.get("en"):
        errors.append(f"{where} : traduction manquante")
        return []
    return [v["fr"], v["en"]]

techs, cats = data["T"], data["CAT"]
seen = set()
for p in data["P"]:
    pid = p["id"]
    if pid in seen:
        errors.append(f"projet {pid} : identifiant en double")
    seen.add(pid)
    if p["cat"] not in cats:
        errors.append(f"projet {pid} : catégorie inconnue {p['cat']}")
    for t in p["tech"]:
        if t not in techs:
            errors.append(f"projet {pid} : techno inconnue {t}")
    for key in ("t", "ctx", "d"):
        for text in langs(p[key], f"projet {pid}.{key}"):
            if "—" in text:
                errors.append(f"projet {pid}.{key} : tiret cadratin")
    if p.get("live") not in (None, "sand", "post"):
        errors.append(f"projet {pid} : démo inconnue {p['live']}")
    if p.get("media"):
        import os
        for k in ("v", "poster"):
            f = p["media"].get(k)
            if f and not os.path.isfile(os.path.join("src", f)):
                errors.append(f"projet {pid} : fichier média absent src/{f}")
    if p.get("url") and not p["url"].startswith("https://"):
        errors.append(f"projet {pid} : lien non https")
for g in data["S"]:
    if "p" in g:
        langs(g["p"], f"compétence {g['t']['fr']}.p")
    for t in g["k"]:
        if t not in techs:
            errors.append(f"compétence inconnue {t}")
for o in data["OFF"]:
    for pid in o["open"]:
        if pid not in seen:
            errors.append(f"hors écran : projet inconnu {pid}")

if errors:
    print("\n".join(errors), file=sys.stderr)
    sys.exit(1)

used = {t for p in data["P"] for t in p["tech"]}
today = date.today()
stats = {
    "projects": len(data["P"]),
    "techs": len(used),
    "placements": len(data["E"]),
    # années d'études en informatique depuis septembre 2022
    "years": today.year - 2022 + (1 if today.month >= 9 else 0),
    "usage": {t: sum(t in p["tech"] for p in data["P"]) for t in sorted(used)},
}
json.dump(stats, open(sys.argv[2], "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(f"données valides : {stats['projects']} projets, {stats['techs']} technos")
