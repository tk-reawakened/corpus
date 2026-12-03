---
kind: doc
id: "toolkitzone.com/207"
site: "toolkitzone.com"
title: "Progress Update - October"
original_url: "http://toolkitzone.com/library.php?doc=207"
written: null
date_confidence: "unknown"
updated: null
captured: ["20070219211058", "20100101201938"]
author: "Delano"
repliers: ["Avalon", "Burton Productions", "Desh", "Seafroggys", "roy0007", "Bagel", "Rocco", "Verelor", "daman", "Drixinity", "vrn790", "Auron", "seveneternal", "Colin", "Hamster", "Spyder", "Calacruf", "legomaster88", "misticatol", "Zuntyh", "Xavier", "Yammy", "Gooseboy", "Ddragon07", "ekabeht", "The Envy", "RDemusX", "scottreel11", "Dredogol", "????", "Monochrome"]
authors: ["Delano", "Avalon", "Burton Productions", "Desh", "Seafroggys", "roy0007", "Bagel", "Rocco", "Verelor", "daman", "Drixinity", "vrn790", "Auron", "seveneternal", "Colin", "Hamster", "Spyder", "Calacruf", "legomaster88", "misticatol", "Zuntyh", "Xavier", "Yammy", "Gooseboy", "Ddragon07", "ekabeht", "The Envy", "RDemusX", "scottreel11", "Dredogol", "????", "Monochrome"]
comments_present: 40
f_author: "Delano"
converter_version: "2"
source_captures:
  - {path: "wayback/toolkitzone.com/library.php__doc_207_page_1", captured: "20070219211058", sha256: "d67906fa7df1726a65f0e5264a1986aace8df91f3ae820410de532eca30b46c6", wayback_url: "https://web.archive.org/web/20070219211058/http://www.toolkitzone.com/library.php?doc=207&page=1"}
  - {path: "wayback/toolkitzone.com/library.php__doc_207", captured: "20100101201938", sha256: "c35d475dd82cdc1192c7a988bfecb1a406b844d3bd59d50fef401b6bc9219a32", wayback_url: "https://web.archive.org/web/20100101201938/http://toolkitzone.com/library.php?doc=207"}
---

# Progress Update - October

As mentioned in the last update, development has slowed this month due to our other commitments, but progress is still steady.
**Inline Rpgcode functions**
Improvements continue to be made to the RPGCode engine's performance, and a new feature has been introduced: inline functions. The idea of inline functions should be familiar to users of languages such as C++; the concept being that the contents of an inline function are substituted *semantically* (not textually) into the program code wherever the function is called. For instance, consider the following code:
```
inline method add(a, b)
{
   return a + b;
}
x = add(y, z);
```
The above code will be transformed at run-time (no design-time substitution takes place) into:
```
x = y + z;
```
Use inline functions when the amount of code in the function is small and simple; they may improve the performance of your code!
**Lighting and shading**
The implementation of the lighting system has changed slightly for the next release, both to make it more user-friendly and to improve its performance. In 3.0.6 there are two styles of lighting available: tile-level lighting applied through the board editor and the screen-level 'ambient level' handled through the board editor and the 'ambient variables' (e.g. AmbientRed!). The method of applying tile-level lighting is tedious at best, since it is set only when laying tiles. A limited capability of creating spotlights and gradients is also available. The ambient level is limited in its scope and is only applied to board and sprite tiles.
Lighting in the next release aims to address these issues; firstly 'lighting' has been split into three groups: tile shading, dynamic lighting and an ambient level. Tile shading describes the tile-level lighting above, but has now been decoupled from the tiles: tile shades can be drawn and manipulated on the board in exactly the same way as tiles can. Previously, a lighting layer existed for each tile layer, each of which was only applied to its associated layer - leading to a lot of redundancy. Tile shades are now applied to a single 'shading layer' that may be located above any tile layer and whose contents is *cast* onto tiles on all layers below it. The convention with which lighting is currently applied enables a standard upgrade process, which should suffice for the large majority of lighting users.
![TBD](vault/documents/1009.png)
*Left - current lighting (3.0.6); right - new lighting*
Dynamic lighting is the name given to lighting objects such as the spotlight and gradient; they are now 'dynamic' in the sense that they are decoupled from tile shading and can be manipulated in the board editor in a more comprehensive manner than at present. Each 'light' is represented on the board through a vector defining its range and axes, whose points can be manipulated like a collision vector. Lights are applied to the tile shading layer in tile units, but are only merged with the shades at run-time. Lights are treated in the same way as tile shades, and are applied to all tiles on all layers below.
![TBD](vault/documents/1010.png)
*A gradient light and a spotlight with the lighting toolbar visible*
Ambient level: presently the ambient level is applied only to tiles on the board and in sprite animations, it is not applied to non-tile images. Applying real-time changes are extremely slow. An attempt to address these issues has been made and a partial solution reached: by utilising the hardware's *gamma ramp* the colour scheme can be adjusted without altering the game's colour data. Using it, the ambient level is applied to the entire screen: boards, images and sprites as well as menus and battle systems. However it can only be used in fullscreen mode, and so the old implementation remains in windowed mode and for those graphics cards that do not support the gamma ramp.
A new function has been introduced to simplify the ambient level: setAmbientLevel(r, g, b); -- this sets the level and redraws the screen. Currently, changes to the reserved variables (e.g. AmbientRed!) must be followed by a ForceRedraw(); to apply them. Note that the reserved variables are still valid.
And finally, to resolve any ambiguities:
- No sub-tile shading or lighting is provided; the graphics engine is not powerful enough at present.
- Tile shading and lights are not applied to non-tile images on boards or sprites.
- A single shading and lighting layer is provided that may be positioned above any layer and casts onto all tiles on layers below.
- Dynamic lights cannot be edited at run-time.
- In windowed mode, the ambient level is applied only to board tiles and tiles in sprites.
- In fullscreen mode, the ambient level is applied to the entire screen.
We would again like to thank you for your support and patience as we work towards the next release.
October 15th, 2006

## Page 1

Game Creation | -- Audio | -- Design | -- Graphics | -- | -- 3D | -- | -- Boards | -- | -- Sprites | -- | -- Other | -- RPG Code | -- | -- Canvases | -- | -- Classes | -- | -- Custom Systems | -- | -- Tips & Tricks | -- | -- Functions | -- | -- Other | -- Writing RPG Toolkit | -- News | -- Tutorials Community | -- News | -- Games | -- Contests | -- Interviews | -- Comment | -- Other
All Categories Game Creation | -- Audio | -- Design | -- Graphics | -- | -- 3D | -- | -- Boards | -- | -- Sprites | -- | -- Other | -- RPG Code | -- | -- Canvases | -- | -- Classes | -- | -- Custom Systems | -- | -- Tips & Tricks | -- | -- Functions | -- | -- Other | -- Writing RPG Toolkit | -- News | -- Tutorials Community | -- News | -- Games | -- Contests | -- Interviews | -- Comment | -- Other
Who's Online: [????](community.php?user=5812), [bexta](community.php?user=15731), [Dan](community.php?user=7), [Fabian](community.php?user=9965), [Gauntlet](community.php?user=12781), [gcn_zelda](community.php?user=18), [Ivan](community.php?user=209), [Juice](community.php?user=7931), [Kizuku Kanshi](community.php?user=15727), [Montai](community.php?user=39), [Mr Picso](community.php?user=3699), [Ostridge](community.php?user=10971), [Piper730](community.php?user=15602), [Quake](community.php?user=5114), [riryoku](community.php?user=15092), [rpg gamer 17](community.php?user=12066), [SuperIsoRPG](community.php?user=9987), [tc](community.php?user=4943), [The_Sleeping_Dragon](community.php?user=48), [Xioyn](community.php?user=13739), [zyrshnikashnu](community.php?user=254)

### Avalon · 2006-10-15 22:28 · #c1

Yay lighting! Although I mostly am looking forward to the speed issues being fixed, it's a pretty good idea to finally get the tile lighting easier to manage. ::Looks at bottom:: Wait... ForceRedraw() currently works in 3.0.6? o_o Or does that mean in 3.0.7? ... ::Leaves to try it again::

### Burton Productions · 2006-10-15 23:00 · #c2

This will make lighting that much easier

### Desh · 2006-10-15 23:06 · #c3

i wont have to make so many of the same bitmaps with different gradient colors!

### Seafroggys · 2006-10-16 00:02 · #c4

I'm in love with the lighting. This is what we've been needing since version 2.07!

### roy0007 · 2006-10-16 00:22 · #c5

does this mean that Tk 3.0.7 will not be released october? ah man and i really wanted to see FT get started

### Bagel · 2006-10-16 00:31 · #c6

@roy0007: Tk 3.0.7 was never supposed to be released in October. There was, and still is, a rumor that it will be released in Octember. However, no official release date has been issued.

### Rocco · 2006-10-16 00:48 · #c7

@Bagel: There will always be a rumor that it will be released in Octember, because Octember is not a set time. It sounds like October - November, but in reality, it is just like saying it will be released the fourth Thursday of next week. It is nonsensical and represents no certain point on a timeline.
And I'm quite excited, both for the inline methods and lighting. I never imagined you would be able to declare a method as a certain type. Kudos!

### Verelor · 2006-10-16 01:09 · #c8

Yay, that lighting system is looking delightful.
And of course, absolutely everyone appreaciates updates that make the software run smoother with no tradeoff.
Keep it up, friends.

### daman · 2006-10-16 04:05 · #c9

The toolkit is going to be so different. It will be like starting all over again in the learning of the tool. I am just excited as everyone else! I cant wait!!!

### Rocco · 2006-10-16 20:45 · #c10

Speaking of which, will there be other method types other than inline? And seeing as variables do not need (! / $) to denote them as numerical or literal variables, will there be different variables types? That would be beastie. =)

### Desh · 2006-10-16 20:48 · #c11

@Enzix Octember stands for November i tought it stood for Deceember??
@Desh im cool

### Drixinity · 2006-10-16 20:49 · #c12

I cant wait for 3.0.7!I love the features not to mention the shorter methods:P

### vrn790 · 2006-10-16 23:38 · #c13

@Enzix There will still be different variable types such as:
Cat = "1"
Cat = 1
(The quotes make a difference)
Anyway, nice to see how things are going :)
The lighting is awesome.

### Auron · 2006-10-17 00:32 · #c14

Its good to see lightinng will be made easier, well I hope 3.0.7 gets released soon

### Rocco · 2006-10-17 02:48 · #c15

@vrn790: I knew that there would be both literal and numerical variables, I just wondered if the variable declaration syntax would be changed to resemble other common programming languages, such as C++.
For instance, in many programming languages, variables are declared with the following syntax: *varType* identifier;
I was just wondering if, since the method type(s) were introduced (inline methods), if there would be other method types besides that. I was also curious as to the syntax for declaring variables. If there is just a "universal" variable type ( variable = "Hi" variable2 = 10 ), so no variable type is needed, or if there is some kind of declaration required ( string variable = "Hi" num variable2 = 10 ). I figure they won't go into all kind of primitive data types, but I just wanted to know about that. ;) ~

### seveneternal · 2006-10-17 04:24 · #c16

Sweeeeeeeeeeeeeeeeet.
Can't wait!

### Colin · 2006-10-17 05:07 · #c17

"For instance, in many programming languages, variables are declared with the following syntax: varType identifier;
I was just wondering if, since the method type(s) were introduced (inline methods), if there would be other method types besides that"
*inline* is a calling convention (or lack thereof!). It has nothing in particular to do with the return type of the function.
Variables have "hidden" types used for addition but these are deduced from how they are set; there is no need or desire to specify types in declarations.

### Hamster · 2006-10-17 07:09 · #c18

holy crap dudes.....
dynamic lighting! what a cool idea

### Spyder · 2006-10-17 22:29 · #c19

It's great to see you guys working on features like this, and I was wondering if in the future (ie releases after 3.0.7) we might someday be able to create animated real-time spotlights on the screen, and things like that?

### Delano · 2006-10-18 18:57 · #c20

Perhaps the term 'dynamic' is a little liberal!
Real-time lights and lights cast on sprites is the realm of Direct3D, which would require the ubiquitous graphics engine rewrite. It's certainly viable but it's not something I (or Colin, I expect) are willing to undertake.

### Calacruf · 2006-10-18 21:56 · #c21

Yesss...this'll help alot...!!!!!

### legomaster88 · 2006-10-19 12:30 · #c22

I've only worked with the TK and some VB, so what are inline commands? The example just shows a method adding, and thus I don't see the point (esp. of the method, lol)
And relating to the board above, would that mean that the character could walk into dark/black areas? I can see that it might give a nice effect of clouds with shadows on the ground, but for other places. I barely understand anything.....Such a loser I am.

### misticatol · 2006-10-22 00:29 · #c23

AWSOME!!!

### Zuntyh · 2006-10-24 13:16 · #c24

one minute....so this update....it comes with 3.07 yeah? just the sound of upfdate makes it sound like you can download this rigyt now

### Xavier · 2006-10-24 16:38 · #c25

Things like "Progress Update", "development has slowed this month", "lighting system has changed slightly for the next release", "Lighting in the next release", "as we work towards the next release", quite easily suggest it's not ready to download right now.
Heh.

### Yammy · 2006-10-28 15:55 · #c26

Administrator Xavier, can you download it right now?

### Gooseboy · 2006-10-29 18:29 · #c27

I dont know why this verison is still 3.0.7. This shoud be like 3.1 or something...

### Yammy · 2006-10-30 00:26 · #c28

It's still be 3.0x until version 3.09, probably.

### Ddragon07 · 2006-10-30 19:32 · #c29

I know you have been asked this a thousand times, but when will the 3.0.7 finally get here?! It looks sweet!

### ekabeht · 2006-10-31 01:09 · #c30

October is one day from over, where is 3.0.7? I've heard that it's coming out in "octember" [October] Let's see, it can't be October of 2007 because it's almost done, so it must come out between now, and 11:59:59 Halloween night. Unless the "octember" person was mistaken. I won't re-instal (had it, stopped using it, wanted back, noticed new one) l 3.0.6 because I don't want to re-uninstall it so I can use 3.0.7. I'm wanting it soon, patience is running out!!!
Other than time, I think it's doing a good job. When it does come out, hopefully within now and Thanksgiving, I'm going to restart the game that I had in 3.0.6
**BTW**: When does 3.0.7 come out???

### Yammy · 2006-10-31 02:58 · #c31

If you'd use modern logic, Octember means "Sometime from October to December". It still has 2 months left.

### Xavier · 2006-10-31 16:21 · #c32

"Octember" is not an actual month or group of months, it was a passing joke by Colin a long time ago that was adopted by some people in the community. The next release is ready when it's ready.

### Yammy · 2006-11-01 01:20 · #c33

Administrator, you just practically copied what I said in an earlier post. I deserve some sort of Mod-ship for such actions.

### The Envy · 2006-11-05 05:21 · #c34

My, we may have to post disclaimers everywhere.
"Octember is NOT a real month. It does not exist. 3.0.7 will be released when it is finished, not in 'Octember.'"
"This 'Progress Update' means that the program is NOT ready to be downloaded. It is not available. This simply shows what work we have done (progress) for the current month."

### ekabeht · 2006-11-07 23:18 · #c35

Please read "Percent of Progress" under the Site Discussion Forums. This is a suggestion for the site and one for the toolkit.

### RDemusX · 2006-11-15 10:34 · #c36

Dude ... that had to have been one of the funniest posts I've read in awhile ... and I look forward to reading more of your posts.
RDX

### scottreel11 · 2006-12-05 01:46 · #c37

wow this has changed since i was last on here

### Dredogol · 2007-01-20 20:25 · #c38

Ahh, very nice to know we can apply the same lighting to all layers of the map through one command rather than each layer.

### ???? · 2006-10-17 00:32 · #c39

Its good to see lightinng will be made easier, well I hope 3.0.7 gets released soon

### Monochrome · 2006-10-18 21:56 · #c40

Yesss...this'll help alot...!!!!!
