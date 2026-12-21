<img src="images/icon.png" width="96">

# VenueLedger

Every venue you know, on one clock: the FFXIV venues you visit, their addresses and travel commands, and their hours
in each venue's own timezone, shown in yours.

`/venue` · Dalamud API 15 · .NET 10

> **No support will be provided. This software is to be used as is, without warranty of any kind.**

## Screenshots

These images are **mock-ups** built from the window code (HTML rendered to PNG), with five made-up venues. They are
not real in-game captures and do not show the actual FFXIV client UI.

| | |
| --- | --- |
| ![Ledger tab mock-up](docs/screenshots/01-ledger-venue.png) | **Ledger** — the venue list with live statuses, and a venue's page: address, the Lifestream `/li` travel command, hours, days, and the Doorbell14 row (only while Doorbell14 is loaded). |
| ![Board tab mock-up](docs/screenshots/02-board-next-12-hours.png) | **Board** — every venue's hours on your clock, filtered to Next 12 hours, with the Today bar marking now. |
| ![Import preview mock-up](docs/screenshots/03-import-preview.png) | **Import** — the preview of pasted listing lines: one new venue, one change left unticked, one already in the ledger, and a CST line refused as ambiguous. |
| ![Export tab mock-up](docs/screenshots/04-export.png) | **Export** — the exact text Copy list and Save .txt produce, with travel commands and notes. |
| ![Settings tab mock-up](docs/screenshots/05-settings.png) | **Settings** — board clock, the zone new venues start in, 24-hour clock, and opens-soon alerts (turned on here; off by default). |
| ![Opens-soon alert mock-up](docs/screenshots/06-opens-soon-alert.png) | **Opens-soon alert** — a toast and a chat line 15 minutes before a favourite opens, under the output of `/venue list`; both only in your own client. |

### Mock-up video

A short **mock-up** walkthrough (not a real in-game capture) goes from the ledger to a venue page and its travel
command, then the Board filtered to Next 12 hours, an import preview with a refused line, and an opens-soon alert, with
captions. The gold **Mock-up** label stays visible for the whole clip.

- [mockup-walkthrough.mp4](docs/videos/mockup-walkthrough.mp4) (H.264, 1280×720, ~15 s)
- [mockup-walkthrough.gif](docs/videos/mockup-walkthrough.gif) (preview)

![Mock-up walkthrough](docs/videos/mockup-walkthrough.gif)

## What it does

- **Ledger** — one row per venue: name, world, district, ward and plot (apartments and FC rooms too), opening and
  closing time each with its own timezone, the days it opens, website, Discord, tags, notes and a favourite star.
  Pick a venue's world from the game's public worlds, with a warning when it is on another data centre than yours.
- **Board** — every venue projected onto one clock (your system's, or one you pick): open or closed now, and its live
  or next session in your time. Filter by open now, next 12 hours, favourites or tag; undo the last delete.
- **Travel commands** — each address copies a Lifestream command. Apartments copy
  `/li [world] <district> w<ward> [subdivision ]apartment <n>` (apartment 1–99), in the form Lifestream's own `/li`
  address parser reads; an FC room's command goes to its house.
- **Opens-soon alerts** — favourites can alert you a set number of minutes before they open: a toast and/or a line in
  your own chat, never anything sent to other players. Off until you turn it on. Each opening alerts once, even across a
  plugin reload or a game restart inside the warning time.
- **Export and import** — the list as text (with or without travel commands and notes), to the clipboard or a `.txt`.
  Import takes this plugin's Export text or listing lines like `Fri 9pm-1am EST` through a preview that adds nothing and
  overwrites nothing until you tick it; zones that read more than one way (CST, MST, IST, BST, GMT, AEST) are refused,
  not guessed.
- **Doorbell14 link** — with [Doorbell14](https://github.com/priestkos/Doorbell14) loaded, the two link up over IPC:
  Doorbell14 names each venue open after the ledger venue at that address and can add a house to the ledger, and the
  venue page shows that address's Doorbell14 opens (how many, the last one's date, length, guests and peak, or the
  running one's guests inside).

### What it is not meant to do

- **It does not travel for you.** It copies the Lifestream command; you paste and run it.
- **It does not post anything.** Alerts are a toast or a line in your own chat; `/venue list` prints to your chat only.
- **It does not guess a timezone.** An ambiguous abbreviation in an import is refused, and the row is left for you.
- **It does not fetch venue listings.** Everything in the ledger is what you typed or pasted; the plugin has no network
  code.

## How it works

Each venue keeps its hours as wall-clock times in its own timezone, so a daylight-saving change on either side moves
the Board, not the venue. The Board is rebuilt once a second or on an edit, never per frame, and the alert check runs
at most once a second while alerts are on. World names and data centres come from the game's World sheet.

The Doorbell14 link is IPC between two plugins in the same game process, JSON strings both ways (link version 1).
VenueLedger provides `VenueLedger.ApiVersion`, `VenueLedger.FindByAddress` and `VenueLedger.AddVenue`, and asks
Doorbell14's `Doorbell14.ApiVersion` and `Doorbell14.OpensAt`. Without Doorbell14 loaded, the venue page simply has no
Doorbell14 row.

### Moving from KosHome

VenueLedger lived inside KosHome as an app until 2026-12. Settings carry over on first start: until VenueLedger has
saved its own `pluginConfigs/VenueLedger/VenueLedger.json`, it reads KosHome's `pluginConfigs/KosHome/VenueLedger.json`,
or else the first standalone VenueLedger's `pluginConfigs/VenueLedger.json`, without changing either. Only VenueLedger's
own types and simple .NET types and collections are accepted from a settings file; an unreadable own file is kept as
`VenueLedger.json.bad-<time>`. Exports now go to `pluginConfigs/VenueLedger/`; the ones written while it was a KosHome
app stay in `pluginConfigs/KosHome/VenueLedger/`.

The IPC names were `KosHome.VenueLedger.*` while it was an app; Doorbell14 0.6.0 and later use the new names.
An older KosHome stops its VenueLedger app when it sees this plugin load; until it has, `/venue` still belongs to the
app, and this plugin tries to register the command again every second for up to 30 s.

## Commands

| Command | Effect |
| --- | --- |
| `/venue` | open or close the window |
| `/venue copy` | copy the list to the clipboard |
| `/venue export` | write the list to a `.txt` in `pluginConfigs/VenueLedger/` |
| `/venue list` | print today's hours to your chat |
| `/venue help` | the commands, in chat |

## Settings

- **Board clock** — the timezone the Board, the "your time" column, the export and `/venue list` convert into (empty:
  your system's).
- **New venue zone** — the opening and closing zone a new venue begins with; existing venues keep theirs.
- **24-hour clock** — on by default.
- **Opens-soon alerts** — *Alert before a favourite opens*, minutes before, and shown as toast, chat line or both.
- **Export** — include travel commands, include notes.

## Build

Requires the .NET 10 SDK and the Dalamud dev distribution
(`%APPDATA%\XIVLauncher\addon\Hooks\dev`, or `DALAMUD_HOME`).

```
dotnet build -c Debug      # load bin/Debug/VenueLedger.dll as a dev plugin
dotnet build -c Release    # zip in bin/Release/VenueLedger/latest.zip
```

## Install (dev plugin)

1. `/xlsettings` → Experimental → Dev Plugin Locations → add `bin\Debug\VenueLedger.dll`.
2. `/xlplugins` → Dev Tools → enable **VenueLedger**.
3. `/venue` opens the window; its Settings tab holds the settings.

## Tests

A console harness compiles the real logic files with no Dalamud and no game: clocks and daylight saving (including
fall-back nights and venues closing across midnight in another zone), statuses and the Board, the next-12-hours edge,
export text and paths, import of exports and listing lines with the refused zones, address repair, Lifestream commands
for houses, apartments and FC rooms, alerts surviving a restart, the Doorbell14 link pinned to Doorbell14's own JSON,
and the settings import from KosHome's and the first standalone's files with the type allowlist and the IPC names.

```
dotnet run --project VenueLedger.Tests/VenueLedger.Tests.csproj -c Release    # 634 checks
```

## Limits

- Not verified in game as a standalone plugin; the code is unchanged from the KosHome app apart from its window
  wiring, settings file, export folder, command registration and IPC names.
- The Doorbell14 link has not been run in game yet: its logic and both sides' JSON are covered offline only.

## Layout

```
Plugin.cs            entry: /venue, alerts tick, clipboard and export
MainWindow.cs        Ledger, Board, Export, Import and Settings tabs; the venue editor
Configuration.cs     saved settings
SettingsStore.cs     the settings file and the import from KosHome / the first standalone
SettingsJson.cs      settings JSON and the type allowlist (compiled by the tests)
Venue.cs             a venue, addresses, districts, days, travel commands
Schedule.cs          timezones, sessions, the Board
Alerts.cs            opens-soon planning
Import.cs            export and listing-line import
Worlds.cs            the World sheet: names, data centres
LedgerLink.cs        the Doorbell14 IPC contract (JSON, no Dalamud types)
LedgerIpc.cs         the IPC gates
LedgerTools.cs       ledger helpers shared by the window and the link
VenueLedger.Tests/   console harness
KosLib/              family look (submodule)
```
