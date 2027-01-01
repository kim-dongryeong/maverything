# Maverything

<p align="center">
  <img src="docs/img/AppIcon.png" alt="Maverything app icon" width="96" height="96">
</p>

<h3 align="center">Find any file on your Mac as you type.</h3>

<p align="center">
  Type any part of a file name and it shows up right away.<br>
  If you miss Everything from Windows, this is for you.
</p>

<p align="center">
  <a href="https://github.com/kim-dongryeong/maverything/releases/latest"><img src="docs/img/download-button.svg" alt="Download for Mac" width="260" height="60"></a>
</p>

<p align="center">
  Free. macOS 14 or later, Apple Silicon and Intel. · <a href="https://github.com/kim-dongryeong/maverything/releases">Release notes</a>
</p>

<p align="center">
  <a href="https://kimdongryeong.kr/maverything/"><b>Try it in your browser</b></a>, no download needed · <a href="https://kimdongryeong.kr/maverything/ko/">한국어</a>
</p>

<p align="center">
  <b>Notarized by Apple.</b> Your list of files stays on your Mac and is never sent anywhere.
</p>

![Typing "invoice 2026" narrows 779,332 files down to 16 results](docs/img/maverything-demo.gif)

<p align="center"><sub>Recorded with sample files on a Mac with about 780,000 files indexed. The number at the bottom right is the real search time.</sub></p>

## Just Type What You Remember

| Type this | What you see |
|---|---|
| `invoice` | every file and folder with "invoice" in its name |
| `invoice 2026` | only the ones that also have "2026" (the order doesn't matter) |
| `sunset jpg` | your sunset photos |

Click **Images**, **Documents** or **Video** to narrow it down, or click a column to sort by date or size. There is nothing to memorize.

It includes hidden files, system folders and external drives, many of which Spotlight leaves out. New, renamed and deleted files show up on their own. Press `Option-Space` to open it from any app.

## Screenshots

| Table search | Icon grid |
|---|---|
| ![Table layout with a live search query](docs/img/maverything-search.png) | ![Icon grid layout](docs/img/maverything-grid.png) |

| Compact bar | Two-pane preview |
|---|---|
| ![Compact result list](docs/img/maverything-compact.png) | ![Two-pane preview layout](docs/img/maverything-preview.png) |

## Install

### Option 1: Download the DMG

Download the newest build from:

```text
https://github.com/kim-dongryeong/maverything/releases/latest
```

Open the DMG, then either double-click **Maverything** and choose **Install and Open**, or drag it onto **Applications**.

If an older version is installed, Maverything offers to replace it. Releases are signed with a Developer ID and notarized by Apple.

### Option 2: Homebrew

```bash
brew tap kim-dongryeong/maverything https://github.com/kim-dongryeong/maverything
brew trust --cask kim-dongryeong/maverything/maverything
brew install --cask kim-dongryeong/maverything/maverything
```

Homebrew asks you to trust casks that are not in its own collection, which is what the second line does. This also puts `mvfind` and `mv-mcp` on your `PATH`.

## First Run: Full Disk Access

To search your whole Mac, Maverything needs **Full Disk Access**.

Without it, macOS restricts what a third-party app can read, so Maverything will still work but results will be incomplete. On first launch, the app opens an onboarding sheet that points to:

```text
System Settings > Privacy & Security > Full Disk Access
```

Enable Maverything there, then reindex.

Maverything is intentionally **not sandboxed** because whole-disk indexing and unrestricted file reveal/open workflows are incompatible with the App Sandbox.

## Privacy and Security

Maverything asks for Full Disk Access, so the trust bar should be high:

- no telemetry
- no analytics SDK
- no cloud sync
- no network calls for your index
- no file contents stored for normal name search
- update checks only fetch the signed update feed (`appcast.xml`) from this repository
- diagnostics are off by default

The index stays on your machine:

```text
~/Library/Application Support/Maverything/
```

If diagnostics are enabled, logs go to:

```text
~/Library/Logs/Maverything/maverything-diag.log
```

Diagnostics can include local paths, so they are opt-in only.

## Why Maverything Exists

Windows has [Everything](https://www.voidtools.com/): a tiny, instant, exhaustive file-name search tool that power users keep open all day.
macOS has Spotlight, which is excellent for curated content search, but it intentionally skips many hidden, system, and app-private locations and does not behave like an exhaustive live file list.

Maverything is the macOS-native attempt at the Everything mental model:

- every indexed file name in RAM
- matches while you type
- real-time updates through file-system events
- a transparent query syntax
- a native app plus a terminal command and MCP server
- free

The angle is not "another Spotlight UI." The angle is: if the file exists and your Mac lets an app see it, Maverything tries to make it searchable immediately.

## What It Can Do

### Instant File-Name Search

Type a few characters and results update immediately over the in-memory index. Maverything is built around a flat RAM representation of the file tree, cached sort orders, and tight matching loops. On an Apple Silicon M4 with about 3.3 million files:

| Operation | Typical result |
|---|---:|
| Cold whole-disk crawl | about 26-40 s |
| Warm relaunch from snapshot | about 1 s |
| Common per-keystroke queries | about 0.1-3 ms |
| Broad queries over millions of rows | often under 100 ms |

### Everything-Style Query Syntax

You can combine plain text, quoted phrases, negation, file metadata, and type filters:

| Query | Meaning |
|---|---|
| `report pdf` | AND search: both terms must match |
| `"final report"` | quoted phrase |
| `jpg\|png` | OR search |
| `-cache` | exclude matches containing `cache` |
| `ext:png,jpg` | one of several extensions |
| `size:>10mb` | file size comparison |
| `dm:today` | modified today |
| `dm:week` | modified this week |
| `dm:2026-01-31` | modified on a specific date |
| `folder:` | folders only |
| `file:` | files only |
| `path:src` | match the full path |
| `name:data` | force a name match even in path mode |
| `case:on` | case-sensitive search |
| `ww:` | whole-word matching |
| `dupe:` | duplicate file names |
| `content:token` | on-demand content search inside files |
| `tag:red;blue` | Finder tags, OR within a tag clause |
| `type:images` | fast type-class filter |

The toolbar chips emit the same syntax under the hood, so a click on Images is just a readable query fragment instead of a hidden mode.

### Four Result Layouts

Maverything supports four layouts because file search is not one job:

- **Table**: dense scanning, sorting, CSV export, multi-select workflows.
- **Compact bar**: Spotlight-like quick launcher mode.
- **Two-pane preview**: result list plus Quick Look and metadata.
- **Icon grid**: visual browsing for images, folders, apps, and media.

Shortcuts:

| Shortcut | Action |
|---|---|
| `Command-1` | Table |
| `Command-2` | Compact bar |
| `Command-3` | Two-pane preview |
| `Command-4` | Icon grid |
| `Control-1...7` | Sort by name, path, size, modified, created, relevance, run count |
| `Control-0` | Toggle ascending |
| `/` | Focus the search field |
| `Space` | Quick Look |
| `Command-Delete` | Move selected files to Trash |
| `F2` | Rename |
| `Command-R` | Reveal in Finder |

### Finder-Grade Workflow

Maverything is meant to stay open while you work:

- Quick Look with `Space`
- rename in place
- move to Trash
- Get Info
- reveal in Finder
- drag files out of the result list
- Finder tag filters
- CSV export
- saved searches
- recent queries
- paste a file's path to see it in the list, and press Return to open it
- find Korean names by initial consonants: `ㅊㄱㅅ` finds 청구서 (1.1.12 and later)
- menus and settings in English and Korean (1.1.12 and later)
- global hotkey, default `Option-Space`
- menu-bar extra
- light, dark, and system appearance
- comfortable and compact row density

### Dynamic Volumes and Network Folders

Local APFS volumes are discovered automatically. External drives are indexed on mount and removed from results on unmount.

For places the volume scan does not cover, especially NAS or SMB shares, add **Extra index folders** in Settings. Network shares do not always deliver reliable file events, so Maverything also supports scheduled rescans for those folders.

### Run Count Sort

Maverything tracks files you open from the app and exposes a **Run Count** sort, inspired by Everything. Relevance can also factor in files you have used recently or often.

The run history is local and can be cleared in Settings.

## How It Works

Everything is fast on Windows because it can bulk-read the NTFS MFT, replay the USN journal, and brute-force scan a flat in-memory list.

macOS does not expose the same primitives, so Maverything rebuilds the design around APFS and public macOS APIs:

| Everything on NTFS | Maverything on macOS / APFS |
|---|---|
| Raw `$MFT` bulk read | `getattrlistbulk(2)` parallel tree walk |
| `$UsnJrnl` cursor | FSEvents stream plus persisted event id |
| Flat RAM list | struct-of-arrays file index |
| Parent references | path rebuilt by walking parent links |
| Multi-threaded string search | cached sort orders plus tight byte matching |
| `Everything.db` | LZFSE-compressed snapshot |
| Volume database | local volume discovery plus custom roots |

### Where the Index Is Saved

The app persists an LZFSE-compressed binary snapshot at:

```text
~/Library/Application Support/Maverything/index.mvidx
```

On launch, it loads the snapshot first and resumes from the saved FSEvents id. If the snapshot is too old to trust, it reindexes for correctness.

The app is native SwiftUI/AppKit with no runtime database server and no telemetry.

## Updates

Maverything uses **[Sparkle](https://sparkle-project.org/)** for seamless, secure automatic updates. 
When a new version is released, you will be prompted to download and install it right from within the app — no manual DMG downloading required.

You can check for updates manually via:
- **Help > Check for Updates...**
- menu-bar extra > **Check for Updates...**

## mvfind: Terminal Search over the Same Index

`mvfind` queries the running app's live index over a local Unix socket. If the app is closed, it can fall back to the saved snapshot.

It ships inside the app. Put it on your `PATH` once:

```bash
ln -s /Applications/Maverything.app/Contents/Helpers/mvfind /usr/local/bin/mvfind
```

```bash
mvfind report ext:pdf size:>1mb
mvfind "*.swift" --sort date --limit 20
mvfind 'ext:jpg dm:month' --sort size --limit 20
mvfind config --path --count
mvfind '*.log' -0 | xargs -0 rm
```

Useful flags:

| Flag | Meaning |
|---|---|
| `--fuzzy` | fuzzy matching |
| `--wildcard` | wildcard mode |
| `--path` | match paths |
| `--sort name\|path\|size\|date\|created\|relevance\|runcount` | sort order |
| `--limit N` | cap result count |
| `--count` | print only the count |
| `--json` | structured JSON output |
| `-0` | NUL-delimited output |
| `--live` | require the running app |
| `--snapshot` | force snapshot mode |

## MCP: Give an Agent Instant Local File Search

`mv-mcp` is a [Model Context Protocol](https://modelcontextprotocol.io) server backed by the same index.

That means an AI coding assistant can search your Mac in milliseconds without asking Spotlight or crawling the file system itself.

Example Claude Desktop config:

```jsonc
{
  "mcpServers": {
    "maverything": {
      "command": "/Applications/Maverything.app/Contents/Helpers/mv-mcp"
    }
  }
}
```

For agents that prefer a shell command, a ready-to-share skill lives at:

```text
packaging/agent-skill/maverything-search/
```

## Compared with Other Tools

Looking for Everything on a Mac? [This page](https://kimdongryeong.kr/maverything/everything-for-mac/) compares five apps, including when another one suits you better.

| Tool | Difference |
|---|---|
| Spotlight | ranks a curated content index and omits many hidden/system locations |
| Find Any File | thorough live file-system search, but searches take seconds |
| Cling / Cardinal | polished Everything-inspired macOS apps; Cling adds typo-tolerant search with a paid tier, Cardinal is open source, Maverything lists system files for free |
| `find` / `mdfind` | scriptable, but not a live, sorted, app-wide RAM index |

## Project Status

Maverything is early but already useful. The core workflows are in place:

- app search
- layouts
- query syntax
- live updates
- snapshots
- dynamic volumes
- Finder actions
- CLI
- MCP
- DMG packaging
- notarized Developer ID releases
- signed Sparkle-style automatic installation

Areas still expected to evolve:

- more polished onboarding and permission diagnostics
- broader hardware benchmark table
- a place in Homebrew's own collection
- more tests around UI-level workflows

## Feedback

Source code is not public. Please use [Issues](https://github.com/kim-dongryeong/maverything/issues) for bug reports and requests.

Bug reports, performance traces, and "this query should behave like Everything" examples are especially valuable.

When reporting an issue, include:

- macOS version
- Mac model / chip
- approximate file count
- whether Full Disk Access is granted
- query and mode
- whether the result differs from Spotlight, Finder, or Everything

Please do not paste private path logs unless you have reviewed them first.

## License

Use of Maverything is governed by its [End User License Agreement](EULA.md). The app
bundles third-party components listed in the [Third-Party Notices](THIRD-PARTY-NOTICES.md);
you can also open both from the app's **Help** menu and the bottom of **Settings**.

Maverything's source code is not public.
