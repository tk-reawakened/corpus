---
kind: forum-thread
id: "mysticsoftware-phpbb/567"
site: "mysticsoftware.net"
board: "forums.mysticsoftware.net (phpBB3)"
forum: null
skin: "phpbb"
thread_id: "567"
title: "Well, well, well..."
original_url: "http://forums.mysticsoftware.net/viewtopic.php?t=567"
written: "2002-08-19T02:44:00"
last_post: "2002-12-12T08:28:00"
date_confidence: "exact"
captured: ["20030613005817"]
author: "Taryn Winterblade"
repliers: ["MrG", "Pests", "Dont_Think_So", "GameCharmer", "Xzar", "Jer1400"]
authors: ["Taryn Winterblade", "MrG", "Pests", "Dont_Think_So", "GameCharmer", "Xzar", "Jer1400"]
posts_present: 13
pages_present: []
pages_total: null
posts_per_page: null
complete: null
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/mysticsoftware.net/forums.mysticsoftware.net/viewtopic.php__t_567_amp_", captured: "20030613005817", sha256: "a2f487af2f29762532835a1dbffe99350972a59846e97af5839aa59c4a136236", wayback_url: "https://web.archive.org/web/20030613005817/http://forums.mysticsoftware.net:80/viewtopic.php?t=567&amp"}
links:
  - {url: "http://www.winterblade.org/images/twm_item.jpg", status: "external", local: null}
---

# Well, well, well...

### Taryn Winterblade · 2002-08-19 02:44 · #P4980

Okay, some of you may have heard of me.. but probably not. It's been... what, nearly a year since the last time I made an appearance on any of the RPGToolkit-esque boards, and I'm wondering, what with all that's happened since that time, if I should even bother attempting to jump back into the flow of things.
At one point, MrG lamented over my NPC system (see: Wintermoon's Methods Package' and the 'NPC Control System' plugin), but, now, I find myself horribly outdated by all of the young programmers I once helped onto the path of coding.
Anyway, for better or worse, I'm back, and I've been working on a little something... now, of course, it's not much, since I've been writing fiction recently, rather than code, but I'm giving it a shot...
What it is, I've been tinkering with a small items menu plugin (using C++) that will (someday, when my many, many prior obligations allow me the time to finish it) print out items much like the standard internal menu. The difference is that it will break items up into categories, and will provide a more customizable interface than the standard internal menu.
The following is an example of what I hope it will look like when finished:
![](http://www.winterblade.org/images/twm_item.jpg)
(Sample image created in Photoshop - oh how I wish it was that easy)
Some problems I'm foreseeing, at this very moment, is that:
a) You will have to initialize the categories..
b) The way CBM set up the inventory, I'll have to code in a way to link the item files to the inventory data
c) I'll need more buttons than the TK allows for, and I'm not all that great at cursor possition handling with C++ (basically, I have no freaking clue how to track the stupid cursor with C++)
d) This is probably going to take more effort than it'll be worth in the end, since I've got a book to write and high school to finish (*sighs*)
[Added in editing:]
One last question... what is up with the HP/MP/EXP bars... I'd like to know why I'm mostly dead, and yet I have as much MP as the run-of-the-mill D2 Sorceress *raises eyebrow*

### MrG · 2002-08-19 02:52 · #P4981

Well well well indeed! Nice to see ya back man! You still have the best released system for controlling NPCs so nyah. icon_razz.gif

> quote:
>
> ---
> *Originally posted by Taryn Winterblade*
> c) I'll need more buttons than the TK allows for, and I'm not all that great at cursor possition handling with C++ (basically, I have no freaking clue how to track the stupid cursor with C++)
>
> ---
>
GetCursorPos, can't remember which .h it's in off the top of my head, but that's the command. GetASyncKey will let you grapple with the mouse buttons if you're so inclined. And you don't really need the TK's button system; you can make your own using #MouseClick and #MouseMove (or the WinAPI functions I mentioned above) G'luck! icon_smile.gif
Mike

### Taryn Winterblade · 2002-08-19 02:57 · #P4982

---

> quote:
>
> ---
> Well well well indeed! Nice to see ya back man! You still have the best released system for controlling NPCs so nyah.
> .....
> GetCursorPos, can't remember which .h it's in off the top of my head, but that's the command. GetASyncKey will let you grapple with the mouse buttons if you're so inclined. And you don't really need the TK's button system; you can make your own using #MouseClick and #MouseMove (or the WinAPI functions I mentioned above) G'luck!
> Mike
>
> ---
>
Heheh, unfortunately, I have three more day of summer vacation to 'grapple' with the plugin, and one of those is going to be spent in travel time. It's good to know that my NPC libraries are still holding up to the test of time... (i'm glad I wrote that stupid plugin, too, else I'd probably have people bothering me about how slow the non-plug version goes)
Well, I should get some sleep (lol, like that's going to happen icon_cry.gif )
[Added:]
Thanks for the WinAPI commands... I knew about the two for the TK, I just didn't really want to go that extra mile icon_wink.gif (j/k about the extra mile...)
It would save a lot of us work if CBM would just up the number of buttons... although, one might create a plug that does the same thing.. *thinks*

### Pests · 2002-08-20 19:04 · #P5146

**Wow**

That looks alot like my menu in rpgcode ^.^, except the list is bigger and the info is poped up when u press a button. Scolling too (hehe i like scolling things, adds unlimited amount of space) with the mouse, im trying to get a place bar on it like IE and so on. But my menu thingy looks alot like that.

### Dont_Think_So · 2002-08-26 01:50 · #P5299

Im trying to implement things into my game one at a time, so I just use placeholders until then (what this means is that I use the internal menus until I program them myself later).
Anywayz, welcome back! Your NPC system really rocks, no matter how long it has been since you created it (I didnt know it was a year old...).

### GameCharmer · 2002-11-07 08:29 · #P8453

Dude that is cool. I'm going to download it now!!!!

### Taryn Winterblade · 2002-11-07 20:03 · #P8461

Since my post about that, I've sadly had no time to work on it... I mean, it's a nice thought and all, but I've just got no time to work on it...

### GameCharmer · 2002-11-08 23:38 · #P8484

oh well, It's still pretty good as is

### Xzar · 2002-11-09 03:30 · #P8496

Yes welcome back.
This may seem a little off topic but may I ask, why are all the main characters in your stories gay?

### Jer1400 · 2002-11-10 16:26 · #P8533

Hey...I remember you..your that guy...yeah, I remember you... *hic*

### Taryn Winterblade · 2002-11-12 10:29 · #P8622

> quote:
>
> ---
> *Originally posted by Xzar*
> Yes welcome back.
> This may seem a little off topic but may I ask, why are all the main characters in your stories gay?
>
> ---
>
Well, it's mainly because they're supposed to be gay-themed stories, me being gay and all, it kinda makes sense. Now, as for Shanari, there will be a plot point later in the story that explains why all of the male hero roles so far have been gay (though I have plans to write some that aren't). Of course this is all in the planning stages, as I haven't had much time, with school and all, to do.. anything, really.

### GameCharmer · 2002-12-12 08:26 · #P9635

It's been a month since another post in this little room here. I hope your menu's coming along great. My game's came to a halt at it's demo point till TK3 is released. I'm waiting fot the isometric views to do my new world. It'll be long and grueling but I hope I'll finish it, someday. And by the way, good luck to you in your endevors Taryn! icon_smile.gif

### Xzar · 2002-12-12 08:28 · #P9636

I still recieved an email that said there was a reply.
