---
kind: forum-thread
id: "mysticsoftware-phpbb/871"
site: "mysticsoftware.net"
board: "forums.mysticsoftware.net (phpBB3)"
forum: null
skin: "phpbb"
thread_id: "871"
title: "whats up with this?"
original_url: "http://forums.mysticsoftware.net/viewtopic.php?t=871"
written: "2002-11-02T21:20:00"
last_post: "2002-11-02T23:58:00"
date_confidence: "exact"
captured: ["20030123025654"]
author: "Kamin"
repliers: ["Noadi", "Tosoto"]
authors: ["Kamin", "Noadi", "Tosoto"]
posts_present: 3
pages_present: []
pages_total: null
posts_per_page: null
complete: null
encoding: "utf-8"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/mysticsoftware.net/forums.mysticsoftware.net/viewtopic.php__t_871_amp_", captured: "20030123025654", sha256: "a2fdf0350729fa1c186c164af2659c79ca5ccdab2bc52cf5a187956c65ce4ea2", wayback_url: "https://web.archive.org/web/20030123025654/http://forums.mysticsoftware.net:80/viewtopic.php?t=871&amp"}
links: []
---

# whats up with this?

### Kamin · 2002-11-02 21:20 · #P8291

I was working on my menu and so I put a background up for it. When i run my game, it gets cut off at the bottom right and the right side, my screen resolution was set at 1024x768, and my game runs at 800x600, so i thought it might be that my resolutions werent the same, so i switched it up, but still it cuts it off, i cant figure it out. and on my title screen theres a grey border around it. HELp!

### Noadi · 2002-11-02 23:33 · #P8293

Yeah the TK does that. Here's why, the actual playing area is 608x352 pixels (19x11 tiles) so the TK makes a border around that playing area. You'll have to crop/resize your background so that it is 608x352 pixels. And the border is usually grey if your testing a program in the program editor (it should show up black when running the game)
Hope that helps.

### Tosoto · 2002-11-02 23:58 · #P8296

Noadi to the rescue
