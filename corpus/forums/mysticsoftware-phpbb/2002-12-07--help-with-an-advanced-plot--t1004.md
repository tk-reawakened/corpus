---
kind: forum-thread
id: "mysticsoftware-phpbb/1004"
site: "mysticsoftware.net"
board: "forums.mysticsoftware.net (phpBB3)"
forum: null
skin: "phpbb"
thread_id: "1004"
title: "Help with an advanced plot."
original_url: "http://forums.mysticsoftware.net/viewtopic.php?t=1004"
written: "2002-12-07T21:29:00"
last_post: "2002-12-21T00:16:00"
date_confidence: "exact"
captured: ["20030612055054"]
author: "GameCharmer"
repliers: ["Balmug of the Azure Sky", "Taryn Winterblade"]
authors: ["GameCharmer", "Balmug of the Azure Sky", "Taryn Winterblade"]
posts_present: 8
pages_present: []
pages_total: null
posts_per_page: null
complete: null
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/mysticsoftware.net/forums.mysticsoftware.net/viewtopic.php__t_1004_amp_", captured: "20030612055054", sha256: "b804715061b188f9f4bb156d2d166597329c0a46b3db5e6c6e0668b63cb43fee", wayback_url: "https://web.archive.org/web/20030612055054/http://forums.mysticsoftware.net:80/viewtopic.php?t=1004&amp"}
links: []
---

# Help with an advanced plot.

### GameCharmer · 2002-12-07 21:29 · #P9410

Please help me with this. I was wondering how you could change a character's name in the middle of the game. If you have any codes or suggestions, I could sure use them. I would also like to ask if anyone knows the code for an item that raises one of your status things, like say if I use a power berry, the character's FP goes up.
P.S. I am coming along great on the game, Golgoth. I might change the name, though.

### Balmug of the Azure Sky · 2002-12-08 01:13 · #P9419

**????**

do you mean go up perma or temp???

### Taryn Winterblade · 2002-12-08 02:05 · #P9420

Have I been away from the TK too long or was this just a really easy question to answer...

> code:
>
> ---
> #playerHandle[0]$="Thorn"
>
> ---
>
...will set the name of player '0', commonly the main character, to "Thorn"
I'm not even going to bother with the stats, simply because it'd be defeating the purpose of the TK being a development tool...

### GameCharmer · 2002-12-08 11:14 · #P9426

Thanks man that's awesome Taryn!! You rock!! This game's goanna be killer!

### Balmug of the Azure Sky · 2002-12-08 11:46 · #P9439

> quote:
>
> ---
> *Originally posted by GameCharmer*
> I would also like to ask if anyone knows the code for an item that raises one of your status things, like say if I use a power berry, the character's FP goes up.
>
> ---
>
Well I only know how to do perma.
lets say we want to have a character raise there attack perma. Well have a character named alfred and you want his fp to go up by 1 right? Ok just put this code in for a perma upgrade:
#Alfred[fight]! = Alfred[fight]! + 1
Well i only know how to do perma for temp ask someone else
Cya icon_cool.gif
P.S. Just create the item and put it as menu driven only and set this for the program.

### GameCharmer · 2002-12-08 11:50 · #P9440

cool. thx again

### GameCharmer · 2002-12-12 08:39 · #P9641

Ok, I have another question. How can I make a background that moves and have all of the images of my characters bob up and down in the midle of the screen to make them look like they're falling?

### GameCharmer · 2002-12-21 00:16 · #P9903

Hey Balmug, How would you make it so that whichever character you chose the item to be used on's stats would go up?
