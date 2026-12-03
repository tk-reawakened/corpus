---
kind: forum-thread
id: "toolkitzone-forums/11874"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "advanced"
skin: "phpbb2"
thread_id: "11874"
title: "Uhm... Some Maths, Operators, Variable Help...."
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=11874"
written: "2004-11-28T20:34:00"
last_post: "2004-12-01T11:42:00"
date_confidence: "exact"
captured: ["20050113181702", "20050124025414"]
author: "spitfire"
repliers: ["Dont_Think_So", "Colosseus", "matt72186", "Euix"]
authors: ["spitfire", "Dont_Think_So", "Colosseus", "matt72186", "Euix"]
posts_present: 20
pages_present: [1, 2]
pages_total: 2
posts_per_page: 15
complete: true
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__p_132798_amp_", captured: "20050113181702", sha256: "31be9b1ff9ee758eb712c93f5a4700a9aa733864dfc9d42c448d7579b00b8b4f", wayback_url: "https://web.archive.org/web/20050113181702/http://www.toolkitzone.com/forums/viewtopic.php?p=132798&amp="}
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_11874_amp_", captured: "20050124025414", sha256: "d2dccbf59d32bace810bbf52322a64da3ec0d4b6eb7e275cf7744e29a899a9d1", wayback_url: "https://web.archive.org/web/20050124025414/http://www.toolkitzone.com:80/forums/viewtopic.php?t=11874&amp"}
links: []
---

# Uhm... Some Maths, Operators, Variable Help....

### spitfire · 2004-11-28 20:34 · #B131221

OK, here's the problem. I want to have a program that checks the character's health.
-If it is below 2/3, Condition$ would equal 'Stable'
-If it is below 1/3, Condition$ would equal 'Critical'
-If it is above 2/3, Condition$ would equal 'Superior'
My problem is that it dosen't display the word on my menu system when I call it..
Well.. here.. look at the code:
Menu Code
[b]

**Code:**

```
*Angels Of Darkness :: Divine Light is Copyright (c) 2004 Keifer Furzland*

*Menu System*

Include("system.Prg")

SaveScreen()

Setup_Zhak_Initial()//delete this

SetImagetranslucent("Menu_Bkg.png",1,1,800,600)

got_kara!=0//Delete this

Zhak[TotalCondition]!= Zhak[MaxHP]!+Zhak[MaxMP]!

Zhak[Condition]!= Zhak[HP]!+Zhak[MP]

If(Zhak[Condition]! <= .33*Zhak[TotalCondition]!)

{

   Zhak[Condition]$="Critical"

}

ElseIf(Zhak[Condition]! <=.66*Zhak[TotalCondition]! && >.33*Zhak[TotalCondtion]!)

{

   Zhak[Condition]$="Stable"

}

ElseIf(Zhak[Condition]! <=Zhak[TotalCondition]! && >.66*Zhak[TotalCondition]!)

{

   Zhak[Condition]$="Superior"

}

SetImageTransparent("zhak_menu_profile.bmp", 3, 3, 100, 107, 0,255,0)

Font("Verdana")

FontSize(17)

Bold("on")

Italics("on")

ColorRGB(255,0,0)

Text(8,1,"Zhak")

ColorRGB(200,0,0)

FontSize(13)

PixelText(100,40,"HP:")

PixelText(100,60,"MP:")

PixelText(100,80,"ST:")

PixelText(100,120,"<Zhak[Condition]$>")

ColorRGB(255,255,255)

If(Zhak[HP]!<10000)

{

   PixelText(125,40,"<Zhak[HP]!>/<Zhak[MaxHP]!>")

}

Else

{

   PixelText(125,40,"<Zhak[HP]!>")

}

If(Zhak[MP]! < 10000)

{

   PixelText(125,60,"<Zhak[MP]!>/<Zhak[MaxMP]!>")

}

Else

{

   PixelText(125,60,"<Zhak[MP]!>")

}

If(Zhak[ST]! < 10000)

{

   PixelText(125,80,"<Zhak[ST]!>/<Zhak[MaxST]!>")

}

Else

{

   PixelText(125,80,"<Zhak[ST]!>")

}

If(Zhak[State]$ = Normal)

{

   PixelText(110,97,"<Zhak[State]$>")

}

If(Zhak[State]$ = Poisoned)

{

   ColorRGB(0,225,0)

   PixelText(110,97,"<Zhak[State]$>")

}

If(Zhak[State]$ = Cursed)

{

   ColorRGB(240,0,220)

   PixelText(110,97,"<Zhak[State]$>")

}

If(Zhak[State]$ = Petrified)

{

   ColorRGB(192,192,192)

   PixelText(110,97,"<Zhak[State]$>")

}

If(Zhak[State]$ = Blessed)

{

   ColorRGB(220,220,0)

   PixelText(110,97,"<Zhak[State]$>")

}
```

Wait()
I didn't use the RPGCode tag cos it seems to screw it up a bit..
Please help! Reply with any questions.
|spitfire|

### Dont_Think_So · 2004-11-28 21:24 · #B131241

Don't put .66*=Zhak[Condition]!, put .66*Variable[Condition]!.

### spitfire · 2004-11-28 21:27 · #B131248

What do you mean? Variable[Condition]! isn't there....

### Colosseus · 2004-11-28 21:31 · #B131252

Hm... You DO have one } too many (line 26)

### Dont_Think_So · 2004-11-28 21:39 · #B131261

I meant Zhak[Condition]!.
Also, starting at line 56, you have some extra brackets... are those supposed to be contained within the If or in an ElseIF?

### spitfire · 2004-11-28 21:42 · #B131265

Ah... #26, I fixed, still dosen't work, changed the varialble, still dosen't work, and #56 is sposed to be #else... Fixed, still dosen't work...

### Dont_Think_So · 2004-11-28 21:45 · #B131269

You changed it from *= to just *?

### spitfire · 2004-11-28 21:49 · #B131271

Yeah

### matt72186 · 2004-11-28 22:14 · #B131280

edit your post with the code you're using now, I'm not sure what problems you fixed and what new ones you may have created, take all the suggestions above, edit the code, and I'll see what else needs to be done

### spitfire · 2004-11-28 22:20 · #B131285

k?

### Dont_Think_So · 2004-11-28 22:28 · #B131293

In your Ifs(), you need to add Zhak[Condition]! before all of the comparisons, not just the first one.
So,
ElseIf(Zhak[Condition]! <=.66*Zhak[TotalCondition]! && >.33*Zhak[TotalCondtion]!)
becomes
ElseIf(Zhak[Condition]! <=.66*Zhak[TotalCondition]! && Zhak[Condition]! > .33*Zhak[TotalCondtion]!)

### spitfire · 2004-11-28 22:38 · #B131297

If(Zhak[Condition]! <= .33*Zhak[TotalCondition]!)
{
Zhak[Condition]$="Critical"
}
ElseIf(Zhak[Condition]! <=.66*Zhak[TotalCondition]! && Zhak[Condition]! > .33*Zhak[TotalCondtion]!)
{
Zhak[Condition]$="Stable"
}
ElseIf(Zhak[Condition]! <=.66*Zhak[TotalCondition]! && Zhak[Condition]! > .33*Zhak[TotalCondtion]!)
{
Zhak[Condition]$="Superior"
}
.... that? It still doesn't work.

### Euix · 2004-11-29 01:23 · #B131359

Oops, this was the same post as below... I accidently posted two copies.
The second one was slightly different though o.O
Please delete this one, moderators. Razz

### Euix · 2004-11-29 01:30 · #B131363

Try this:

**Code:**

```

Zhak["TotalCondition"]! = Zhak["MaxHP"]! + Zhak["MapMP"]!

Zhak["Condition"]! = Zhak["HP"]! + Zhak["MP"]!

percCrit! = 0.33 * Zhak["TotalCondition"]!

percStable! = 0.66 * Zhak["TotalCondition"]!

if (Zhak["Condition"]! <= percCrit!){

  Zhak["Condition"]$ = "Critical"

}

elseif (Zhak["Condition"]! > percCrit! && Zhak["Condition"]! <= percStable!){

  Zhak["Condition"]$ = "Stable"

}

elseif (Zhak["Condition"]! > percStable!){

  Zhak["Condition"]$ = "Superior"

}

```

That should work. I might have made a mistake somewhere, but you're probably smart enough to understand. If I remember correctly... 3.04 doesn't work too well with doing math in parameters.
Anyway, there you go. I hope I did it right Razz

### spitfire · 2004-11-29 02:16 · #B131379

**Code:**

```

Zhak["TotalCondition"]! = Zhak["MaxHP"]! + Zhak["MapMP"]!

Zhak["Condition"]! = Zhak["HP"]! + Zhak["MP"]!

percCrit! = 0.33 * Zhak["TotalCondition"]!

percStable! = 0.66 * Zhak["TotalCondition"]!

if (Zhak["Condition"]! <= percCrit!){

  Zhak["Condition"]$ = "Critical"

}

elseif (Zhak["Condition"]! > percCrit! && Zhak["Condition"]! <= percStable!){

  Zhak["Condition"]$ = "Stable"

}

elseif (Zhak["Condition"]! > percStable!){

  Zhak["Condition"]$ = "Superior"

}
```

OK, now it shows it... But it only shows 'Superior' and none of the other ones, even when I change the stats.....

### matt72186 · 2004-11-29 03:55 · #B131434

just to let you know

**Code:**

```

Zhak["TotalCondition"]! = Zhak["MaxHP"]! + Zhak["MapMP"]!

Zhak["Condition"]! = Zhak["HP"]! + Zhak["MP"]!

percCrit! = 0.33 * Zhak["TotalCondition"]!

percStable! = 0.66 * Zhak["TotalCondition"]!

if (Zhak["Condition"]! <= percCrit!){

  Zhak["Condition"]$ = "Critical"

}

elseif (Zhak["Condition"]! > percCrit! && Zhak["Condition"]! <= percStable!){

  Zhak["Condition"]$ = "Stable"

}

elseif (Zhak["Condition"]! > percStable!){

  Zhak["Condition"]$ = "Superior"

}
```

Has redudant checks, you can accomplish it with

**Code:**

```

Zhak["TotalCondition"]! = Zhak["MaxHP"]! + Zhak["MapMP"]!

Zhak["Condition"]! = Zhak["HP"]! + Zhak["MP"]!

percCrit! = 0.33 * Zhak["TotalCondition"]!

percStable! = 0.66 * Zhak["TotalCondition"]!

if (Zhak["Condition"]! <= percCrit!){

  Zhak["Condition"]$ = "Critical"

}

elseif (Zhak["Condition"]! <= percStable!){

  Zhak["Condition"]$ = "Stable"

}

elseif (Zhak["Condition"]! > percStable!){

  Zhak["Condition"]$ = "Superior"

}
```

Because if the first one doesn't work than in the second it is implied that Zhak["Condition"]! is greater than percCrit!

### Euix · 2004-11-29 21:59 · #B131727

I noticed that just as I was reading over this post to see if my reply helped.. stupid Euix. *smack*
That happens often, hah. Razz

### spitfire · 2004-12-01 01:31 · #B132492

ARRRGH!!!
Alright theres what I have right now. It still doesn't work....
Method CheckZhakCondition()
{
Zhak[TotalCondition]! = Zhak[MaxHP]! + Zhak[MaxMP]!
Zhak[Condition]! = Zhak[HP]! + Zhak[MP]!
percCrit! = 0.33 * Zhak[TotalCondition]!
percStable! = 0.66 * Zhak[TotalCondition]!
If (Zhak[Condition]! <= percCrit!)
{
Zhak[Condition]$ = "Critical"
}
ElseIf (Zhak[Condition]! <= percStable!)
{
Zhak[Condition] = "Stable"
}
ElseIf (Zhak[Condition]! > percStable!)
{
Zhak[Condition]$ = "Superior"
}
}
Then in the menu, I call the method... It shows the bkg image slowly fading in, and that's it. ARRGH!

### Dont_Think_So · 2004-12-01 02:14 · #B132535

I noticed there is a shocking lack of drawing commands in that method, could we see your whole code? Also, try using MWin to see if that was indeed set to the correct variable.
Further, I see that there is no $ in your Stable if.

### Euix · 2004-12-01 11:42 · #B132798

Also, it's not 'required', but you're suppose to put qoutes between the [] brackets when using maps.
ie.
arrayMap["Map"]!
arrayMap["Map"]$
instead of...
arrayMap[Map]!
arrayMap[Map]$
I think that would be a 'requirement' in 3.05, as maps with no qoutes may be confused with Object-type variables (variables with no symbol, used for classes). Razz
