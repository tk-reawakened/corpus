---
kind: file
id: "toolkitzone.com/124"
site: "toolkitzone.com"
title: "XFMwin"
original_url: "http://toolkitzone.com/files.php?file=124"
written: null
date_confidence: "unknown"
updated: null
captured: ["20041030092232", "20041105003803", "20041105003831", "20070312085918"]
author: "Xavier"
repliers: ["sumkeep41", "Mondryn", "The_Anonym0us", "Smurfslayer", "jcplayer", "jakeruston"]
authors: ["Xavier", "sumkeep41", "Mondryn", "The_Anonym0us", "Smurfslayer", "jcplayer", "jakeruston"]
comments_present: 6
uploader: "Xavier"
f_category: "All Categories Audio | -- Background | -- Effects | -- Other Graphics | -- Animations | -- Battle Backgrounds | -- Other | -- Tilesets | -- | -- Buildings (Exterior) | -- | -- Buildings (Interior) | -- | -- Characters | -- | -- Collections | -- | -- Items | -- | -- Monsters | -- | -- Other | -- | -- Terrain RPG Code | -- Custom Systems | -- Methods | -- Other | -- Plugins"
converter_version: "2"
source_captures:
  - {path: "wayback/toolkitzone.com/fileman.php__id_3_file_124", captured: "20041030092232", sha256: "36edf8c1b756a6de2551019ab495f85faebc419d29ec98df0dd532f38e00f451", wayback_url: "https://web.archive.org/web/20041030092232/http://www.toolkitzone.com/fileman.php?id=3&file=124"}
  - {path: "wayback/toolkitzone.com/fileman.php__id_7_file_124", captured: "20041105003803", sha256: "ecc3785cdcbc47100c8f563062191a712a5f542ca12a0530d46cbaf23e840b58", wayback_url: "https://web.archive.org/web/20041105003803/http://www.toolkitzone.com/fileman.php?id=7&file=124"}
  - {path: "wayback/toolkitzone.com/fileman.php__id_5_file_124", captured: "20041105003831", sha256: "f160c019a73ba44b9cf3e090306fd65b931fd446dda1250104d3550099984523", wayback_url: "https://web.archive.org/web/20041105003831/http://www.toolkitzone.com/fileman.php?id=5&file=124"}
  - {path: "wayback/toolkitzone.com/files.php__file_124", captured: "20070312085918", sha256: "69956102eab7743762ebf0cceb13032aa0373069bad3061cf2407df16a66f2a5", wayback_url: "https://web.archive.org/web/20070312085918/http://toolkitzone.com/files.php?file=124"}
---

# XFMwin

Sunday 4.27pm, December 28th 2003
A must for anyone looking for a much more flexible and professional message window. XFMwin adds support for multiple windows, true-type fonts, and drop-shadows among many other features.

### sumkeep41 · 2004-04-09 14:04 · #c1

When I run the example program in game, the debugger tells me there's no method for #XFMwinSmGraphic.
I have both required plugins running.
Ugh.

### Mondryn · 2004-05-18 10:16 · #c2

I, too, am having problems. I've got both plugins running, but I get the following debugger message when trying to run the example prg:
Error: Method not found!--
#FontProperties("dolphin", 14)
Error: Method not found!--
#XFMwinSmGraphic(200, 25, 310, 1, "colette-smprofile.jpg", "How does this look?")
Then, when I press ENTER, I get this:
Error: Method not found!--
#lprintf(xmwintext$, xmwintext$)
Error: Method not found!--
#DrawText(xmwinx1!, xmwiny!, xmwintext$)
This is repeated twice more (for a total of three sets, or six errors), then followed by:
Error: Method not found!--
#ThoughtBubble(125, 275, 100, "Neato")
It almost seems as if the main prg for the example isn't getting loaded in... Dunno, though. I'm just a silly head.

### The_Anonym0us · 2004-06-13 03:01 · #c3

That is because those methods do not exist.

### Smurfslayer · 2004-08-05 02:44 · #c4

do you need any plugins with this one? or atleast anything special

### jcplayer · 2004-09-07 22:00 · #c5

how axactly do you get this to work

### jakeruston · 2005-06-25 03:12 · #c6

i have got both plugins on but i don't really understand it.......
