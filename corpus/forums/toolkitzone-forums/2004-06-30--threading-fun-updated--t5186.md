---
kind: forum-thread
id: "toolkitzone-forums/5186"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "suggestions, bugs and general questions"
skin: "phpbb2"
thread_id: "5186"
title: "Threading Fun :) *updated*"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=5186"
written: "2004-06-30T19:21:00"
last_post: "2004-07-06T23:32:00"
date_confidence: "exact"
captured: ["20041112035018"]
author: "KSNiloc"
repliers: ["Rueben", "DEXTER", "Occasionally_Correct", "Montai", "Serge", "Nick", "Asimir"]
authors: ["KSNiloc", "Rueben", "DEXTER", "Occasionally_Correct", "Montai", "Serge", "Nick", "Asimir"]
posts_present: 15
pages_present: [1]
pages_total: 2
posts_per_page: 15
complete: false
encoding: "windows-1252"
converter_version: "2"
gaps:
  - {page: 2, start: 16, end: 30, url: "http://toolkitzone.com/forums/viewtopic.php?t=5186&start=15", reason: "never-captured"}
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_5186", captured: "20041112035018", sha256: "b2f43229d52c0b4cf3731bc3c33260ab7073d29f1b5c797d6bd43dfcb809790f", wayback_url: "https://web.archive.org/web/20041112035018/http://www.toolkitzone.com/forums/viewtopic.php?t=5186"}
links:
  - {url: "http://img26.imageshack.us/img26/9151/ThreadingFun.png", status: "external", local: null}
---

# Threading Fun :) *updated*

### KSNiloc · 2004-06-30 19:21 · #B52472

Threading is such a cool, yet underdeveloped, feature in TK3 that I did some work on it.
Add threads to a board via RPGCode --> Threads:
![](http://img26.imageshack.us/img26/9151/ThreadingFun.png)
Here's a little thread I wrote (edited):

**Code:**

```
Local(done!) # done!=0

while(done!=0)

{

 Animation("start_n.anm",1,1)

 Animation("darken_tem_walk_s_.anm",50,50)

}
```

Thanks to my improvements to threading, the animations will now actually multi-task enabling you to walk around as they loop.
Just a heads up to let you guys know what's happening.

### Rueben · 2004-06-30 21:29 · #B52542

So would this be the (slightly awkward) solution to animated tiles not animating while you walk around? Neato! Wink

### KSNiloc · 2004-06-30 21:43 · #B52548

Nah, that's more for other stuff.
But I fixed animated tiles too. Smile

### DEXTER · 2004-06-30 22:03 · #B52565

Thats great.
now that the animated tiles are fixed the TK3 looks a bit more like GBA (GBA is great) that means greater

### Occasionally_Correct · 2004-07-01 00:23 · #B52631

Me likes.
Perhaps this will make people a little more aware of the threading capabilities in TK3. Smile

### KSNiloc · 2004-07-01 00:26 · #B52633

New!
Loops no longer lock up the computer...

**Code:**

```
Local(done!) # done! = 0

While(done!=0) {Wander("target")}
```

### Montai · 2004-07-01 02:42 · #B52698

Amen to that! I got a lot of lock-ups back when I was using it.

### Rueben · 2004-07-01 10:46 · #B52783

I've lost track Niloc ... the history update for the next release is going to be insane.

### Serge · 2004-07-06 00:13 · #B54437

Excuse my ignorance...
But, for the loops not locking up thing, does this mean that it starts the loop and then continues with the code after it, while still looping?
Cause that would be the same as threading, wouldn't it?
I don't get how it couldn't lock up without being the same as threading...
Someone explain? Confused

### KSNiloc · 2004-07-06 00:26 · #B54453

Previously in a thread you would have to use Branch() to cause the 'threading' effect.

### Nick · 2004-07-06 07:10 · #B54626

KSNiloc, you are a smurfing god. The TK is actually starting to show progress towards becoming a great RPG Maker thanks to you. ;/
Bare my children.
That was a joke.
Oh, have you looked into the offscreen canvas commands that were added in, but never worked? They were supposed to let you draw to an offscreen canvas, then show it on the screen all at once. It would have been really nice for animating menus and such, but it never did work.

### Asimir · 2004-07-06 12:54 · #B54678

I happen to know that he has Razz

### Rueben · 2004-07-06 23:03 · #B55030

I happen to know that you are the TK Monkey. Smile

### Nick · 2004-07-06 23:16 · #B55037

I think you mentioned, but does this mean you can do things like draw up a graphical interfac (Lifebars and such) on the screen while the game continues to play?

### Occasionally_Correct · 2004-07-06 23:32 · #B55042

Yes, you can. Very Happy Same with timers, and all that stuff.

> [!missing] gap:16-30 · http://toolkitzone.com/forums/viewtopic.php?t=5186&start=15 · never-captured
> Page 2 of 2 was not recovered.
