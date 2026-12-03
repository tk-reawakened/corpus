---
kind: forum-thread
id: "toolkitzone-forums/23554"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "P90\\'s Coding forum Tuts&source"
skin: "phpbb2"
thread_id: "23554"
title: "FF tactics battle system"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=23554"
written: "2005-09-16T04:48:00"
last_post: "2005-10-21T20:43:00"
date_confidence: "exact"
captured: ["20060111104658", "20060111131131", "20060111150713"]
author: "eclipze"
repliers: ["p90m16mp5a4", "UltimaWizard", "I_Cant_Believe_Its_Me", "DarkMoon", "X", "Tao-Kun", "Dredogol", "CG-I"]
authors: ["eclipze", "p90m16mp5a4", "UltimaWizard", "I_Cant_Believe_Its_Me", "DarkMoon", "X", "Tao-Kun", "Dredogol", "CG-I"]
posts_present: 22
pages_present: [1, 2]
pages_total: 2
posts_per_page: 15
complete: true
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__p_262020_amp_3Bsid_f2c01a272b36fe85bb1c4aa1247f23ae", captured: "20060111131131", sha256: "e6e3e44dc30d9f4b65d7e0d78e8d3ce130c934a053456e09593cee3fcfcbbc30", wayback_url: "https://web.archive.org/web/20060111131131/http://www.toolkitzone.com/forums/viewtopic.php?p=262020&amp%3Bsid=f2c01a272b36fe85bb1c4aa1247f23ae"}
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_23554_amp_3Bsid_f2c01a272b36fe85bb1c4aa1247f23ae", captured: "20060111104658", sha256: "05f1616cf27c42a58e9228ca33dc60cb5a0441d346e24ec4e5b91726f5a97139", wayback_url: "https://web.archive.org/web/20060111104658/http://www.toolkitzone.com/forums/viewtopic.php?t=23554&amp%3Bsid=f2c01a272b36fe85bb1c4aa1247f23ae"}
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_23554_amp_3Bstart_0_amp_3Bsid_f2c01a272b36fe85bb1c4aa1247f23ae", captured: "20060111150713", sha256: "f3f5f93e37ff5caea996445b0f6658182b23a4e471554d54cb5b78bc4ef26d78", wayback_url: "https://web.archive.org/web/20060111150713/http://www.toolkitzone.com/forums/viewtopic.php?t=23554&amp%3Bstart=0&amp%3Bsid=f2c01a272b36fe85bb1c4aa1247f23ae"}
links: []
---

# FF tactics battle system

### eclipze · 2005-09-16 04:48 · #B257670

i need help with making a FF tactics battle system, i need help to start off the code?? and the AI movements plz help

### p90m16mp5a4 · 2005-09-16 05:38 · #B257677

Starting the code is easy, ou design the system. Thats how you start. Here, this is from an earlier post by my from another thread:
It is very possible. Gather your thoughts, and start over. Focus on the fight mechanics much later, as they are the easiest to do. First, you need to set up a board, with a set number of tiles, dont worry with defining the tile now. Next, you need to establish a turn system, basically when you do a command it goes to the next persons turn. Once you have planned a turn system, you need to implement it. Make your characters, put them on the screen. Your turn system should pretty much be a menu. You should probably complete the menu first, even though at this point you could type up an "ATTACK NOW" method with health, defense stats and be set to fight. The menu will be anything you want, a general idea I have would be items, status, move, attack. After all that, you now have a working battle system. It's time to add those nice animations. You asked for a fight animation, so that is what I will explain. In your turn system, when you hit "FIGHT" then select wich char to hit, you can easily run a movie, or a custom cutscene with RPGcode. ( pushitem or animation )
See? I just planned out a battle system, and I didn't have to know any commands to do so. Planning a battle system program, does however.
I would not reccommend using Loops to control your system to start out, branch from one program to the next ( not branch command )
You can have things going on in the background, while keeping your system up on the foreground. It may be just a little bit harder, but getting lost inside your own loops is worse. Lemme know if I forgot anything in this little plan here. Chin up, all of this is do-able in rpgcode. Just dont expect it to look like Advance Wars: Dual Strike ( wich is what I'm addicted to currently ) I might actually clone Advance Wars in the near future, witht he Toolkit. I dunno how I'm ganan fade and zoom the screen at the same time though. I dont think the built in commands will run both at the same time. ( the screen fades and zooms right before it cuts to that nice battle scene )
You do sound relatively new, if you dont understand any of this, then you aren't ready to make it.

### eclipze · 2005-09-16 06:05 · #B257685

thankz, i need help with the movement system

### UltimaWizard · 2005-09-16 16:59 · #B257773

That's a little easier...unless you want the BS to be a FF Tactics clone. Me being lazy as I am, I'd make it so when you select the character's MOVE option, you just guide them to their spot, terminate your move with [Enter] (Which allows you to make the daring 1-square move, if you must or so desire), but the actual tracking of where obstacles are would just take a bit longer with more debugging...you'd have to have the char be able to 'read' the Map's obstacle mapping so it'd know what to avoid.

### p90m16mp5a4 · 2005-09-16 18:20 · #B257799

You aren't ready to code it then. I clearly stated what a "Turn system was". Sorry, you need to abstract and start thinking of ways to do the movement. Movement should be an option in the turn system. Cmon now, if you really cant figure it out then.. No, you can, try harder.. then ask again ok ?

### eclipze · 2005-09-17 01:38 · #B257923

can someone tell me how to make a little menu that has
"move"
"attack"
"items"
"end turn"
im not quite sure how to make it

### I_Cant_Believe_Its_Me · 2005-09-17 02:00 · #B257932

its official, P90 is becoming the code king.
If this becomes successful, im gonna credit you in all my games, even the ones I didnt use your coding for Razz Razz Razz

### DarkMoon · 2005-09-17 02:47 · #B257936

**I_Cant_Believe_Its_Me wrote:**

> its official, P90 is becoming the code king.
> If this becomes successful, im gonna credit you in all my games, even the ones I didnt use your coding for Razz Razz Razz
>

Hey, that sounds like a plan. Then again, perhaps P90 is simply starting a cult and we're all members without knowing. Confused

### eclipze · 2005-09-21 04:32 · #B259031

well does anyone have an advanced wars battle system code i can use???

### X · 2005-09-26 12:48 · #B260305

My CBS is similar to yours, but it´s far from finished still. I can give you what I have coded so far, but it`s not much. Anyways, I suggest you read the tutorials in the Resources section, they will help a lot with your turn system. By the way, how far have you gotten with your CBS?

### p90m16mp5a4 · 2005-09-26 21:55 · #B260412

LOL
I just started a forum to help people with their coding problems :) it's not like I've finished anything yet :(

### X · 2005-09-28 11:25 · #B260806

Actually, I was asking eclipze about his CBS...
Anyways, I forgot to tell, that for the movement part he may want to read the Zelda CBS programs in the resources section, they helped me a lot, because my previous movement system was crappy (basically, you clicked with the mouse where you wanted the unit to move, and it moved, but always missed for a couple of tiles).

### Tao-Kun · 2005-09-28 16:43 · #B260874

I wish people will begin posting images of the battle system they wish to use, and information about the battle system. In my opinion, most turn based battle systems are easy to reproduce, but if you request a battle system thats in a game I, or anyone else, haven't played, then its diffcult to determain weither its possible to create it or not.

### p90m16mp5a4 · 2005-09-28 19:30 · #B260914

FFTA would take a nice little while to design and program. Only, it would suck because FFTA is awsome due to original artwork, A+ music, great sound effects, and the Final Fantasy liscense Smile

### eclipze · 2005-09-29 02:30 · #B261059

lol i havnt started it yet coz i dont no were to begin

### X · 2005-09-29 18:33 · #B261167

Err, actually "where to start" was covered in the first reply to this topic...

### eclipze · 2005-10-02 10:41 · #B261764

yeah i no that, but i dont understand it properly-

### X · 2005-10-03 11:45 · #B262020

I suggest (again) that you read the tutorials in the resource section, they will help you making first a normal CBS. Once you learn that (how the turn system works, how to add enemies, etc.), the only thing missing is add the stuff relationed to the board (like movement grids, aiming, etc.). For movement system, check the Zelda CBS programs in the resources section, you will only need to use a few lines from the first paragraphs. As for aiming (the range of spells, weapons, etc.), I still haven`t coded it in my CBS, so I can`t really help you much there. If you want, I can give you what I have coded so far, it is not finished yet but it may help you. You (or anyone else) will have to tell me how to send you the program, because I have no idea of how to do it.
Actually, I was planing on uploading my CBS somewhere in this site once it was finished (if it is possible) so that anyone can use it, but again, I have no idea of how to do that either.

### Dredogol · 2005-10-20 03:38 · #B265670

I'm guessing he's lost in which part of the battle system to start off with.
Since you're doing a FFTA battle system...you have something to go by, so the idea are in front of you. Go and play the game again, and look for the following:
MENU:
1) What options are they, and what are the sub-menu options
2) If I select those options, what kind of graphics show up
3) How does it let me interact with the screen.
FIGHT:
1) What kind of movements does it let me make
2) What kind of weapons/spells are there
3) How does it let me aim
4) What battle grahpics are there
5) How does My and Enemy stats change
GRAPHICS:
1) Is the background solid tiles...or animated tiles
2) Are my characters animated or non-moving sprites
3) Are there any "layered" grahpics (i.e. characters behind trees)
There are more major categories, but those are the basics.
If I were you, I'd DRAW what the screen looks like on paper. Once you've done that, you have to have your Background and Characters in the back, and let the menu graphics appear on those of those graphics.
This part will be complicated to do, but you must keep this in the back of your mind.
I personally think the MENU part is the easiest. Maybe import a BMP file as a background to work with (any pic) and draw rectangles or smaller Pic files that look like menu boxes in the way you want them to look.
For the battle menu, you need a hud that'll display something...A hud that is always the same and shows stats. That's the first Menu graphic you have to make. If there's HP and stuff, you'll have to change those values at that part of the screen whenever it needs changing.
If it's time for your turn, you'll need to show a pop-up window that'll give you options. Be able to move a cursor graphic when you move your arrow keys. If you press enter, another sub-menu pops up again. Once you've selected the final option, those menus will close and disapear from the screen returning to the screen before those menus began to pop up.
Basically, you have to think of those individual actions. If my time comes, what graphics show when I DO something. Once i'm done, what graphics go AWAY, and what screen do I return to. Keeping these grahipcs in mind, you must preserve that Graphic so you may return to it. Because drawing on top of those graphics will make them disapear, so you'll need an old copy of the graphic somewhere in my program.
Learn how to use CANVAS. Once you've drawn something on it and wana show the final result...do it. Otherwise, you'll see every little step the computer makes before you get to the final graphic result, which would look silly or odd.
Well, that's a lot, but you MUST read the HELP files and try to understand WHAT each RPG code does. Once you've learned how they work, you can begin to program. We can't help you to program and expect you to understand what's going on until you understand What the code lines mean, and being able to think in Logical ORDER. Everything the computer does is one step at a time.
Exercise, think of how you would program a robot to walk from your front door to your room. (How many steps forwar, left, right...if it sees stairs, should it slow down...keep walking, or go Up/down the stairs...etc) Same idea in how a computer works. You need to provide every stop of the way. Seems annoying...but the final result = your own work. Something to be proud of...and you can always make it better in the future.

### CG-I · 2005-10-20 10:09 · #B265701

That's like the most helpful post I've seen...ever. Very Happy
Hats off to you.

### Dredogol · 2005-10-21 20:20 · #B265899

thanks =)
Just keep things in basic prespective and explain as if you had no clue what you were working on...or something like that.

### I_Cant_Believe_Its_Me · 2005-10-21 20:43 · #B265904

**Dredogol wrote:**

> I'm guessing he's lost in which part of the battle system to start off with.
> Since you're doing a FFTA battle system...you have something to go by, so the idea are in front of you. Go and play the game again, and look for the following:
> MENU:
> 1) What options are they, and what are the sub-menu options
> 2) If I select those options, what kind of graphics show up
> 3) How does it let me interact with the screen.
> FIGHT:
> 1) What kind of movements does it let me make
> 2) What kind of weapons/spells are there
> 3) How does it let me aim
> 4) What battle grahpics are there
> 5) How does My and Enemy stats change
> GRAPHICS:
> 1) Is the background solid tiles...or animated tiles
> 2) Are my characters animated or non-moving sprites
> 3) Are there any "layered" grahpics (i.e. characters behind trees)
> There are more major categories, but those are the basics.
> If I were you, I'd DRAW what the screen looks like on paper. Once you've done that, you have to have your Background and Characters in the back, and let the menu graphics appear on those of those graphics.
> This part will be complicated to do, but you must keep this in the back of your mind.
> I personally think the MENU part is the easiest. Maybe import a BMP file as a background to work with (any pic) and draw rectangles or smaller Pic files that look like menu boxes in the way you want them to look.
> For the battle menu, you need a hud that'll display something...A hud that is always the same and shows stats. That's the first Menu graphic you have to make. If there's HP and stuff, you'll have to change those values at that part of the screen whenever it needs changing.
> If it's time for your turn, you'll need to show a pop-up window that'll give you options. Be able to move a cursor graphic when you move your arrow keys. If you press enter, another sub-menu pops up again. Once you've selected the final option, those menus will close and disapear from the screen returning to the screen before those menus began to pop up.
> Basically, you have to think of those individual actions. If my time comes, what graphics show when I DO something. Once i'm done, what graphics go AWAY, and what screen do I return to. Keeping these grahipcs in mind, you must preserve that Graphic so you may return to it. Because drawing on top of those graphics will make them disapear, so you'll need an old copy of the graphic somewhere in my program.
> Learn how to use CANVAS. Once you've drawn something on it and wana show the final result...do it. Otherwise, you'll see every little step the computer makes before you get to the final graphic result, which would look silly or odd.
> Well, that's a lot, but you MUST read the HELP files and try to understand WHAT each RPG code does. Once you've learned how they work, you can begin to program. We can't help you to program and expect you to understand what's going on until you understand What the code lines mean, and being able to think in Logical ORDER. Everything the computer does is one step at a time.
> Exercise, think of how you would program a robot to walk from your front door to your room. (How many steps forwar, left, right...if it sees stairs, should it slow down...keep walking, or go Up/down the stairs...etc) Same idea in how a computer works. You need to provide every stop of the way. Seems annoying...but the final result = your own work. Something to be proud of...and you can always make it better in the future.
>

Ah man, your awsome. I always get confused where to start when i'm making a bs.
