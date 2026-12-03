---
kind: forum-thread
id: "mysticsoftware-phpbb/691"
site: "mysticsoftware.net"
board: "forums.mysticsoftware.net (phpBB3)"
forum: null
skin: "phpbb"
thread_id: "691"
title: "An interesting (yet frustrating) bug"
original_url: "http://forums.mysticsoftware.net/viewtopic.php?t=691"
written: "2002-09-15T19:10:00"
last_post: "2002-09-18T17:44:00"
date_confidence: "exact"
captured: ["20030109163132"]
author: "Ireng"
repliers: ["Dont_Think_So", "Blackhart Joe", "Rueben", "Xorlak", "Mark of the Dragon"]
authors: ["Ireng", "Dont_Think_So", "Blackhart Joe", "Rueben", "Xorlak", "Mark of the Dragon"]
posts_present: 15
pages_present: []
pages_total: null
posts_per_page: null
complete: null
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/mysticsoftware.net/forums.mysticsoftware.net/viewtopic.php__t_691_amp_", captured: "20030109163132", sha256: "85117344eabf81f42a446aacb21864e59a599c447133e49f690c771bc2d7aad0", wayback_url: "https://web.archive.org/web/20030109163132/http://forums.mysticsoftware.net:80/viewtopic.php?t=691&amp"}
links: []
---

# An interesting (yet frustrating) bug

### Ireng · 2002-09-15 19:10 · #P6127

Ok Xorlax you may already know but I founded a rare bug at the very beginning of the game, just after the scene in which Vance grabs the Violet Orb, and Mortis searches for the "book", right after you are warped, the program repeats itself, and then you have... 2 Violet Orbs!

### Dont_Think_So · 2002-09-15 19:49 · #P6131

Heh, not only that, but sometimes you get to control Mortis sometimes when hes looking for the book. Weird icon_rolleyes.gif.

### Blackhart Joe · 2002-09-15 21:50 · #P6147

There's another thing, too.. although it's not really a bug, just a hole in the programming. If you return to the Cave of Evil after the event that happens there and go all the way to the bottom, the event happens again.

### Rueben · 2002-09-16 04:38 · #P6176

> quote:
>
> ---
> *Originally posted by Blackhart Joe*
> There's another thing, too.. although it's not really a bug, just a hole in the programming. If you return to the Cave of Evil after the event that happens there and go all the way to the bottom, the event happens again.
>
> ---
>
I noticed that ... some of the programs repeat when they're not meant to! icon_rolleyes.gif ... although it might be part of a memory leak problem which still existed in the Toolkit back then ...
... I also noticed the cave that is above the town which Mortis 'Zombifies' is never eneterable! icon_confused.gif icon_question.gif

### Xorlak · 2002-09-16 08:24 · #P6198

Most of those things mentioned I know I set to be "conditionally active". And the stranger thing is, those problems never occured when I tested it! I'm staying away from conditional activation programs and relying much more on my own variables in Dark Age 2, though...
I also noticed some strange one-time occurances when I played the game after I released it. Once, Mortis was not taken out of my party when the group returns to Varda. Another time, I didn't lose the violet orb when Vance gave it to Fredrick. The code was checked and was right in both situations. I don't know, maybe it's a problem with the older version, but it seems like the translator skips a line of code every now and then...

### Xorlak · 2002-09-16 08:29 · #P6200

> quote:
>
> ---
> *Originally posted by Rueben*
> ... I also noticed the cave that is above the town which Mortis 'Zombifies' is never eneterable! :? :?:
>
> ---
>
Oh, yeah. Heh, that part never got created. It was originally going to lead to Celena Castle were you can meet the King of Celena, but he got cut from the story and I never erased the cave.

### Rueben · 2002-09-16 08:34 · #P6203

> quote:
>
> ---
> *Originally posted by Xorlak*
>
> > quote:
> >
> > ---
> > *Originally posted by Rueben*
> > ... I also noticed the cave that is above the town which Mortis 'Zombifies' is never eneterable! icon_confused.gif icon_question.gif
> >
> > ---
> >
> Oh, yeah. Heh, that part never got created. It was originally going to lead to Celena Castle were you can meet the King of Celena, but he got cut from the story and I never erased the cave.
>
> ---
>
Ah right... well there you go then! icon_biggrin.gif
... and I'm pretty sure that this might be all from the memory leak bug which Chris fixed in ... errr... 2.18 IIRC ... Cyrus was having probs with Deceit and Conquest with it.
But yes, I'm trying to keep away from 'conditional activation' myself, mainly because I can do cooler stuff without it ...

### Blackhart Joe · 2002-09-16 09:19 · #P6212

That's strange if it were due only to memory leak, 'cause the thing in the Cave of Evil happens everytime I try to see what the rest of it looked like..

### Rueben · 2002-09-16 09:37 · #P6213

> quote:
>
> ---
> *Originally posted by Blackhart Joe*
> That's strange if it were due only to memory leak, 'cause the thing in the Cave of Evil happens everytime I try to see what the rest of it looked like..
>
> ---
>
Memory leak being that the conditional activation (where a board constant is equal to one) is erased, or 'leaked' so that the program is able to be ran again ... even though it shouldn't ...

### Blackhart Joe · 2002-09-16 10:23 · #P6215

I'm just saying that it's strange that it would be leaked every time.

### Ireng · 2002-09-16 13:16 · #P6218

Well apparently those are one-in-a-life bugs, that don´t have a thing to do with the progammer´s ability. Sorry Xorlax.

### Mark of the Dragon · 2002-09-16 14:40 · #P6221

It's not Xorlax, it's Xorlak, you idiot!
-RPG Fanatic

### Ireng · 2002-09-16 19:37 · #P6253

Yeah... right.

### Mark of the Dragon · 2002-09-18 17:10 · #P6358

Don't "yeah, right" me! Show the man some respect by getting his damn name right!
-A very pissed off RPG Fanatic

### Ireng · 2002-09-18 17:44 · #P6366

Sorry. I was in a damn rush to check my email and I found your non-productive response icon_wink.gif . So I "yeah, right"ed you.
