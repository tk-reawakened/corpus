---
kind: page
id: "toolkitzone.net/toolkitzone.net/files.php?file=1763"
site: "toolkitzone.net"
title: "Juryiel's Action RPG System"
original_url: "http://toolkitzone.net/files.php?file=1763"
written: "2010-09-30T09:47:00"
date_confidence: "exact"
updated: null
captured: ["20101011080028"]
author: null
repliers: ["Juryiel", "furyX639", "Grindalf"]
authors: ["Juryiel", "furyX639", "Grindalf"]
comments_present: 6
f_category: "All Categories Audio | -- Background | -- Effects | -- Other Graphics | -- Animations | -- Battle Backgrounds | -- Other | -- Tilesets | -- | -- Buildings (Exterior) | -- | -- Buildings (Interior) | -- | -- Characters | -- | -- Collections | -- | -- Items | -- | -- Monsters | -- | -- Other | -- | -- Terrain RPG Code | -- Custom Systems | -- Methods | -- Other | -- Plugins"
f_downloads: "Juryiel"
converter_version: "2"
source_captures:
  - {path: "wayback/toolkitzone.net/files.php__file_1763", captured: "20101011080028", sha256: "8120b42967853fa9781fe7e6dc9a51f5931962933ee48e3c0999161ef91d2be2", wayback_url: "https://web.archive.org/web/20101011080028/http://toolkitzone.net/files.php?file=1763"}
---

# Juryiel's Action RPG System

Alpha 0.02
Thursday 9.47am, September 30th 2010
Thursday 9.57am, September 30th, 2010
A realtime action-adventure battle system similar to Zelda. It still runs at a fairly impressive rate (by RPG Toolkit standards). The speed gain, however, may be attributed to the fact that it's lacking in some much needed features.
This bare-bones demo offers a player/enemy walking system and a basic attack system. It's far from being a drop-in solution as it's missing collision detecting and it's not easily customizable. Hopefully these issues will be addressed in future updates.
No votes cast.
> I am currently working on a Z order function that will work by getting the bottom y of each sprite, and using that to determine the drawing order. That way, sprites with higher bottomY will be drawn on top of ones with lower bottomY. This should effectively flip which sprite is over the otehr based on where the sprite's feet are, and should eliminate this problem.
>
That would be awesome because then I could steal your Z buffer ;)

### Juryiel · 2010-09-30 15:29 · #c1

I added collision detection (except enemy/player but that's trivial) and updated the file several days ago :) Not sure which one is uploaded though

### furyX639 · 2010-10-01 04:42 · #c2

I'm talking about being able to walk through enemies.

### Juryiel · 2010-10-01 05:00 · #c3

Oh sorry that was more of a changelog post :)
And I intend to keep the enemy thing that way, but add damage and a small knockback in a random direction (not enough to counter the full movement) to it.

### Grindalf · 2010-10-03 19:25 · #c4

Pretty Cool but I dont like the way enemies overlap the player, like when they stand on your head :P

### Juryiel · 2010-10-03 20:32 · #c5

I am currently working on a Z order function that will work by getting the bottom y of each sprite, and using that to determine the drawing order. That way, sprites with higher bottomY will be drawn on top of ones with lower bottomY. This should effectively flip which sprite is over the otehr based on where the sprite's feet are, and should eliminate this problem.

### Grindalf · 2010-10-04 09:20 · #c6

Juryiel wrote:
