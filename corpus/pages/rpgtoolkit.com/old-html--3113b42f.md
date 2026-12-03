---
kind: page
id: "rpgtoolkit.com/rpgtoolkit.com/old.html"
site: "rpgtoolkit.com"
title: "someone set up us the bomb-- March 25, 2001"
original_url: "http://rpgtoolkit.com/old.html"
written: null
date_confidence: "unknown"
updated: null
captured: ["20010411221952"]
author: null
repliers: []
authors: []
comments_present: 0
converter_version: "2"
source_captures:
  - {path: "wayback/rpgtoolkit.com/old.html", captured: "20010411221952", sha256: "61e7598f10d3676fb0a5cd8416bd3564b01812acfc7cb169c7fa6ad4b4707d26", wayback_url: "https://web.archive.org/web/20010411221952/http://rpgtoolkit.com/old.html"}
---

# someone set up us the bomb-- March 25, 2001

[![Click here!](http://adfarm.mediaplex.com/ad/bn/711-600-1123-1?18975)](http://click.go2net.com/adclick?cid=0002cb1f0f5e301400000000&area=DIR.ISPTOOLS&site=VA&shape=banner&pass_random=18975)
Home of the RPG Toolkit Development System for the Creation and Play of your own RPG Games
![](images/whatnew.png)
**someone set up us the bomb-- March 25, 2001**
Hey, everyone. Like I've said, I'm really busy these days and so I haven't been updating as much as I would like. But anyway...
First off, I've got to commend all the efforts of the plugin developers of late. We're really starting to see what plugins can do, and even I am impressed at the stuff the Toolkit is doing these days under the influence of plugins. So, keep up the good work!
That said, lately I've been trying my hand at a plugin of my own. Since there are beginning to be more plugins out there than the 5 slots avalable in the Toolkit, I'm writing something that should solve this problem. It's a plugin that will automatically load any other plugins sitting in the plugin directory and use them. It's like a mini plugin in manager in itself. And it'll be able to load dll files that aren't named like tkplugX.dll. Instead, any plugins loaded by my 'multiplug' plugin will be able to be named anything you like. So, you could have a plugin named TrueTypeFonts.dll, and if you were using my plugin, TrueTypeFonts.dll would automatically get loaded and used. I'll be open sourcing the plugin so that everyone can see how a complex plugin is developed. Anyway, just some stuff I've been playing around with.
Unfortunately, 2.17 will probably be delayed a lot. While I'm here on my workterm, I'm using my roommate's computer, and he's moving away soon so I'll be without a system to work on. But that will only be for 3 weeks until I go home and I have my own system again.
I'll likely still find a way to update the website, but I don't know how much development I'll be able to do. It's fristrating, but that's life.
Cyrus wanted me to mention that he's got a radio show coming online called The Void. You can check it out at [his site](http://www.deceitandconquest.com).
That's all for now.
**say something, shout it from the rooftops of your head-- March 7, 2001**
Hi. Utterly disturbed by my lack of updates lately? Well, it's cos I am in the middle of a work term and I work most of the day, and don't have a lot of spare time.
Anyway, I thought I'd share a few of my thoughts with everyone. I haven't touched 2.17 yet, but I'm starting to have some pretty cool ideas for it. Nothing really big, because there's not a whole lot of really big things the Toolkit needs. But I'd like to do some things I've been meaning to do for awhile:
-Get rid of OLE automation. But you might say 'OLE is what lets the Toolkit play any media type, right? Well, that's right, except it causes a lot of problems too. If I remove it, I will create my own routines to emulate it, cos I trust my own code more than microsoft's.
-Get rid of unnecissary ocx files. I have already killed off my own custom ocx files: dialog.ocx, dirbrowse.ocx and explore.ocx. 2.16 saw the final nail in that coffin when I replaced the file explorer with the new snazzy one it has. Now I'd like to get rid of some of the microsoft ocx's, like picclp32.ocx. Why? Well, the download will be smaller, there will be fewer runtime files to worry about, and it should make the Toolkit generally more stable.
-I'd also like to do some real 'neato' stuff with the Toolkit, like internal night and day effects (I've been meaning to do that since day 1! And by the way, I've got some really *unique* ideas for that, too!), I definately want to get animated tiles working, and I'd really like to unify all animation in the Toolkit using just one format-- anm (from the Animation Editor). I'm talking about character animation, tile animation, *everything*. Wouldn't that be nice?
-The RPGCode editor could use a going-over.
Anyway, there's what I'd like to do for 2.17. As usual, I'm open to suggestions.
I'd also like to apologise for all the email I've missed of late. Like I said, I've been very busy.
**#include is pretty crazy-- Februrary 25, 2001**
Yeah, #include wasn't working in the release of 2.16 that I put out last night, but I have fixed it and uploaded the fix. So, just re-download 2.16 and you should be ok. If anyone of you are wondering, #include stopped working because of a change I made to it for the pakfile system (it works, if it's run from a pakfile :) But it's completely working now.
Sorry about this!
**2.16 is finally here-- Februrary 24, 2001**
Not much to say other than what's in the subject line. Go to the downloads section and get it right now. I could sit here and blabber about all the new features, but you can read them in history.txt
And yes, the Powerhoue Edition does build EXE files, and it does it quite well. I think this will be a landmark release.
You might also want to re-download the plugin SDK, as the latest version takes advantage of the bugfixes to the plugin manager. That's only if you're a plugin developer, though.
So, just go get it!
**those who don't say what they mean will live and die by their own sword-- Februrary 10, 2001**
Yeah, it's time for some much needed news on the status of 2.16. I wish I could have released it last week, but the computer I'm using was in the shop, so development was delayed. But anyway, I'd like to have a release by then end of this week. The real difficult grunt work is now done, so hopefully the rest of the development will go quickly. And 2.16 is no small release. I think it will be one of those releases we'll look back on and say 'wow, a lot of stuff was added that time'.
In community news: you can get the RPG Speech Editor by Tomoso at [his site](http://www.revolutionsoftware.cjb.net). Also, it seems that Vampz is releasing a new version of CAGE every other day. You can get it at the ToolkitZone (link on left). There is almost certainly more news, but I need to get back to developing! Later!
(ps-- I did buy a guitar and now I'm famous)
**tonight i'm a rock n roll star-- January 19, 2001**
Hi! Well, first up I have some news about the links section on this site. It's getting bloody difficult to keep ahead of all the new links being added all the time. So, I've introduced a new section on this site, the CommunitySearch (see the link to the left).
Now, when you create a site, you can post it on the community search engine yourself. I'd like to phase out the links section completely, so, even if your site *is* in the links section, I would ask that you kindly submit it to the CommunitySearch as well. Also, to anyone who has emailed me a link lately, you're probably best off submitting it to the CommunitySearch instead.
Well, some 2.16 news: 64x64 battle character support is complete. The packfile system is mostly complete (compression has not yet been implemented-- hopefully tomorrow!). Other cool stuff will be in 2.16. Yeah, 2.16 will be a real cool release.
Craig Reeves has released his rocking game Alkatraz. You can check it out in the games section.
Sam H has put together a really large collection of Ultima tiles. You can get them in the Game Dev section.
And now for something that has nothing to do with anything-- I think I'm going to buy a guitar tomorrow. Spot on!
**we all shine on (like the moon and the stars and the sun)-- January 14, 2001**
Yeah! I've been working on 2.16 quite a bit lately, and I've been playing with a highly-experimental, but very cool feature:
A pack file system
Now, some of you oldbies may know that once, long ago, I had ambitions to create a file format called arc (archive) that would allow you to save your game into one large file. I didn't have enough know-how back then to make that feasible. But now, I'm writing a packfile subsystem entirely in C++. It's fast, efficient, and very cool!
So, what will this mean? Well, for the first time, you'll be able to distribute your games using just one file! And, there is one other very cool side effect... Something whicvh I have said several times is impossible, but which is now in my grasp...
The new system will allow compilation to EXE files.
That is, I belive it will. Early tests have indicated that this is possible. So, hopefully it'll fly! I've decided to reserve the Make EXE option for the Powerhouse Edition only, but for Standard Edition users, you will still be able to take advantage of the very stylish packfile system.
Now, I'll leave that to stir up a decent amount of hype... In community news, most of you likely know that Cyrus has released the lastest version of Deceit and Conquest, Chapter 2. It's available for download from [his site](http://www.deceitandconquest.com).
Randy Thedford has opened a site about his game, [Thee Aksala Realmz](http://www.geocities.com/thee_aksala_realmz).
Mr. Man has a new site [here](http://ConspireSoftware.Virtualave.net). Also, Nolan Harmon has a site [here](http://www.angelfire.com/art/majoranime).
That's about it for now.
**clipping along at 100 KBps-- January 6, 2001**
Well, I've got my internet connection finally, so you can probably expect more regular updates.
First up, you may have noticed lately the emergence of two new message boards-- a help board and a suggestion board. I think the uses for these should be fairly obvious. The Help Board is intended mainly to divert questions away from the Bug Board which were not actually bugs with the Toolkit.
Now, there's lots of community news! Ryan Persaud has released a demo called the Attack on Junon. You can get it in the games section.
Martin has announced his current project, A Wizard's Life. You can read about it [here](http://wizard.sub.cc). As many of you may know, Vampz has released CAGE, an RPGCode development tool. You can get it at the Toolkit Zone. The link is on the left navbar.
Howard Matthew has a site [here](http://howardcomputing.hypermart.com), and he, too, is developing an [RPGCode editor tool](http://howardcomputing.hypermart.net/rce/rce.html).
That's about it for right now.
**hello, from the nation's capital!-- December 30, 2000**
Hi, everyone! I'm now getting firmly settled in here in Ottawa. So you can expect updates with more regularity now.
Some things to mention: even though I now live in Ottawa, if you wish to order the Toolkit by mail, it is still to be sent to my Nova Scotia address, as listed on the order form. So, even if you mailed me an order before I moved here, I will still receive the order form.
Another announcement: the Deceit and Conquest promotion which accompanied the registered version is now over. Any orders received from now on will *not* include the D&C CD. The prices for registration have been lowered-- with the manual is now $55 US ($80 CAD), and without the manual is now $37 US ($55 CAD). Any orders I received prior to today will still include the D&C promotion CD, but new orders will not.
Anyway, I still don't have a stable internet connection yet. My cable modem will be installed on Friday, so please forgive the lack of replies to emails (also, I'm sure I was supposed to include some community info with this update, but getting access to my email has been difficult so far).
Some other news about the state of version 2.16: yesterday I added 64x64 fighting graphics for characters. I also hope to include animated tiles in the next release.
That's all for now.
**immerse lives-- December 19, 2000**
I've got some cool things to show you! Look at [this](images/immerse1big.jpg) and [this](images/immerse2big.jpg)!
The Room Editor is very preliminary and will *definitely* change as time goes on.
As a side note, some problems were discovered with the mp3 abilities on some systems of version 2.15 of the Toolkit. Apparently the way mp3s were playing in 2.15 causes things to slow down a lot on certain systems. This has been fixed. If you wish, you can re-download the standard edition or the powerhouse upgrade. Since the changes are so small, you might want to put off downloading it unless you use mp3s.
Mike D is working on a game called Mystical Quest. You can see the info for this [here](http://unlser1.unl.csi.cuny.edu/~deredita/mystical.html). Also, Namek_warrior has just set up [Namel_warrior's tavern](http://mypage.goplay.com/Namek_Warrior).
Also, I have released the Visual Basic form to Java source converter, which I have cleverly named 'JAVB'. For those of you who are VB and Java programmers out there, this download might be useful. You can get it in the downloads section. That's all for now.
**be here now-- December 14, 2000**
Hi, all! I've been writing exams over the past few days so I haven't had much time to work on anything. And, I'll be moving to Ottawa at the end of the month, so, like last year, there may be a little stretch with no updates while I try to get a new internet connection. But, like last year, this will hopefully be as small as possible.
But anyway, there's lots of community news to talk about: First off, RodentRuler has found a place to host his game, ChronoFantasy. You can get it in the downloads section (also, you can visit [his website](http://www.angelfire.com/anime2/rodentland)).
[Quest Creator](http://www.gamingplanet.com/gamesites/questcreator/index.html), a game design company was also just set up. (They also have a site about their [demo](http://crystalguardians.homestead.com/index.html) as well).
You can find a site called RPG Workshop [here](http://rpgworkshop.vze.com).
And, some more demos: Chris Reeves has released a new game, which you can also get in the games section. And, our good friend Lance is back and he has released a demo. Again, go to the games section.
My ftp server is acting up. As soon as it's good again, I'll post the Visual Basic to Java converter I wrote awhile ago. Then, I'll do the thing I always say I will but never do: work on Immerse. Ummm, maybe. If the Toolkit doesn't get in my way :)
**version 2.15 -- small and sleek-- December 7, 2000**
I have released 2.15. The download is now only 2.7 MB. And I haven't taken anything major out other than the grpahics in the help file,s which most of you have, anyway.
2.15 has a much more stable install program now, as it installs the VB6 runtimes using Microsoft's setup utility.
So, for standard edition users: Just download toolkit2.zip and install it as usual.
For Powerhouse owners: First, download [the VB6 runtimes.](http://www.skybusiness.com/rpgtoolkit/software/vb6runtime.zip) I know I said you wouldn't have to download them again, but this is the last time, I promise :). Extract these files into c:/Toolkit2, then run VBRun60.exe, which is inside the zip file.
Then download [upd215.udc](http://www.skybusiness.com/rpgtoolkit/software/upd215.udc), put it into c:/toolkit2 and run TkUpdate.exe.
Now, 2.15 doesn't have loads of new features, because I was mainly focussing on making the program a lot more stable. Boards load a lot faster, and also MIDI files now loop! There are a few other features, but you can see those in history.txt
**no school = progress-- December 6, 2000**
Well, school is basically done now except for exams, so I have a lot more free time. And right now, it's snowing like crazy outside, so what am I to do but work on the Toolkit (um, and study for exams, too :)
So, anyway, some assorted news: Yeah, there's a popup window on the main page right now. Annoying, eh? Well, I'm going to start paying for ad-free hosting and it will go away, so please tolerate it for now.
There is a fix for the automation errors. It seems that by downloading and installing [this file](http://borg.cs.dal.ca/~cbm/VBRun60.exe) fixes the problems. It is the official VB6 runtime install file from Microsoft, and it will be included with all future releases of the Toolkit.
Some new games to note: Spyder has released the newest version of Godiva: Alpha, a game that is quickly becoming one of the most popular Toolkit RPGs out there. You can get it in the games section, or go to [his site](http://godiva.hypermart.net/). Also, RodentRuler is on the verge of releasing his game, ChronoFantasy, as soon as he can find someone to host the file for him.
There are a few new websites to list: Zeedhen has one [here](http://geocities.com/zeedhen_2000/unofficial_toolkit_rpg.html). Revolution Software has moved [here](http://www.revolutionsoftware.cjb.com). Infinity workshop is [here](http://omni777.homestead.com/home.html), and Michael Hextall has a site [here](http://www.geocities.com/goalkeeper1uk/index.html)
**a good overview of what's going on-- November 29, 2000**
I've been working lately at slimming down the download size for toolkit2.zip. At one point it had crept up as large as 4.6 MB (with 2.14, it is about 4.2, I think).
Anyway, right now I have it down to about 3.5 MB.
I'd like to get it down to 2.9 MB-- about where it was near beginning (ie, around the time of the first release).
I'm removing unnecissary files left right and centre. But I'm hoping to keep the quality of the download the same (ie, the demo game is exactly the same-- I have merely migrated some things that took a lot of space (ie, the old .gph files) into newer files that take less space (like .tst)).
Also, I removed the graphics from the help files. For those of you who already have the toolkit this will be no big deal as you already have downloaded all the graphis in the help files. And newer users will be able to download the graphics seperately.
Over the next few days I'll be going over every file in the download .zip to see if it is really necissary.
Some other options include compiling trans2.exe in a different way-- did you know that trans2.exe can compile down to a size of 600KB? (Right now, trans2.exe is about 1.2 or 1.7 MB, I think). It is slightly slower (you really only notice it with walking graphics (on my old P133. On my new Athlon 650, I don't even notice), but with new additions like the hi-speed engine, and faster cpus, this is becoming less and less important. I'll have to see what people think about this before going and doing it, though.
So, why am I doing this? Well, here's the thing: there are lots of rpg engines out there, and most run about 5 MB to 10 MB for a download. In my (perhaps biased) opinion, the Toolkit is the most powerful. I'd like to demonstrate just how much power is actually packed into such a small package.
Also, I've got a dialup connection and if I can upload toolkit2.zip with as little 'pain' as possible, I would be more motivated to upload the newest builds all the time.
And now, for some assorted updates: I have fixed a few new bugs in the graphics engine, as well as some of the issues that were presented by the 64x32 characters.
I'll soon be adding some new rpgcode commands for playing with the mwin.
Some ppl are still having problems with automation errors-- I think this is caused by older versions of the Toolkit laying around on their systems. If the older versions were deleted, and then 2.14 installed, it may work ok.
I'd like to make some changes to the setupkit program (ie, the program used to prepeare a game for distribution). 2.14 saw the death of dialog.ocx (I don't know if anyone noticed. But dialog.ocx was for a long time a source of problems. The toolkit doesn't even use it anymore). I'd like to include options like 'allow media files to run off CD' and stuff like that.
**patch 12 is out!-- November 24, 2000**
Just a fix for some graphics engine problems and also a few more additions to the plugin manager. To take advantage of the plugin chnages, you should also re-download the SDK.
Powerhouse owners can just re-download the UDC file. Standard edition users will find the patch zip file in the downloads section.
There are some new websites to mention: MrX has one [here](http://www.ultrastargamez.com/), and MJ Hill has opened up [Lambda Studios](http://lambdastudios.hypermart.net/).
Good night!
**the plugin manager SDK-- November 17, 2000**
Hi! The plugin Software Dev Kit is finished! You can get at it in the downloads section. So anyone who knows a bit of C++ can start to create their own plugins! The SDK comes with an example plugin as well.
Also, yesterday I re-uploaded toolkit2.zip and upd214.udc with a few bugfixes. So, hopefully that will make 2.14 a lot more stable.
That's all!
**quick fix for 2.14-- November 15, 2000**
Just a quick tip for those trying to install the Standard Edition unsuccessfully. Try runing Manuall_Instal.bat, which comes with the setup program.
**is 2.14 totally bug-tastic?-- November 15, 2000**
A lot of people are having troubles with version 2.14. Some people can get it to work properly while others cannot. I'm more than happy to fix the bugs. They must be small bugs, too (there's just a lot :) I can;t get enough information from the boards, though, to know what is working and what is not. So, if you could email me, that would really be great.
In you email, *please* try to include as much info as you can. most importantly: do you have the Standard Edition or Powerhouse Edition? I need to know what version the problems exist in. Try to include a detailed description of the problem, no just "it crashes, what do i do!!!???"
I've already fixed several bugs that have been emailed to me, but I'd like to get the rest before releasing a patch.
And to dispel some concerns: 64x32 charactyers do *not* use 64x32 tiles. They use two 32x32 tiles, stacked on top of each other, so you have to make *two* tiles per frame for each character.
Thanks for your help, everyone! I hope to get tis all fixed within a few days.
**version 2.14. yes, it is here-- November 13, 2000**
Yes, it has arrived! You can download version 2.14 in the downloads section. **Some important notes:** Powerhouse owners must use the [upgrade file](http://www.skybusiness.com/rpgtoolkit/software/upd214.udc) to upgrade. However, the Toolkit is now developed using Visual Basic 6, so you'll also need to download the [Visual Basic 6 Runtimes](http://www.skybusiness.com/rpgtoolkit/software/vb6runtime.zip). When you get the VB6 runtimes, extract them into Toolkit2/ or C:/Windows/System. You only have to do this once-- future upgrades will not require you to download the runtimes!
Standard Edition users can just download the [Standard Edition](http://www.skybusiness.com/rpgtoolkit/software/toolkit2.zip). It includes all the required runtimes.
Version 2.14 is complete, except it does not have the plugin manager SDK included with it. I haven't finished writing the manual yet. So, you can download 2.14 right now, and hopefully over the next few days I'll release the plugin SDK. I wanted to release 2.14 as soon as it was done, and it *is* done, so I'm releasing it. The SDK will follow very soon. However, you can look at this [unfinished text](pluginmanager.txt). It will give you some idea how the whole thing works.
Anyway, you will find some interface changes in 2.14, the 64x32 characters, the plugin manager, resolution independance, and a few other goodies. This is certainly one of the biggest releases in a while (I'd say the last really big release was about a year ago when Beta 5 was released with scrolling boards and the hi-speed graphics engine).
Some community news: The RPG Toolkit Community website can be found at <http://www.tkcommunity.com>. You may want to email Bracken to ask him to add you to the list.
Also, a new game has been released. [Composition Software](http://www.composition-software.co.uk) has released Platinum Blade.
Also, matt72186 has a website [here](http://members.nbci.com/matt72186/) with a [message board](http://disc.server.com/Indices/134503.html).
**maybe i just wanna breathe, maybe i just don't believe-- November 6, 2000**
Just thought I'd tell you all that 2.14 is very very close to being done. Expect it sometime this week or on the weekend. Some good news to relate: the plugin manager is almost entirely done. Recent tests have been successful-- I am currently able to run entirely new rpgcode commands though plugins now. And the user guide I'm writing that comes with the plugin SDK will be clear enough so that if you've never programmed a dll file before, hopefully this won't be a big problem.
Other cool things: special moves are a lot faster than before. I don't know how many of you know anything about analysis of algorithms, but the old way of accessing special moves worked in O(n2) time. Now it's down to O(n) time (that means that if you had 100 moves before, loading the special move list is now 100x faster than before!) Before I fixed this, I tested loading a list of 50 moves-- it took almost 5 seconds! Now with the improved algorithm, it's so fast that the system tells me it takes 0 seconds. So it's much faster!
I've been fixing a few bugs, too. Suprisingly few have popped up because of the new 64x32 characters (but I'm sure some that I don't know about have!)
And some new sites: Vagabones has a site [here](http://acryliccreations.virtualave.net/) (he has a toolkit section on his site). Spiff software has moved to [here](http://spiff.50megs.com), and Gold Night has moved to [here](http://www.geocities.com/goldnight01).
**latest news-- October 28, 2000**
Hey! I just got 64x32 character integration working! It's a funny thing, but it runs even faster than regular 32x32 characters because 64x32 characters run thorugh the hi-speed engin and 32x32 characters do not. Anyway, Items also can be 64x32 as well.
So, here's what still needs to be done before the release of 2.14: finish up the plugin manager (it's almost done, anyway), speed up special moves. Once that's done, 2.14 will be released.
Some other good news is that I just bought Visual Basic 6, so I am porting all the source into VB6. Hopefully this will make it more stable, and a bit faster!
I've also been working at the first real development stages of Immerse lately. I've developed a program for converting Visual Basic form files into Java source files, so designing the interface for Imerse will go very quickly. I'll post the converter program if people are interested in it.
And some new links: [Unintendo](http://unintendo.8m.com), [Jagged Blade](http://www.geocities.com/dran_drakoni/Jagged-Blade.html), [Revolution Software](http://roleplayinggmaes2000.homestead.com/RevolutionSoftware.html), [Forgotten Legends](http://www.forgotten-legends.com), [EireSoft](http://www.eiresoft.freeservers.com), and [Fire Sword](http://www.firesword.50megs.com).
**another incredibly short update-- October 15, 2000**
Just thought you might want to see [this](images/fullscreen1024.png). That's right-- the Toolkit is now resolution independant.
You might not realise it, but this makes an *incredible* difference. The Toolkit has always been sort of lacking as far as graphical abilities go, and I never really could figure out why-- but, just run the thing at 1024x768 resolution, and it looks just as good (better) than a SNES rpg (which runs at 320x200, but which uses the *whole screen*).
Some new sites: [Harland RPGs](http://www.geocities.com/harlandrpgs/), also, MJ Hill has a new site [here](http://ssjgamesmag.hypermart.net/). It's an online magazine.
Anyway, that's it.
**cool things on the horizon-- October 11, 2000**
Still working away at 2.14. Amongst the cool new features is [this](images/fullscreen.png). Count the number of tiles carefully.
I've had some people asking me about Immerse. Well, the truth is, I haven't worked on Immerse for a long, long time. I always intend to, but then it gets pushed to the back because of new things I'm doing with the Toolkit. Well, version 2.14 is going to be a big update. After 2.14, I hope to spend some more time on Immerse (although not at the expense of the Toolkit).
In community news, Cyrus, Triuken, Spyder and MrG have graciously agreed to become moderators for the Message Board. This will come into affect very soon. Having moderators in the forum will ensure that people don't kick up too much fuss when I'm not around.
There are some links to mention: NS Jake 3's site is [here](http://angelfire.com/rpg/BlackHole/). Stone Injure est [ici](http://stoneinjure.freeservers.com).
**life is hit and miss, and this, i hope i think i know-- September 29, 2000**
Work on 2.14 is coming great. The new plug-in manager is going to be very very powerful and very very useful for those of you who don't mind doing a little coding. The plug-in manager is not the most complicated thing I've ever written, but it's certainly the coolest code I've ever written.
I hope to include 64x32 character support if I have enough time as well. This all adds up to version 2.14 being one of the greatest releases yet.
In other news: psycopathic has released a new demo, you can download it in the Games section. Also, Martin has released a game called Lunar Quest you can get it in the games section as well. And there's another demo, called Phenominal RPG. Again, see the Games section.
Also, I have changed around the prices for the Powerhouse Edition a little. It now costs $58 (US), but this includes Expresspost shipping within Canada and the US (Expresspost allows you to check delivery status, and it arrives much sooner).
For those of you who can't afford $58, I am now offering a second option: purchasing the Toolkit without the printed manual (the manual is saved on the CD in PDF format if you need it). This option is $39 (US), and also includes Expresspost shipping to Canada or the USA. International orders cost $5 extra, and are shipped by Air Mail. I don't make as much profit with these new prices, since the shipping is more expensive, but it is a much better shipping service, and I think that this is pretty important.
Probably there's some other news I have missed. I've been really busy lately at school, but hopefully I can get regular at replying to email again.
**go let it out -- September 16, 2000**
Alright! I have just released version 2.13. This release has focused mainly on the fighting engine, but there are a few other things kicking around in there. For people who use non-english versions of windows, the loading and saving bug is now fixed. As usual, read history.txt for the complete lowdown.
Now, for those of you who own the Powerhouse Edition, you must download the upgrade [UDC file](http://www.skybusiness.com/rpgtoolkit/software/upg213.udc). When you download it, place it in your Toolkit2 folder, then run TkUpdate.exe to run the upgrade wizard. Make sure you are not running trans2 or toolkit.exe when you try to do this! If all goes well, once the upgrade has completed, the upgraded Toolkit will start up.
Now for some assorted news. Psycopathic has released a new game, The Wasteland. You can get it in the Games section. Also, Matt has released a prg file with some custom methods in it for drawing things. You can get it in the game dev section.
**really quick update -- September 13, 2000**
This is really a non-update. I just added a screenshots page, that's all. As for release 13, I hope to have it out this weekend. I've been working a lot on the battle system, so wait until you see what's coming next :)
I probably should post some links and things, but this isn't a real update. Next time :)
**cool stuff in 2.13 -- September 4, 2000**
Work on release 13 is coming along well. Among the cool new features is the much needed [animation editor](images/animedit.png). Special moves and weapons can now display a series of up to 50 frames, with sound effects, for animation.
Something else-- I added a credit card ordering option for the registered version. You can order in USD or Euros, and obviously the order would be processed more quickly, since I would get your order before I would get it by mail. Check it out in the registration section.
In community news: there is a new site called RPGCode central [here](http://www.angelfire.com/rpg/rpgcc/Home.html). The site for Gold Knight is [here](http://www.angelfire.com/rpg/goldknight). The Lair is [here](http://flying.to/thelair). The website for Platinum Blade is [here](http://members.tripod.co.uk/geoffw1001/).
RedWeltall has released a new game. You can get to his site [here](http://www.crosswinds.net/~apocalypsegames/), and you can download his demo in the Games section.
Also, more music has been submitted by R043482. Get it in the Game Dev section.
**version 2.12 is released -- August 28, 2000**
Well, I've just gone and uploaded version 2.12. There are some new features, mostly to do with the editor, but there are some new features in RPGCode that make shading your board with different lighting effects much easier than before.
There are also a lot of bug fixes, because lots of things were fixed before the release of the Powerhouse Edition.
As for the Powerhouse Edition, I have uploaded a new order form with prices in Canadian dollars. In some countries outside Canada and the US, you may only be able to get a money order in Canadain dollars to send to Canada. So, I'm now accepting orders in both currencies.
In other news, the Gold Knight Official Site is [here](http://www.angelfire.com/rpg/goldknight). Also, Bracken (Dregg) is back to work on the community page ( [here](http://www.xmission.com/~lmosback/smiley/community.html)). Also, the site for Nova os [here](http://embark.to/Nova).
R043482 has sent me some more midi files, which you can find in the game dev section.
**lots of excellent news! -- August 25, 2000**
Sorry I haven't been around the message board lately, but I have a very good excuse :)
The registration option for the Toolkit is finally open! Visit the [registration](registration.html) section for more info. The price for buying the Powerhouse Edition of the Toolkit is only $55 US. This is pretty good when you consider all the things you get, such as a printed manual, a CD with the Toolkit's source code on it, a royalty-free license to sell your games, and, thanks to Cyrus, a copy of Deceit and Conquest, Chapter 1, on CD.
Right now, you can only pay by Money Order through the mail. It's easy to go to any bank or post office and get a money order made out for $55 US, regardless as to what country you live in. Hopefully soon, I will also have an option to pay by credit-card online. Also, the standard shipping option to anywhere in the world is free, so you won't be hit with a shipping and handling charge unless you want it sent out by air mail or something. If you order now, you might want to email me so I can get your order ready so I can send it out as soon as the money order arrives.
You've heard this a lot, but it doesn't hurt to hear it again: You really should register the Toolkit if you use it a lot. I have spent years developing it with no pay. If you have derived some enjoyment out of it, then please help me out. I'm trying to get my company going full-swing, and proceeds from sales of the Powerhouse Edition will go towards developing newer versions of the Toolkit as well as Immerse. The Standard Edition of the Toolkit will always remain free. But think about this next time you buy something from a company like microsoft-- do you want to give your money to a faceless corporation, or would you rather give it to someone you know (like me ;) And you know you can count on me to deliver bug-fixes and upgrades free of charge.
Also, I have officially changed the name of Awesome Software to Awesome Computing. There was some confusion over the name with an existing company here in Canada. So, you will see that everything now carries the Awesome Computing name. As an interesting side note, the first 10 people who order the Powerhouse Edition are in for a bit of a treat, because the first 10 manuals were printed before the name change was finalised and so they will be the only 10 that will ever bear the Awesome Software name. Maybe they will be collectors items some day. I know I'm keeping one :).
Also, R043482 has injected the game dev section with loads of new music. This is definitely worth a look! Also, Joe has a new site [here](http://www.genesisinteractive.pyar.com).
Also, a much belated announcement about Disruptor's game, Crystal of Souls. He released it awhile ago, but I forgot to post it on my site. I have played the game, and it's quite good, so I definately reccomend the download. Go to the games section, or follow [this link](http://www.crystalproduction.com).
Also, Spyder has released and official-unofficial pre-demo of Godiva: Alpha. Download it in the games section, too! That's all for now!
**pressing on -- August 22, 2000**
Wow! It's been awhile since the last update, but I've been very busy!
I've been hard at work getting the registered version ready for production. I'm happy to say that excellent progress has been made.
I have gotten the manuals printed off, and I only have now to get the CDs made. Hopefully I can begin accepting orders at the end of the week.
Also, I registered Awesome Software as a business, but I've decided not to use that name anymore. From now on, the Toolkit is being produced under my own name, Christopher B. Matthews. Nothing much has changed, but it is just easier to do it this way.
Some assorted news: MrX has submitted some music for the game dev section. Also, the link for Spyder's chat room has changed (it has been updated on the message board).
I've got a few more things to do to get the Toolkit ready for shipping. Anyway, back to work!
**new stuff in game dev section -- August 5, 2000**
I have removed the link to the new board. It wasn't working out, and the votes for the poll show that the old board is preferred. I will likely set up the 'new' board as a suggestion board or something in the near future.
Well, after spending a few days downloading D&C, I must comment Cyrus and Randy on a job well done! For those of you who haven't downloaded D&C yet, I highly reccomend it. And if 60MB is too much for you, you will be able to get one shipped to you with the registered version of the Toolkit (which is now finished apart from updating some of the manuals! It should be ready very very very very soon!)
There are a few new rescource in the Game Dev section. The Head Taker has put together some guides on tile art, as well as some tiles to go with it. Also, you will find some music by Chris Reeves.
**message board, new D&C demo and other cool stuff -- August 3, 2000**
It seems that a lot of people like the new message board and a lot lot of people hate it. I have found that things seem to be getting a little out-of-hand with the new board. So, I have set the link to the official message board back to the old board for now.
I have posted rules on the new board. I expect them to be followed, even though it is not the official board right now. And, of course, they apply to the old board as well.
Anyway, to sort things out, I have set up a poll to see which board we should use. Keep in mind that this poll will not be the final word. Right now I'm leaning mostly towards the old board.
Anyway, other than that, there is a nfew new things to mention:
First of all, Cyrus has released Deceit and Conquest, Chapter 1. This is the latest version of one of the most worked-on games in Toolkit histroy. It is definitely worth a look! Click [here](http://www.50megs.com/aando/dandc/) for more info.
Also, D&C Chapter 1 will be released on CD packaged with the Registered Version of the Toolkit if you don't want to sit though a long download :)
Also, there are some new sites to mention: KrazyGames Entertainment is [here](http://www.geocities.com/krazygamesent), and Sunglass Software is [here](http://www.crosswinds.net/~jao845).
**new message board! -- July 25, 2000**
I decided to try out a new style of message board. Follow the link to the left and tell me what you think. If people don't like it, we'll just go back to using the old board. But I thought that the new board would be good for General Discussion (also, it gives *me* a lot of customization options).
Some assorted news: as usual, the registered version moves ever closer to completion. I know I keep saying this, but it will be ready really **really** soon! I'm putting the finishing touches on it, and there will be a pleasant suprise for everyone when it's done.
Also, Gaden has emailed me the link of a good [music tracking site](http://sbis.komi.ru/ti-r/) (might as well use MOD music, right?).
That's about it for now.
**2.11 has been released! -- July 15, 2000**
I got a little impatient and just released it. It doesn't have the movie editor that I promised, but it's got some good stuff. You'll find some new rpgcode stuff that we have been deperately needing for a long time, mostly to do with layers and graphics and things. There are also a lot of bug fixes. As I work on the registered version, I am also fixing stuff in the standard edition, so the Toolkit is really benefiting from all of this development.
Anyway, read history.txt for a full explaination of the new stuff. You can download it in the downloads section.
Also, Cyrus has released a new article on RPG design. You can find it in the game dev section.
**it's gettin better (man!) -- July 8, 2000**
Hi. I've been working solidly on bug fixes lately, so the next release of the Toolkit should be a bit more stable than we currently have. 2.11 is progressing well and will likely be released either slightly before or at the same time as the registered version (since both take advantage of the latest bug fixes and new features).
Some things to look out for in 2.11:
* The #Mp3 command plays mp3's without pausing the entire game. Plays a lot ike a wav file does now.
* Layer specific put/mem/scan commands (at last!)
* Hopefully, I'll be inserting a movie editor that will generate rpgcode for a sequence of jpegs and wav/mp3 files
* A good lot of bug fixes
Some other news: Psycopathic has released some player graphics. They are in the game dev section. Also, Chris Reeves has released a couple of midi songs that you can also find in the game dev section.
Martin has officially opened his new site ( [here](http://www.nyctasoft.com)).
Anyway, that's all for now.
**cool demos and stuff -- June 26, 2000**
Hey, everyone! Yes, some demos were recently released. First of all, Arakis02 has released his excellent demo Mecha: Genesis. Also, Seafroggys has released his game, Blue Winds, another well put-together game. You can download both in the games section.
New websites to mention: The website for Destiny's Path is [here](http://www.destinyspath.homepad.com), SpradSoft is [here](http://www.castlefreak.50megs.com).
More news on the registered version-- I just finished writing an RPGCode debugger for it. Those of you who have used debuggers like those in Visual Basic and Visual C++ may find it familiar. Basically, it allows you to watch how your program flows as it runs, and you can modify the program itself while it runs. It's pretty cool.
That means that the registered version will be ready *really* soon. I just have to put some graphics together and put together the first actual package and it will be ready for shipping! I'll be updating the registration section with some screenshots shortly.
**of bugs and things -- June 19, 2000**
Hello. lately I have found that the BugBoard is not working the way it should be. That's because I've never posted any rules about bug reports. Well, now when you go to the bug board, you wll be able to see the [rules](bugrules.html) for posting bugs. Hopefully, this will help us find more bugs and help me fix more.
I have been playing around with the #MP3 command, and I have gotten it to play mp3's like wavs are played (ie, without pausing the program). So you can expect that in the next version of the Toolkit. Also, the registered version is starting to come together pretty good. I have been integrating some new features into it that so far seem to be working well.
That's all for now!
**welcome newcomers! -- June 9, 2000**
Well, things have really been taking off lately as far as the size of the community is concerned. I'd like to say welcome to everyone new out there. Sorry if I haven't been responding to all your emails-- I have a lot these days!
Anyway, as far as some news: I have nearly completed the upgrade feature for the registered version. If you purchase the registered version, you will have access to special upgrade files (.upd) that will keep your copy of the Toolkit up-to-date with the standard editition.
There seems to be a lot of configuration bugs lately. This may be due to an incomplete installation. There are a few things you can do: 1) The Toolkit now comes with a batch file, ManualInstall.bat that will manually install the Toolkit, no questions asked. You might try running that. 2) You might want to copy the ocx and dll files that come with the setup program manually into your Toolkit2 folder. For some reason your system may not be looking at your Windows/System folder properly.
As for community news, there is some to mention: Neo of [NeoTokyo](http://neotokyo.pyar.com) has asked me to tell you that he will advertise our sites on his site. Also, GameSync2000 has moved to [here](http://gamesync.cjb.net). Finally, you can get to Disrupter's site [here](http://www.crystalproduction.com).
And something else-- Project Immerse has sort of fallen by the wayside in the past few months. I'm going to start actively developing it again. If there are any suggestions, just email me.
**is (was) version 2.10 frustratingly buggy? -- May 31, 2000**
Seems that 2.10 created more problems than it solved. And patch 11 wasn't that big of a solution, either. So, I dived back into the source code to see what the problem was. I have re-uploaded patch 11, hopefully with a solution to many of your problems.
Some ppl are having problems with tkgfx.dll, the new graphics engine. So, the first patch 11 had an option to use the old graphics engine. That's sort of a clunky way of doing things. To prevent confusion, the Toolkit now automaticaly determines what graphics engine it should use. So, once again, you can select Hi-Speed or Internal Graphics Engine. The Toolkit figures out the rest.
Some people were having problems with wav files. There was, indeed, a problem with the #wav command that is now fixed.
Finally, some people were having problems with getting dialog.ocx working correctly. The solution is fairly simple. When you install the Toolkit, make sure you let it overwrite dialog.ocx and comdlg32.ocx (correct me if I'm wrong; I didn't have the problem, some people did have this problem and have found a solution).
Anyway, sorry about all the troubles. Download patch 11 again and it should be a lot more stable for you.
In other news, [NeoTokyo](http://neotokyo.pyar.com) has been updated for the first time in a long time, and it's a major update.
Also, Serafroggys has a new site [here](http://justinmain.homestead.com/files/bluewinds/bluewinds.htm).
**patch 11 and stuff -- May 28, 2000**
Hi. I just fixed some bugs in 2.10 (simple bugs), but mainly a major bug with the board editor that prevented proper scrolling. As a consequence, you can download patch 11 to fix those things.
There are a few new websites to mention: first is the website for [Project Alabomb](http://www7.50megs.com/mmii/), and also we have Arakis02's website [here](http://www.angelfire.com/biz6/ddt)
Enjoy!
**version 2.10 is here -- May 26, 2000**
It's here. Go to the downloads section and get it. A good number of bugs have been fixed, and the new graphics engine has been implemented.
Some new features include: mp3 integration for sound effects (not background music), new commands, full Windows NT compatability (tested under Win2000)
Not much else to say right now. Just go download it!
**status of version 2.10 -- May 17, 2000**
Version 2.10 (yes, I decided upon using 2.10) is coming along nicely. Hopefully it'll be released next week.
The new graphics engine has been tested to be 27% faster than the old graphcs engine (on my Athlon 650). That's a pretty good speed increase. And good news for NT users (Martin!) Windows NT will now be able to use the hi-speed graphics engine as well.
Yesterday I went thruough the Bug Board and printed off all the bugs. You don't have to worry about re-posting old bugs. I have them all on paper now, and marked according to their priorities. I hope to have the Very High priority bugs fixed for the next release (well, I'd like to have them *all* fixed, but we'll see).
I have a new site to announce. The [Toolkit Zone](http://www.toolkitzone.50megs.com) is the most comprehensive archive site I've seen yet. It's definitely worth a visit!
I've updated the rest of the website, to fix the links and stuff.
**back in the swing of things -- May 10, 2000**
Sorry about the lack of updates and the lack of replies to emails lately. I've been moving back to Halifax and that delayed me significantly. Also, I had been waiting to recieve the new computer that I had ordered. Well, the computer is here and I'm safe at home, so I can work on the Toolkit!
I managed to buy Visual C++. This means that I'll be ale to redesign the graphics engine to make a dll file. This means a lot more speed, and it'll make things easier for me, because I will be able to add new things to the high-speed engine.
The next release of the Toolkit will be quite good. And what will I call it? Well, the last release was 2.09. How does 2.10 sound? Maybe 3.0? Who knows. These are cosmetic things.
Here are some features to expect in the next release:
* A faster graphics engine.
* The ability to play mp3 files like wav files (ie, the game pauses while the sound plays).
* And proabably some other stuff.
Well, that's all I'll say for now!
**patch 10... already? -- April 24, 2000**
Hi. I just cleaned up some bugs that came along with 2.09 and added two new RPGCode commands for displaying images. It's a small download, so you might as well download it.
Also, there are some websites to mention. MJ Hill has a site at <http://ssjgames.hypermart.net/>.
Also, YY2k has moved to [http://www.angelfire.com/wa2/yy2k](http://www.angelfire.com/wa2/yy2k/).
There are likely other bugs that have been posted before I got a chance to fix them. Looks like I'll be working on patch 11 soon :)
**version 2.09. bloody cool -- April 22, 2000**
A day late, perhaps, but now 2.09 is available for download. As usually, there is a host of new and very cool features.
The first I will mention may seem somewhat unnecissary. The Toolkit now has a mini-program called The Bard that lets you play mp3 and mod files while you are working on your game. In my ongoing attempts to make the Toolkit the best RPG Editor available, I've added this feature to keep us all entertained while we design our games. The Bard opens and saves WinAmp playlists, so you can listen to your existing music collection. And the music analyser in The Bard is pretty cool, too.
Besides that, we've got new runtime key slots, loads of new RPGCode commands and the ability to use lighting effects on battle backgrounds.
The biggest, coolest feature, is the Toolkit's ability to play tarcked music like mod files. It does this through the use of the ModPlug plugin, which is included with the Toolkit. Visit [www.modplug.com](http://www.modplug.com) for official info on the plugin, and a place to download tracked music. Once you hear surround-sound tracked music being played through the Toolkit, you may never use midi files again!
There are lots of new features. I guess you'll just have to download it to see!
**not a big update -- April 17, 2000**
Just dropping in to say that progress on Version 2.09 is coming along well and it should be released by the end of the week.
Some assorted communtiy news: the ppl from [NeoTokyo](http://neotokyo.pyar.com) have informed me that their site will resume updates at the end of the month, so that's something to look forward to.
Arakis02 has donated two new tilesets for the game dev section. So, you'll probably want to check them out.
Also, there's some new links to mention: Gaden has a website (FlareStar Systems) [here](http://www.angelfire.com/anime/gaden). Adrian has a website [here](http://ecstudios.hypermart.net).
That's it for now.
**this isn't a *real* update -- April 13, 2000**
The subject line says it all. I'm just posting because I'd like to bring to your attention that the message board seems not to be working. I've set up a new board as a temporary fix. The link to the old board is still there, but I'm not sure what's wrong with it.
So, you can use the new baord until we can get this fixed up. And, since I'm typing, I might as well give you a status update on version 2.09, which is currently in development. So far, it has a good number of new RPGCode commands (as requested), and the Editor now has a cool little suprise that should keep you entertained while you design your games (ah, the agony of suspense, eh?)
I've also done some great work for the Powerhouse (registered) version of the Toolkit. The visual menu builder is now largely complete. It allows you to design menus almost as if you were drawing them in a paint program and then with the click of a button you can generate an RPGCode program that will produce that menu in your game. I'm working on cool little things like this for the registered version to say a little 'thank you' to those who will register.
I have some new files to post for the dev repo, but, like I said, this is not a real update :)
Anyway, that's it for now.
**demos! -- April 8, 2000**
Hi! Just announcing some new demos! First we have Psycopathic's game, Grand Master Shin Wu. It is the first Toolkit game to be side-scrolling. Very cool stuff here! Also we have Lance's new game Oasis: Eternal Life. I also should list Lance's new site ( [Wizard Productions](http://wizardpro.bizland.com)).
I'll also tell you that I've been working hard at the registered version of the Toolkit and I have some cool tricks up my sleeve. I won't say everything here, but think about this: A development tool that lets you lay out screens like in Visual Basic and then generate RPGCode. How long would it take to make a custom menu with something like that? Maybe 10 minutes! And there's some other very very cool features in there (that have to do with multimedia). I'll let those be a suprise for now.
**version 2.08 released! -- April 4, 2000**
Here it is. Version 2.08. Packed with cool things. The smallest, yet the coolest feature, IMHO, is a new #method in system.prg that allows you to move a graphic across the screen. This should make special moves a lot easier to create. The demo game has an example of it in action (Frap now has a special move called 'rock').
Of course, there is now a status effect editor, which allows us to make things like Poision, Regen, Fast, Slow, etc. That's very cool. There's also a few new things in the editor that make for simpler lighting effects in the board editor and other effects in the tile editor.
Enjoy!
**status effects and stuff -- April 2, 2000**
Hello. Version 2.08 is coming along nicely. There's finally a status effect editor in there so you will be able to do special effects in battles like slow/fast/stop/poison, etc. This is something that is very much needed.
Also, there's some new lighting effect things in the board editor that's pretty cool. That's all I've really got to say for now, except one thing...
I'm thinking about getting a new board for bug reports. I'm getting some good ideas as to how it will work, but it'll take some time to put together. Stay tuned!
**i'm still alive -- March 28, 2000**
Hi. Not a lot to say in this update. I didn't want to leave you all in the cold as to what's going on. Right now I'm working on some improvements on the Toolkit for the next release. Mostly the 'little things' that'll make like a million times easier (that's *hyperbole*)
Also, I got in touch with AegisKnight of the Sphere Project about getting the rts file specification so I can make an import filter in the Toolkit (ie, you will be able to import Sphere tilesets into the Toolkit).
A new site to list: Clowd1 has a site [here](http://www.geocities.com/ultrawebonline).
I'm also thinking about bringing in a policy of reporting bugs. Right now there is no standard way to report a big in the Toolkit. Usually it just ends up on the board where I may or may not see it, and even then the description of the bug may not be clear enough for me to reproduce it (it's easy enough to fix some bugs; it's *reproducing* them that's the problem). Expect a new policy in the next little while (maybe even a 'bug report' program). This should help me as well as you, because the quicker I can kill off the bugs, the better.
That's all for now!
**chasing the sun -- March 16, 2000**
This site continues to undergo (small) changes. I've added a couple of new links. First up is a site describing a few [rpg engines](http://www.geocities.com/srcpolaris/RPGEngine.html). Also we have Walker-San's site about his game [A Druid's Story](http://www.geocities.com/BrentonED_1999/index.html).
Also, there's some new stuff in the [Game Dev](gamedev.html) section. I've posted a couple of Tilesets by Eph. He actually made then awhile ago, but I'm only now getting around to posting them. They are quite good, and he's got one that is a rip of the RPGMaker95 enemies, which is really decent (visit his site at <http://pika-pika.de>).
Also, I have posted the TST File Format Specification. For those of you who are programmers and would like to know how to read RPG Toolkit Tilesets, here's all the info you need.
**rpgtoolkit.com -- March 15, 2000**
Welcome to the new home of Awesome Computing Online! Apart from the new address (www.rpgtoolkit.com), this site has a new look. Hopefully the navigation will be a little easier now. Portions of this site are still hosted on XOOM by necessity (how else would I host close to 50 mb of files?)
But anyway, there are some new things to announce as well. Martin has released the second version of his demo *The Legend of Atalna*. This version includes an English translation book (you equip it at the first of the game), so for those of you who missed out on the first release because you didn't know French, well, here's your chance to play this demo! This is also a game with a lot of depth and it's one of the largest Toolkit games yet released. Definitely worth a play.
Also, Cyrus has released his new demo of Deceit and Conquest. At 18MB, it's a big download, but it's definitely worth it. Cyrus stretches the Toolkit to new limits with animated cutscenes and lots of excellent lighting effects. If you want to see what the Toolkit can do, play this demo! Both demos can be downloaded in the Games section.
[![](images/gfx_by_gimp.png)](http://www.gimp.org)
[![](http://fastcounter.linkexchange.com/fastcounter?913381+1826769)](http://member.linkexchange.com/cgi-bin/fc/fastcounter-login?913381)
