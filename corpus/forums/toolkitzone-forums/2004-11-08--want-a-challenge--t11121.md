---
kind: forum-thread
id: "toolkitzone-forums/11121"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "advanced"
skin: "phpbb2"
thread_id: "11121"
title: "Want a challenge?"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=11121"
written: "2004-11-08T00:12:00"
last_post: "2004-11-30T04:56:00"
date_confidence: "exact"
captured: ["20050113181425", "20050122095035"]
author: "zeno"
repliers: ["zyrshnikashnu", "Angel of Death", "p90m16mp5a4", "Alex0Xander", "Dont_Think_So", "Asimir", "catwhowalksbyhimself", "Colin", "Gnarf", "Moo Of Doom"]
authors: ["zeno", "zyrshnikashnu", "Angel of Death", "p90m16mp5a4", "Alex0Xander", "Dont_Think_So", "Asimir", "catwhowalksbyhimself", "Colin", "Gnarf", "Moo Of Doom"]
posts_present: 21
pages_present: [1, 2]
pages_total: 2
posts_per_page: 15
complete: true
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__p_131965_amp_", captured: "20050113181425", sha256: "a485e95e200a5b332a6c6647603f92797e43c4efd8be6095000e80d36cd95787", wayback_url: "https://web.archive.org/web/20050113181425/http://www.toolkitzone.com/forums/viewtopic.php?p=131965&amp="}
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_11121_amp_", captured: "20050122095035", sha256: "1a50bcb898e9dfe7d67df9a7cab502111625183d10f7d7be1a131eb6eb495218", wayback_url: "https://web.archive.org/web/20050122095035/http://www.toolkitzone.com/forums/viewtopic.php?t=11121&amp="}
links:
  - {url: "http://www.mysticsoftware.net", status: "captured", local: "wayback/mysticsoftware.net/index-572c95"}
---

# Want a challenge?

### zeno · 2004-11-08 00:12 · #B122544

If you have ever played Diablo then you know that moving the character requires a mouse only...I'm trying to figure out how to do this with simple rpg tk3 coding...if i could get a code to do this, then I would set it up as a thread in my game Cool
So whta I am trying to sya is can anyone do this?
Does anyone wanna take on this challenge? Shocked

### zyrshnikashnu · 2004-11-08 00:43 · #B122558

Get a mouseclick, check where the click is. Find out which tile the click was in. #PlayerStep toward it, or #PathFind and the #Push to it. Use #ItemLocation to see if the click was on an enemy. If so, use #PathFind and #Push to go to the enemy and then devise an attack system.

### Angel of Death · 2004-11-08 01:09 · #B122583

I did that a long time ago with (I think, didn't read the whole post ^^; ) what the... other guy... said. But it didn't always work right because it couldn't round correctly... and I was too lazy to make a rounding method.

### zeno · 2004-11-08 01:24 · #B122588

thanks for the info....i will try do make it all work! Smile

### p90m16mp5a4 · 2004-11-13 19:48 · #B124808

so how the (bleep) do you send the #mouseclick coords to the tile find command..
reason im asking is i was working on a point and click system this morning before i registered on tkz and saw this thread.
i made a simple design plan in my head before i looked for commands:
1: click the mouse ( wich stores x,y)
2: Get the tile to retrieve the info on the previous step
3: sendplayer there.
I have yet to put hours and hours into this.. because i dont know how to get the coords from the mouse into the tile position... i had concluded that there wasn't one... but Im ganna keep searching the library for something that would help
edit: btw im still thinking of new design plans so any help would welll... help
haven't put too much thought into it yet ;-0

### Alex0Xander · 2004-11-13 20:08 · #B124814

I hate posts like these...Theres atleast 10 of these every week. Why don't you try coding it, learn the code. Then when and if you get stuck, we can help ya out ;] .

### Dont_Think_So · 2004-11-13 21:06 · #B124838

tilex!=CastInt(mousex!/32+1)
tiley!=CastInt(mousey!/32+1)

### Asimir · 2004-11-13 21:14 · #B124841

you might also have to use getcorner(), depending on what it is you're doing.

### Dont_Think_So · 2004-11-13 21:18 · #B124845

GetCorner(cornerx!,cornery!)
tilex!=CastInt(mousex!/32+1)+cornerx!
tiley!=CastInt(mousey!/32+1)+cornery!

### catwhowalksbyhimself · 2004-11-13 23:37 · #B124905

Alex0Xander, it was a legitimate question. If you don't realize the pattern between the pixel xy and the tile xy, or have problems with math, it doesn't really matter whether you know RPGcode or not.

### p90m16mp5a4 · 2004-11-13 23:57 · #B124913

im obviously a newb but i was reading this thread and my question was on topic so i thought i would reply.
I know the difference between pixels and tiles, what i dont know... is what all i can do with the commands that the toolkit has given. Like wtf? I dont know how CastInt works beyond what the little tidbit given in the command reference. I still dont understand
I know the parts of this line but... how they work? with my other lines? nope. no idea.. wich probably means i shouldn't have posted in the first place, but i did... so.
tilex!=CastInt(mousex!/32+1)
tiley!=CastInt(mousey!/32+1)
Im going to find out how this affects my program ( wich im 2 embarrased to post its so lame ) And in learning that it might be a big step up for me.
my question was:
How do i get PlayerStep to read my MouseClick coordinates, and if this is my answer, then i will understand it..
tilex!=CastInt(mousex!/32+1)
tiley!=CastInt(mousey!/32+1)

### Dont_Think_So · 2004-11-14 03:10 · #B124966

Well, if you have the mouse coordinates (through mouseclick()), then those commands will convert from pixels to tiles. So, after that, simply put tilex! and tiley! in for pathfind.
Oh, and CastInt() takes a number and converts it into an integer, which is any who number. So, it takes 1.5 and makes it 1. 2.89 becomes 2.
It turns 4.9999999999999999999 into 4. In this way, a player can click anywhere on a tile and it will still move exactly to one tile.

### p90m16mp5a4 · 2004-11-14 04:09 · #B124994

so if i did something it would be like
Mouseclick(x!,y!)
GetCorner(cornerx!,cornery!)
tilex!=CastInt(mousex!/32+1)+cornerx!
tiley!=CastInt(mousey!/32+1)+cornery!
pathfind(x! y! tilex! tiley!
ganna have to play around with that tomorrow.
thanks for all the help from you guys. hope that its enough that i can understand.

### Colin · 2004-11-14 06:54 · #B125037

Or use something to this effect to annoy the player less:

**Code:**

```
//--------------------------------------------------

// Round the number passed in

//--------------------------------------------------

method round(numIn!)

{

   // Cast to an integer

   roundInt! = CastInt(numIn!)

   // Compute the difference

   roundDiff! = numIn! - roundInt!

   // Check which way to round

   if (roundDiff! >= 0.5)

   {

      // Round up

      toRet! = roundInt! + 1

   }

   else

   {

      // Round down

      toRet! = roundInt!

   }

   // Return what we've calculated

   returnMethod(toRet!)

   // Clean up

   kill(roundInt!, roundDiff!, toRet!)

}
```

I've seen people do so many things for something so simple-- even truiken looked for the decimal with string manipulation. Razz

### Gnarf · 2004-11-14 07:53 · #B125050

I thought you said it couldn't be done KSNiloc.
Remember when I said I wanted to make an AoE type game...
I am not sure if you meant clicking on a unit to be able to control it wont work, or making a unit move with a mouse click wont work.

### Dont_Think_So · 2004-11-14 08:01 · #B125055

I made a round method a loooong time ago... it's in my method pack at [www.mysticsoftware.net](http://www.mysticsoftware.net)
Among a few other things.

### p90m16mp5a4 · 2004-11-21 03:31 · #B127884

Hey you guys! I cannot thank everyone enough for your input!
After playing with this yesterday I understand how much you can use variables, in anything! My eyes opened up like a man coming out of a six week coma!
First off I didn't understand really what any of you were saying.. so I tried my process step by step.. testing each individual entity before putting it together.
I could go into detail but... im sure it would bore everyone, anyways heres my code! it actually works!
And i didn't rip off, or copy what you guys wrote on the boards, cuz like i said i didn't understand it :'( But i completely do now.
#MWin("Click your character now!")
#Delay(.5)
#MouseClick(PX!, PY!)
#MWin("Click where ya wanna go")
#Delay(.5)
#MouseClick(DX!, DY!)
#Pnx! = px!/32
#pny! = py!/32
#CastInt(pnx!, pfx!)
#CastInt(pny!, pfy!)
#dnx! = dx!/32
#dny! = dy!/32
#CastInt(dnx!, dfx!)
#CastInt(dny!, dfy!)
#PathFind(pfx!,pfy!,dfx!,dfy!,TusHP$)
#Push(tusHP$, "Frap")
#MWinCls()
#Return
Thanks again guys for helping me up this big step in programming!

### Moo Of Doom · 2004-11-26 19:27 · #B130518

**Colin wrote:**

> Or use something to this effect to annoy the player less:
>
> **Code:**
>
> ```
> //--------------------------------------------------
>
>
> // Round the number passed in
>
>
> //--------------------------------------------------
>
>
> method round(numIn!)
>
>
> {
>
>
>
>
>
>    // Cast to an integer
>
>
>    roundInt! = CastInt(numIn!)
>
>
>
>
>
>    // Compute the difference
>
>
>    roundDiff! = numIn! - roundInt!
>
>
>
>
>
>    // Check which way to round
>
>
>    if (roundDiff! >= 0.5)
>
>
>    {
>
>
>       // Round up
>
>
>       toRet! = roundInt! + 1
>
>
>    }
>
>
>    else
>
>
>    {
>
>
>       // Round down
>
>
>       toRet! = roundInt!
>
>
>    }
>
>
>
>
>
>    // Return what we've calculated
>
>
>    returnMethod(toRet!)
>
>
>
>
>
>    // Clean up
>
>
>    kill(roundInt!, roundDiff!, toRet!)
>
>
>
>
>
> }
> ```
>
> I've seen people do so many things for something so simple-- even truiken looked for the decimal with string manipulation. Razz
>

I think you could even go one better:

**rpgcode:**

```
//--------------------------------------------------

// Round the number passed in

//--------------------------------------------------

method round(numIn!)

{

// Add 0.5

     toRound! = numIn! + 0.5

// Cast to an integer

     roundInt! = CastInt(toRound!)

// Return what we've calculated

     returnMethod(roundInt!)

// Clean up

     kill(toRound!, roundInt!)

}
```

Very Happy

### Dont_Think_So · 2004-11-27 06:59 · #B130851

Yes, but my round method works in TK2 (of course you should be using TK3, seeing as you're in this forum), and rounds to odd numbers such as to the nearest 100th or 908th. You never know what people would need. Smile

### Moo Of Doom · 2004-11-27 07:43 · #B130867

**Dont_Think_So wrote:**

> Yes, but my round method works in TK2 (of course you should be using TK3, seeing as you're in this forum), and rounds to odd numbers such as to the nearest 100th or 908th. You never know what people would need. Smile
>

Hmm... let's see if my method works for that...

**rpgcode:**

```
//--------------------------------------------------

// Round the number passed in

//--------------------------------------------------

method round(numIn!, toNearest!)

{

// Divide by rounding factor

     toRound! = numIn! / toNearest!

// Add 0.5

     toRound! = toRound! + 0.5

// Cast to an integer

     roundInt! = CastInt(toRound!)

// Multiply by rounding factor

     toRet! = roundInt! * toNearest!

// Return what we've calculated

     returnMethod(toRet!)

// Clean up

     kill(toRound!, roundInt!, toRet!)

}
```

I think that works. Tell me if it does.
Syntax is
round(3.586980, 0.125)
to round to the nearest eighth.

### p90m16mp5a4 · 2004-11-30 04:56 · #B131965

uh.. why would you want to round the number when you can just do it in the #if syntax or on a single line..
