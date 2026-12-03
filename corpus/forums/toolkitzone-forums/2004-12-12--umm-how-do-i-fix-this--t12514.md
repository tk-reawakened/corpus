---
kind: forum-thread
id: "toolkitzone-forums/12514"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "suggestions, bugs and general questions"
skin: "phpbb2"
thread_id: "12514"
title: "Umm...how do I fix this?"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=12514"
written: "2004-12-12T17:48:00"
last_post: "2004-12-12T21:16:00"
date_confidence: "exact"
captured: ["20050128065118"]
author: "Shinyumo"
repliers: ["stanleywuu"]
authors: ["Shinyumo", "stanleywuu"]
posts_present: 5
pages_present: [1]
pages_total: 1
posts_per_page: 15
complete: true
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_12514_amp_", captured: "20050128065118", sha256: "9af2ef5957d9f663d6551162fff4284270cf3c03658610b55615b69ec4c77c1e", wayback_url: "https://web.archive.org/web/20050128065118/http://www.toolkitzone.com/forums/viewtopic.php?t=12514&amp="}
links: []
---

# Umm...how do I fix this?

### Shinyumo · 2004-12-12 17:48 · #B138480

on version 3.04:
Ok, so I made a tile in paint, and saved it as *.bmp . Then I opened toolkit and imported the bitmap. I saved it as *.tst . Then I go to put it in my board, open the tileset...and....the colors have been messed up!
So, I try going back to the editor and importing it again and saving it, it doesn't work. I try saving it as *.gph, it works! So then I went to the tileset editor and put it in a tileset...and...the colors were messed up again!
I could just use .gph but I think that'd get kinda large. Any suggestions?
Also, it seems that MwinCLS() doesn't work...I tried testing a program that went like:
Mwin("Hello" )
wait()
mwincls()
mwin( "How's Life?")
wait()
and the "How's Life?" just overlapped the "Hello". I tried running it again, and the "How's Life? and "Hello" were both already there when it started. Any suggestions for this?
Sorry if these have already been fixed...I was looking for another topic on them and couldn't find one.

### stanleywuu · 2004-12-12 18:02 · #B138487

for the first question, what's the language setting of your OS??
It works perfectly on my Windows xp when I switch the language to English but it will mess up the colour using other languages so I can type..

### Shinyumo · 2004-12-12 18:15 · #B138500

Oh, cool, thanks. The color works now, ^^.
Language was set in Japanese.
Still wondering about the message window thing, thought. Maybe I'll just make a custom window...

### stanleywuu · 2004-12-12 18:23 · #B138504

You can use
savescreen() before your first mwin
then restorescreen() before the second one

### Shinyumo · 2004-12-12 21:16 · #B138613

Neat, thanks.
