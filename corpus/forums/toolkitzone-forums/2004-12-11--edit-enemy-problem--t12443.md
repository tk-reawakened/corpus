---
kind: forum-thread
id: "toolkitzone-forums/12443"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "editor help"
skin: "phpbb2"
thread_id: "12443"
title: "Edit Enemy problem"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=12443"
written: "2004-12-11T05:39:00"
last_post: "2004-12-13T21:05:00"
date_confidence: "exact"
captured: ["20050128064909"]
author: "IndustrialMusic"
repliers: ["Dark_sage", "Delano", "Akura_TheDragonBlader"]
authors: ["IndustrialMusic", "Dark_sage", "Delano", "Akura_TheDragonBlader"]
posts_present: 7
pages_present: [1]
pages_total: 1
posts_per_page: 15
complete: true
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_12443_amp_", captured: "20050128064909", sha256: "fac8664ed617b9ce550fe9d00d919ebdcadc6ac5b9d2d5b214f0181d45c0a753", wayback_url: "https://web.archive.org/web/20050128064909/http://www.toolkitzone.com:80/forums/viewtopic.php?t=12443&amp"}
links:
  - {url: "http://img.photobucket.com/albums/v105/SeaDonkey/Mine.jpg", status: "external", local: null}
  - {url: "http://img.photobucket.com/albums/v105/SeaDonkey/Theirs.jpg", status: "external", local: null}
---

# Edit Enemy problem

### IndustrialMusic · 2004-12-11 05:39 · #B137919

I looked in the help file about this and somethings wrong.
In the help file, it says in order to give the enemy a picture, you hit the Graphics button to bring up a similar "tile editor", but when i do it, it opens the Animation box.
See these pix for yourself:
Mine
![](http://img.photobucket.com/albums/v105/SeaDonkey/Mine.jpg)
Theirs
![](http://img.photobucket.com/albums/v105/SeaDonkey/Theirs.jpg)
Whats the deal??
-Sin Twisted Evil

### Dark_sage · 2004-12-11 06:09 · #B137929

the seccound one is in xp

### IndustrialMusic · 2004-12-11 06:43 · #B137936

i know...im using WinXP Pro SP2 (i like the Win98 boxes...plus they dont use up as much memory as the XP ones)
so whats the deal??
-Sin Twisted Evil

### IndustrialMusic · 2004-12-13 03:25 · #B138897

*bump*

### Delano · 2004-12-13 15:43 · #B139041

The help files are for the Tk2; that picture's from the Tk2 Enemy Editor and the form and method of graphic assignment were changed for Tk3.
Now, you need to make animations for the separate actions of the enemies (as for items and characters) in the animation editor and assign them to actions in the Graphics section of the Enemy editor.
Please don't bump topics.

### IndustrialMusic · 2004-12-13 16:02 · #B139050

so enemies dont get their own non-animated picture? thats odd...
oh well...guess ill start animating then.
thanx
-Sin
PS. sorry bout the bump. i just really am having fun with this and was really confused by that whole enemy thing. sorry.

### Akura_TheDragonBlader · 2004-12-13 21:05 · #B139110

**IndustrialMusic wrote:**

> so enemies dont get their own non-animated picture? thats odd...
>

Just use a single frame for a still enemy.
