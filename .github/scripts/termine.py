"""Holt die öffentlichen Google-Kalender des Vereins und schreibt sie als JSON für kalender.js.

Aufruf: termine.py ZIELDATEI [BISHERIGE_DATEI]
"""
import datetime as dt
import json
import sys
import urllib.parse
import urllib.request
from zoneinfo import ZoneInfo

import icalendar
import recurring_ical_events

BERLIN = ZoneInfo("Europe/Berlin")
KALENDER = {
    "LG 1": "382d1b89549be4efbd25b4d4e30e5540b7625345ce2078fd9bf0560b03e33f95",
    "LG 2": "98d14295a13f2a2d7daa8c046ddfb4b77545594811f70d7a4f9b5c3842c44539",
    "LG 3": "d0561a0a935784853daec87344d66517253f4e7a391c2ea2d6d8dba986c05857",
    "LG 4": "422441a4fb2c7b8300733d8a91b39d725591e9898010a9130d8d5bced1c07fcc",
    "LG 5": "3d1bc336b04cdb5953422e0ae09ea2eba39df5ebee7e308501e5448393e0bb58",
    "LP 1": "731b64a8bc47ee48494c8e2c5342d552b6ce7bbee014bf57f61addfcf93db803",
    "LP 2": "2d06067c733e4f6802dbcca7e170bda7131e8bd71fde69720364bd2919de2868",
    "LP 3": "972bfee74a4c6cfde22726b591ef7afb88cf5db999f37346c901e45975b1dd1f",
    "LP Auflage": "97725ab7718c912cb68c8d8bf190c0f6baa7904a47cea5708233d4787c4c7f6e",
    "Training": "610539af933c501eebb07571651361bb16ce85faa47e96333953732a845d5fb3",
    "Jugend": "cdde58f60109b96f73d08f6991ced8d80b9fadcdf914320be263299f3734f78d",
}


def laden(kennung):
    adresse = urllib.parse.quote(f"{kennung}@group.calendar.google.com")
    url = f"https://calendar.google.com/calendar/ical/{adresse}/public/basic.ics"
    with urllib.request.urlopen(url, timeout=30) as antwort:
        return antwort.read()


def zeit(wert):
    """Gleiche Form wie in der Google-Kalender-API, damit kalender.js nur ein Format kennt."""
    if isinstance(wert, dt.datetime):
        if wert.tzinfo is None:
            wert = wert.replace(tzinfo=BERLIN)
        return {"dateTime": wert.astimezone(BERLIN).isoformat()}
    return {"date": wert.isoformat()}


def eigener(termin, kennung):
    """Fremde Einladungen an die öffentliche Kalenderadresse nicht übernehmen."""
    organisator = str(termin.get("ORGANIZER", "")).lower()
    return not organisator or kennung in organisator


def lesen(ics, kennung, von, bis):
    kalender = icalendar.Calendar.from_ical(ics)
    termine = []
    for t in recurring_ical_events.of(kalender).between(von, bis):
        if str(t.get("STATUS", "")).upper() == "CANCELLED" or not eigener(t, kennung):
            continue
        start = t["DTSTART"].dt
        ende = t["DTEND"].dt if "DTEND" in t else start
        termine.append({
            "summary": str(t.get("SUMMARY", "")),
            "description": str(t.get("DESCRIPTION", "")),
            "location": str(t.get("LOCATION", "")),
            "start": zeit(start),
            "end": zeit(ende),
        })
    return sorted(termine, key=lambda e: (e["start"].get("dateTime") or e["start"]["date"], e["summary"]))


def bisherige(pfad):
    try:
        with open(pfad, encoding="utf-8") as datei:
            return json.load(datei)["kalender"]
    except (TypeError, OSError, ValueError, KeyError):
        return {}


def main(ziel, alt=None):
    jetzt = dt.datetime.now(BERLIN)
    # Gleicher Zeitraum wie in kalender.js: ab 1. September der laufenden Saison bis Ende des Folgejahrs
    jahr = jetzt.year if jetzt.month >= 9 else jetzt.year - 1
    von, bis = dt.date(jahr, 9, 1), dt.date(jahr + 2, 1, 1)
    vorher, kalender, fehlt = bisherige(alt), {}, []
    for name, kennung in KALENDER.items():
        try:
            kalender[name] = lesen(laden(kennung), kennung, von, bis)
        except (OSError, ValueError) as fehler:
            # Letzten bekannten Stand behalten. Ohne einen solchen nutzt die App ihre eingebauten Termine.
            print(f"::warning::{name} nicht geladen: {fehler}")
            fehlt.append(name)
            if name in vorher:
                kalender[name] = vorher[name]
    if len(fehlt) == len(KALENDER) or not any(kalender.values()):
        raise SystemExit("Keine Termine geladen, die alte Fassung bleibt stehen.")
    with open(ziel, "w", encoding="utf-8") as datei:
        json.dump({"stand": jetzt.isoformat(timespec="minutes"), "fehlt": fehlt, "kalender": kalender}, datei, ensure_ascii=False, indent=1)
    print({name: len(termine) for name, termine in kalender.items()})


if __name__ == "__main__":
    main(*sys.argv[1:3])
