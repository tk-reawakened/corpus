---
kind: forum-thread
id: "toolkitzone-forums/21055"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "Sprites"
skin: "phpbb2"
thread_id: "21055"
title: "Walkcycles *Updated Sept 9th with Rorick*"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=21055"
written: "2005-07-06T11:56:00"
last_post: "2005-08-07T00:54:00"
date_confidence: "exact"
captured: ["20060114015904"]
author: "venstor"
repliers: ["Z", "I_Cant_Believe_Its_Me", "phishit", "Alex0Xander", "Reck", "Noob From The Grave", "Marz"]
authors: ["venstor", "Z", "I_Cant_Believe_Its_Me", "phishit", "Alex0Xander", "Reck", "Noob From The Grave", "Marz"]
posts_present: 15
pages_present: [1]
pages_total: 2
posts_per_page: 15
complete: false
encoding: "utf-8"
converter_version: "2"
gaps:
  - {page: 2, start: 16, end: 30, url: "http://toolkitzone.com/forums/viewtopic.php?t=21055&start=15", reason: "never-captured"}
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_21055_amp_3Bsid_a91b6a4b985b6d46ad3d570b770ae057", captured: "20060114015904", sha256: "2428dc222bab32bc61d48546b6f7948cb0ed9df394c432451bea8c7f6c64eea5", wayback_url: "https://web.archive.org/web/20060114015904/http://www.toolkitzone.com/forums/viewtopic.php?t=21055&amp%3Bsid=a91b6a4b985b6d46ad3d570b770ae057"}
links:
  - {url: "http://www.toolkitzone.com/games.php?image=3513", status: "never-captured", local: null}
  - {url: "http://www.toolkitzone.com/games.php?image=3922", status: "captured", local: "wayback/toolkitzone.com/games.php__image_3922"}
  - {url: "http://www.toolkitzone.com/games.php?image=4362", status: "captured", local: "wayback/toolkitzone.com/games.php__image_4362"}
  - {url: "http://www.toolkitzone.com/games/phpThumb.php?src=../mygames/images/58/3513.gif&w=200&bw=2&bg=000000", status: "never-captured", local: null}
  - {url: "http://www.toolkitzone.com/games/phpThumb.php?src=../mygames/images/58/3922.gif&w=200&bw=2&bg=000000", status: "never-captured", local: null}
  - {url: "http://www.toolkitzone.com/games/phpThumb.php?src=../mygames/images/58/4362.gif&w=200&bw=2&bg=000000", status: "never-captured", local: null}
  - {url: "http://www.toolkitzone.com/mygames/images/58/3513.gif", status: "never-captured", local: null}
  - {url: "http://www.toolkitzone.com/mygames/images/58/3922.gif", status: "never-captured", local: null}
  - {url: "http://www.toolkitzone.com/stuff/files/1710/cernaside2.gif", status: "never-captured", local: null}
  - {url: "http://www.toolkitzone.com/stuff/files/1710/cernaside3.gif", status: "never-captured", local: null}
  - {url: "http://www.toolkitzone.com/stuff/files/1710/cernaside4.gif", status: "never-captured", local: null}
---

# Walkcycles *Updated Sept 9th with Rorick*

### venstor · 2005-07-06 11:56 · #B228447

Shots:
[![](http://www.toolkitzone.com/games/phpThumb.php?src=../mygames/images/58/3513.gif&w=200&bw=2&bg=000000)](http://www.toolkitzone.com/games.php?image=3513) [![](http://www.toolkitzone.com/games/phpThumb.php?src=../mygames/images/58/3922.gif&w=200&bw=2&bg=000000)](http://www.toolkitzone.com/games.php?image=3922) [![](http://www.toolkitzone.com/games/phpThumb.php?src=../mygames/images/58/4362.gif&w=200&bw=2&bg=000000)](http://www.toolkitzone.com/games.php?image=4362)
Hmm... guess I can't bump my old walkcycle topic, so I'll just start a new one.
I've been working a sideview of Cerna's walkcycle for the past couple of months. I'm trying to match up the motion to the front walkcycle, with limited success. Here they are side by side for comparison:
![](http://www.toolkitzone.com/mygames/images/58/3513.gif)
Still a whole of rough patches that need to be fixed up, but I'm mainly looking to get the arm and leg movements matched up correctly.

### Z · 2005-07-06 13:20 · #B228459

her legs ar too far forwardt, theres no way she can keep her ballance, i don't think you walk with both your legs in front of you

### I_Cant_Believe_Its_Me · 2005-07-06 13:27 · #B228465

yeah...sideview looks like shes about to fall on her back.

### venstor · 2005-07-06 13:34 · #B228467

Yeah, I see that now.
OK, quick edit. Moved the legs back two pixels in every frame:
![](http://www.toolkitzone.com/stuff/files/1710/cernaside2.gif)
Better? Or do they still need to be back further?

### Z · 2005-07-06 13:41 · #B228470

Alot better but just a tad more, lok at yourself walking in a mirror to see

### venstor · 2005-07-06 13:55 · #B228477

One pixel further back:
![](http://www.toolkitzone.com/stuff/files/1710/cernaside4.gif)
Two pixels further back:
![](http://www.toolkitzone.com/stuff/files/1710/cernaside3.gif)
I think two pixels more is too far back. I need to get the body motion aligned to the legs yet, so both of them look sort of weird.
Looking in the mirror doesn't really help me much in this case, since I'm trying to animate someone who walks a lot differently than I do. I'm trying to work looking at a video, but there's a big jump when the eighth frame loops back to frame one, and I'm trying to compensate for that.

### phishit · 2005-07-06 15:39 · #B228516

Heh, the first one looks like she's a mime pulling herself with a rope.
As for the 2 new ones, I'd say the 1 pixel back, 2 pixels looks like a duck.

### Z · 2005-07-06 20:10 · #B228664

**phishit wrote:**

> Heh, the first one looks like she's a mime pulling herself with a rope.
> As for the 2 new ones, I'd say the 1 pixel back, 2 pixels looks like a duck.
>

I agree

### Alex0Xander · 2005-07-07 04:11 · #B228790

**venstor wrote:**

> One pixel further back:
> ![](http://www.toolkitzone.com/stuff/files/1710/cernaside4.gif)
> Two pixels further back:
> ![](http://www.toolkitzone.com/stuff/files/1710/cernaside3.gif)
>

Bottom one makes me laugh. upper one is very good. Does look like shes pulling a rope though.

### venstor · 2005-07-07 10:14 · #B228848

Yeah, I see the rope pulling thing now, too. I was trying to match up the motion of her arms with the front view, but I had trouble getting the hand shapes to look right. It looks like she's opening and closing her fists, so I guess I need to work on making her hands look like they're open and flat from all angles.

### Reck · 2005-07-15 12:12 · #B232067

hehehe that walking styles funny
i think its great big improvement from the first side view

### venstor · 2005-08-04 10:03 · #B241555

Haven't worked Cerna for a while, but here's a new front view of Kaleen, given the eight frame treatment:
![](http://www.toolkitzone.com/mygames/images/58/3922.gif)
I'm fairly happy with the arm and leg motion, I suppose, but they're not perfect. Note that this is supposed to be sort of a "sultry" walk, because the character is, shall we say, promiscuous.
The motion's still pretty jumpy in a lot of areas. Without sounding crass, the motion of the breasts doesn't really look right to me. And the belt buckle and the quiver of arrows on her back look "jittery" to me. Do I need more motion in the hair? I made the strands on the side bob up and down, but I don't know if I should try to put some bounce in the bangs.
If I can get this looking decent, I might use Kaleen's walkcycle to create a template for all other female characters in the game. (Although the walk is probably too individualized to work across the entire game, so I'd have to tweak it further...)

### Noob From The Grave · 2005-08-04 13:02 · #B241575

It looks great a big problem i saw was her left leg it jumps too quickly in front of the other leg if she was to walk like that she'd trip up, as for her body i think its fine, another point was the right arm when it reaches forward it look like shes grabbing for something rather than her arm swaying apart from that great work Smile

### Marz · 2005-08-04 13:40 · #B241579

**Noob From The Grave wrote:**

> It looks great a big problem i saw was her left leg it jumps too quickly in front of the other leg if she was to walk like that she'd trip up, as for her body i think its fine, another point was the right arm when it reaches forward it look like shes grabbing for something rather than her arm swaying apart from that great work Smile
>

You mean her right leg, right?

### phishit · 2005-08-07 00:54 · #B242456

**Noob From The Grave wrote:**

> It looks great a big problem i saw was her left leg it jumps too quickly in front of the other leg if she was to walk like that she'd trip up, as for her body i think its fine, another point was the right arm when it reaches forward it look like shes grabbing for something rather than her arm swaying apart from that great work Smile
>

That and her gait seems a bit like a cats. Her steps are directly infront of eachother rather them side to side.

> [!missing] gap:16-30 · http://toolkitzone.com/forums/viewtopic.php?t=21055&start=15 · never-captured
> Page 2 of 2 was not recovered.
