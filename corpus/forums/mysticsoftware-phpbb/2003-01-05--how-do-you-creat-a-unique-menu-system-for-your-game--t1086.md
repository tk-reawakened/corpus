---
kind: forum-thread
id: "mysticsoftware-phpbb/1086"
site: "mysticsoftware.net"
board: "forums.mysticsoftware.net (phpBB3)"
forum: null
skin: "phpbb"
thread_id: "1086"
title: "How do you creat a Unique Menu system for your game!?"
original_url: "http://forums.mysticsoftware.net/viewtopic.php?t=1086"
written: "2003-01-05T13:37:00"
last_post: "2003-01-13T03:29:00"
date_confidence: "exact"
captured: ["20030611205818"]
author: "Data*1*"
repliers: ["Rueben", "Taryn Winterblade", "forsakenMarz", "BP da Coder"]
authors: ["Data*1*", "Rueben", "Taryn Winterblade", "forsakenMarz", "BP da Coder"]
posts_present: 11
pages_present: []
pages_total: null
posts_per_page: null
complete: null
encoding: "utf-8"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/mysticsoftware.net/forums.mysticsoftware.net/viewtopic.php__t_1086_amp_", captured: "20030611205818", sha256: "50809e9c4c2aa4cb1d27452f5b5dd8a179c7aca248ee7faef2861aba2c96df0c", wayback_url: "https://web.archive.org/web/20030611205818/http://forums.mysticsoftware.net:80/viewtopic.php?t=1086&amp"}
links: []
---

# How do you creat a Unique Menu system for your game!?

### Data*1* · 2003-01-05 13:37 · #P10297

I've read threw the list of instructions, that come with toolkit and I've browsed a few websites looking for something, but for the life of me I just can't figure out how to make a Unique Menu system, maybe it's something small I"m just overlooking, but I have absolutly no Idea how to get it to work with my game!
So If anybody good give me a couple of good pointers on where to start off, I'd greatly appreciate it!!
Thanks,
Sincerely,
Data *1*

### Rueben · 2003-01-06 06:27 · #P10311

There aren't enough cursor-based menu systems for a start I suppose. Then there's the fact HP/SMP bars aren't seen enough. A few extra sub-menus would help as well. Just a unique "look" though can help. Think of a popular RPG game and what style of menu they use.

### Data*1* · 2003-01-07 02:35 · #P10341

**Hmm..**

Well, really what I"m saying is; Is there a certian string of code you start with and then build your menu on top of that?!
What I'd like to do is have the player hit the space bar, and the menu pop up in the middle of the screen, not switch screens like the defualt menu that comes with the toolkit, but I'm not sure how to do that, or really where to even start?!
Sincerely,
Data *1*

### Rueben · 2003-01-07 09:35 · #P10346

Do want the menu to slide onto the screen or do you want some of the gaming area to be visible around the menu?

### Data*1* · 2003-01-07 14:10 · #P10349

**I'd like it kinda pop up in the middle...**

I was thinking of making a small circle or square, not to small mind you, but small enough it doesn't take up the whole screen. And have it appear when you hit the space bar. You would see the game behind the menu, and the menu would be Opaque but wouldn't take up the whole screen, so you'd see parts of the game around the edges, and I was planning having the parts of the game that are around the edges of the menu dimming some when the menu came up.
As for sliding, I'd rather have more of a just appear in the middle or your screen effect, rather than sliding in from one of the sides.
Sincerely,
Data*1*

### Rueben · 2003-01-07 19:56 · #P10357

In that case you need to investigate either the #SetImageTransparent command or #FillCircle commands. You could place them onto the screen at the beginning of the program instead of a normal bitmap. You may also want to investigate the reserved variables ... namely the abmbient ones that control lighting within the game ... by dropping these a little and redrawing the screen you can make the game darker.

### Data*1* · 2003-01-08 13:39 · #P10367

**Thx**

Thanks Rueben,
That's exactly the commands I needed; I've been trying the set image transparent command, and it's working out perfectly. On a side note though, do you know if toolkit is cabable of rollovers, like in webpages?
Just curious,
Sincerely,
Data*1*
P.S.>Thanks again Rueben

### Taryn Winterblade · 2003-01-10 23:04 · #P10417

Yes and no... it's possible to do rollovers if you use the Flash plug-in... I'm also pretty sure there's a way to do it in C++ if you program a plug-in for it.

### forsakenMarz · 2003-01-10 23:46 · #P10429

Erm... I believe there's a method pack in G's Shack that has rollovers... in RPG Code. At least I thought I saw that.

### Data*1* · 2003-01-11 17:06 · #P10467

**Hmm..**

Hmm...
I'll check that out, thanks guys!
Sincerely,
Data*1*

### BP da Coder · 2003-01-13 03:29 · #P10589

**Re: Thx**

> quote:
>
> ---
> *Originally posted by Data*1**
> Thanks Rueben,
> That's exactly the commands I needed; I've been trying the set image transparent command, and it's working out perfectly. On a side note though, do you know if toolkit is cabable of rollovers, like in webpages?
> Just curious,
> Sincerely,
> Data*1*
> P.S.>Thanks again Rueben
>
> ---
>
Another hint, if you wish to have a stat bar, you can use this one:

> code:
>
> ---
> #Method DrawBar(db_data1!,db_data2!,db_x!,db_y!,db_len!,db_height!)
> {
> #GetColor(db_old_r!,db_old_g!,db_old_b!)
> #db_percent!=db_data1!/db_data2!*100
> #ColorRGB(0,130,0)
> #If(db_percent!<=50)
> {
> #ColorRGB(255,255,0)
> }
> #If(db_percent!<=10)
> {
> #ColorRGB(255,0,0)
> }
> #db_divide!=100/db_len!
> #db_percent!=db_percent!/db_divide!
> #If(db_percent!=0)
> {
> #If(db_data1!>0)
> {
> #db_percent!=1
> }
> }
> #db_x2!=db_x!+db_percent!
> #db_y2!=db_y!+db_height!
> #FillRect(db_x!,db_y!,db_x2!,db_y2!)
> #ColorRGB(db_old_r!,db_old_g!,db_old_b!)
> #Kill(db_data1!)
> #Kill(db_data2!)
> #Kill(db_x!)
> #Kill(db_y!)
> #Kill(db_len!)
> #Kill(db_heigth!)
> #Kill(db_old_r!)
> #Kill(db_old_g!)
> #Kill(db_old_b!)
> #Kill(db_percent!)
> #Kill(db_divide!)
> #Kill(db_x2!)
> #Kill(db_y2!)
> }
> #GetHP(playerhandle[0]$,hp!)
> #GetMaxHP(playerhandle[0]$,mhp!)
> #DrawBar(hp!,mhp!,32,32,300,32)
> *this will draw a max 300-width 32-height hp-bar at position 32,32
> *for the first player...
>
> ---
>
Good luck,
-BP
