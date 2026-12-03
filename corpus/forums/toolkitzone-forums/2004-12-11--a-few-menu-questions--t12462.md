---
kind: forum-thread
id: "toolkitzone-forums/12462"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "rpg code"
skin: "phpbb2"
thread_id: "12462"
title: "a few menu questions"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=12462"
written: "2004-12-11T18:22:00"
last_post: "2004-12-12T02:02:00"
date_confidence: "exact"
captured: ["20050106134950"]
author: "Guest"
repliers: ["phishit", "Dont_Think_So", "Colin", "p90m16mp5a4"]
authors: ["Guest", "phishit", "Dont_Think_So", "Colin", "p90m16mp5a4"]
posts_present: 15
pages_present: [1]
pages_total: 2
posts_per_page: 15
complete: false
encoding: "windows-1252"
converter_version: "2"
gaps:
  - {page: 2, start: 16, end: 30, url: "http://toolkitzone.com/forums/viewtopic.php?t=12462&start=15", reason: "never-captured"}
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_12462_amp_", captured: "20050106134950", sha256: "085d1321bee4d1447c02e8b2f055bcb20297cb34a72170a3bdc09f89c394950c", wayback_url: "https://web.archive.org/web/20050106134950/http://www.toolkitzone.com/forums/viewtopic.php?t=12462&amp="}
links: []
---

# a few menu questions

### Guest · 2004-12-11 18:22 · #B138049

Ok sadly this is all i have so far

**Code:**

```
#Bitmap(“menu_background.png”)

#xtop!=600

#width!=200

#height!=80

#SetButton("character_block2.png", 0, xtop!, 20, width!, height!)

#SetButton("equip_block2.png", 1, xtop!, 100, width!, height!)

#SetButton("item_block2.png", 2, xtop!, 180, width!, height!)

#SetButton("switch_block2.png", 3, xtop!, 260, width!, height!)

#SetButton("save_block2.png", 4, xtop!, 340, width!, height!)

#SetButton("return_block2.png", 5, xtop!, 420, width!, height!)

#SetButton("load_block2.png", 6, xtop!, 500, width!, height!)

#SetButton("quit_block2.png", 7, xtop!, 580, width!, height!)

```

first of all, why wont the menu graphic show up?
2nd how would i make a sub-menu?
say i click on characters and i would then go to a seperate screen with all the characters info (profile, stats, special moves, etc.)
I would also want to make custom stats
speed
special attack
special defense
i know i would have to use the #get command to obtain and display everything, but.....
3rd is where would i write these player stats iand everything. I mean there is now
run rpgcode program in the the new player window.
sorry if these werent clear but please help anyway.

### phishit · 2004-12-11 18:25 · #B138051

oh the above post was me,
i know i would have to create a custom battle and level up system as well

### Dont_Think_So · 2004-12-11 18:37 · #B138057

why wont the menu graphic show up?
You have to wrong kind of quotes in your Bitmap. You should only use ", not ” or “.
how would i make a sub-menu?
The same way you made the overall menu; just draw over everything else.
I would also want to make custom stats
You will need to learn to use variables, or use a custom Stat method pack. I believe there is one on this site, and I made one that's been uploaded on MysticSoftware.net.

### Colin · 2004-12-11 18:39 · #B138059

**Dont_Think_So wrote:**

> You have to wrong kind of quotes in your Bitmap. You should only use ", not ” or “.
>

I wonder if I should make either work. If I did then the other kind could no longer be ued to use quotes in dialog or anywhere else where you look something that "looks" like a quote, but it might be worh it.

### Dont_Think_So · 2004-12-11 18:53 · #B138063

Hmm... well, we would just use the Chr() command to add quotes then. Not sure if the newer users want to do that, unless we build functionality into the MWin and Text commands.
Of course, we could just make a method ourselves.

### phishit · 2004-12-11 19:00 · #B138068

thanks, your tuutorial confused me, but im reading OC's custom stats one right now

### Dont_Think_So · 2004-12-11 19:01 · #B138069

I haven't written a custom stats tutorial...
Smile

### p90m16mp5a4 · 2004-12-11 22:46 · #B138180

illlllllllll be happy to give ya mine.. when it doesn't crash ha! oc is great for learnign arrays! I'm still experimenting ( priority #1 )
I've already started on every aspect of custom games. My plan is almost finished ^-* (so far) and unless i get another stupid idea to add to my programs i'll be set for a demo launch in march! *yayayayay clap for the poor guy! he's really stupid! *
-p90
-another stupid signature
edit:
oops forgot to help with yer dang question! if your making a custom battle, unless you wann use the default variables (yuck!) i had to make my own equip system, without using any of the default commands like GiveITem or Equip, wich is a real pain cuz i want everything to be handed to me on a platter... Making my characters fight each other is tedious unless I've finished my poor items, and weaknesess (another pain)
If custom stats are too hard for ya, or you don't wana use em, You can use status effects to spice up yer stats, its not near as hard and you can use all the default item commands and variables.

### phishit · 2004-12-11 23:27 · #B138191

dont_think_so I meant your methods tutorial
p90m16mp5a4 no im fine with making my own stats, theres no way i would only use the defaults

### p90m16mp5a4 · 2004-12-11 23:33 · #B138194

cool bro. feel free to ask if ya get stuck ^^ ( i'm sure I'll do the same )

### phishit · 2004-12-12 00:56 · #B138225

Ok i have a new question:
How do i create a new internal menu?
I have

**Code:**

```
#Bitmap("menu_background.png")

#xtop!=750

#width!=200

#height!=80

#SetButton("character_block2.png", 0, xtop!, 20, width!, height!)

#SetButton("equip_block2.png", 1, xtop!, 100, width!, height!)

#SetButton("item_block2.png", 2, xtop!, 180, width!, height!)

#SetButton("switch_block2.png", 3, xtop!, 260, width!, height!)

#SetButton("save_block2.png", 4, xtop!, 340, width!, height!)

#SetButton("return_block2.png", 5, xtop!, 420, width!, height!)

#SetButton("load_block2.png", 6, xtop!, 500, width!, height!)

#SetButton("quit_block2.png", 7, xtop!, 580, width!, height!)

#SetImage("blaino_profile.png",10,10,100,100)

:top

#done!=0

#while(done!==0)

{

#MouseClick(x!,y!)

#CheckButton(x!,y!,button!)

#if (button!==0)

{

#InternalMenu(3)

}

```

But when i click the character button, it opens up one of the default internal menus, even when I have my program set as the runtime.

### Dont_Think_So · 2004-12-12 01:44 · #B138255

You need to disable the menu in the main file editor.
...
Actually, that's what you had to do in TK2. It may have been changed in TK3, and if so, you will have to go to the plugins list and disable the menu plugin.

### phishit · 2004-12-12 01:54 · #B138266

Yeah i understand that, but that will only make the default menu not show up. What i am saying is how would i create a new one?

### Dont_Think_So · 2004-12-12 01:59 · #B138271

Set your menu as an activation key...

### phishit · 2004-12-12 02:02 · #B138275

no i know that. I press enter my menu opens with the background, buttons, profile.
but what im saying is how would i get a NEW internal menu to open when i click a button? (sorrY

> [!missing] gap:16-30 · http://toolkitzone.com/forums/viewtopic.php?t=12462&start=15 · never-captured
> Page 2 of 2 was not recovered.
