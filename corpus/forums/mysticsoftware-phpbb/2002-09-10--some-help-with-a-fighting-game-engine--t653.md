---
kind: forum-thread
id: "mysticsoftware-phpbb/653"
site: "mysticsoftware.net"
board: "forums.mysticsoftware.net (phpBB3)"
forum: null
skin: "phpbb"
thread_id: "653"
title: "Some help with a fighting game engine"
original_url: "http://forums.mysticsoftware.net/viewtopic.php?t=653"
written: "2002-09-10T10:20:00"
last_post: "2002-12-06T08:29:00"
date_confidence: "exact"
captured: ["20030109161239"]
author: "Mark of the Dragon"
repliers: ["Jason D.", "CG-I"]
authors: ["Mark of the Dragon", "Jason D.", "CG-I"]
posts_present: 6
pages_present: []
pages_total: null
posts_per_page: null
complete: null
encoding: "utf-8"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/mysticsoftware.net/forums.mysticsoftware.net/viewtopic.php__t_653_amp_", captured: "20030109161239", sha256: "44075b41b7adb4938f1db4f9863c858b77bdf784fa2d843d04b161f81cc59b96", wayback_url: "https://web.archive.org/web/20030109161239/http://forums.mysticsoftware.net:80/viewtopic.php?t=653&amp"}
links: []
---

# Some help with a fighting game engine

### Mark of the Dragon · 2002-09-10 10:20 · #P5676

Alright,I'm trying to make a fighting game engine with VB6, but I'm having trouble having the program create folders and files. Also, I can't seem to get the save thing to work. Any help would be appreciated.

### Jason D. · 2002-09-10 15:32 · #P5725

**I'll do my best...**

Okay,
to create folders, you can say:
MkDir "C:\My Folder"
For files you can use FSO (look in MSDN), but I usually the older methods:
Open "whatever.dat" for Output as #1
Print #1, "Some data"
Print #1, "Some more data"
Print #1, "I like hamburgers...."
Close #1
For your save system, basically do as above, only with relevent data.
If you already know all this and it doesn't help, please be more specific about your problem, thanks.
Hope this helps,
- Jason D.

### Mark of the Dragon · 2002-09-16 14:48 · #P6223

Hey, thanks.
-RPG Fanatic

### CG-I · 2002-09-21 12:44 · #P6482

That sounds pretty cool, and it could easily be the next MUGEN, but that pile of useless crap was waaaaay too tight concerning copyright and freeware and other crap I'm not going to dive into.
Anyway, lookin' forward to it, RPG Fanatic.
-CG-I

### Mark of the Dragon · 2002-09-21 16:47 · #P6496

Wow! I never dreamed of getting positive feedback on this project! Especially from CG-I! Thanks! Now I'm going to work harder to get a finished engine sooner than I expected (from 4 years to 3 years! Alright!)
-RPG Fanatic

### Mark of the Dragon · 2002-12-06 08:29 · #P9366

Great, I got the directories done, but I can't create a main file. Can someone lend a hand? Also, any help with animations would be greatly appreciated.
