---
kind: forum-thread
id: "toolkitzone-forums/11312"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "toolkit 2.x support"
skin: "phpbb2"
thread_id: "11312"
title: "Speech bubbles"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=11312"
written: "2004-11-13T13:10:00"
last_post: "2004-12-05T16:28:00"
date_confidence: "exact"
captured: ["20050115140523", "20050122222839"]
author: "Night_Elf"
repliers: ["Dont_Think_So", "Night-Elf"]
authors: ["Night_Elf", "Dont_Think_So", "Night-Elf"]
posts_present: 16
pages_present: [1, 2]
pages_total: 2
posts_per_page: 15
complete: true
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__p_135073_amp_", captured: "20050115140523", sha256: "775ac62a43b7a1bdb360df6e599aadb58f85b8c1d76f3df1ceed9ef5424de9a5", wayback_url: "https://web.archive.org/web/20050115140523/http://www.toolkitzone.com:80/forums/viewtopic.php?p=135073&amp"}
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_11312_amp_", captured: "20050122222839", sha256: "97e55ea12a73789b661be75ff5312c00cac205f6b6627fcc2b64e05ab9f4a292", wayback_url: "https://web.archive.org/web/20050122222839/http://www.toolkitzone.com/forums/viewtopic.php?t=11312&amp="}
links: []
---

# Speech bubbles

### Night_Elf · 2004-11-13 13:10 · #B124679

I had this idea to make the characters talk with speech bubbles.
In theory the idea should have worked, but I'm having difficulty getting the bubble to appear EXACTLY where I want it ... (i want it to appear preferably above and slightly to the left or right of the player)
I had some ideas but so far I've been unsuccessful ...
help would be appreciated - assuming this is actually possible, but on paper it was a great idea.

### Dont_Think_So · 2004-11-14 20:16 · #B125251

It should be pretty simple, especially with canvases.

### Night_Elf · 2004-11-15 09:28 · #B125505

I thought it would be simple. I kind of had the whole idea planned out in my head but when it came to actually coding it I couldn't get the speech bubble to appear exactly where i wanted it.
I reckon that the best idea would be to use the code which gets the user tile (i cant remember it off by heart n i aint on my own comp ... but u knw the one i mean Wink )
Anyway, that was brilliant but i need to get the PIXEL at the top right hand corner of the tile other wise the speech bubble has to appear as a tile which is just way to small and i dont even think it will work.
I need to find out how to get the pixel at the top right hand corner of the tile the player (or NCP) is standing on ...
Would help if TK were on this comp ... ill need to work it out when i get home

### Dont_Think_So · 2004-11-15 23:38 · #B125686

Remember that when you have tiles, the pixels are:
Pixelx! = Tilex!*32-32
Pixely! = Tiley!*32-32

### Night_Elf · 2004-11-16 18:28 · #B125882

Ah YES! Thats what i wanted to know!
No doubt another hiccup will arise, but for now that was the thing i needed to know!
Damn lack of maths knowledge foils me up again.

### Night_Elf · 2004-11-20 13:17 · #B127617

Need to check something.
While walking playing the game is the player the TARGET entity?
How do I make him the TARGET entity if he isn't?
Heres my code so far -

**Code:**

```
#Method speech()

{

#TargetLocation(posx!, posy!)

#SetImage("speech1.gif", posx!, posy!, wide!, high!)

#txtposx!=posx!

#txtposy!=posy!

#Text(txtposx!,txtposy!,"<dia$>")

}
```

Two problems - 1: the text appears in the right place but the bubble appears in the top corner of the board
2: I want to make the background of the speech bubble image transparant.

### Dont_Think_So · 2004-11-20 19:10 · #B127662

1) The problem with your image is that TargetLocation returns tiles. So, you need to convert those to pixels (using the formulas I showed earlier).
2) Use SetImageTransparent(image$,x!,y!,width!,height!,red!,green!.blue!)

### Night_Elf · 2004-11-20 19:25 · #B127669

Thanks.
One more thing and then hopefully i should have a finished speech bubble program.
Is it possible for me to use a variable or sumfink to change the filename of the speech bubble? Cos sometimes depending on where the player is standing the speech bubbles tail is facing the wrong way

### Dont_Think_So · 2004-11-20 20:59 · #B127699

Yeah.
Direction$ = "Left"
SpeechBubble$ = "speech" + Direction$ + ".gif"
Setimagetransparent(SpeechBubble$,...)
Then, you could change "Left" to right, and "SpeechRight.gif" would be used.

### Night_Elf · 2004-11-21 18:31 · #B128017

Thanks again.
I'll try that out in a bit, hopefully it will work like a charm and I may stop bothering the good good people of toolkitzone.

### Night-Elf · 2004-11-25 22:19 · #B130208

I changed the e-mail address on my profile and can't log in - rar!
Anyway, I did the transparant image command thingy yet still it has a background! Rar!
Anyone ken why? (Before we ask the backgrounds RGB value is 0,255, 0 and that IS what i typed in the command)

### Dont_Think_So · 2004-11-27 07:07 · #B130854

Paste your exact code.

### Night_Elf · 2004-12-04 18:41 · #B134598

Sorry about how long that took - my account kind of got deactivated Shocked
Heres my seriously screwed up code ...

**Code:**

```
#Method speech()

{

#TargetLocation(posx!, posy!)

#posx2!=posx!+1

#posy2!=posy!-2

#Pixelx! = posx2!*32-32

#Pixely! = posy2!*32-32

#pixelx! = pixelx!-27

#SetImageTransparent("speech1.bmp", pixelx!, pixely!, wide!, high!, 0, 225, 0)

#txtposx!=pixelx!-1

#txtposy!=pixely!-1

#Text(txtposx!,txtposy!,"<dia$>")

#ColorRGB(225, 225, 225)

}
```

### Dont_Think_So · 2004-12-04 21:11 · #B134671

You set "225" instead of "255". Fix that typo and you should be fine.

### Night_Elf · 2004-12-05 16:07 · #B135068

ah tis always silly little things that gets me isn't it, never the big fancy mistakes any fool could make ... Embarassed

### Night_Elf · 2004-12-05 16:28 · #B135073

YAY! It works! Very Happy
