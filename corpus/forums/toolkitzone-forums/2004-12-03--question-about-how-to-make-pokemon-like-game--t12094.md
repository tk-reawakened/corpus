---
kind: forum-thread
id: "toolkitzone-forums/12094"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "rpg code"
skin: "phpbb2"
thread_id: "12094"
title: "??Question?? (about how to make pokemon-like game)"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=12094"
written: "2004-12-03T21:16:00"
last_post: "2004-12-11T23:39:00"
date_confidence: "exact"
captured: ["20050102201304"]
author: "13200000"
repliers: ["RDemusX", "catwhowalksbyhimself", "zeno", "p90m16mp5a4", "pixelated", "RDX(not logged)", "Chamgorie Chanbear", "Dont_Think_So", "luda619", "phishit"]
authors: ["13200000", "RDemusX", "catwhowalksbyhimself", "zeno", "p90m16mp5a4", "pixelated", "RDX(not logged)", "Chamgorie Chanbear", "Dont_Think_So", "luda619", "phishit"]
posts_present: 15
pages_present: [1]
pages_total: 2
posts_per_page: 15
complete: false
encoding: "windows-1252"
converter_version: "2"
gaps:
  - {page: 2, start: 16, end: 30, url: "http://toolkitzone.com/forums/viewtopic.php?t=12094&start=15", reason: "never-captured"}
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_12094_amp_", captured: "20050102201304", sha256: "e2f97072d5fe3ddd99bc78f762f3d72d150e9af0ff8ba618ab070967986a0eb7", wayback_url: "https://web.archive.org/web/20050102201304/http://www.toolkitzone.com/forums/viewtopic.php?t=12094&amp="}
links:
  - {url: "http://img.photobucket.com/albums/v293/rdemusx/pokess.gif", status: "external", local: null}
  - {url: "http://img.photobucket.com/albums/v293/rdemusx/poketitle.gif", status: "external", local: null}
---

# ??Question?? (about how to make pokemon-like game)

### 13200000 · 2004-12-03 21:16 · #B134243

Is there a way to make a pokemon like game, I have a basic game, but I want to know if there is a way to have creatures in your team, and in battles you control them, so the enemy can't attack you, just your creatures. If anyone knows of any games/programs that are currently released that would work for this i would be much obliged for the help.
It'd be really nice if someone would team up with me to make it a team project. Oops! I was just hoping out loud...but a team working on it would be nice.

### RDemusX · 2004-12-03 21:50 · #B134255

Yes it is very possible. I have a working Battle System and Menu System for my son's Pokemon game ... Pokemon Planet. He didn't want to work on the project anymore so I took it over. (don't know how I will find the time to ever work on it though)
Here is a screen of the Battle System.
![](http://img.photobucket.com/albums/v293/rdemusx/pokess.gif)
Here is the Title Screen
![](http://img.photobucket.com/albums/v293/rdemusx/poketitle.gif)

### catwhowalksbyhimself · 2004-12-03 23:13 · #B134301

Looks pretty impressive. Its got the nift graphics and everything. You ought to finish it.

### zeno · 2004-12-04 01:54 · #B134357

wow!!!!!!!!!!!!! thats awsome....finish it up so people like me can have a lot of fun playing it!

### p90m16mp5a4 · 2004-12-04 02:21 · #B134370

hey I used to be a big pokemaniac back in the day. I could probably help out with some coding or design stuff..

### pixelated · 2004-12-05 11:46 · #B135030

Getting back to the subject...
Couldn't you just do this

**Code:**

```
AddPlayer("pikachu.tem")
```

whenever you catch a pokemon?
And also, to do the computer system in pokemon, just set up a bank system (many tutorials around) but instead of money use pokemon!

### RDX(not logged) · 2004-12-05 15:41 · #B135065

There are actually may other factors included then ... "JUST A BANK SYSTEM". I guess it really depends on how good you want your systems. In this pokemon game instead of catching pokemon and enslaving them to do your bidding ... you are making a friend for life at which then you can summon any time you want.
Then after a majority of the adventure you would then start catching pokemon.
Yeah if you want to do it that way ... then you could make it basic like that. If you really want something with a little extra umph ... and your doing it anyway, then might as well go all the way and make it the best that it can be.
RDX

### Chamgorie Chanbear · 2004-12-05 18:35 · #B135112

To make an actual Pokémon game is incredibly complex, which is why I may never attempt it again (I once bought like three Visual Basic books in hopes that I could one day become good enough to create Pokémon Black Version. I got stuck and lost all my books). You would have to factor in the damage formulas for attacks like Water Spout, Fire Spin, etc. You would have to create the custom stats. You'd have to find a way to send the player back to the Pokémon Center at a K.O. You'd have to find a way to send every Pokémon you catch after your party is full to the PC. You'd have to set up a weakness and resistance system (which as it is with TK3 would take forever) and a type system. You'd have to create the Pokémon Contest stats (Cool, Tough, Beauty, Smart, Cute). Maybe hardest of all, you'd have to create Shiny Pokémon, Effort Values and Individual Values. And you couldn't just use,

**Code:**

```
AddPlayer(Mightyena.tem)
```

because you'd need to be able to encounter and catch most of the Pokémon at different levels, meaning you could not create a single enemy or character for all but about 16 of the 386 Pokémon that you can catch. The only way I could think to do that is to make multiple copies of the rest of them (EG: MightyenaLV25.tem, MightyenaLV20.tem, MightenaLV25.ene, MightyenaLV20.ene) (But then, I am still pretty new to Toolkit and RPGCode so don't take that to seriously). And there is much, much more that goes into a Pokémon game as well. On the bright side, if you pulled it off, you'd be my hero. lol.
PS: RDX, you spelled Alakazam wrong.

### Dont_Think_So · 2004-12-05 18:41 · #B135118

None of that stuff you mentioned would be hard, assuming a custom BS and MS Smile

### catwhowalksbyhimself · 2004-12-05 19:12 · #B135137

He's right. All quite doable and not as hard as it sounds.

### RDemusX · 2004-12-06 01:21 · #B135318

That's true ... even with a custom MS and BS it isn't hard ... as long as you can code something first.
Try a custom MWIN ... then a SHOP ... then a menu ... then a battle system.
Trust me after you do all that you will be able to go back to the first code for the MWIN you ever wrote and laugh your ass off ... and after you wipe the tears away from your face ... you'll be able to re-code it more effeciently.
That is how I did it.
RDX

### 13200000 · 2004-12-08 03:09 · #B136359

Thanks, so, any of you interested in joining me besides p90m16mp5a4? I'd be a big help, if you do want to help, please email me or IM me. I am a beginner at programming, but I am learning fast, and I'm pretty good at graphics. I'll email you, if you give your email to me, p90m16mp5a4.
E-Mail: (redacted: email)
IM: DDRTeamMissouri

### luda619 · 2004-12-11 23:08 · #B138186

Hey rdemusx how did u do 3D like on that pkmn game?

### p90m16mp5a4 · 2004-12-11 23:35 · #B138196

The animation is not really the toolkit being 3d, its an animation, most likely FLASH, wich gives better frames and utilities than tk animations. Set yer buttons and in battle *boom* you can control your animations much like your character. (only not in real time ) ((isn't that sort of an idiom?))

### phishit · 2004-12-11 23:39 · #B138198

^^ exactly, its just an illusion of being 3-d, the game itself is 2-d

> [!missing] gap:16-30 · http://toolkitzone.com/forums/viewtopic.php?t=12094&start=15 · never-captured
> Page 2 of 2 was not recovered.
