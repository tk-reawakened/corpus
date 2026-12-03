---
kind: forum-thread
id: "acforum/2909"
site: "rpgtoolkit.com"
board: "rpgtoolkit.com acforum"
forum: null
skin: "acforum"
thread_id: "2909"
title: "I agree with forsaken marz (more)"
original_url: "http://rpgtoolkit.com/cgi-bin/acforum.cgi?forum=990&mode=1&msg=2909"
written: "2003-07-19T07:38:00"
last_post: "2003-07-20T09:29:00"
date_confidence: "exact"
captured: ["20030829015940", "20030829020352", "20030829020658"]
author: "blackdragon"
repliers: ["forsakenmarz"]
authors: ["blackdragon", "forsakenmarz"]
posts_present: 3
pages_present: []
pages_total: null
posts_per_page: null
complete: false
encoding: "utf-8"
converter_version: "2"
gaps:
  - {page: null, start: null, end: null, url: "http://rpgtoolkit.com/cgi-bin/acforum.cgi?forum=990&mode=1&msg=2861", reason: "capture-failed", note: "earlier post in this thread (msg 2861)"}
source_captures:
  - {path: "wayback/rpgtoolkit.com/cgi-bin/acforum.cgi__forum_990_mode_1_msg_2909", captured: "20030829020352", sha256: "48e97e40e38229a91638e542bce931c9c7555b1a33dc1ff5635e9d326d2a4ca3", wayback_url: "https://web.archive.org/web/20030829020352/http://rpgtoolkit.com/cgi-bin/acforum.cgi?forum=990&mode=1&msg=2909"}
  - {path: "wayback/rpgtoolkit.com/cgi-bin/acforum.cgi__forum_990_mode_1_msg_2917", captured: "20030829015940", sha256: "b126f5e21bcaee5f12ecc21d1b6d2aa56f8af1c880abd437377eab86895e6f90", wayback_url: "https://web.archive.org/web/20030829015940/http://rpgtoolkit.com/cgi-bin/acforum.cgi?forum=990&mode=1&msg=2917"}
  - {path: "wayback/rpgtoolkit.com/cgi-bin/acforum.cgi__forum_990_mode_1_msg_2925", captured: "20030829020658", sha256: "c22fb744c1ee95f067d88d27989a05563f7438172383702e18d86f10dc5aacf7", wayback_url: "https://web.archive.org/web/20030829020658/http://rpgtoolkit.com/cgi-bin/acforum.cgi?forum=990&mode=1&msg=2925"}
links:
  - {url: "http://gamestudio43.mysticsoftware.net", status: "captured", local: "wayback/mysticsoftware.net/gamestudio43.mysticsoftware.net/index-92ba12"}
---

# I agree with forsaken marz (more)

> [!missing] gap:earlier · http://rpgtoolkit.com/cgi-bin/acforum.cgi?forum=990&mode=1&msg=2861 · capture-failed
> earlier post in this thread (msg 2861) was not recovered.

### blackdragon · 2003-07-19 07:38 · #A990-2909

it would be wise to read his post~
Also, if you haven't already fixed the following bugs since tk2, plz do so..
A negative #AttackAll value seems to heal the target, but damage other charactors.
Activating RPG programs , which contain #MWin commands do not work correcty .
The status effect "disable target" does not seem to work.
An AI will continually heal themselves if they are significantly damaged and have the available SMP, and thus will never cause another point of damage so long as you keep attacking it.
Also, it would be a good idea to release an updated rpgcode reference.

### forsakenmarz · 2003-07-19 14:52 · #A990-2917

**As per your #AttackAll bug...**

I don't think that should be changed. It's a short and easy method to heal the enemy. For example, if I added a special move like "Magic Focus" or something, I may have it so that a magical power comes and increases the players focus (increasing his FP and DP), but the bad part about it is that it heals enemies.
Now, you can obviously heal enemies in a different way, but wouldn't it be just that much easier if you could just do an #attackall with a negative value? :)
And lastly... I want that updated RPG Code reference... or at least a command reference on #Thread and its relatives :).
--------------------------------------------
Maybe, just maybe, a TK resource site is coming soon
--------------------------------------------
A special thanks to Sophia for the avatar, visit her site [here](http://gamestudio43.mysticsoftware.net)!

### blackdragon · 2003-07-20 09:29 · #A990-2925

**ya (more)**

I'm sorry, about the magic focus, i'm not sure what you are saying..
Also~
This part of my message:
"Activating RPG programs , which contain #MWin commands do not work correcty."
was meant to be
"Activating RPG programs (attached to an item), via the menu, which contain #MWin commands do not work correcty."
For example, if I wish to identify an item, I must use that specific unidentified item, which has a message window appear and ask the player how they want to identify it. After selecting for example, 'use identify scroll', the program checks for identify scrolls, and either identifies the item and takes a scroll, or informs the player that they do not have any such scrolls. When using the item, the program does not execute. However, if you use the item from a shortcut items menu, by pressing 'I', the program actually works. This means that in order to identify an item, the player will always have to use the shortcut menu. The same applies to special moves which use message windows.
I hope this can be resolved.
