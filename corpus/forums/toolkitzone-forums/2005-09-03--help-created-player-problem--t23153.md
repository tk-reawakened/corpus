---
kind: forum-thread
id: "toolkitzone-forums/23153"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "Editor"
skin: "phpbb2"
thread_id: "23153"
title: "help created player problem"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=23153"
written: "2005-09-03T02:56:00"
last_post: "2005-09-03T05:36:00"
date_confidence: "exact"
captured: ["20051031070856"]
author: "storywriter"
repliers: ["prowlor"]
authors: ["storywriter", "prowlor"]
posts_present: 2
pages_present: [1]
pages_total: 1
posts_per_page: 15
complete: true
encoding: "utf-8"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_23153_amp_3Bsid_9d4e085ad8bac9cac2011b8a4ac71b2a", captured: "20051031070856", sha256: "de01f3e803726ddbfd6be159a3d5910f2aacd434b52ab69404915dcd9f5744d5", wayback_url: "https://web.archive.org/web/20051031070856/http://www.toolkitzone.com/forums/viewtopic.php?t=23153&amp%3Bsid=9d4e085ad8bac9cac2011b8a4ac71b2a"}
links: []
---

# help created player problem

### storywriter · 2005-09-03 02:56 · #B253335

how do i get the chracters to join me that i created\?

### prowlor · 2005-09-03 05:36 · #B253380

use the command:
AddPlayer("Player.tem")
also, if the character left the party for a while, and then came back... use:
RestorePlayer("Player.tem")
to return the char with all his previous stats
btw: change "Player" in "Player.tem" to whatever the character is saved as... so if you make a char named Duke, and you save it as Char1 then use AddPlayer or RestorePlayer("Char1.tem") and it will add Duke to your party
