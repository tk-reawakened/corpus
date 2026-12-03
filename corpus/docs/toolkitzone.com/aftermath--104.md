---
kind: doc
id: "toolkitzone.com/104"
site: "toolkitzone.com"
title: "Aftermath"
original_url: "http://toolkitzone.com/library.php?mode=read&doc=104"
written: "2007-01-25"
date_confidence: "day"
updated: "2007-01-25"
captured: ["20051228115808", "20070309061735", "20070318002913", "20070318002913"]
author: "Colin"
repliers: ["Slasher", "zyrshnikashnu", "taco", "Talyn", "Asimir", "spitfire"]
authors: ["Colin", "Slasher", "zyrshnikashnu", "taco", "Talyn", "Asimir", "spitfire"]
comments_present: 7
f_author: "Colin"
converter_version: "2"
source_captures:
  - {path: "wayback/toolkitzone.com/library.php__mode_read_amp_3Bdoc_104", captured: "20051228115808", sha256: "54190cd201bf54ab1553d4a4ab2282da3dcf8eeaacd66eaa528260d955e60f8b", wayback_url: "https://web.archive.org/web/20051228115808/http://toolkitzone.com/library.php?mode=read&amp%3Bdoc=104"}
  - {path: "wayback/toolkitzone.com/library.php__doc_104_highlight_", captured: "20070309061735", sha256: "38c938e5fe40d15cdb4578c58cd19f2039d7cffbfad6948c4200ab2a49f2c1c3", wayback_url: "https://web.archive.org/web/20070309061735/http://www.toolkitzone.com:80/library.php?doc=104&highlight"}
  - {path: "wayback/toolkitzone.com/library.php__mode_read_doc_104", captured: "20070318002913", sha256: "5866a342db7edf51e7ecc0652f60903a9c51382f0b9ea129e69847527c4c0697", wayback_url: "https://web.archive.org/web/20070318002913/http://www.toolkitzone.com/library.php?mode=read&doc=104"}
  - {path: "wayback/toolkitzone.com/library.php__mode_read_doc_104-4849dd", captured: "20070318002913", sha256: "5866a342db7edf51e7ecc0652f60903a9c51382f0b9ea129e69847527c4c0697", wayback_url: "https://web.archive.org/web/20070318002913/http://toolkitzone.com/library.php?mode=read&doc=104"}
---

# Aftermath

**TK3 Amelioration VI ? Aftermath**
Prelude
After months of anticipation, the RPGToolkit, Version 3.05 has been released. While initial impressions vary, most people seem to agree it is better than its predecessor. Others, however, are experiencing difficult starting the editor ? much less enjoying all it has to offer. Others find messy graphical glitches; certainly not something to be expected after so long a wait. These claims aside, I believe 3.05 to be thoroughly more stable than 3.04.
All of these issues?besides the editor not functioning?are not bugs at all. ?How can that be?? you ask. Well, that?s will this article will cover ? exactly how you can have the most successful and overall enjoyable experience with the newly released version. I?ll also suggest some possibilities for said editor bug and hopefully we can fix it. Bugs and non-bugs aside, please accept my apology ? things should function exactly as they did in previous versions. Hopefully, you can forgive us (the developers), and are able to get 3.05 functioning.
?The Installer Doesn?t Work!?
You?ve just downloaded 3.05 and opened its new installer. After you click through the first pages, you get to the actual installation. To your horror, the progress bar stops! A generic error message pops up and the installer closes! This must be a one time thing, right? So you run the installer again and it stops in *exactly the same position*. The installer just doesn?t work.
There a number of possible reasons why this problem is occurring ? all are curable. First and foremost, I highly recommend that you **close all running programs** ? even consider restarting and then **closing all running programs**. This by itself may fix your installation problems. If not, take note of where the installer is stopping. Is it a *.ocx or *.dll file? If so, could any background processes (possibly the programs stacked in the system tray left of your clock) be using this file? To be sure, you might close *all* running processes [via the *Task Manager* (press ctrl + alt + del)] with the exception of *explorer.exe*, *systray.exe* and, if on *Windows XP*, other programs marked as belonging to the system (except *dllhost.exe* ? definitely close that).
If it *still* doesn?t work, you might try closing *explorer.exe* (your task bar and associated things will disappear, but they?ll come back after restarting) as it sometimes references things it shouldn?t. Also makes sure that you?re not attempting to install into the directory where the installer itself lies. If, after all this, you find it impossible to install?but this shouldn?t happen?, please download [WinACE](http://www.winace.com/), or a program with similar functionality, and use it to extract the files from the setup program. If you use the latter method, run the *regocx.bat* file located where you extracted the files. Good luck!
?My Sprites Move Too Quickly (But Smoothly)!?
So you?ve shown the installer who?s boss and have decided it might be a good idea to give your 3.04 developed game a test play ? just to make sure no new bugs have been introduced. But what?s this ? everything is moving considerably faster than you remembered it. It?s not clucky, laggy, or otherwise bad, just? fast. You conclude this must be a bug.
As you may have read, the movement system was rewritten for 3.05. Every item and character *must* now be given their own fine-tuned speed via the item and character editors or the RPGCode functions itemSpeed() and playerSpeed(), respectively. However, gameSpeed() is not obsolete, its use has simply changed. The game speed now serves as an ?offset? for sprite speeds ? possibly for use on a menu. Negative values *decrease* the speed, making sprites move slower, while positive values have the opposite effect.
As a result, you?ll need to set the game speed to its midpoint (0) in order to observe and experiment with the ?true? speeds of sprites. In many cases, just returning the game speed to the midpoint will cause the sprites to move at their original speed.
?I?ve Seen Less Lag Playing a MMORPG on Modem!?
Finally your sprites are moving at their original speeds ? or they should be. Even after reading the above, your sprites still ?lag?. They?re not responsive, they zoom around, and they?re just moving pretty poorly. Attempts to change speeds, resolution, color depth ? it?s all in vein ? they just move so *awfully*.
There is both good and bad news. The bad news being that this actually *is* a bug. The good news, however, is that there is a workaround so you can forget that this bug exists and get on with your game making. The speed at which everything happens is based around how many frames can be rendered in one second ? frames per second (FPS). If the FPS were to be incorrectly calculated, everything would happen at the wrong speed.
The formulas used to calculate the FPS were fine tuned while we had the FPS in the title bar ? constantly changing the title bar using an unimaginably small amount of time. Milliseconds add up, however, and as a result these formulas don?t work when the FPS is not being shown in the title bar. To resolve this problem, simply turn on the FPS in the title bar in the *Main File Editor* under the *Graphics* tab. My apologizes for any inconvenience this causes you.
?Some (or All) of My Sprites Aren?t Transparent!?
Now all your sprites are *finally* moving at a reasonable, responsive speed. There?s only one problem ? they have big white boxes behind them! They aren?t transparent! There can only be one logical explanation ? it must be a bug!
The previous release, version 3.04, had a bug where it made the both the transparent color *and* white transparent. Many people were already using white as their transparent color neglected to set the actual color ? and it worked *because of the bug*. Fortunately for some, and unfortunately for others, this bug was fixed. As a result, people who did not set their transparent colors will need to now.
?The Editor Doesn?t Even Open!?
Well, you?ve successfully installed version 3.05, you go to open up the editor and are surprised to find you see *nothing*. If you?re lucky, maybe you see a tip or two, but then it?s all gone. You just can?t get to the editor ? it consists of *nothing*.
At present, a solution to this bug is not known ? I am terribly sorry to those who cannot use the editor because of this. In order to enable us to post this bug, please tell us information about your system. Which version of *Windows* are you running? If you?re XP, are your styles enabled? Which resolution do you use? Color depth? With your help, we may well be able to fix this bug.
Wake
The situations detailed herein not withstanding, 3.05 seems to have been an incredibly successful release. The stability of many things have increased tenfold ? if not more! RPGCode, now object oriented, has become more than trustworthy but radiantly stable. The RPGToolkit has, once again, become fit for making games.
Game Creation | -- Audio | -- Design | -- Graphics | -- | -- 3D | -- | -- Boards | -- | -- Sprites | -- | -- Other | -- RPG Code | -- | -- Canvases | -- | -- Classes | -- | -- Custom Systems | -- | -- Tips & Tricks | -- | -- Functions | -- | -- Other | -- Writing RPG Toolkit | -- News | -- Tutorials Community | -- News | -- Games | -- Contests | -- Interviews | -- Comment | -- Other
All Categories Game Creation | -- Audio | -- Design | -- Graphics | -- | -- 3D | -- | -- Boards | -- | -- Sprites | -- | -- Other | -- RPG Code | -- | -- Canvases | -- | -- Classes | -- | -- Custom Systems | -- | -- Tips & Tricks | -- | -- Functions | -- | -- Other | -- Writing RPG Toolkit | -- News | -- Tutorials Community | -- News | -- Games | -- Contests | -- Interviews | -- Comment | -- Other
December 27th, 2004
Who's Online: [Acra](community.php?user=5400), [Avalon](community.php?user=349), [Desh](community.php?user=11101), [Lord Partikle](community.php?user=5533), [Lukkas](community.php?user=12945), [Montai](community.php?user=39), [Mr Picso](community.php?user=3699), [Occasionally_Correct](community.php?user=94), [Oyerth](community.php?user=37), [roy0007](community.php?user=6218), [theIronBulldog](community.php?user=14621), [valermos5](community.php?user=10533)

## highlight=

Who's Online: [7LegionArmy](community.php?user=7614), [bracken](community.php?user=2146), [Montai](community.php?user=39), [Moo Of Doom](community.php?user=334), [Oyerth](community.php?user=37), [Reck](community.php?user=536), [riryoku](community.php?user=15092), [yaim0310](community.php?user=14246)

### Slasher · 2004-12-27 00:59 · #c1

...Well written and informative. I had encountered the installation program once --- but with the use of this guide, I had easily remedied the problem. Nice article, Colin.

### zyrshnikashnu · 2004-12-27 02:30 · #c2

To the 'Editor doesn't Open" bug:
Sometimes just reinstalling helps. This happened to me in the previous version. It may not solve all problems, but it might help a few people.

### taco · 2004-12-27 05:00 · #c3

Also remember not to install from a read-only drive, because it won't work.

### Colin · 2004-12-27 05:01 · #c4

Oh, I forgot about that one - thanks for pointing it out.

### Talyn · 2004-12-27 11:29 · #c5

Damn Spammers! Ruin everything!
I've had no problems at all with the TK3 so far, so you've done it right for my machine(s).
3.05 is the first respectable release for TK3 to date, and this release has seriously made me consider porting my TK2 games onto TK3, since the OOP support is so appealing.
Good job Dev.Team. You've earn't your fifteen mince pies this year!

### Asimir · 2004-12-27 16:00 · #c6

Good article. Should hopefully help quite a few people.
It'd be better if it wasn't needed :P but hopefully we're getting there.

### spitfire · 2004-12-27 21:36 · #c7

Hmmm.... looks like this release will help me out a lot, but... I'm gonna have to learn RPG Code almost all over again... Could someone write a tutorial or explaing to me classes, and OOP in like.. lamen's terms, something simple???
|spitfire|
