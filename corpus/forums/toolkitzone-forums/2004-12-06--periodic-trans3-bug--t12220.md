---
kind: forum-thread
id: "toolkitzone-forums/12220"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "suggestions, bugs and general questions"
skin: "phpbb2"
thread_id: "12220"
title: "(Periodic) Trans3 Bug..."
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=12220"
written: "2004-12-06T06:34:00"
last_post: "2004-12-09T14:25:00"
date_confidence: "exact"
captured: ["20050116235317", "20050125050515"]
author: "Koh Wei Zane"
repliers: ["Colin", "Mystinar", "oblivious_casualty", "Levi", "TheCPPFreak220", "Dont_Think_So", "Akura_TheDragonBlader", "Delano"]
authors: ["Koh Wei Zane", "Colin", "Mystinar", "oblivious_casualty", "Levi", "TheCPPFreak220", "Dont_Think_So", "Akura_TheDragonBlader", "Delano"]
posts_present: 30
pages_present: [1, 2]
pages_total: 2
posts_per_page: 15
complete: true
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__p_136975_amp_", captured: "20050116235317", sha256: "d866f03e47d4520263f16572d54f1507640caa7217a049b458fcdef9a8c1d561", wayback_url: "https://web.archive.org/web/20050116235317/http://www.toolkitzone.com/forums/viewtopic.php?p=136975&amp="}
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_12220_amp_", captured: "20050125050515", sha256: "3501eb86cd757068126d1cb0bf3d1ddc5d4a0950aac2740c5ae03aad4c044f1f", wayback_url: "https://web.archive.org/web/20050125050515/http://www.toolkitzone.com/forums/viewtopic.php?t=12220&amp="}
links:
  - {url: "http://darkforce.shyper.com/stuff/2cursor.png", status: "external", local: null}
  - {url: "http://darkforce.shyper.com/stuff/blurred.png", status: "external", local: null}
---

# (Periodic) Trans3 Bug...

### Koh Wei Zane · 2004-12-06 06:34 · #B135443

Nice addition of the arrow to the Trans3, but the cursor keeps flickering, I mean, both the arrow and the cursor. I have the files backed up of course, now to fix those problems... Smile

### Colin · 2004-12-06 15:10 · #B135530

That's actually intentional Razz
The stable cursor code was too slow for the computer I'm on now.

### Mystinar · 2004-12-06 16:04 · #B135538

What speed is your cursor?

### oblivious_casualty · 2004-12-06 21:18 · #B135657

hey colin, most of us dont care how it worked on your computer. Razz
make the cursor speed variable depending on the CPU speed of the computer (and i KNOW you can do that, so dont blow it off).

### Mystinar · 2004-12-06 21:41 · #B135667

Cursor? Did I say Cursor? I meant Computer.

### Levi · 2004-12-06 21:44 · #B135669

oblivious Colin's computer is one of the few that run the TK at an acceptable speed. On computers such as my own the TK runs slowly. If the cursor ran slowly on his computer there is an almost guaranteed need to make it do what it does.

### Mystinar · 2004-12-06 21:46 · #B135670

The TK, except for battles, doesn't run all that slowly on my computer, and it is a 500mhz.

### TheCPPFreak220 · 2004-12-06 22:09 · #B135673

**Levi wrote:**

> oblivious Colin's computer is one of the few that run the TK at an acceptable speed.
>

Are you shure?

**Mystinar wrote:**

> The TK, except for battles, doesn't run all that slowly on my computer, and it is a 500mhz.
>

I have a 1.3GHz and tk runs perfectly fine.

**oblivious_casualty wrote:**

> hey colin, most of us dont care how it worked on your computer.
> make the cursor speed variable depending on the CPU speed of the computer (and i KNOW you can do that, so dont blow it off).
>

I agree. That would be nice and suite everyone, not just Colin.

### Colin · 2004-12-06 22:44 · #B135691

No, no.
It's just a temp thing. It was fine before but I'm stuck on a dead slow computer now and make it that so I could develop the TK. I'll put it back soon.

### TheCPPFreak220 · 2004-12-06 22:47 · #B135695

That's a good reason. I can't argue with it.
I was like that too for a while. i had a 266MHz up until 5 months ago.

### Koh Wei Zane · 2004-12-06 23:48 · #B135724

Yeah, I won't blame you, too. As I have my back ups. Razz

### Levi · 2004-12-06 23:50 · #B135725

What I find really odd is that the TK runs slowly on my computer, even when there is little to nothing going on in the background, and I have a 2.5ghz processor.

### Dont_Think_So · 2004-12-07 00:03 · #B135732

Though 2.5 ghz is nothing to brag about, it's probably not your processor that's causing the problem.

### Levi · 2004-12-07 00:10 · #B135740

I figured as much. I'm simply replying to their statements about their processor speeds and how it works so nicely on their systems.
As a basic meaning that not all computers use the TK efficently.

### Koh Wei Zane · 2004-12-07 00:37 · #B135756

Yep... Same like mine.. On a 2.4ghz.. And erasing tiles from a board is a pain.
Edit: But you cannot imagine how good Nick's Fury2 game runs on my PC. Pixel-based, I know, but it is damn smooth. Plus, Fury2 allows player to draw a rectangle to choose locations to make it solid. - That's anywhere in the board.

### Akura_TheDragonBlader · 2004-12-07 00:56 · #B135765

TK3 runs moderately well on mine. Actually, the only slowdown I noticed was possibly during battle, but I think that was supposed to be butt-slow to begin with. A crappy 950MHz, too.

### Delano · 2004-12-07 18:33 · #B136065

Are you guys using the latest dev builds? One of the reasons for the fps in the window title is to quantify the tk's speed and gauge it's performance across the community's computers.
Currently the fps is tied in with the walking system, but it's a good estimate of the general performance of the tk engine. However, because of the way the movement system has been set up (to use absolute walking speeds), the walking speed should be consistent across all pc's, independent of fps.

### Levi · 2004-12-07 19:08 · #B136076

I don't know what it is but it is very slow on mine. Sometimes it takes up to five seconds before the character moves. Actually, hmmm, I wonder if I've been observing things wrong. I've never tried the demo. Just my own program. I'll check it out and see what happens.

### Koh Wei Zane · 2004-12-07 23:07 · #B136186

By the way, the latest build of Trans3.exe (Dec 5) is running wickedly fast for me. The start up at 120+ fps. The Test Game where the NPC is outside the house is moving ridicuously fast that it is IMPOSSIBLE to talk to it. (95 FPS)

### Colin · 2004-12-07 23:21 · #B136188

FPS does not affect walking speed. I'll have a new build in a moment that has a non-flickering cursor too.
The reason walking is "messed up" is because game speed setting in the main file editor work differently now. A call to GameSpeed() in start.prg can fix it until the release when y'all get the editor.

### Levi · 2004-12-08 01:01 · #B136244

Ah yes. Tried it out. It works fine until I bring in other walking characters and such. And my first scene was full of that. I'll look for the next update. Can't wait.

### Delano · 2004-12-08 13:30 · #B136447

The problems with the character/item speeds is that each item/player can (and should be) assigned it's own walk speed - this is given in fractions of a second (say 0.1) so as to be the same across all pcs.
The individual speeds can be set either through rpgcode (#ItemSpeed(num!, speed!) etc.) or in the editor... er, which I guess you haven't had access to yet... hmm!

### oblivious_casualty · 2004-12-08 14:25 · #B136461

TK3 runs at an acceptable speed for me on my 333Mhz 96MB RAM computer, although some RPGCode runs a bit slow.

### Koh Wei Zane · 2004-12-09 00:20 · #B136693

Thanks Colin for the build. Very Happy
Heh.
![](http://darkforce.shyper.com/stuff/2cursor.png)
Nice frame speed and I've got a cursor moving at the bottom right and the other is left on the top left.
![](http://darkforce.shyper.com/stuff/blurred.png)
Very smooth looking text. Nice cursors. And my character can travel a hundred miles per second.
But still promising... Great improvements..

### Dont_Think_So · 2004-12-09 03:04 · #B136812

yay, SetConstants works now...
And so does my spotlight.

### Colin · 2004-12-09 04:07 · #B136854

**silent'-darkforce wrote:**

> But still promising... Great improvements..
>

That build is in the middle of major gfx changes, it was just for testing and can easily be changed back. You're lucky I'm so patient. I did as for bug reports to me pmmed Razz
It's all good.

### Koh Wei Zane · 2004-12-09 05:55 · #B136914

Ah, ok. Next you might want to try making the logo of a sword (in the titlebar) beside "test game [xxx.x fps]".

### Colin · 2004-12-09 06:00 · #B136917

The sword brands a game much more than just the windows thingy.

### Koh Wei Zane · 2004-12-09 06:05 · #B136921

Everytime one of my program crashes it will look exactly as that logo. It's making me go mad. Evil or Very Mad

### oblivious_casualty · 2004-12-09 14:25 · #B136975

hey colin, could you add an option to select the icon for the window during runtime?
