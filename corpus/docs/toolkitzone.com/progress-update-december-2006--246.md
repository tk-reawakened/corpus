---
kind: doc
id: "toolkitzone.com/246"
site: "toolkitzone.com"
title: "Progress Update - December, 2006"
original_url: "http://www.toolkitzone.com/library.php?doc=246&page=1"
written: "2006-12-01"
date_confidence: "day"
updated: "2006-12-01"
captured: ["20070219210927", "20100101201828"]
author: "Delano"
repliers: ["DarkElite", "UltimaWizard", "Icbim", "John@aljo", "????", "spicydeath82", "Moo Of Doom", "Sir Baka Jones", "Dude Man", "TheOne102188", "polraudio", "comfox", "rpgmaster", "TKFanBoy", "justjokinaround2009", "decker666", "SomeNick", "zeldrake", "Dredogol", "Xavier", "Casimir", "Auron"]
authors: ["Delano", "DarkElite", "UltimaWizard", "Icbim", "John@aljo", "????", "spicydeath82", "Moo Of Doom", "Sir Baka Jones", "Dude Man", "TheOne102188", "polraudio", "comfox", "rpgmaster", "TKFanBoy", "justjokinaround2009", "decker666", "SomeNick", "zeldrake", "Dredogol", "Xavier", "Casimir", "Auron"]
comments_present: 26
f_author: "Delano"
converter_version: "2"
source_captures:
  - {path: "wayback/toolkitzone.com/library.php__doc_246_page_1", captured: "20070219210927", sha256: "9290b864809b764ac270988a6d4ea02f7fe1dc2f5c0df6586e9ccdbc4d3e5299", wayback_url: "https://web.archive.org/web/20070219210927/http://www.toolkitzone.com/library.php?doc=246&page=1"}
  - {path: "wayback/toolkitzone.com/library.php__doc_246", captured: "20100101201828", sha256: "dbcd600f56df169e7200c04ee4324d04056c142229fa4e5a529774aff11c9e78", wayback_url: "https://web.archive.org/web/20100101201828/http://www.toolkitzone.com/library.php?doc=246"}
---

# Progress Update - December, 2006

Progress Update - December
This last month and half we have been working on a few loose ends and small features; development continues slowly but surely.
Passing variables by reference
As of 3.0.6, variables passed to custom methods could be updated using the ReturnMethod() function, which 'returned' a new value to the given variable, e.g.
method myfunc(x!)
x! = 5
ReturnMethod(x!)
y! = 3
myfunc(y!)
show(y!) // Shows 5.
ReturnMethod() also allows the method to return a value, e.g.
z! = myfunc(y!)
show(z!) // Shows 5.
Owing both to the new implementation of RPGCode and this ambiguity of ReturnMethod(), its dual-functionality cannot be maintained. Instead, a new way of updating variables inside methods is provided: passing 'by reference'; this brings RPGCode more into line with languages such as C++. I don't want to go into the mechanics of 'references' here - they may be expounded at a later date (or try a net search). The new syntax is:
method myfunc(&x)
x = 5;
y = 3;
myfunc(y);
show(y); // Shows 5.
An ampersand (&) is prefixed to the desired variable in the method declaration, and any assignment to that variable within the method updates the variable in the program that is passed in. This is the only valid use of the & sign; it cannot be used outside a method declaration and cannot be used to obtain references. ReturnMethod() still functions to give the method a return value, as can the 'return' keyword (as in other languages).
Main File Editor
A couple of token images to break up the text: movement style controls have been added to the main file editor to toggle keyboard and mouse movement. The dual cursor keys - numberpad controls have been replaced by a user-assigned array of key assignments that can handle most keys. Dual control is no longer provided, one must use either the cursor keys or the numberpad keys, or a user-defined set (such as W-A-S-D). Diagonal movement caused by pressing two keys together can be disabled. These cannot be altered at runtime.
![](vault/documents/1087.png)
Secondly, options have been added to allow users to display various vectors to aid debugging and navigation. The colour of navigation vectors can be altered; the colour of board-set vectors cannot (these are intended only for debugging). These cannot be altered at runtime.
![](vault/documents/1088.png)
Lighting
An ammendment to the previous update's assertions is required following tester feedback: code has been added to apply the Ambient Level to board images and animation image file frames in both windowed and fullscreen mode. This feature mirrors the current tile functionality of the ambient level, and is applied to the images' data. This makes the process slow, since the images must be reloaded when the level is changed.
To clarify:
- No sub-tile shading or lighting is provided; the graphics engine is not powerful enough at present.
- Tile shading and lights are not applied to non-tile images on boards or sprites.
- A single shading and lighting layer is provided that may be positioned above any layer and casts onto all tiles on layers below.
- The ambient level is applied only to board tiles, board images (including background image), and tiles and image files in sprite frames, in both fullscreen and windowed modes.
```
method myfunc(x!) {
 x! = 5
 ReturnMethod(x!)
 }
 y! = 3
 myfunc(y!)
 show(y!) // Shows 5.
```
Is the same as...
```
method myfunc(&x) {
 x = 5;
 }
 y = 3;
 myfunc(y);
 show(y); // Shows 5.
```
???????????????
You have got to be joking me!
Even in C++, this should not hold ture.
Since when did "functions" with values of a local scope carry out into the main body of the program without using the RETURN command line?
(or are all function varialbes for RPGCode now Global scope now?)
I don't know, it just seems really odd to me after reading those lines of code.
Now, if you are trying to pass a new variable into the same function for a second set of calculations, why not use RECURSION?
I know parsing recursion with all the Pointers in "Free Store" memory is a pain and could cause memory leaks. If this is what you're trying to accomplish, I think it's best to learn how to do that, rather than being able to pass a value from a local function scope to global scope without using the RETURN call.
The whole point of a function is the RETURN a value to global scope, and keep any values in the Local scope stay in that scope unless returned using the proper command.
If you say:
```
method myfunc(&x) {
 x = 5;
 }
```
then nothing after that function call should have the value 5 right after when you display it to screen.
(well, in proper high-level code context that is)
If I'm inturpreting this new function implementation incorrectly, please tell me what you mean exactly.
```
void func(int &x)
```
not look familiar?
Please, don't try to sound clever when you don't know what you're looking at.
Game Creation | -- Audio | -- Design | -- Graphics | -- | -- 3D | -- | -- Boards | -- | -- Sprites | -- | -- Other | -- RPG Code | -- | -- Canvases | -- | -- Classes | -- | -- Custom Systems | -- | -- Tips & Tricks | -- | -- Functions | -- | -- Other | -- Writing RPG Toolkit | -- News | -- Tutorials Community | -- News | -- Games | -- Contests | -- Interviews | -- Comment | -- Other
All Categories Game Creation | -- Audio | -- Design | -- Graphics | -- | -- 3D | -- | -- Boards | -- | -- Sprites | -- | -- Other | -- RPG Code | -- | -- Canvases | -- | -- Classes | -- | -- Custom Systems | -- | -- Tips & Tricks | -- | -- Functions | -- | -- Other | -- Writing RPG Toolkit | -- News | -- Tutorials Community | -- News | -- Games | -- Contests | -- Interviews | -- Comment | -- Other
![Click for more details.](forum/images/avatars/414010245455e133d2ca5b.png)
November 30th, 2006
Who's Online: [????](community.php?user=5812), [bexta](community.php?user=15731), [Dan](community.php?user=7), [Fabian](community.php?user=9965), [Gauntlet](community.php?user=12781), [gcn_zelda](community.php?user=18), [Ivan](community.php?user=209), [Juice](community.php?user=7931), [Kizuku Kanshi](community.php?user=15727), [Montai](community.php?user=39), [Mr Picso](community.php?user=3699), [Ostridge](community.php?user=10971), [Piper730](community.php?user=15602), [Quake](community.php?user=5114), [riryoku](community.php?user=15092), [rpg gamer 17](community.php?user=12066), [SuperIsoRPG](community.php?user=9987), [tc](community.php?user=4943), [The_Sleeping_Dragon](community.php?user=48), [Xioyn](community.php?user=13739), [zyrshnikashnu](community.php?user=254)

## Overview

[code]method myfunc(x!) {
show(y!) // Shows 5.[/code]
[code]method myfunc(&x) {
show(y); // Shows 5.[/code]
}[/code]

### DarkElite · 2006-12-01 11:20 · #c1

*groan* Why can't I have this thing NOW?
I'm dying here. :D

### UltimaWizard · 2006-12-01 18:28 · #c2

I have to say, this is advancing.
I'm gonna break from what everyone else says with the whole 'HURRY IT TEH F UPXORS!' thing, and say take some more time on this, it's gonna easily be as powerful as any industry-grade utility when you get done.
Besides, I wanna make Ander's Journey a full 3.0.6 game cuz I'm funny (or suicidal) like that.

### Icbim · 2006-12-01 21:59 · #c3

Oh my god, that's so cool!

### John@aljo · 2006-12-02 04:25 · #c4

pretty nifty. Yall are doing a great job there.

### ???? · 2006-12-02 20:57 · #c5

Sounds good and all. Hope it gets released soon.

### spicydeath82 · 2006-12-03 00:36 · #c6

you can't see it but right now i'm doing my happy dance!

### Moo Of Doom · 2006-12-03 20:13 · #c7

That all sounds really cool! I'm loving the new parameter convention since I've always been annoyed by the ambiguity of ReturnMethod.
How does mouse movement work? Like an RTS - you click somewhere and the player finds a path there and walks? Would it be possible to have Overlay buttons, etc. drawn onto the screen in such a way that clicking them triggers an action (like opening the inventory or quest book) WITHOUT causing the player to move there? That's something I'd love to have answered.
Oh, and speaking of LEFT and RIGHT, I hope you are aware that currently, Get() has these reversed for some reason. When you press left, Get() returns "RIGHT" and vice-versa.

### Delano · 2006-12-05 09:47 · #c8

Thanks for the comments guys.
@Moo: Yeah, it's point-and-click movement - have a look at http://toolkitzone.com/library.php?doc=41. There's currently no way to define areas of the screen that would not trigger movement. It would probably be pretty easy, but there's hardly any demand for it =P One might be able to achieve it in a convoluted way using MouseClick() in a thread, though I suppose that entails the previous problems you were having with that function.
Yeah, we've known about Get() for a while. It was decided to leave it be in the interests of backwards compatibility.

### Sir Baka Jones · 2006-12-05 21:00 · #c9

I'm not too sure... Will this be TK V. 3.0.7 or TK 4?

### Dude Man · 2006-12-06 01:46 · #c10

Looks good. Hope this works on my computer.

### TheOne102188 · 2006-12-11 18:40 · #c11

WOW, I like the way the code is evolving into more of a programming language like c++, but is still geared toward games. Simplicity is the best asthetic.
I think this should be toolkit 4, because there is a big difference between an upgrade and a whole new program.

### polraudio · 2006-12-15 00:37 · #c12

If this gets any better i just might kill over and die. i agree with "TheOne102188" it should be toolkit 4. so many changes. anyways keep it up cant wait.

### comfox · 2006-12-15 13:42 · #c13

Wow, this is looking really good. The changes in rpgcode seem to be making it much more like "real" languages, which is definately good. I was looking at tk2 the other day, and rpgCode2 is really appalling xD. Good work...
BTW, Delano, did I understand you correctly that Get() is going to continue returning "RIGHT" for left and "LEFT" for right? Oh, and do you know whether some form of support for saving quotation marks in string variables or writing them to files is going to be included--and whether arcsin and arccos (or at least arctan) are going to be included after all, or if Colin intends us all to be forced to use his plugin?
Oh, and at you tk4-clammering people: It can't be tk4 because of legal issues, thus it is tk3. Haven't you heard that said before? Besides, to be tk4 it would really have to be a complete rewrite of trans3 and tk3, which I don't believe it is. However, to the dev people, why isn't this 3.1.0--it seems like a recoding is a pretty major revision? There was a rumor a while back that you might bump up the version number after testing; does that have any truth to it?

### Delano · 2006-12-17 17:13 · #c14

Comfox: yes, Get() will continue to invert 'left' and 'right'. I haven't seen any quotes-in-strings yet, that's Colin's area. We're not going to add the inverse trig functions, so you'll have to use a plugin I'm afraid.

### rpgmaster · 2006-12-19 19:36 · #c15

There is actually sprite vectors. I guess I never noticed before. Sweet.

### TKFanBoy · 2006-12-28 22:03 · #c16

LMAO...this is very tempting...I'd say i'm better off without reading these,lol cuz all these updates are giving me urges

### justjokinaround2009 · 2006-12-28 22:13 · #c17

I want this NOW!

### decker666 · 2006-12-31 08:29 · #c18

maybe give us just a nibble of power? a partial beta, something to abide this thrist for the...
[lvl3.0.7] ULTIMA RPGTK - "in Massive strain to brain trying to comprehend the awesomeness of its relese, you asplode, and become UB3R 1337, eliminating all TKZ staff."
:b cant wait for final...[though i may be dead by its relese,REMEBER ME!!!]

### SomeNick · 2007-01-05 17:26 · #c19

While I have only fumbled with the Toolkit a little bit (and that maybe a year ago), I still must say that the creators have been doing quite some terrific job. I might use Toolkit someday, too (if I can convince myself to get out of Flash 8 for a while, lol)

### zeldrake · 2007-01-08 20:49 · #c20

this cant become toolkit 4 because we havent got one actuly good tk3 release

### Dredogol · 2007-01-20 20:39 · #c21

Umm...
Code:

### Xavier · 2007-01-21 22:42 · #c22

Dredogol, you seemed to have **completely** missed what the code was showing you and also not bothered reading the explanation that goes with it.
As it clearly details, the ampersand (&) before the parameter x (as in, &x) denotes it as being **passed by reference**. As anyone with experience in programming will know, in the example given this means that instead of x being assigned the value of y, it is actually a reference to y. So if you change the value of x within the function, you're actually changing the value of y.
Take time to actually read the text that accompanies the code examples in future.

### Delano · 2007-01-22 09:53 · #c23

I'm sorry, but I must take exception at this, dredogol; do you even know what you're talking about? Have you ever used references in C++? Does
Code:

### Dredogol · 2007-01-22 23:48 · #c24

Sorry, over the past 2-days, I began reading about **references**, and I learned a crap load about them and how they're used in **RESOLVE C++** our university uses.
Yes, I now know those are references, and whatever values changes inside the fucntion that was passed in will change on the global scope as well.
The interesting thing is, I've hated RESOLVE C++ for the past 1.5 years, and I now after 1-day I love it, lol.
Basically, every integer/char/etc. is a **reference** which allows for easy datastructure implementation (for us students without all the & and * sings). On top of that, we have something called **Procedure_Bodies**, were anything done in that function will be passed out (as references) rather than a normal function.
Quite useful if you ask me. We don't have to put in all those Pointers or References, all done for us.
Only down side is... we were never taught this is how the RESOLVE foundation worked, so I never had any idea how **procedure** function, or Binary_Trees were coded and used the **heap** (free-store) efficiently.

### Casimir · 2006-12-01 21:59 · #c25

Oh my god, that's so cool!

### Auron · 2006-12-02 20:57 · #c26

Sounds good and all. Hope it gets released soon.
