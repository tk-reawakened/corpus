---
kind: forum-thread
id: "toolkitzone-forums/6704"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "general chat"
skin: "phpbb2"
thread_id: "6704"
title: "Is it possible..."
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=6704"
written: "2004-08-04T17:41:00"
last_post: "2004-08-11T13:00:00"
date_confidence: "exact"
captured: ["20040824064738", "20040827042320", "20040915043305"]
author: "Shadow Kitsune Kirby"
repliers: ["Night_Elf", "Gnarf", "Ross L.", "seveneternal", "Dont_Think_So", "KasiTL", "fireemblempridex"]
authors: ["Shadow Kitsune Kirby", "Night_Elf", "Gnarf", "Ross L.", "seveneternal", "Dont_Think_So", "KasiTL", "fireemblempridex"]
posts_present: 21
pages_present: [1, 4]
pages_total: 4
posts_per_page: 15
complete: false
encoding: "windows-1252"
converter_version: "2"
gaps:
  - {page: 2, start: 16, end: 30, url: "http://toolkitzone.com/forums/viewtopic.php?t=6704&start=15", reason: "never-captured"}
  - {page: 3, start: 31, end: 45, url: "http://toolkitzone.com/forums/viewtopic.php?t=6704&start=30", reason: "never-captured"}
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__p_72861_amp_", captured: "20040824064738", sha256: "2c31ec1c2b7bf41c1828bb3bd946188dcd04bba81c417262f32e5dd63d67e0b9", wayback_url: "https://web.archive.org/web/20040824064738/http://www.toolkitzone.com/forums/viewtopic.php?p=72861&amp="}
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__p_73161_amp_", captured: "20040915043305", sha256: "08932d4a11ed4286b8f986ec4ca87fb88e8e36c9be1b207b8581485bd2120abe", wayback_url: "https://web.archive.org/web/20040915043305/http://www.toolkitzone.com/forums/viewtopic.php?p=73161&amp="}
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_6704_amp_", captured: "20040827042320", sha256: "d35ed09ec1360f92fdbfc385af2524a5aa4de03903dea4f91d779611fbbe2055", wayback_url: "https://web.archive.org/web/20040827042320/http://www.toolkitzone.com/forums/viewtopic.php?t=6704&amp="}
links:
  - {url: "http://free.hostdepartment.com/t/tk_cafe/", status: "external", local: null}
  - {url: "http://images.neopets.com/pets/80by80/zafara_darigan_happy.gif", status: "external", local: null}
  - {url: "http://img.photobucket.com/albums/v121/ShadowKitsuneKirby/im_hungry.png", status: "external", local: null}
  - {url: "http://img.photobucket.com/albums/v207/funeral6/fsban2.gif", status: "external", local: null}
  - {url: "http://img.photobucket.com/albums/v214/night-elf/Animation1.gif", status: "external", local: null}
  - {url: "http://img48.exs.cx/img48/8619/kokocompanybanner.png", status: "external", local: null}
  - {url: "http://www.freewebs.com/kokocompany/", status: "external", local: null}
  - {url: "http://www.geocities.com/midget4d2/home.html", status: "external", local: null}
  - {url: "http://www.jellyphant.myfreebb.com", status: "external", local: null}
  - {url: "http://www.neopets.com/refer.phtml?username=kasitl", status: "external", local: null}
  - {url: "http://www.posergallery.com/wip/20040811-154415.jpg", status: "external", local: null}
  - {url: "http://www.posergallery.com/wip/20040821-22823.gif", status: "external", local: null}
  - {url: "http://www.posergallery.com/wip/20040823-6916.gif", status: "external", local: null}
  - {url: "http://www.toolkitzone.com/games.php?game=394", status: "captured", local: "wayback/toolkitzone.com/games.php__game_394"}
---

# Is it possible...

### Shadow Kitsune Kirby · 2004-08-04 17:41 · #B69617

...to create Pokemon-style games with RPG Toolkit? Is it? Is it? IS IT IS IT IS IT- *hit with large refrigerator*

### Night_Elf · 2004-08-04 18:08 · #B69639

yes it is.
But it takes a bit of work - a challenging project i think that would be in ways
_________________
[![](http://img.photobucket.com/albums/v214/night-elf/Animation1.gif)](http://www.jellyphant.myfreebb.com)
![](http://img.photobucket.com/albums/v207/funeral6/fsban2.gif)

### Shadow Kitsune Kirby · 2004-08-04 18:14 · #B69645

Ah. Well, at least it's possible. =D Might take a while...but...I'll do it eventually. XD And I registered! Yippee!
_________________
![](http://img.photobucket.com/albums/v121/ShadowKitsuneKirby/im_hungry.png)

### Night_Elf · 2004-08-04 18:16 · #B69647

yup!
Yeah, takes time, but its gd to do (A silly game, but a gd challenge). Id love to see it if you do do it!
Registering is gd Very Happy
_________________
[![](http://img.photobucket.com/albums/v214/night-elf/Animation1.gif)](http://www.jellyphant.myfreebb.com)
![](http://img.photobucket.com/albums/v207/funeral6/fsban2.gif)

### Gnarf · 2004-08-04 19:30 · #B69715

Actually it doesnt take a lot of work...a lot of pixelizing...yes..
What you can do is draw or pixelize every pokemon...
Then if you create your own menu you can make your party hold up to 3 pokemon at once. Everytime you get into a battle (after you create your own custom battle system) you fight a pokemon and if you have pokeballs you can catch it...if you want it to check if you have pokeballs use

**Code:**

```
#itemcount("PokeBall", pokeball!)

#if(pokeball!<1)

*this means if you have less than one pokeball (zero) you cant use it and

*this comes up...

{

#mwin("You dont have any PokeBalls")

#wait()

#mwincls()

}

#if(pokeball!>0)

*this means if you have more than zero pokeballs you can use a pokeball

*to catch the pokemon

{

#mwin("You throw the pokeball")

#wait()

#mwincls()

*Now if you want it to be random when you catch a pokemon do the

*following

#random(100,pokecatch!)

#if(pokecatch!<50)

*this means if the random number is less than 50 between 1-100

#mwin("You failed to catch it")

#wait()

#mwincls()

}

#if(pokecatch!>=50)

*this means if the random nuber is greater than or equal to 50

{

#Addplayer("Pikachu.tem")

#mwin("you caught the pokemon!")

#wait()

#mwincls()

#end()

*this should end the battle with the poekmon on your team

}
```

I think I screwed up somewhere in there but correct me if i am wrong.
Hope it helps.
_________________
-Gnarf-
ED 2oo4
[![](http://www.posergallery.com/wip/20040811-154415.jpg)](http://www.geocities.com/midget4d2/home.html)
[Tales Of A Cleric *UPDATE*](http://www.toolkitzone.com/games.php?game=394)
[![](http://www.posergallery.com/wip/20040821-22823.gif)](http://free.hostdepartment.com/t/tk_cafe/)
![](http://www.posergallery.com/wip/20040823-6916.gif)
Everyone wants some of my gnarf, go ahead, try some...yum.

### Ross L. · 2004-08-04 19:34 · #B69717

You forgot what to do when you are already carrying 3 PokeMon. The new PokeMon gets sent to Bill's PC. It's sad how I haven't played this game in about 2-3 years and I remember everything still.
_________________
ロス レランド Ross Leland
-------------------------------------------------
Macromedia Flash artist
Current project:
Mortalis
Cartoons I am making:
TK Net Warriors
Beta: Legend of the Lost Legend
--------------------------------------------------
[![](http://img48.exs.cx/img48/8619/kokocompanybanner.png)](http://www.freewebs.com/kokocompany/)

### Gnarf · 2004-08-04 19:37 · #B69718

**Ross L. wrote:**

> You forgot what to do when you are already carrying 3 PokeMon. The new PokeMon gets sent to Bill's PC. It's sad how I haven't played this game in about 2-3 years and I remember everything still.
>

Yea but I mean I did this in about 8 minutes so I also skipped some things. My Pokemon game got stolen when I forgot in the car about 3-4 years ago...ever since that I just seem to make fun of poekmon lovers...
Oh and just use the reserved variables for the players handle to check if you have 3 player on your team...I would type it up but I dont feel like coding anymore so go to the RPG Code Introduction under Help and check reserved variables.
_________________
-Gnarf-
ED 2oo4
[![](http://www.posergallery.com/wip/20040811-154415.jpg)](http://www.geocities.com/midget4d2/home.html)
[Tales Of A Cleric *UPDATE*](http://www.toolkitzone.com/games.php?game=394)
[![](http://www.posergallery.com/wip/20040821-22823.gif)](http://free.hostdepartment.com/t/tk_cafe/)
![](http://www.posergallery.com/wip/20040823-6916.gif)
Everyone wants some of my gnarf, go ahead, try some...yum.

### seveneternal · 2004-08-04 19:42 · #B69724

It's possible. But would take lots of work drawing everything.
*dies*

### Gnarf · 2004-08-04 19:46 · #B69726

**seveneternal wrote:**

> It's possible. But would take lots of work drawing everything.
> *dies*
>

Not if you draw quick and crappy pics then each pic of (how many pokemon? 1000?) all the poekmon would be shortened to a couple of days.
_________________
-Gnarf-
ED 2oo4
[![](http://www.posergallery.com/wip/20040811-154415.jpg)](http://www.geocities.com/midget4d2/home.html)
[Tales Of A Cleric *UPDATE*](http://www.toolkitzone.com/games.php?game=394)
[![](http://www.posergallery.com/wip/20040821-22823.gif)](http://free.hostdepartment.com/t/tk_cafe/)
![](http://www.posergallery.com/wip/20040823-6916.gif)
Everyone wants some of my gnarf, go ahead, try some...yum.

### Night_Elf · 2004-08-04 19:51 · #B69730

But if ur wanting gd pics (which u wld b) then it wld take ages...150 pokemon, added to the tiles ud normally make - thats a lot of work. (And thats only if you use the original 150! There must be 450 or sumfink like that by now, ive lost track)
_________________
[![](http://img.photobucket.com/albums/v214/night-elf/Animation1.gif)](http://www.jellyphant.myfreebb.com)
![](http://img.photobucket.com/albums/v207/funeral6/fsban2.gif)

### seveneternal · 2004-08-04 19:52 · #B69732

**Gnarf wrote:**

>
> **seveneternal wrote:**
>
> > It's possible. But would take lots of work drawing everything.
> > *dies*
> >
>
> Not if you draw quick and crappy pics then each pic of (how many pokemon? 1000?) all the poekmon would be shortened to a couple of days.
>

Maybe...
But I can never live with imperfect drawings being used in a game.
A picture takes about 3 hours.

### Night_Elf · 2004-08-04 19:54 · #B69735

**seveneternal wrote:**

> A picture takes about 3 hours.
>

Aggreed, your pics must be gd. Crap pics makes for a crap game...however, given my limited artistic abilities it takes me substancially longer than 3 hours to do a brilliant pic, but there we go.
_________________
[![](http://img.photobucket.com/albums/v214/night-elf/Animation1.gif)](http://www.jellyphant.myfreebb.com)
![](http://img.photobucket.com/albums/v207/funeral6/fsban2.gif)

### Gnarf · 2004-08-04 19:57 · #B69738

**seveneternal wrote:**

>
> **Gnarf wrote:**
>
> >
> > **seveneternal wrote:**
> >
> > > It's possible. But would take lots of work drawing everything.
> > > *dies*
> > >
> >
> > Not if you draw quick and crappy pics then each pic of (how many pokemon? 1000?) all the poekmon would be shortened to a couple of days.
> >
>
> Maybe...
> But I can never live with imperfect drawings being used in a game.
> A picture takes about 3 hours.
>

Yea me too. My imperfect drawings get thrown away by me even after my bro tells me its good...
But you can search google for Pokemon Sprites and rip them into tiles.
_________________
-Gnarf-
ED 2oo4
[![](http://www.posergallery.com/wip/20040811-154415.jpg)](http://www.geocities.com/midget4d2/home.html)
[Tales Of A Cleric *UPDATE*](http://www.toolkitzone.com/games.php?game=394)
[![](http://www.posergallery.com/wip/20040821-22823.gif)](http://free.hostdepartment.com/t/tk_cafe/)
![](http://www.posergallery.com/wip/20040823-6916.gif)
Everyone wants some of my gnarf, go ahead, try some...yum.

### Night_Elf · 2004-08-04 20:01 · #B69741

yeah that works - its a damn shame though when u cant find sprites of ALL of the pokemon...
_________________
[![](http://img.photobucket.com/albums/v214/night-elf/Animation1.gif)](http://www.jellyphant.myfreebb.com)
![](http://img.photobucket.com/albums/v207/funeral6/fsban2.gif)

### Shadow Kitsune Kirby · 2004-08-05 03:30 · #B69941

Oo Wow. So much posting. XD I said "Pokemon style," it's not going to be Pokemon... But it's going to have the same concept and such. =P
_________________
![](http://img.photobucket.com/albums/v121/ShadowKitsuneKirby/im_hungry.png)

> [!missing] gap:16-30 · http://toolkitzone.com/forums/viewtopic.php?t=6704&start=15 · never-captured
> Page 2 of 4 was not recovered.

> [!missing] gap:31-45 · http://toolkitzone.com/forums/viewtopic.php?t=6704&start=30 · never-captured
> Page 3 of 4 was not recovered.

### Dont_Think_So · 2004-08-10 05:02 · #B72546

You kidding me? R# has been programmed for nothing but evil. After all, since his "I hate PHP" escapade, which is even hidden in his name (though he won't admit to it), he has been taking his revenge on the community ever since the switch to these PHP-based forums.
Just thought I'd clear that up (if you don't get it then you weren't browsing the OT forums a year or so back, and should consider yourself lucky Razz).
_________________
"I am all but nothing." -Dont_Think_So
"I have succeded in all but one thing - failure" -Dont_Think_So
Obey Dont_Think_So! Obey! If you can read this, then you have internet explorer. Get Firefox now!

### KasiTL · 2004-08-10 15:13 · #B72676

**Quote:**

> and I think it's KasiTal
>

Where'd the second "a" come from?
Actually, it was originally Kasi T. L., but since most signup things don't allow spaces and periods, I just dropped them. I use them in hand drawn signatures though.
_________________
If I'm came off as harsh or offensive, I'm sorry. Sometimes I have trouble conveying my tone. Chanses are I'm just being playfull.
[![](http://images.neopets.com/pets/80by80/zafara_darigan_happy.gif)](http://www.neopets.com/refer.phtml?username=kasitl) ... and doesn't it kick ass?

### Shadow Kitsune Kirby · 2004-08-10 17:39 · #B72746

Thanks for offering programming help guys. I'm probably gonna need it. Oo XD I don't know any programming at all, but I'm willing to learn.
_________________
![](http://img.photobucket.com/albums/v121/ShadowKitsuneKirby/im_hungry.png)

### Night_Elf · 2004-08-10 17:41 · #B72748

U dont know any? So ur new to this? Kool. Id love to help, if you havent already got a million helpers! I love to help coding...
_________________
[![](http://img.photobucket.com/albums/v214/night-elf/Animation1.gif)](http://www.jellyphant.myfreebb.com)
![](http://img.photobucket.com/albums/v207/funeral6/fsban2.gif)

### fireemblempridex · 2004-08-10 20:29 · #B72861

**gcn_zelda wrote:**

> Haha. I remember when everybody thought Pearljammin was a girl, or something like that. That was effin' hilarious.
> Everybody was pissed that "she" was pretending to be one.
>

That was the first post I ever saw. Kinda scary for people new to forums. Wink
EDIT- Well, the confession was the first post.
_________________

**Gnarf wrote:**

> Most anime does and man would it be great to be the main character of FLCL...and if life was really like that...and you had a hot pink haired chick picking on you...*cough*withaniceass*cough*...yea...
> *slowly steps back into dark corner where lights flicker and mist comes out of vents...*
>

Being wierd for 405,204,209 years...

### Night_Elf · 2004-08-11 13:00 · #B73161

lol. Yeah, but thankfully im not a new user Very Happy
But it wld b wierd for new users Confused
_________________
[![](http://img.photobucket.com/albums/v214/night-elf/Animation1.gif)](http://www.jellyphant.myfreebb.com)
![](http://img.photobucket.com/albums/v207/funeral6/fsban2.gif)
