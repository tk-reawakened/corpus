---
kind: file
id: "toolkitzone.com/358"
site: "toolkitzone.com"
title: "Phoenix"
original_url: "http://toolkitzone.com/files.php?file=358"
written: null
date_confidence: "unknown"
updated: null
captured: ["20040617052315", "20041031040106", "20041106004305", "20070323044039"]
author: "computerdude800"
repliers: ["Greg", "Colosseus", "Euix"]
authors: ["computerdude800", "Greg", "Colosseus", "Euix"]
comments_present: 26
uploader: "computerdude800"
f_category: "All Categories Audio | -- Background | -- Effects | -- Other Graphics | -- Animations | -- Battle Backgrounds | -- Other | -- Tilesets | -- | -- Buildings (Exterior) | -- | -- Buildings (Interior) | -- | -- Characters | -- | -- Collections | -- | -- Items | -- | -- Monsters | -- | -- Other | -- | -- Terrain RPG Code | -- Custom Systems | -- Methods | -- Other | -- Plugins"
converter_version: "2"
source_captures:
  - {path: "wayback/toolkitzone.com/fileman.php__id_5_file_358", captured: "20040617052315", sha256: "1989b66c23b2241a0d4c11ea64c27e69c83834f5721ab17f8ae652f0187cdc5f", wayback_url: "https://web.archive.org/web/20040617052315/http://www.toolkitzone.com/fileman.php?id=5&file=358"}
  - {path: "wayback/toolkitzone.com/fileman.php__id_3_file_358", captured: "20041031040106", sha256: "af3ced250e13a7dba862144135a0eda4de56408d6a9ff27d7fcbe1cadd66cb9b", wayback_url: "https://web.archive.org/web/20041031040106/http://www.toolkitzone.com/fileman.php?id=3&file=358"}
  - {path: "wayback/toolkitzone.com/fileman.php__id_7_file_358", captured: "20041106004305", sha256: "ecc3785cdcbc47100c8f563062191a712a5f542ca12a0530d46cbaf23e840b58", wayback_url: "https://web.archive.org/web/20041106004305/http://www.toolkitzone.com/fileman.php?id=7&file=358"}
  - {path: "wayback/toolkitzone.com/files.php__file_358", captured: "20070323044039", sha256: "df9ca7205242392511e3fb95092b74c8b25678bfec5245d51a75d27e071ea18d", wayback_url: "https://web.archive.org/web/20070323044039/http://toolkitzone.com/files.php?file=358"}
---

# Phoenix

v2.1
Monday 7.07am, March 1st 2004
Monday 7.25pm, April 19th, 2004
Fierce battles, or collaberation, seems to work wonders. This time the release of Phoenix is great! Plugin system, recoding of the editor itself, much smaller size, and project files are just some of the new features. Try it out. This release has a few bug fixes.
hey If you guys find errors and crap like some of you posted above than email me the error number and the promblem ocuring. my email adress is or if that dosent work than (redacted: email). Thanks
Don't have AIM, but I got MSN Messenger... (redacted: email)
Who's Online: [7LegionArmy](community.php?user=7614), [G_Dragon](community.php?user=2147), [joenorton](community.php?user=1452), [k-hos](community.php?user=13905), [Moonews](community.php?user=19), [Occasionally_Correct](community.php?user=94), [RainboKat](community.php?user=9667), [slipknot42388](community.php?user=9204)

### Greg · 2004-03-03 02:59 · #c1

Not too bad. Looks promising if more features are added in future releases. However, I only use the TK's prg editor. It's easier than external editors. Maybe if one was good enough...

### Colosseus · 2004-03-06 18:45 · #c2

It's a great editor, but it's got poor error handling... Dunno if it's only me, but when I try to open paint or calculator I get runtime errors and the program shuts down. Same if I try to add a command from the list to the right... Other than that, it's just as good as it should be to kick some Vortex arse.

### computerdude800 · 2004-03-08 21:27 · #c3

hey If you guys find errors and crap like some of you posted above than email me the error number and the promblem ocuring. my email adress is or if that dosent work than (redacted: email). Thanks

### Colosseus · 2004-03-09 10:33 · #c4

Uhm, another thing, the line numbers seem to be overlapping the code... Dunno if it's just Windows 98 again (damn piece of crap), but it's annoying. Btw the errors I've experienced are:
When I double-click on a command on the right this is what I get up:
Run-time error '91':
Object variable or With block variable not set
And when I try to run paint or calculator from it, I get this:
Run-time error '53':
File not found
... But those are the only flaws I can see (except from the line numbers of course). Good job with the rest.

### computerdude800 · 2004-03-11 20:21 · #c5

Im going to try to fix that but the main problem with that is that your OS is Windows 98. The file not found is because Phoenix is going to open a directory that is only in Windows XP. And the Double click on the command list is what I cant explain, it seems to me that this error is regulated to the fact that your OS is Win 98. So since I dont have 98 would tell me the directory in which MSPaint is in and the Calculator program. I will do my best to fix this problem. Thanks

### Colosseus · 2004-03-13 13:23 · #c6

Windows 98 keeps those programs (paint and calculator) in C:/Windows/
Paints name is pbrush.exe
Calculators name is calc.exe
Hope that helps!
Btw, could you tell me what the file names and paths of Paint and Calculator are under Windows XP?

### computerdude800 · 2004-03-15 01:56 · #c7

oh ok, Your probally looking for the pasth cuz ur making a program to right? i think its RedRose or something-pad, dunno, well I would fix the problem, but I just realesed v1.2 so ill fix it in v1.3 , anyway the paths for Paint and Calculator in XP are,
C:WINDOWSSystem32calc.exe
C:WINDOWSSystem32mspaint.exe
Just curious, what language are you writing your program in?

### Colosseus · 2004-03-15 21:11 · #c8

I do Redrose in Delphi 7 - it's a great language and easy to learn.

### Euix · 2004-03-18 02:09 · #c9

ComputerDude, since you are using VB use the Shell command, but don't include the entire filename of Paint or Calculator. Since they are in the System folder they can be called like this:
Shell "mspaint"
- or -
Shell "calc"
Although, you can also you a little error checking "Check the number of the error, if it's 53.. then...". 53 would be file not found, so if the error number is 53, simply have it direct the user to "pbrush" instead of "mspaint". This would fix some problems for Win9x users.

### computerdude800 · 2004-03-18 06:13 · #c10

Thanks Euix, duelly noted

### Colosseus · 2004-03-18 13:30 · #c11

Stop fighting, dudes! I must admit, you still haven't fixed the Win9x problems as you said you would, computerdude. And you, Euix, really do have a lot to do to catch up with computerdude. You're both right, okay? Happy?

### computerdude800 · 2004-03-18 16:41 · #c12

I wasnt fighting, i was merely stating the truth. Yea I forgot to add the Win9x stuff, ill put it in for v1.4

### Colosseus · 2004-03-18 18:59 · #c13

Yeah, k... Lol, this is just like WW2, everybody defending THEIR case (which now is their RPGCode editor) and being picky on others. Hehe. Hmm, I'm kinda curious, how did you make your media player run externally although it has no .exe in the directory?

### computerdude800 · 2004-03-18 20:11 · #c14

Its not being run externally, its just looks like it.

### Colosseus · 2004-03-19 13:13 · #c15

Cool! But hey, listen, how about making an external version of it too? I mean, I've made a media player in the newest version of Redrose (which is awaiting acceptance), and I've asked Vampz if he could add an "utilities" sub-zone under the sounds section too! Would be cool, don't ya think? Sound editing utilities could be the next big thing here at Toolkitzone :D

### computerdude800 · 2004-03-19 16:31 · #c16

yea sounds pretty cool, but if I make an eternal version ill have to beef it up with features.

### Colosseus · 2004-03-19 19:13 · #c17

You do that. It oughta be a success! My media player named Bluerose was actually an internal player, but I decided to extract it and run it externally so that you can listen to music even when Redrose is not running.

### computerdude800 · 2004-03-19 20:39 · #c18

I might do it. Hey do you have AIM? If you do can I have your sn, I would like to talke to you some time.

### Colosseus · 2004-03-19 20:47 · #c19

Don't have AIM, but I got MSN Messenger... (redacted: email)
I'm downloading AIM now - should be up in a minute!

### computerdude800 · 2004-03-19 20:51 · #c20

alright cool, when you get AIM just tell me your SN

### Colosseus · 2004-03-19 22:50 · #c21

My SN is "colosseusdude"

### computerdude800 · 2004-03-23 01:29 · #c22

Im going to fix the Copy/Paste thing in v1.4, so wha do you guys think?

### Colosseus · 2004-03-23 17:38 · #c23

Phoenix 1.4 rox - only a few steps and Vortex 4 is dead meat!

### computerdude800 · 2004-03-23 23:53 · #c24

thanks man, but VorteX 4 still has a couple of more features that Phoenix dosnet have yet.

### Colosseus · 2004-03-24 20:12 · #c25

Wait 4 it... We have Xperience now =))
We can do it!

### computerdude800 · 2004-03-26 22:58 · #c26

Yea I suppose your right. I can't wait for your or me to beat VorteX, I like VorteX though but its needlessly complicated.
