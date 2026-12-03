---
kind: forum-thread
id: "toolkitzone-forums/12523"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "general chat"
skin: "phpbb2"
thread_id: "12523"
title: "Any Online TK Related Questions..."
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=12523"
written: "2004-12-12T21:00:00"
last_post: "2004-12-14T16:51:00"
date_confidence: "exact"
captured: ["20041228072433", "20050107060712"]
author: "Xavier"
repliers: ["Bad Kids", "Buzzkill2000", "Koh Wei Zane", "Marz", "zyrshnikashnu", "Dont_Think_So", "Doc_Wellsy", "Caliber Mengsk"]
authors: ["Xavier", "Bad Kids", "Buzzkill2000", "Koh Wei Zane", "Marz", "zyrshnikashnu", "Dont_Think_So", "Doc_Wellsy", "Caliber Mengsk"]
posts_present: 16
pages_present: [1, 2]
pages_total: 2
posts_per_page: 15
complete: true
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__p_139527_amp_", captured: "20041228072433", sha256: "562401df4834419356cd8469291000e7745108d4feb392615aaeda25b0d09319", wayback_url: "https://web.archive.org/web/20041228072433/http://www.toolkitzone.com/forums/viewtopic.php?p=139527&amp="}
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_12523_amp_", captured: "20050107060712", sha256: "4639db4b7917a1f5515af883afb058e45063e6217885746efbf2cc1f4b2c7432", wayback_url: "https://web.archive.org/web/20050107060712/http://www.toolkitzone.com/forums/viewtopic.php?t=12523&amp="}
links:
  - {url: "http://www.jellyphant.tk", status: "external", local: null}
  - {url: "http://www.toolkitzone.com/library.php?mode=read&doc=88", status: "captured", local: "wayback/toolkitzone.com/library.php__mode_read_doc_88"}
---

# Any Online TK Related Questions...

### Xavier · 2004-12-12 21:00 · #B138596

I am fed up with the same old questions about online capabilities, especially when they're answered at times from a bias or misinformed person.
So I'm setting up an official site FAQ on the subject, not a technical "how to", just a means to get the main points across.
I ask you to e-mail in any questions/answers/issues you have so they can be added, hopefully we'll build up a nice document for new users to read and understand.
Also, in the future, if you find anyone posting such questions please re-direct them to the document.
<http://www.toolkitzone.com/library.php?mode=read&doc=88>
Thank you.

### Bad Kids · 2004-12-12 21:06 · #B138602

ok, but I got one questoin is it possible to make it 2 player on the same computer.

### Buzzkill2000 · 2004-12-12 21:11 · #B138606

**Bad Kids wrote:**

> ok, but I got one questoin is it possible to make it 2 player on the same computer.
>

Yes it is... Very Happy

### Bad Kids · 2004-12-12 21:11 · #B138607

now how?

### Buzzkill2000 · 2004-12-12 21:13 · #B138609

**Bad Kids wrote:**

> now how?
>

Download Jellyphant's P'Jong game at...
[www.jellyphant.tk](http://www.jellyphant.tk)
It was made with TK and it's two players on same computer.
I'm not sure how though.

### Bad Kids · 2004-12-12 21:22 · #B138622

I downloaded it and it says made with Game maker

### Buzzkill2000 · 2004-12-12 21:23 · #B138624

**Bad Kids wrote:**

> I downloaded it and it says made with Game maker
>

Doh!
I was mistaken... but I think that the TK would do 2 player games... with the right programming it would.

### Koh Wei Zane · 2004-12-13 00:50 · #B138784

**Bad Kids wrote:**

> now how?
>

You'll see if it's possible in the TK_Ezine.

### Marz · 2004-12-13 01:03 · #B138791

There was a BS up on MrG's shack a while ago, I'm not sure if Spyder's still hosting the file, but it's basically a Battle system that uses multiplayer on the same computer. The concept is quite simple, instead of inserting "artificial intelligence" for when the computer goes, you simply insert an input command (#Wait) and use that just like you did in the first loop. I don't feel like explaining it right now in depth, so go ask DTS.

### Bad Kids · 2004-12-13 01:06 · #B138793

that's simple but I'm talking about like half screen split. one side is one player, other side is anthor playing. *stabs Marz*

### zyrshnikashnu · 2004-12-13 01:14 · #B138802

Split screen? Now there's a challenge...
You probably wouldn't be able to use ordinary TK boards, in fact, you'd probably have to pretty much make your own engine with RPGCode. Eek.
You'd be better off just making a single screen and limiting the players so they can't walk off of the screen. Perhaps have it follow player 1 and then just have player 2 tag along.

### Bad Kids · 2004-12-13 01:25 · #B138808

ya that always haunted me, but I guess I'll just have 2nd player tag along.

### Dont_Think_So · 2004-12-13 01:52 · #B138833

*Hundreds of ideas pop into head, none of them really feasible*
It wouldn't be that hard, honest...
Depending on how much faster RPGCode and/or threads have become Smile

### Doc_Wellsy · 2004-12-13 10:34 · #B138995

I made a 2 player option for Gendin's Quest 2, but with TK2, it ran so slowly that it wasn't workable. I haven't tried it in TK3 though- it may well work now - it basically used an item as the second player and continually ran a program to check their position. Probably not the most efficient way to do it - interrupts would be the way forwards, but theyre not supported. I might suggest it. hmmm.....
ANyway, its deffinitely possible, but its like creating a MMORPG - will it ever be good? thats the real question Razz

### Bad Kids · 2004-12-13 17:30 · #B139068

I find it annoying that when 2 people on playing on the same computer we must share the key, ect. So I want one person to use a keyboard and anthor to use the mouse. Well just need to know how that will work.

### Caliber Mengsk · 2004-12-14 16:51 · #B139527

the split screen probably could work useing:
Canvas'
Threads
Branch loops
While loops
a faster RPGcode and Graphics engine in the TK.
but it is quite litereally possible. You would have to have a thread running to see the secondary keypresses for the 2nd player, then another to tell him which way to go. (only four way direction would work I think, but don't quote me on that.) Then use the render/canvas together to draw the second players screen. If I recall correctly, you can offset the boards from the origonal charactors (player ones) view. If anything, use a thread that has the pan offset so many tiles from player ones position. (getplayerpos() or something like that... Don't remember the exact one. rpgcode refrence would help there.)
Now, it would be VERY slow this way, that is why you would need the faster RPGcode and Graphics engine. ^_^ Which I am told will be in the next version of tk3, tk3.0.5(which from now on I will call 3.05) By Who? Resources my friend... resources...(actually.. I just don't remember who.)
