---
kind: forum-thread
id: "toolkitzone-forums/29764"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "Toolkit Discussion"
skin: "phpbb2"
thread_id: "29764"
title: "Which features do YOU want most in Toolkit V. 3.0.7"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=29764"
written: "2006-05-11T13:08:00"
last_post: "2006-05-13T02:59:00"
date_confidence: "exact"
captured: ["20060521162834"]
author: "Tyr Anasazi"
repliers: ["legomaster88", "Sander", "DrakeLord", "SuperIsoRPG", "GiantGnome", "EzekielRemirez", "brandan34", "peace", "comfox", "Bob Hoil", "Lisha", "Seafroggys", "Chuck Norris", "OBCT"]
authors: ["Tyr Anasazi", "legomaster88", "Sander", "DrakeLord", "SuperIsoRPG", "GiantGnome", "EzekielRemirez", "brandan34", "peace", "comfox", "Bob Hoil", "Lisha", "Seafroggys", "Chuck Norris", "OBCT"]
posts_present: 15
pages_present: [1]
pages_total: 3
posts_per_page: 15
complete: false
encoding: "utf-8"
converter_version: "2"
gaps:
  - {page: 2, start: 16, end: 30, url: "http://toolkitzone.com/forums/viewtopic.php?t=29764&start=15", reason: "never-captured"}
  - {page: 3, start: 31, end: 45, url: "http://toolkitzone.com/forums/viewtopic.php?t=29764&start=30", reason: "never-captured"}
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_29764", captured: "20060521162834", sha256: "b8248a0897af3a3a86a49d55772007d7e3822128c30eb551fa287288ef2569f3", wayback_url: "https://web.archive.org/web/20060521162834/http://www.toolkitzone.com/forums/viewtopic.php?t=29764"}
links: []
---

# Which features do YOU want most in Toolkit V. 3.0.7

### Tyr Anasazi · 2006-05-11 13:08 · #B320128

I noticed that this release is much anticipated here. What would you like to see the most in it? Here are my ideas. Post them all here.
- An editable battle system
- editable menu
- "Mode 7" support (the 3D-ish sprite mode on the SNES. Yoshi's Safari used it.
- Fixed animated tiles (.tan)
- Restored Day/Night system
- More board weather effects (like the fog and watery ones)
- More layers
- More filetype support (to play ripped game music formats)
- A "better" delay() function that works like the RPG Maker "Wait", one that just waits without affecting animations and doesn't pause the whole game
- New special moves filename (for those with SNES SPC players, like myself, it recognizes TK special moves as "Super Nintendo Songs")
- True pixel movement.
- Built in rain and snow
- Options for transparent player/item graphics and perhaps water.
What about you?

### legomaster88 · 2006-05-11 14:27 · #B320139

More commands and/or better fixes on the present bugs of some toolkit commands. Like createItem and stuff. I know there is a new patch for it from(i think) Caliber, but I want to keep my downloads minimal.
An updated Help menu. Some commands said one thing but when I used them, they operated differently. I think right and mid were some.
I have others, but forgot.
And an editable BS? 1-the current one is 'editable' in it's own sense, but that's why people make CBS's! Gosh....

### Sander · 2006-05-11 14:48 · #B320147

An editable battle system
Won't happen, code your own one.
editable menu
Won't happen, code your own one.
Fixed animated tiles (.tan)
Never knew they were broke, but I'm sure they'll be fixed.
Restored Day/Night system
Might be fixed.
More board weather effects (like the fog and watery ones)
Doubt it.
A "better" delay() function that works like the RPG Maker "Wait", one that just waits without affecting animations and doesn't pause the whole game
Uhm, ever heard of Wait()?
New special moves filename (for those with SNES SPC players, like myself, it recognizes TK special moves as "Super Nintendo Songs")
That won't happen, trust me.
True pixel movement.
We've already got that (Or at least, in 3.0.7. I'm not sure about 3.0.6)
Built in rain and snow
Can be done with Rpg Code.
Options for transparent player/item graphics and perhaps water
Water? What about animated tiles? Player & Item graphics are already transparant.

### DrakeLord · 2006-05-11 19:14 · #B320171

Well, a useful thing that I can think of is the ability to have an animated background on a board.

### SuperIsoRPG · 2006-05-11 19:17 · #B320173

hmm... Vector based boundaries already has my mouth watering

### GiantGnome · 2006-05-11 19:46 · #B320180

**Sander wrote:**

> A "better" delay() function that works like the RPG Maker "Wait", one that just waits without affecting animations and doesn't pause the whole game
> Uhm, ever heard of Wait()?
>

Tyr meant waiting without having to press anything, allowing text, for instance, to remain on screen while animations activate or continue looping. This, I believe, can be done with canvases however?

### EzekielRemirez · 2006-05-12 02:19 · #B320291

I would have to say more mapping tools, such as the ability to zoom out, like in RPG Maker. Also, what would be nice is an RPG code editor like the Javascript one in sphere. The mode7 thing would be kinda nice but I don't see Colin doing it. Good plugin idea though.

### brandan34 · 2006-05-12 07:10 · #B320327

A wait comand that does not use 100% CPU would be nice.

### peace · 2006-05-12 08:39 · #B320329

Iwuld like to see /* and */ used to put comments around aot of text rather than using // for each line. C++ uses this method.
There are two uses that come to mind for this.
1. If you want to write a large comment of several lines it saves time when writting comments that span dozen or more lines.
2. You can use it as debugging tool by commenting out code then just remove them when not need instead of removing them on each line.

### comfox · 2006-05-13 00:40 · #B320491

Arcsin, arccos, arctan...
A fixed MouseClick(x!,y!,1) so that it has a buffer like Get..
Support for quote usage in rpgcode: chr(34), which currently doesn't work.
I agree that a Delay() command that only delays the current program would be nice... Also, a delay command that would allow keys to be input during the delay would also be nice (don't know if this is SUPPOSED to work, but it DOESN'T.); I want to be able to do something like:
Mwin("Yo. Press a key bizatch.")
Delay(1)
a$=get()
Mwin("You pressed <a$> within that second. Nice, brother.")
Wait()
At the moment, any code in roughly this format randomly doesn't run the Wait() at the end.... So I can't really tell if it works. But in the instances when I've been able to see, it hasn't worked--so there seems to be some problem with get(), either a bug with it and wait or a lack of a feature with it and delay (or, more likely, both).
Also, I really think a FillTriangle command would be nice... FillTriangle(x1!,y1!,x2!,y2!,x3!,y3!,image$). I'd rather have a filltriangle that just cut a triangle out of the image and pasted it on the screen than nothing--at least that way you could do textures. As it is, I'd have to write a horribly slow method using SetPixel a billion times xD. Without something like this, or finding some way around it, the new 3d engine I'll be coming out with eventually won't have much use >_<. I was hoping to make a Doom-style game at some point.

### Bob Hoil · 2006-05-13 00:42 · #B320492

Ability to save in flash5,6,7,8 that way i can play them on psp.

### Lisha · 2006-05-13 00:46 · #B320493

All I ask for is a way to comment large blocks of code out.
That would make life SO much easier. Laughing

### Seafroggys · 2006-05-13 01:11 · #B320495

for the message window not to slow down everything like crazy

### Chuck Norris · 2006-05-13 02:29 · #B320512

**Sander wrote:**

> An editable battle system
> Won't happen, code your own one.
> editable menu
> Won't happen, code your own one.
> Fixed animated tiles (.tan)
> Never knew they were broke, but I'm sure they'll be fixed.
> Restored Day/Night system
> Might be fixed.
> More board weather effects (like the fog and watery ones)
> Doubt it.
> A "better" delay() function that works like the RPG Maker "Wait", one that just waits without affecting animations and doesn't pause the whole game
> Uhm, ever heard of Wait()?
> New special moves filename (for those with SNES SPC players, like myself, it recognizes TK special moves as "Super Nintendo Songs")
> That won't happen, trust me.
> True pixel movement.
> We've already got that (Or at least, in 3.0.7. I'm not sure about 3.0.6)
> Built in rain and snow
> Can be done with Rpg Code.
> Options for transparent player/item graphics and perhaps water
> Water? What about animated tiles? Player & Item graphics are already transparant.
>

Wow... Everything you replied with was either wrong or pointless...good job on bolding though, made you look like you knew what you were talking about.

### OBCT · 2006-05-13 02:59 · #B320516

**Chuck Norris wrote:**

> Wow... Everything you replied with was either wrong or pointless...good job on bolding though, made you look like you knew what you were talking about.
>

...said the man named 'Chuck Norris' with an avatar of Spyder, shitty afro included. That combination makes anything you reply with either wrong or pointless. Razz

> [!missing] gap:16-30 · http://toolkitzone.com/forums/viewtopic.php?t=29764&start=15 · never-captured
> Page 2 of 3 was not recovered.

> [!missing] gap:31-45 · http://toolkitzone.com/forums/viewtopic.php?t=29764&start=30 · never-captured
> Page 3 of 3 was not recovered.
