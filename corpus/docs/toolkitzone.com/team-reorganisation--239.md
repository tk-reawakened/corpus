---
kind: doc
id: "toolkitzone.com/239"
site: "toolkitzone.com"
title: "Team Reorganisation"
original_url: "http://www.toolkitzone.com/library.php?mode=read&doc=239"
written: "2005-06-06T08:14:00"
date_confidence: "exact"
updated: null
captured: ["20051217161445", "20060612052748", "20060612052748", "20070225010740"]
author: "Delano"
repliers: ["Allan@Aljo", "Mystinar", "Marz", "Colin", "Trent", "ViperCat", "Craig Reeves00", "Xavier", "Hamster", "Dont_Think_So", "Alex0Xander", "SoSexyBoy", "sk8er32234", "Ivan", "zeno", "Treefrog_programmer", "Oyerth", "Dredogol"]
authors: ["Delano", "Allan@Aljo", "Mystinar", "Marz", "Colin", "Trent", "ViperCat", "Craig Reeves00", "Xavier", "Hamster", "Dont_Think_So", "Alex0Xander", "SoSexyBoy", "sk8er32234", "Ivan", "zeno", "Treefrog_programmer", "Oyerth", "Dredogol"]
comments_present: 25
f_author: "Delano"
f_date: "June 6, 2005, 8:14 am"
f_description: "Details of a reorganisation of the team into an official body with defined structure and principles, and information on the next stage of the Toolkits development."
f_section: "Toolkit 3.x > News"
converter_version: "2"
source_captures:
  - {path: "wayback/toolkitzone.com/library.php__mode_read_view_cadd_doc_239", captured: "20051217161445", sha256: "48f024db6bb2b3d2aab534fa650a2fb71800adb78dce8ec9255b57329195172e", wayback_url: "https://web.archive.org/web/20051217161445/http://toolkitzone.com:80/library.php?mode=read&view=cadd&doc=239&PHPSESSID=fe47233f1da1cdcb111db4188e7fda3f"}
  - {path: "wayback/toolkitzone.com/library.php__mode_read_doc_239", captured: "20060612052748", sha256: "1fc5717bcc720eae4695ea49b5dfe4d69ba04c76b5401812e1d4186ca0dbd30f", wayback_url: "https://web.archive.org/web/20060612052748/http://toolkitzone.com/library.php?mode=read&doc=239"}
  - {path: "wayback/toolkitzone.com/library.php__mode_read_doc_239-aa292a", captured: "20060612052748", sha256: "1fc5717bcc720eae4695ea49b5dfe4d69ba04c76b5401812e1d4186ca0dbd30f", wayback_url: "https://web.archive.org/web/20060612052748/http://www.toolkitzone.com/library.php?mode=read&doc=239"}
  - {path: "wayback/toolkitzone.com/library.php__doc_239", captured: "20070225010740", sha256: "c915936ebdea9b87cc73838c917ef7dd892b29b309e37777788830c0dcd33f05", wayback_url: "https://web.archive.org/web/20070225010740/http://www.toolkitzone.com/library.php?doc=239"}
---

# Team Reorganisation

By Delano
Since the 3.0.6 release at the start of April the development team has been pretty tight-lipped about the next move for the Toolkit. Although there have been no updates, a lot has been going on behind the scenes to set up the next stage of development.
Since the Toolkit went open source after version 3.0.1, various users have contributed to its releases and it has become a stable platform for game creation to rival and even supersede TK2. However, this has happened in a somewhat chaotic way, with developers coming and going and adding features individually without a solid framework for continued development and progress.
As a result the core developers, with the full support and endorsement of Chris Matthews, have reorganised the previously un-official, loose team into an official body with a set of principles and a development structure that aims to preserve the integrity of the Toolkit and ensure that all developments are carefully considered and implemented. An integral part is the creation of dedicated testers; community members with a solid understanding of the editor and RPG Code who are able to donate their time to testing development builds.
With this framework in place we have begun discussing the next development for the Toolkit, which is the logical progression of previous work. This is the translation of the engine from VB to C++, a step that will allow huge advances in capabilities. The primary benefit will be the massive increase in speed that C++ allows, which will have an effect across all features for all users; for instance, finally enabling movement to be truly pixel-based. Coupled with this will be the rewriting of the RPGCode parser, allowing for further expansion of RPGCode and providing another speed boost.
The rewrite also allows us the opportunity to implement new features without the side-effects that have plagued previous releases, and the first planned feature is the replacement of tile collision with vector collision, a tool that will vastly improve the detail and user-friendliness of games.
These are the principal developments for the next release of the Toolkit, which we must stress will require longer to achieve than previous releases. As we work through the rewrite we will review other possible feature implementations, so watch out for more indepth articles and news updates on our progress.
Details of a reorganisation of the team into an official body with defined structure and principles, and information on the next stage of the Toolkits development.
Jan 5, '06
Apr 5, '05
Mar 24, '05
Jan 22, '05
Dec 27, '04

### Allan@Aljo · 2005-06-06 09:26 · #c1

I had a post I wrote about this because it is near impossible for one person to do it on thier own... I've got a question though... will TK eventually go cross platform? That is one of the capabilities in c++. Alot of work though. something to think about. On the Organization thing Kudos. Good luck, and thank you for all yalls work.

### Mystinar · 2005-06-06 09:37 · #c2

Somewhere I heard that compiled C++ is smaller than compiled VB. Will this mean that the TK3 download will be smaller?

### Marz · 2005-06-06 10:13 · #c3

May I please recommend that we use OpenGL instead of DirectX. While DirectX is technically ahead of OpenGL in terms of graphics for this generation, the toolkit doesn't need the features of DirectX that make it better than openGL. Going openGL means that we have increased portability, which means we can finally use the toolkit on other platforms.

### Colin · 2005-06-06 10:28 · #c4

The underlying graphics engine is already deeply rooted in DirectX, Marz. It's perfectly functional and fast; rewriting it to change engines would take quite a while. Thus, if we were going to do that at all, we'd do it so it used lots of fancy things like abstract base classes making it possible, theoretically, to switch in any engine with little effort.
Porting is different from moving to C++ too; it still won't be close to portable. The good news is that the engine will in a position to be ported at a latter date; that would take a substantial amount of time, however, and is not part of this release.

### Marz · 2005-06-06 16:02 · #c5

My apologies. I was under the impression that the engine was about to undergo a complete rewrite, which is why I recommended using the OpenGL libraries.

### Trent · 2005-06-06 22:22 · #c6

Wow, sounds great. I'm rooting for you guys.

### Mystinar · 2005-06-07 12:12 · #c7

With the collision system rewrite, will users have the ability to define which areas of character sprites are used for collision detection?

### ViperCat · 2005-06-07 12:20 · #c8

I'm not a major voice, but if you keep using directX, maybe you can take advantage of it's lighting effect capabillites. I know you may think it only works on 3d games, but it doesn't it even applies to 2D graphics, ( Diablo II) Or just add a shadowing effect your self, just at the main menu, add a lighting effects checkbox, then ask for the direction. Then the shadow could be applied to all boards in the game, just copy the pixel structure of an object, put it as a dark shade, and starting at a starting refernce point strecth at the angle of the direction the light was coming from... Hey, If it's to complicated, I dont blame ya, it's just a suggestion.

### Craig Reeves00 · 2005-06-07 12:21 · #c9

Porting it to a new language? There's certainly going to be bugs. I think the smart thing to do is get the bugs out of the realease we've got first and then port, IMHO. Big changes bring in big bugs.

### Xavier · 2005-06-07 13:45 · #c10

The majority of bugs that remain, especially the crippling ones, can only be fixed by moving the engine to a new language. If anything we'll be able to capture more bugs, solve more issues and put it through periodic build testing more easily.

### Hamster · 2005-06-07 15:23 · #c11

Just wondering, since the engine is being changed to C++, will anything having to do with plugins change? and is the new version going to be 3.07 or 4.0 ?

### Xavier · 2005-06-07 15:45 · #c12

There will never be a 4.0, people need to stop talking about it. It'll be 3.0.7 or maybe 3.1.0, but likely 3.0.7.

### Hamster · 2005-06-07 17:50 · #c13

good to know you guys want to perfect version 3 before going to another. seemed like for a while no one cared about bugs.
&
be more optimistic, Xavier. the TK has lasted this long, maybe it will get that far.

### ViperCat · 2005-06-07 18:40 · #c14

There has to be more versions!! I know there has to be!!! If not... Maybe I''l learn C++ and keep working on it myself!!!

### Dont_Think_So · 2005-06-07 18:51 · #c15

I don't think you guys understand. Just because TK3 is the last revision doesn't mean it won't keep going for a long time. A TK4 would have to be something written entirely (or almost entirely) from scratch, and likely from a different development team, which means it shouldn't be called TK4 anyway.

### Xavier · 2005-06-08 08:01 · #c16

Some of you guys don't understand, there can be no TK4. The TK could last for 100 years but TK4 can only be initiated by CBM and that is very, very, very unlikely. Anything else is just TK3 open source spin-offs and legally cannot be called Toolkit 4 nor will truly be the TK. Some of you new users really need to understand this and just lose this obsession with verson "4". Toolkit 3 will easily surpass any wet dreams over 4 eventually, just forget the idea of a new number.
Anyways, back to the topic...

### ViperCat · 2005-06-08 22:47 · #c17

Well, I didnt think of all that legal stuff, sry bout hat i understand :P

### Alex0Xander · 2005-06-10 19:08 · #c18

Xavier likes saying 'Wet Dreams' =P
I sayyy, a new TK4 in 2008!
But seriously, the best of luck to you guys.

### SoSexyBoy · 2005-06-18 19:11 · #c19

heh, scince u dont wanna make a 4th toolkit, how about keep adding new cool features like that shadow thing that guy said. You can also make dynamic lightin' and an enached battle system, etc. I know it's hard, but i know that over time the TK3 will be one of the most powerfull editors in the web. And can compete with the GM(Game Maker) or even the 3D Game Studio(ROFL) and be superior than most of game editors arround =D just work hard.ooo

### sk8er32234 · 2005-07-02 00:14 · #c20

THIS IS A SPECIAL THANKS (AND I SPEAK OF ALL OF US WHEN I SAY THIS) ...THANKS THANKS THANKS THANKS THANKS......

### Ivan · 2005-07-21 13:34 · #c21

TK is a big rival of GM already. And it would never compete with 3D GameStudio becasue thats a game maker solely for creating 3D content while TK is for RPG's

### zeno · 2005-07-25 10:36 · #c22

"Somewhere I heard that compiled C++ is smaller than compiled VB. Will this mean that the TK3 download will be smaller?"
I heard that somewhere too...but I dont think that It will matter to anyone unless they have dial up :D

### Treefrog_programmer · 2005-08-17 05:18 · #c23

C++ is faster, more powerfull and smaller than any other computer language (exept assembaly language and machine language - but those are imposibly hard to use) , this is because C++ is closer to machine language (the only language a computer understands) than say vb (visual basic). so the toolkit will be able to have more functions, make smaller and faster games and be smaller and faster itself.
on the TK4 debate: i think there will be a TK4 at some point, but we need to stop looking for it, it will be made if a compleate rewrite is neccesary, TK3 has just come out and it is amazing. stop thinking about the next one when youv already got an amazing rpg toolkit.
TZ RULES!

### Oyerth · 2005-10-03 19:07 · #c24

Treefrog, you have no idea what you are talking about when it comes to 'TK4'. I highly suggest you read over Xavier's comments.

### Dredogol · 2007-01-24 03:22 · #c25

Well, I guess we all know TK 4.0 will not be coming out because of legal issues and lisencing, but I was just wondering...
I know 3.0.7 will still be very similar to 3.0.6 with better speed/code generation enhancements and compatabilities and all.
Do you think in the possible future you guys will be able to make an engine to model and export 3-D (World envirnments, Models, or both) graphics in a future TK 3 version?
We all know there are programs out there for FPS games to create your own 3-D map envrionments.
(ValvE HAMMER and Worldcraft to name a few)
I'm not asking for a full 3-D version for TK, maybe start small by using a 3-D WORLD design application, then use monsters and players ad 2-D models just like **Ragnarok Online**, to keep the graphic usage low.
Since TK3 is already using DirectX and all the applications with it, I know it **IS** Possible.
It's just a matter of having someone being able to create a map design application, then being able to properly compile/translate that into something TK can use.
I'm well aware that you'd have a make a huge code change to the TK engine to accept and properly use such a new filetype, but I believe it would be a huge benefit.
Would be nice to have a game program that can create a 2-D game like good old fasion DragonQuest (no isometrics), something like Diablo II (with isometrics), and a program to make a 3-D world with 2-D graphics like Ragnarok Online.
I know something like that is no where near TK3's originl intentions and design spcs, and I think it should be called 4.0, but maybe that won't happen.
This is just a suggestion...
