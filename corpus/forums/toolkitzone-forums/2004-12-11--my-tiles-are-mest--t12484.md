---
kind: forum-thread
id: "toolkitzone-forums/12484"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "editor help"
skin: "phpbb2"
thread_id: "12484"
title: "My tiles are mest!"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=12484"
written: "2004-12-11T23:27:00"
last_post: "2004-12-12T22:39:00"
date_confidence: "exact"
captured: ["20050128065004"]
author: "st_jimmy"
repliers: ["phishit", "Caliber Mengsk"]
authors: ["st_jimmy", "phishit", "Caliber Mengsk"]
posts_present: 6
pages_present: [1]
pages_total: 1
posts_per_page: 15
complete: true
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_12484_amp_", captured: "20050128065004", sha256: "a2ef90b41d45f92e56563c2e96098af8d886c49768a32ff925ef3d6e9ab6f0b8", wayback_url: "https://web.archive.org/web/20050128065004/http://www.toolkitzone.com/forums/viewtopic.php?t=12484&amp="}
links: []
---

# My tiles are mest!

### st_jimmy · 2004-12-11 23:27 · #B138190

Ok...So I have my certain tiles, both made by me and other people, and they have empty backgrounds. But when I put them on my boards the backgrounds are white, which looks totally stupid because you can't see the tile beneath it all you see is the white around it.
How can I make it so that I can have one tile, say a person, with an empy background be placed over a 'terrain' tile so I can see the terrain underneath the person?

### phishit · 2004-12-11 23:38 · #B138197

in the tile editor you have to change the white to transparent. with the eraser tool

### st_jimmy · 2004-12-12 01:11 · #B138229

The Background IS transparent. It's like it's erasing the tile beneath it so the default colour of the board shows up, thats why its white (i think)...so I think the question should be 'How do a place a tile ontop of another tile?'

### phishit · 2004-12-12 01:31 · #B138242

Oh i see. You have to put the person on a different layer
say you put grass on layer 1
then on layer 2 you put the person

### Caliber Mengsk · 2004-12-12 20:37 · #B138588

It shouldn't be that way. It should be on the same layer as the one you want them to be above.
Did you assign the charactor a layer? If you didn't, it could do that. The charactor would technically be on all layers if you didn't assign them to one.
To do so, make sure if you used RPGcode to send them there, you set the layer in the send. If you just use a board after the program ends, then it is in the board settings and you have to click where the player starts.

### st_jimmy · 2004-12-12 22:39 · #B138696

I tried putting the characters on a different layer than the terrain, but then my main 'walking' character goes right under them. I wanna make it so that I can put a tile with an empty background on top of another tile, but keep it on the same layer so they don't become like an 'under' tile....oh wait, i just figured it out! I'll just make the tile undeneath them solid...ahh ok...it wont work once i start making different layers but oh well.
