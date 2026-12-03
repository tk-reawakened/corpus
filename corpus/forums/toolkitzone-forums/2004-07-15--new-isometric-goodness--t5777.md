---
kind: forum-thread
id: "toolkitzone-forums/5777"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "suggestions, bugs and general questions"
skin: "phpbb2"
thread_id: "5777"
title: "New Isometric goodness"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=5777"
written: "2004-07-15T15:50:00"
last_post: "2004-07-16T15:25:00"
date_confidence: "exact"
captured: ["20041112041950"]
author: "Woozy"
repliers: ["Occasionally_Correct", "joao_foscarini", "oblivious_casualty", "Nick", "Delano", "Ross L.", "Marz", "seveneternal", "The_Anonym0us"]
authors: ["Woozy", "Occasionally_Correct", "joao_foscarini", "oblivious_casualty", "Nick", "Delano", "Ross L.", "Marz", "seveneternal", "The_Anonym0us"]
posts_present: 13
pages_present: [1]
pages_total: 1
posts_per_page: 15
complete: true
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_5777", captured: "20041112041950", sha256: "611b575147501458ddb51149b2c0e7fbee801ec84b879baa5c508048763858f8", wayback_url: "https://web.archive.org/web/20041112041950/http://www.toolkitzone.com/forums/viewtopic.php?t=5777"}
links:
  - {url: "http://woozy.50free.org/iso1.jpg", status: "external", local: null}
  - {url: "http://woozy.50free.org/iso2.gif", status: "external", local: null}
  - {url: "http://woozy.50free.org/iso3.gif", status: "external", local: null}
  - {url: "http://woozy.50free.org/iso4.gif", status: "external", local: null}
  - {url: "http://woozy.50free.org/iso5.gif", status: "external", local: null}
  - {url: "http://www.qtk.ip3.com/temp/grabber.jpg", status: "external", local: null}
  - {url: "http://www.qtk.ip3.com/temp/tileseteditor1.jpg", status: "external", local: null}
  - {url: "http://www.qtk.ip3.com/temp/tileseteditor2.jpg", status: "external", local: null}
---

# New Isometric goodness

### Woozy · 2004-07-15 15:50 · #B59339

Delano and I have been working on Iso support for the Tile Editor. All of these changes will most likely be in 3.0.4, so I'll post some info about it here.
You will be able to change your tile to Isometric mode.
![](http://woozy.50free.org/iso1.jpg)
When you press this button, the Tile Editor changes to this:
![](http://woozy.50free.org/iso2.gif)
When the Tile Editor is in Iso mode, you will be able to save your tile in an Iso tileset (*.iso, new for 3.0.4). You can also change your normal tiles to Iso, but this isn't really recommended because the quality will go down, as you can see here:
Normal
![](http://woozy.50free.org/iso3.gif)
Converted to Iso:
![](http://woozy.50free.org/iso4.gif)
The bottom toolbar also looks a tad bit different when you change to Iso:
![](http://woozy.50free.org/iso5.gif)
The normal tile preview will just stay white in Iso mode.
Delano will show some more pictures later on with stuff also edited/added for the Iso stuff.

### Occasionally_Correct · 2004-07-15 16:24 · #B59347

Wow, that looks awesome. Very Happy
Heh, maybe even I'll do some isometric stuff now that it's not just scewed. Razz

### joao_foscarini · 2004-07-15 16:34 · #B59360

That looks pretty cool.
Can't wait to see TK3.0.4

### oblivious_casualty · 2004-07-15 16:59 · #B59370

very impressive, big thanks to delano and woozy for making the isometric feature more user-friendly. (i had no clue how to do this, so i'm glad delano and woozy got it done Razz )

### Nick · 2004-07-15 19:01 · #B59429

Very cool. Sorry if I missed it, but will there be a way to import images? You could just have them take normal images (what are they, 62x32?) and take out the pixels it would normally use.
It's really funny to me, because I made a concept shot a while back that showed an extremely similar editor in use in the editor. I had the same button and all. I'd post it but its on my desktop at home. ;/

### Woozy · 2004-07-15 20:37 · #B59486

Right now you can't convert images in ISO mode. It might be possible in 3.0.5, but right now we're just making it so that the most basic things work.

### Delano · 2004-07-15 22:57 · #B59626

Cool
Here's a little description bit (the Open Source guys might have seen this before)...
This is a feature that has been in demand for quite a while, and will hopefully make the process of making isometric graphics much easier.
Up til now, the only way to create isometric tiles was by rotating and distorting normal 2D tiles - this was all handled by the toolkit and it wasn't possible to edit the tiles in isometric mode.
This feature introduces a new tile format specifically for isometric tiles. They can be drawn and editor directly in the tile editor, grabbed straight from the tile grabber and they appear exactly as they are drawn.
The tile format has a new File format - *.iso, to differentiate it from standard tiles. They work in exactly the same way though - they can be browsed in the flyout tilebrowser or the tileset editor, and selected for the board editor.
We haven't written code to store tiles individually in a .gph-esque fashion, since these are very outdated and aren't really needed any more.
Whilst Woozy has been working on the tile editor, I have been working on a couple of other editors to accompany the new tiles.
Firstly, the tile grabber has had a major revamp.
It can now grab both normal 32x32 (and 16x16) tiles and isometric tiles, and saves straight into (or creates) tilesets, rather than .gphs.
The grabber has a grid that a selection is aligned to with a left-click/drag, or that can be moved with a right-click/drag, and the colours of the selection, grid and transparent colours can be chosen in colour dialog by clicking the boxes.
(Please excuse the background image)
![](http://www.qtk.ip3.com/temp/grabber.jpg)
Another feature that we've added is an "Advanced" tileset editor (although it's not especially advanced!), which is part of the old tileset browser/editor.
It allows you to open two tilesets at once. Tiles can be moved around in their sets using the tools or by dragging tiles around the picture box. Tiles can also be moved between tilesets using the tools or by dragging between boxes! New sets can be created by inserting into a blank box.
![](http://www.qtk.ip3.com/temp/tileseteditor1.jpg)
.tst tiles can be inserted into .iso isometric tilesets but not vice versa. Conversion happens automatically, and isn't reversible.
![](http://www.qtk.ip3.com/temp/tileseteditor2.jpg)
The cursor changes when dragging although it's not visible here.
There are also keyboard shortcuts for the tools but they're a little temperamental.
Small changes have also been made to the fly-out tileset browser on the right - tilesets now scroll smoothly - line by line and without flickering.
Fingers crossed, everything will work right.
There's a few things that .iso doesn't work with yet, and some things that it probably won't work with. Currently, animated tiles don't support .iso but it is planned, whilst using isometric tiles for items, program graphics and players probably won't be in demand since the shape is badly suited to them.

### Ross L. · 2004-07-15 23:05 · #B59633

*drool*.......... Huh? What? Oh.... sorry. *wipes drool off of Delano's screenshots* Heh. Looks sweet. I can't wait for 3.0.4! So many new features. I especially like the iso shots. Reminds me of Dark Ages and Elemental Saga (Nexon games Razz).

### Marz · 2004-07-16 00:31 · #B59699

I want the tileset editor... now!

### joao_foscarini · 2004-07-16 02:15 · #B59743

THAT LOOKS REALLY COOL!!!
Can't wait to see it!

### seveneternal · 2004-07-16 04:34 · #B59804

Nice...
But still, Im wondering if iso is really needed.
We have 8-way movement now... so why convert to iso? It would be basically the same thing...

### Nick · 2004-07-16 10:33 · #B59908

Not to bash, Seven, but you have no idea what you're talking about. ;p
8-Dir walking 2D is completely different from isometric. Does FF3 look like Age of Empires to you?
Anyway, it all looks very nice. I can't wait for this next release. Might actually motivate me to work on a game.

### The_Anonym0us · 2004-07-16 15:25 · #B60008

Awsome! This will make it so much easier to work in isometric. Thanks Delano and Woozy!
