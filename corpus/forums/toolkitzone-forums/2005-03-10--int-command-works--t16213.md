---
kind: forum-thread
id: "toolkitzone-forums/16213"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "suggestions, bugs and general questions"
skin: "phpbb2"
thread_id: "16213"
title: "INT! ++ command works???"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=16213"
written: "2005-03-10T05:21:00"
last_post: "2005-03-13T15:09:00"
date_confidence: "exact"
captured: ["20050325132024", "20050326002635"]
author: "Dredogol"
repliers: ["Colin", "matt72186", "Oyerth", "Eternal EoN", "Akura_TheDragonBlader", "Pests"]
authors: ["Dredogol", "Colin", "matt72186", "Oyerth", "Eternal EoN", "Akura_TheDragonBlader", "Pests"]
posts_present: 22
pages_present: [1, 2]
pages_total: 2
posts_per_page: 15
complete: true
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__p_179872_amp_", captured: "20050325132024", sha256: "16b41447c649e66c15e8d7196b92b02aabcdf2b7a1bd3c789c4654531f547523", wayback_url: "https://web.archive.org/web/20050325132024/http://toolkitzone.com/forums/viewtopic.php?p=179872&amp="}
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_16213_amp_", captured: "20050326002635", sha256: "f381cb86e57928f548698b603e3802ec9c619e78c8223821f69954d83e75dab7", wayback_url: "https://web.archive.org/web/20050326002635/http://toolkitzone.com/forums/viewtopic.php?t=16213&amp="}
links:
  - {url: "http://rpgtoolkit.sf.net", status: "external", local: null}
---

# INT! ++ command works???

### Dredogol · 2005-03-10 05:21 · #B178477

Hey, I've read the Help files and the boards, and I've seen everyone say that something like INT!++ works to increment up by 1...
Err...In my v3.0.5 ...doesn't work =( Is this still a bug inside the RPG Code for v3.0.5?
I KNOW it works inside a For loop statement...just not as a decleration or assignment =(
Please tell me it's not just me XD ...i hate doing int! = int! + 1 >=(

### Colin · 2005-03-10 05:29 · #B178480

x!++ does work.
It works in 3.05 in most places, and it will work everywhere in 3.06. Check out <http://rpgtoolkit.sf.net> to download dev builds and see if it's working for you.

### matt72186 · 2005-03-10 07:42 · #B178499

Sorry to ask if it's already been answered, but how about bitwise operators? Do we have those?

### Oyerth · 2005-03-10 07:49 · #B178500

I'm pretty sure it does, as I remember asking the same question. Though, I'm not entirely sure.

### Colin · 2005-03-10 15:43 · #B178574

We have the complete set.
~, |, &, `, <<, >>, |=, &=, `=, <<=, >>=

### Eternal EoN · 2005-03-11 00:30 · #B178789

Whoa, we have OR and AND now! Sweet! I was not aware of that! But I should have known we did.

### Colin · 2005-03-11 00:31 · #B178791

& and | are bitwise AND and OR.
&& and || are logical AND and OR. Don't get them mixed up.

### Eternal EoN · 2005-03-12 21:04 · #B179631

Heh, I won't.
I may try to make a BS using threads, but I won't mix up logical and bitwise operators.

### Akura_TheDragonBlader · 2005-03-12 21:31 · #B179639

I'm certainly going to regret asking this, but what's the difference?

### Colin · 2005-03-12 21:52 · #B179645

'a && b' returns 1 if a != 0, and b != 0, else 0.
'a & b' masks a with b. That is,
1010 = 10
1101 = 13
So, 1010 AND 1101 = 1000.
Thus, 10 & 13 = 8.
***
'a || b' returns 1 if a != 0, or b != 0, else 0.
'a | b' combines a and b. That is,
1010 = 10
1101 = 13
So, 1010 OR 1101 = 1111.
Thus, 10 | 13 = 15.

### Dredogol · 2005-03-12 22:04 · #B179656

cool, thx Colin, never knew that part =)
just wondering...how educated are you...and what did you Major in?

### Colin · 2005-03-12 22:07 · #B179664

**Dredogol wrote:**

> how educated are you
>

Grade nine. :p

### Dredogol · 2005-03-12 22:15 · #B179666

what on EARTH...you're only in 9th grade???
you gota be lying man @_@

### Pests · 2005-03-12 22:43 · #B179674

Its really easy to see his age, just read though some of his posts. I'm actually surprised hes that old, I would have though lower, like 7th.

### Colin · 2005-03-12 22:46 · #B179678

Pests is completely right.
People seem to weight writing (and sometimes programming ability) far too heavily when calculating age.

### Pests · 2005-03-12 22:52 · #B179679

Fast comment.
The only problem I really have with Colin is his attitude towards others when making a post. He is a good programmer who has helped the community tons but I can't stand how he acts.

### Dredogol · 2005-03-12 23:43 · #B179699

just little shocked...back in 9th grade...our school was about to get rid of BASIC...LOL ...that's when I started to get interested in programming
If from that point...I REALLY pressed on programming...I'd be a lot better, but instead played games and started RPGCode back in 11th? for a few months straight...then quit...on off few weeks from then, then made my "deleted" demo in about 1 week...ends up that code is now obsolite because TK2 => TK3 make it really lag...and I learned new more efficient coding methods >_<
Oh well...codes always get modified...but my case was the whole game...LOL
Hope you learn really fast man XD ...know most of C++?
...cuz I might want to learn how to do Open-GL using C++ ...I have to take it in about 1 1/2 or 2 years from now

### Dredogol · 2005-03-12 23:45 · #B179700

oh yeah...dumb question...but who's on the TK3 DEV team anyways?
just a list is okay >_o ...i'm pretty sure it's somewhere...just haven't found it yet...

### Colin · 2005-03-12 23:47 · #B179703

Delano and myself are really the only active members, with OC doing some RPGCode help related work.
Faero, Shao, Woozy, Asimir, Vampz, and a million others have done things too though.

### Eternal EoN · 2005-03-13 01:12 · #B179734

Holy cow, you're a Freshman!? Ack... pwned by an underclassman.
...Oh well.

### Dredogol · 2005-03-13 04:17 · #B179797

LOL....hey Eternal...think you're pawned...guess how I feel
I feel terrible now...and i'm in college...ROFL
i guess you can say Colin can make us college guys feel dumb...at least some of us...LOL

### Eternal EoN · 2005-03-13 15:09 · #B179872

Ew... I haven't been called "Eternal" in ages.
It doesn't matter that Colin's like, a year younger than me. DTS is too. And he also pwns me. I'm over it. Razz
