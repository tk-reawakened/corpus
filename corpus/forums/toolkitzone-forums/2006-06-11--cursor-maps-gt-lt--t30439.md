---
kind: forum-thread
id: "toolkitzone-forums/30439"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "RPG Code"
skin: "phpbb2"
thread_id: "30439"
title: "Cursor maps &gt;.&lt;;"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=30439"
written: "2006-06-11T00:31:00"
last_post: "2006-06-11T20:20:00"
date_confidence: "exact"
captured: ["20060612045808"]
author: "Malegnis"
repliers: ["Icbim", "ddl2829", "UltimaWizard"]
authors: ["Malegnis", "Icbim", "ddl2829", "UltimaWizard"]
posts_present: 10
pages_present: [1]
pages_total: 1
posts_per_page: 15
complete: true
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_30462_view_next", captured: "20060612045808", sha256: "57668b89a0cc4557db3062dd94091201cd5f418f143025984a512b43a48ba7f2", wayback_url: "https://web.archive.org/web/20060612045808/http://www.toolkitzone.com/forums/viewtopic.php?t=30462&view=next"}
links: []
---

# Cursor maps &gt;.&lt;;

### Malegnis · 2006-06-11 00:31 · #B326414

cmon dont tell me this ones broken too, please please tell me im coding wrong.

**Code:**

```

//put initial things on the board. then i

savescree()

/// menu fing-bing comes up, atk, run, whatever

RestoreScreen(16,256,112,346,16,256)

// thats suppost to erase all that crap.  but it erases the whole screen back to the i had it, erases eneies and evrything. i cant figure it out.

```

if it is broken can sombody please tell me how i can get it to work by eraseing my buttons.

### Icbim · 2006-06-11 00:32 · #B326416

Well I can tell you that you're missing a "N" in savescreen. That's about all I can do Razz

### ddl2829 · 2006-06-11 00:34 · #B326417

**Malegnis wrote:**

> cmon dont tell me this ones broken too, please please tell me im coding wrong.
>
> **Code:**
>
> ```
>
>
>
>
>
>
> //put initial things on the board. then i
>
>
>
>
>
> savescree()<----------------
>
>
>
>
>
> /// menu fing-bing comes up, atk, run, whatever
>
>
>
>
>
> RestoreScreen(16,256,112,346,16,256)
>
>
>
>
>
> // thats suppost to erase all that crap.  but it erases the whole screen back to the i had it, erases eneies and evrything. i cant figure it out.
>
>
>
> ```
>
> if it is broken can sombody please tell me how i can get it to work by eraseing my buttons.
>

spelling might be a problem. i think restorescreen is a little screwey anyway if your not restoring the whole thing with just resorescreen() and nothing in the ()

### Malegnis · 2006-06-11 01:14 · #B326432

bleh! its speeled right in the code thats wirtten off the top of m head

### UltimaWizard · 2006-06-11 01:15 · #B326433

Actually, there's two things wrong with this.
First, I'm sure you know about the missing 'n' by now, but your RestoreScreen arguments look really funny to me, simply because there's only two forms of RestoreScreen() that I know of: RestoreScreeN(just restores the first saved screen), and RestoreScreenArray(indexToRestore!), which can restore any one of 9 saved screens...the form of RestoreScreen you're using I don't even think exists. Confused
...Which leads to a little mini-lecture from me: it's an efficient practice to make use of SaveScreen(zeroThroughNine!) and RestoreScreenArray(zeroThroughNine!). You can save up to 9 diffrent screens this way, and is most useful in...well, nearly everything--Mwins, Menus, anything involving a user interface (or UI, as it's more commonly known.) Smile
Example: Mwin Code:

**Code:**

```

Method TextBox(title$, t1$, t2$)

{

 SaveScreen(9)     //---I use 9 for Mwins because it's the last number

                   //---I'd ever use. :P

 SetImageTranslucent("Mwin Background.png", x!, y!, 600, 120)

 SetImageTransparent("Mwin Overframe.png", x!, y!, 600, 120, transR!, transG!, transB!)

 ColorRGB(0, 255, 255)

 PixelText(15, 10, title$)

 ColorRGB(160, 160, 160)

 PixelText(30, 35, t1$)

 PixelText(30, 60, t2$)

 Wait()

 RestoreScreenArray(9)

}
```

### Malegnis · 2006-06-11 01:30 · #B326443

but i only wanna restore part of the screen.
and....

**TK manual wrote:**

> NAME: Restore screen
> FORMAT: restoreScreen([x1!, y1!, x2!, y2!, xdest!, ydest!])
> Restores the screen to the way it was when you used the saveScreen() command. All parameters are optional. If you leave them out, it will restore the entire screen.
> - x1!,y1! are the starting coordinates (from left and from top) on the screen to draw from.
> - x2!,y2! are the ending coordinates on the screen to draw from.
> - xdest!,ydest! are the top-left coordinates to draw to.

### UltimaWizard · 2006-06-11 01:55 · #B326447

Aah, so you were right. Confused Just curious...what are you using this code for?

### Malegnis · 2006-06-11 06:12 · #B326487

well in my battle system, buttons pop up like atack, magic, etc. and when you choose what to atack i want the buttons to go away. but instead everything goes away all my images.

### UltimaWizard · 2006-06-11 14:17 · #B326556

In that case, check where in the programming you're putting your SaveScreen() statement. If it's before the routine that generates the buttons, the RestoreScreen() may be working perfectly fine, but just not giving back what you want.

### Malegnis · 2006-06-11 20:20 · #B326634

i figured it out i think.... i think it had something to do with rendernow()
