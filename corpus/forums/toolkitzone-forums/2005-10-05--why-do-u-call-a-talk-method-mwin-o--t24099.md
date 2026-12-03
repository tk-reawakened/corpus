---
kind: forum-thread
id: "toolkitzone-forums/24099"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "Toolkit Discussion"
skin: "phpbb2"
thread_id: "24099"
title: "why do u call a talk method mwin :O?"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=24099"
written: "2005-10-05T22:01:00"
last_post: "2005-11-01T02:29:00"
date_confidence: "exact"
captured: ["20060112020549"]
author: "euixgraves"
repliers: ["Trent", "Bad Kids", "Mick", "legomaster88", "Walker-san", "Alex0Xander", "TK Game Boy", "zyrshnikashnu"]
authors: ["euixgraves", "Trent", "Bad Kids", "Mick", "legomaster88", "Walker-san", "Alex0Xander", "TK Game Boy", "zyrshnikashnu"]
posts_present: 10
pages_present: [1]
pages_total: 1
posts_per_page: 15
complete: true
encoding: "utf-8"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_24099_amp_3Bsid_676513d1a6980aeb9bf37b2b4364333e", captured: "20060112020549", sha256: "2657f2ffa39b9920adb274371ac34fb19e8a7f70fbc9b4b87d3dd05039c25309", wayback_url: "https://web.archive.org/web/20060112020549/http://www.toolkitzone.com/forums/viewtopic.php?t=24099&amp%3Bsid=676513d1a6980aeb9bf37b2b4364333e"}
links: []
---

# why do u call a talk method mwin :O?

### euixgraves · 2005-10-05 22:01 · #B262712

I think the mwin method should be in a talk method >.> easyer

**Code:**

```

method talk(text$)

//A mwin

{

   mwin(text$)

   }

method talkD05(text$)

//A mwin -delay  0.5

{

   mwin(text$)

   delay(0.5)

   }

method talkD1(text$)

//A mwin -delay 1

{

   mwin(text$)

   delay(1)

   }

method talkD2(text$)

//A mwin -delay 2

{

   mwin(text$)

   delay(2)

   }

///////////////////////////////////////////////////////

///////////////////////////////////////////////////////

//A text position

method talk1(text$)

{

   text(1, 1, text$)

   }

method talk2(text$)

{

   text(1, 2, text$)

   }

method talk3(text$)

{

   text(1, 3, text$)

   }

method talk4(text$)

{

   text(1, 4, text$)

   }

method talk5(text$)

{

   text(1, 5, text$)

   }

///////////////////////////////////////////////////////

method repT2(text$)

{

   talk1(text$)

   talk2(text$)

   }

method repT3(text$)

{

   talk1(text$)

   talk2(text$)

   talk3(text$)

   }

method repT4(text$)

{

   talk1(text$)

   talk2(text$)

   talk3(text$)

   talk4(text$)

   }

method repT5(text$)

{

   talk1(text$)

   talk2(text$)

   talk3(text$)

   talk4(text$)

   talk5(text$)

   }

///////////////////////////////////////////////////////

```

### Trent · 2005-10-06 02:27 · #B262785

What possible use does this have? All that does is stick Delays in and repeat the same text... There's no reason to have a seperate method for that. Especially not the first one.

### Bad Kids · 2005-10-06 04:38 · #B262804

I think he wants to rename the mwin command to talk ... Rolling Eyes

### Mick · 2005-10-08 21:02 · #B263367

Mwin = Message Window. Characters and NCPs aren't the only one's who communicate through the
message window. No one is 'talking' when you do this: "mwin("You recieved a potion!") , so a message
is a general statement, whereas talk, you are going to assume someone is talking. So message window
owns talk window.

### legomaster88 · 2005-10-10 14:13 · #B263743

If you want to rename the mwin() command, I say: Why?
There are many people who are probably used to mwin(). I know I would take a long time to remember to type talk instead of mwin. And you would have to replace the mwincls too.
I guess you'll just have to get used to it.
Also, as said before, it is more than just a talking area. It can be used for alerting that you got an item or people enter/exit the party or saying that you haven't enough items or SMP......

### Walker-san · 2005-10-22 20:17 · #B266094

It's been #mwin for as long as I can remember. And that'd be v2.02. I'd be most upset if I had to start using #talk all the time for something that's been in use for over 7 years.

### Alex0Xander · 2005-10-30 07:25 · #B267445

**Walker-san wrote:**

> It's been #mwin for as long as I can remember. And that'd be v2.02. I'd be most upset if I had to start using #talk all the time for something that's been in use for over 7 years.
>

I think I remember you. -_-

### euixgraves · 2005-10-30 14:13 · #B267460

WHen i posted this i didnt know what i was talking about >.>

### TK Game Boy · 2005-10-31 23:25 · #B267864

For goodness sakes, it's just a name.
It's like saying we should change the name of Cloud Strife to Yellow-Spiked-Hair Strife because he doesn't look like a cloud. Razz

### zyrshnikashnu · 2005-11-01 02:29 · #B267919

I second that motion, TKGB. Let's do it!
