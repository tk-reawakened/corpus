---
kind: forum-thread
id: "toolkitzone-forums/12336"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "editor help"
skin: "phpbb2"
thread_id: "12336"
title: "animating question"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=12336"
written: "2004-12-08T22:51:00"
last_post: "2004-12-13T15:58:00"
date_confidence: "exact"
captured: ["20050125194853"]
author: "phishit"
repliers: ["Delano"]
authors: ["phishit", "Delano"]
posts_present: 2
pages_present: [1]
pages_total: 1
posts_per_page: 15
complete: true
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_12336_amp_", captured: "20050125194853", sha256: "da29b56ab82ff05f0015fc0edb465fa4209aa69668cdce2c1f5b67774173c1b8", wayback_url: "https://web.archive.org/web/20050125194853/http://www.toolkitzone.com/forums/viewtopic.php?t=12336&amp="}
links: []
---

# animating question

### phishit · 2004-12-08 22:51 · #B136635

allrgight when you go into the character graphics there are no walking animations. does that mean i have to put it in the Faceing animations, so if you dont press anything the character will be walking in place as well?
And also, you can add animations into it, but how do you get them to run?

### Delano · 2004-12-13 15:58 · #B139047

Uh, I can't quite remember what the animation setup was for 3.0.4, but yes: when the player was idle, he would just display the last frame he had whilst he was walking. However, this has been changed for 3.0.5 and you can assign idle and walking graphics for each direction.
You can access the custom stances through #Stance/#Posture, though in 3.0.5, the system has been revised and #PlayerStance/#ItemStance should be used from then on.
