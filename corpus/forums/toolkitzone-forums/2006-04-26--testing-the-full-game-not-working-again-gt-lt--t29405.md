---
kind: forum-thread
id: "toolkitzone-forums/29405"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "Toolkit Discussion"
skin: "phpbb2"
thread_id: "29405"
title: "Testing the full game not working again.... &gt;.&lt;"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=29405"
written: "2006-04-26T18:46:00"
last_post: "2006-05-01T19:15:00"
date_confidence: "exact"
captured: ["20060513213747"]
author: "Lisha"
repliers: ["RayIsMe", "iFrog", "Euix", "Caliber Mengsk", "Delano", "OBCT"]
authors: ["Lisha", "RayIsMe", "iFrog", "Euix", "Caliber Mengsk", "Delano", "OBCT"]
posts_present: 12
pages_present: [1]
pages_total: 1
posts_per_page: 15
complete: true
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_29405", captured: "20060513213747", sha256: "fa196e1f4f5b31cc9a7dea7e15db3960a490afda70309eae64720d5df26765c2", wayback_url: "https://web.archive.org/web/20060513213747/http://www.toolkitzone.com/forums/viewtopic.php?t=29405"}
links:
  - {url: "http://img.photobucket.com/albums/v443/Caliber/lishaScreen.jpg", status: "external", local: null}
  - {url: "http://img19.imageshack.us/img19/1180/normal5du.png", status: "external", local: null}
  - {url: "http://img78.imageshack.us/img78/6092/mwin5qt.png", status: "external", local: null}
  - {url: "http://img78.imageshack.us/img78/9365/aimee2vu.png", status: "external", local: null}
  - {url: "http://img91.imageshack.us/img91/1062/dissolve9oz.png", status: "external", local: null}
---

# Testing the full game not working again.... &gt;.&lt;

### Lisha · 2006-04-26 18:46 · #B316417

*sigh* Just when I thought it was fixed, too....
I made a post about this about a week or two ago, and the problem is the same:
[quote=My Other Post]>.< I was so reluctant to post here, because I feel like I'm constantly needing help, but bear with me please.
Opening start.prg, and testing it as a program itself, everything works exactly how it's supposed to, transitioning to the next program in new game and all. This is how it looks then (the mwin, mostly), and this is how it's supposed to look:
<http://img19.imageshack.us/img19/1180/normal5du.png>
Now when I run the entire game, however... the start.prg starts up all right and everything, but the same part that you saw the screenshot of above now has transparent text, and when you press a button to go to the next mwin it.... dissolves. I can't think of any better way to explain. Here's a screenshot of it, after the text has started to "dissolve":
<http://img91.imageshack.us/img91/1062/dissolve9oz.png>
I have no idea what's causing this... seems like a bug to me, but I can't be sure (after all, my last "bug" turned out to be a really [REALLY] stupid mistake). At first I thought it was some kind of weird global variable, but since it's at the very beginning of the game nothing has been set yet... darn it! Seems like I walk from one crisis right to the next. It's frustrating as hell. Anyway, any help is much appreciated. [/quote]
Same problem. Here's an example of a program - narrowed down as far I as I could get it - that works when testing but not in the full game:

**Code:**

```
#include "mwin.prg"

cmwin("aimee.png", "Aimee", "Yo.", "Sup.", "My name is spelled funny.", "How ya doing?", "Howdy.")

wait()

cwmincls()
```

And, since that's basically just my mwin, my mwin method is:

**Code:**

```
method cmwin(pic$, name$, line1$, line2$, line3$, line4$, line5$)

{

   font("arial")

   fontSize(18)

   colorRGB(0, 0, 3)

   //save screen

   saveScreen()

   //canvas

   nCnv! = createCanvas(1024, 768)

   setImageTransparent(pic$, 310, 0, 303, 607, 255, 255, 255, nCnv!)

   setImage("mwin.png", 138, 560, 740, 190, nCnv!)

   italics("on")

   bold("on")

   text(9, 33, name$, nCnv!)

   italics("off")

   bold("off")

   text(9, 35, line1$, nCnv!)

   text(9, 36, line2$, nCnv!)

   text(9, 37, line3$, nCnv!)

   text(9, 38, line4$, nCnv!)

   text(9, 39, line5$, nCnv!)

   drawCanvasTransparent(nCnv!, 0, 0, 0, 0, 0)

}

method cmwincls()

{

   killCanvas(nCnv!)

   kill(nCnv!)

}
```

Don't know if that will help at all though...
As usual, help is much appreciated and urgently need! Laughing This is annoying me a lot... but then again, I guess everyone's problems annoy them. ^_^ Also, I'm sorry if I should have just edited my other topic... I wasn't sure if it was too far dead or not to just edit it... I figured that I liked safe better than sorry, though, and just posted again. Sorry if doing this is considered spamming or anything... Sad

### RayIsMe · 2006-04-27 07:14 · #B316602

Lisha,
I tested your code and it worked fine for me. I think it may not be in the toolkit, but in your pictures. could you post your pictures in their original forms so I can try it again with them?
I used graphics from my own mwin and character. However, I did save them as PNGs to make sure that wasn't causing problems.
Here's a screenshot of the test run:
![](http://img.photobucket.com/albums/v443/Caliber/lishaScreen.jpg)
I left if in 1024x768 so you can see the text clearly.

### iFrog · 2006-04-27 15:48 · #B316654

Is it a dynamic disolve, or does the text never fully show up?

### Lisha · 2006-04-27 22:30 · #B316765

RayIsMe - Here is the mwin image:
![](http://img78.imageshack.us/img78/6092/mwin5qt.png)
And Aimee's pic:
![](http://img78.imageshack.us/img78/9365/aimee2vu.png)
iFrog - The text starts out fully there, but transparent... like, you can see straight through the mwin in the shape of the text, and as you press a key it dissolves more and more.
EDIT - Oh, dammit, the background to Aimee's pic is supposed to be white.... I saved the .png with the background trasnparent so the color wouldn't "bleed" when I save it and therefore mess up my transparency... *slaps forehead* oh God maybe that's the problem.. I'll have to test that out when I have the chance...

### Euix · 2006-04-28 01:22 · #B316817

The reason that is happening is most likely because the text is the same color as the transparent color of the canvas you're using to draw to the screen. So change the color of the text to be something other than pure black.
You could do this to make text that looks black (but really isn't):

**Code:**

```
colorRGB(1, 1, 1)
```

Also - why are you using saveScreen? There is no point unless you
also use restoreScreen, which I would do in your cmwincls method.

### Lisha · 2006-04-28 10:00 · #B316902

**Euix wrote:**

> The reason that is happening is most likely because the text is the same color as the transparent color of the canvas you're using to draw to the screen. So change the color of the text to be something other than pure black.
> You could do this to make text that looks black (but really isn't):
>
> **Code:**
>
> ```
> colorRGB(1, 1, 1)
> ```
>
> Also - why are you using saveScreen? There is no point unless you
> also use restoreScreen, which I would do in your cmwincls method.
>

But the text isn't the same color as my transparent canvas... the text is RGB(0,0,3) while the trabsparent color in the canvas is 0, 0, 0
Oh, and savescreen is just leftover from my old mwin... I'll have to add the restore screen to this one.

### Caliber Mengsk · 2006-04-28 13:23 · #B316913

... try changing the color settings for the computer to 16 bit, instead of 32 bit, and I bet it will work.
EDIT: Just to say, I have been having this issue with mono-max for a while... problem is, it only does it on some systems, not all. (mostly nvidia graphics card pc's running in 32 bit color mode.) If changing the colors to 16 bit on your computer works, try putting it back to 32, then in the games settings, put it to 16 bit and try it again and see if it worked. If it did, then pretty much everyone should be able to see it right then... but to let you know, some people will still see it wrong and there really isn't a fix past that, that I know of anyway.

### Lisha · 2006-04-28 22:10 · #B317034

**Caliber Mengsk wrote:**

> ... try changing the color settings for the computer to 16 bit, instead of 32 bit, and I bet it will work.
> EDIT: Just to say, I have been having this issue with mono-max for a while... problem is, it only does it on some systems, not all. (mostly nvidia graphics card pc's running in 32 bit color mode.) If changing the colors to 16 bit on your computer works, try putting it back to 32, then in the games settings, put it to 16 bit and try it again and see if it worked. If it did, then pretty much everyone should be able to see it right then... but to let you know, some people will still see it wrong and there really isn't a fix past that, that I know of anyway.
>

You are my hero. I had my game's graphics set to 16 bit, so I tried changing it to 32 bit - the same that my computer is one - and it worked. Hopefully it'll still work on other computers, though.

### Delano · 2006-04-29 09:15 · #B317156

This problem's occurred because of the conversion from 24-bit to 16-bit colour - the 24-bit rgb(0,0,3) rounds down to a 16-bit pure black. The same thing is happening in some pixels of your character's profile (in the images in your other post).
You could avoid this problem by using a different transparent colour for your canvas rather than black, for instance by drawing a coloured, filled rectangle (FillRect()) after creating the canvas.
Or you could tweak the rgb of your text to something higher so that it converts to an off-black colour, e.g. rgb(0,4,0) or rgb(0,0,8).

### Lisha · 2006-04-29 12:07 · #B317162

**Delano wrote:**

> This problem's occurred because of the conversion from 24-bit to 16-bit colour - the 24-bit rgb(0,0,3) rounds down to a 16-bit pure black. The same thing is happening in some pixels of your character's profile (in the images in your other post).
> You could avoid this problem by using a different transparent colour for your canvas rather than black, for instance by drawing a coloured, filled rectangle (FillRect()) after creating the canvas.
> Or you could tweak the rgb of your text to something higher so that it converts to an off-black colour, e.g. rgb(0,4,0) or rgb(0,0,Cool.
>

That makes sense... *nodnod* But I think I'll just leave the color at 32 bit. Doesn't seem to be a reason not to.

### Caliber Mengsk · 2006-05-01 13:26 · #B317669

Ah, but there is a reason not to. Some (more then you think) Run thier PC at 16-bit color (for instance... TKGB runs at 16 bit color rather then 32) so, it would still look wrong on their computer.
I know you could then just say "Well, can't they just turn up the colors?" but not everyone can, say for instance they are one a work computer, or a school computer. You can't always change the colors... unless you know "other" various ways like I do... But, the thing is, you should base it towards the greater majority and just make it all 16-bit... or do like was suggested and use another color for transparency. Personally I use Pure red or green(lime) and it works just fine... till you try to go to cnvRenderNow! which is ALWAYS set to black... why?.....
..... ask colin or delano that one... I think you should be able to change it just like everyother canvas... but Meh, I doubt they will change it.

### OBCT · 2006-05-01 19:15 · #B317721

Use magic pink for transparency with justice.
