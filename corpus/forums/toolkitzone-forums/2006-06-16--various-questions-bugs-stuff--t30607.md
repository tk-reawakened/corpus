---
kind: forum-thread
id: "toolkitzone-forums/30607"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "Toolkit Discussion"
skin: "phpbb2"
thread_id: "30607"
title: "various questions/bugs/stuff"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=30607"
written: "2006-06-16T15:01:00"
last_post: "2006-06-20T20:14:00"
date_confidence: "exact"
captured: ["20060622084840"]
author: "spoopryme"
repliers: ["phantom_x1986", "Xavier", "Colin"]
authors: ["spoopryme", "phantom_x1986", "Xavier", "Colin"]
posts_present: 13
pages_present: [1]
pages_total: 1
posts_per_page: 15
complete: true
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_30607", captured: "20060622084840", sha256: "856fd776b954c05371da273390487c66dd2ed985237593706017f44a2ae2f0d7", wayback_url: "https://web.archive.org/web/20060622084840/http://www.toolkitzone.com/forums/viewtopic.php?t=30607"}
links:
  - {url: "http://tk3.toolkitzone.com/help/?page=19#animation", status: "captured", local: "wayback/toolkitzone.com/tk3.toolkitzone.com/help__page_19"}
  - {url: "http://tk3.toolkitzone.com/source/?mp=/vb/tk3Fight/modules/modBattleSystem.bas&fv&dt=1139143788", status: "never-captured", local: null}
---

# various questions/bugs/stuff

### spoopryme · 2006-06-16 15:01 · #B328151

some bugs here:
1) made an animation consisting of alternating frames of white and green... like:
frame 1 green
frame 2 white
etc...
in total 10 frames alternating. if the background transparency color is set to alternate with the frames, the animation wont play at all.
2) i use the following as the program for a special move:
targetlocation (x!, y!)
layerput (x!, y!, 1, "poop.anm")
and the "poop.anm" doesnt show. nothing shows unless i put an animation in the animation box of the special move.
3) i click on file, then new board, then board settings, then background. then i click select color, then i close the toolkit. the color choices box stays open after the toolkit closes down.
feature requests here...
maybe a button, under the 'del' and 'ins' buttons in the animation editor, that would allow one to simply insert a blank frame.
in the animation editor, how about a way to input a number of tiles rather than pixels in the custom size box?
maybe some little buttons that we could click to expand the frame by 32 pixels in either direction?

### phantom_x1986 · 2006-06-16 15:26 · #B328158

When you choose "Select Tile", just select "Tile Animation (*.tan)" from the "Files of type" drop-down box. Then choose the animated tile you want to add. Smile

### spoopryme · 2006-06-16 15:39 · #B328161

heh that was too easy wasnt it?

### phantom_x1986 · 2006-06-16 16:49 · #B328182

**spoopryme wrote:**

> heh that was too easy wasnt it?
>

Yes. Razz

**spoopryme wrote:**

> _________________
> HEY!! why didnt anyone tell me about the tile bitmap feature?? ive been whining and complaining that the tk3 needed the old tk2 way of making enemy graphics, and there it was all this time! sheesh!
>

We thought you knew. It's in all the tutorials. Razz

### spoopryme · 2006-06-16 16:53 · #B328184

in the tutorials? sheesh! you should know after reading many posts from this forum that nobody ever uses the tutorials!
=P

### Xavier · 2006-06-16 16:53 · #B328185

Listen spoopryme, creating six topics in the space of an hour or two isn't very clever. If you already have a topic at the top of the forum, edit it or reply to it to add whatever else you have come across recently. You're just spamming the forum with topics a line or two long within minutes of eachother, it's silly. I deleted your excess topics and put them all together in this one.

### spoopryme · 2006-06-16 16:56 · #B328187

i apologize for that, and will not do anything similar again.

### Colin · 2006-06-16 21:54 · #B328281

Number two is obviously not a bug. You can't set an animation as though it were a tile. It's not a tile, so you have to use [animation()](http://tk3.toolkitzone.com/help/?page=19#animation) and friends.

### spoopryme · 2006-06-17 17:00 · #B328446

oops! my bad! however i think i found another bug....
using this:
targetlocation (x!, y!)
animation("missle_shot_player_001.anm", x!, y!)
animation("explosion001.anm", x!, y!)
as the rpg code prg for the special move, when the move is used the animations are played, but rather than being on the target are played in the upper left corner of the screen...

### Colin · 2006-06-17 17:15 · #B328453

targetLocation() doesn't work very well in battles in tk3 because there is no way for the plugin to communicate the location of each player. You can figure out where they are yourself (it's quite simple!), though. It may also be fixed for 3.0.7.

### spoopryme · 2006-06-18 17:14 · #B328671

since we are on the subject of enemy graphics placement....
when the graphic gets placed on the screen, wich part of the graphic is placed at the x,y coords?

### Colin · 2006-06-18 18:12 · #B328679

I don't remember. You could find out by experimentation or you could take a look at the appropriate functions in the battle system ( [modBattleSystem.bas](http://tk3.toolkitzone.com/source/?mp=/vb/tk3Fight/modules/modBattleSystem.bas&fv&dt=1139143788)).

### spoopryme · 2006-06-20 20:14 · #B329216

so i am not having much luck at all with the whole trying to place an enemy on the screen where i want thing. i can place the graphics and the attack animations just fine now, but putting the graphic in the middle of the screen is not the same as telling the toolkit that the graphic there is the enemy... will i need to code a custom battle system to be able to get this to work? or is there some way to tell the current battle system where to place the enemy using rpg code?
------woah!------
scratch what i just said there. i was getting ready to be all upset and stuff when i stumbled onto the "use built in battle system?" thing. joy! i really was not enjoying the idea of having to make a plug-in...
