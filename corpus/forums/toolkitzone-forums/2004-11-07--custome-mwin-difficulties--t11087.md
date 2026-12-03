---
kind: forum-thread
id: "toolkitzone-forums/11087"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "customisation"
skin: "phpbb2"
thread_id: "11087"
title: "Custome Mwin Difficulties"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=11087"
written: "2004-11-07T06:09:00"
last_post: "2004-11-11T01:28:00"
date_confidence: "exact"
captured: ["20050110143030", "20050122095151"]
author: "Kabuki"
repliers: ["Nick", "Dont_Think_So", "Gnarf", "Asimir", "Alex0Xander"]
authors: ["Kabuki", "Nick", "Dont_Think_So", "Gnarf", "Asimir", "Alex0Xander"]
posts_present: 28
pages_present: [1, 2]
pages_total: 2
posts_per_page: 15
complete: true
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__p_123681_amp_", captured: "20050110143030", sha256: "0f841e60228475520b3f152978be471f6853b5ad12ef28cb44dc60311aa94618", wayback_url: "https://web.archive.org/web/20050110143030/http://www.toolkitzone.com/forums/viewtopic.php?p=123681&amp="}
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_11087_amp_", captured: "20050122095151", sha256: "857c1c35cfe531258f3020c9afff8dd3ed1a4011890e1b7ebb2f16ff5cc65bcc", wayback_url: "https://web.archive.org/web/20050122095151/http://www.toolkitzone.com/forums/viewtopic.php?t=11087&amp="}
links:
  - {url: "http://img.photobucket.com/albums/v456/KabukiBlitz/Dark%20angel%20Designs/Amessup.jpg", status: "external", local: null}
---

# Custome Mwin Difficulties

### Kabuki · 2004-11-07 06:09 · #B122209

Yes i'm having abit of trouble figuring out these Custom Mwins...
This is my test custom mwin:

**Quote:**

> #method mymwin(line1$, line2$, line3$, x!, y!, graphic)
> {
> #SaveScreen()
> #SetImage("abbey1.gif", 10, 10, 50, 50)
> #y!=y!+2
> #text(2,y!,"Hello")
> #y!=y!+2
> #text(2,y!,"How Are")
> #y!=y!+2
> #text(2,y!,"You")
> #while(enter_press!=0)
> {
> #wait(enter$)
> #If(enter$="ENTER")
> {
> #RestoreScreen()
> #Enter_Press!=1
> }
> }
> }
>

Could someone explain to me whats wrong?

### Nick · 2004-11-07 06:18 · #B122213

**Code:**

```
#method mymwin(line1$, line2$, line3$, x!, y!, graphic)

{

 #SetImage("abbey1.gif", 10, 10, 50, 50)

 #y!=y!+2

 #text(2,y!,"Hello")

 #y!=y!+2

 #text(2,y!,"How Are")

 #y!=y!+2

 #text(2,y!,"You")

 #while(enter_press! == 0)

 {

  #wait(enter$)

  #If(enter$ == "ENTER")

  {

   #enter_press!=1

  }

 }

}
```

Try that,

### Kabuki · 2004-11-07 06:52 · #B122219

when I got to test it, it pops up for like 2 seconds and then vanishes...

### Nick · 2004-11-07 06:57 · #B122224

That's because you need to call upon the method.

**Code:**

```

Mywin("sdlkj","dfd","fdfd",10,10,"graphic.jpg")

#method mymwin(line1$, line2$, line3$, x!, y!, graphic)

{

 #SetImage("abbey1.gif", 10, 10, 50, 50)

 #y!=y!+2

 #text(2,y!,"Hello")

 #y!=y!+2

 #text(2,y!,"How Are")

 #y!=y!+2

 #text(2,y!,"You")

 #while(enter_press! == 0)

 {

  #wait(enter$)

  #If(enter$ == "ENTER")

  {

   #enter_press! = 1

  }

 }

}
```

### Dont_Think_So · 2004-11-07 07:00 · #B122228

Heh, that last variable doesn't do anything, and it doesn't have a $ at the end... Confused

### Kabuki · 2004-11-07 07:05 · #B122231

It still goes down withing 2 seconds of its appearance. Which last variable, the while or the wait?

### Gnarf · 2004-11-07 07:06 · #B122232

Not sure if it would help, but I compiled some methods of mine done in TK2, and they are all custom Mwin methods, half for questions (using #if) and half for basic Mwin comments...
Sorry if it's long, but it should help, with a bit of tinkering...
Use the Method #say, that's similar to what your doing.

**Code:**

```
#Method pause()

{

#terminate!=0

#while(terminate!=0)

{

   #wait(enter$)

   #if(enter$=="ENTER")

   {

      #terminate!=1

   }

}

#kill(terminate!)

#kill(enter$)

}

************************************************************

#Method sayp(image$,text1$,text2$,text3$)

{

#SaveScreen()

#setimagetranslucent("text.gif",0,0,610,75)

#setimage(image$,5,9,55,55)

#fontsize(20)

#Text(4.2,1.4,text1$)

#text(4.2,2.4,text2$)

#text(4.2,3.4,text3$)

#pause()

#kill(text1$)

#kill(text2$)

#kill(text3$)

#kill(image$)

#restorescreen()

}

************************************************************

#Method say(text1$,text2$,text3$)

{

#SaveScreen()

#setimagetranslucent("text2.gif",0,0,610,75)

#fontsize(20)

#Text(1.5,1.4,text1$)

#text(1.5,2.4,text2$)

#text(1.5,3.4,text3$)

#pause()

#kill(text1$)

#kill(text2$)

#kill(text3$)

#RestoreScreen()

}

************************************************************

#Method quesp(image$,question$,option1$,option2$,answer!)

{

#SaveScreen()

#setimagetranslucent("text.gif",0,0,610,75)

#setimage(image$,5,9,55,55)

#fontsize(20)

#Text(4.2,1.4,question$)

#text(4.2,2.4,"1: <option1$>")

#text(4.2,3.4,"2: <option2$>")

#terminate!=0;

#while(terminate!=0)

{

   #Wait(answer!)

   #if(answer!==1)

   {

      #terminate!=1

   }

   #if(answer!==2)

   {

      #terminate!=1

   }

}

#returnMethod(answer!)

#kill(answer!)

#kill(image$)

#kill(terminate!)

#kill(option1$)

#kill(option2$)

#kill(question$)

#restorescreen()

}

************************************************************

#Method ques(question$,option1$,option2$,answer!)

{

#SaveScreen()

#setimagetranslucent("text2.gif",0,0,610,75)

#fontsize(20)

#Text(1.5,1.4,question$)

#text(1.5,2.4,"1: <option1$>")

#text(1.5,3.4,"2: <option2$>")

#terminate!=0;

#while(terminate!=0)

{

   #Wait(answer!)

   #if(answer!==1)

   {

      #terminate!=1

   }

   #if(answer!==2)

   {

      #terminate!=1

   }

}

#returnMethod(answer!)

#kill(answer!)

#kill(terminate!)

#kill(option1$)

#kill(option2$)

#kill(question$)

#restorescreen()

}

************************************************************

#Method ques2(question$,option1$,option2$,option3$,option4$,option5$,answer!)

{

#SaveScreen()

#setimagetranslucent("text2.gif",0,0,574,147)

#fontsize(20)

#Text(1.5,1.4,question$)

#text(1.5,2.4,"1: <option1$>")

#text(1.5,3.4,"2: <option2$>")

#text(1.5,4.4,"3: <option3$>")

#text(1.5,5.4,"4: <option4$>")

#text(1.5,6.4,"5: <option5$>")

#terminate!=0;

#while(terminate!=0)

{

   #Wait(answer!)

   #if(answer!==1)

   {

      #terminate!=1

   }

   #if(answer!==2)

   {

      #terminate!=1

   }

   #if(answer!==3)

   {

      #terminate!=1

   }

   #if(answer!==4)

   {

      #terminate!=1

   }

   #if(answer!==5)

   {

      #terminate!=1

   }

}

#returnMethod(answer!)

#kill(answer!)

#kill(terminate!)

#kill(option1$)

#kill(option2$)

#kill(option3$)

#kill(option4$)

#kill(option5$)

#kill(question$)

#restorescreen()

}

************************************************************
```

### Kabuki · 2004-11-07 07:10 · #B122233

That helps gnarf, thanks

### Gnarf · 2004-11-07 07:11 · #B122234

**Kabuki wrote:**

> That helps gnarf, thanks
>

No prob, if you need help using them, just PM me or post it here...
Feel free to use those methods.
EDIT*
Oh yea, change the image for the mwin, mine are set on text.gif, text2.gif, etc, just change to what you are using and maybe play with the coordinates.

### Kabuki · 2004-11-07 07:14 · #B122236

Nah, don't want to use your ideas. You worked hard on them. But I'm still have that two second pop-up, vanish problem...

### Dont_Think_So · 2004-11-07 07:16 · #B122237

**Code:**

```
#Mywin("sdlkj","dfd","fdfd",10,10)

#method mymwin(line1$, line2$, line3$, x!, y!)

{

 #kill(x!)

 #kill(y!)

 #kill(enter_press!)

 #SetImage("abbey1.gif", 10, 10, 50, 50)

 #y!=y!+2

 #text(2,y!,line1$)

 #y!=y!+2

 #text(2,y!,line2$)

 #y!=y!+2

 #text(2,y!,line3$)

 #while(enter_press! == 0)

 {

  #wait(enter$)

  #If(enter$ == "ENTER")

  {

   #enter_press! = 1

  }

 }

}
```

### Kabuki · 2004-11-07 07:19 · #B122239

thank you... but it still has the 2 second problem...

### Gnarf · 2004-11-07 07:20 · #B122241

**Kabuki wrote:**

> thank you... but it still has the 2 second problem...
>

Have you tried debugging it?
I am not sure if TK3 has a debug feature though, so I could be wrong.

### Kabuki · 2004-11-07 07:21 · #B122243

I'm using tk 2.2, tk3 doesn't work on my computer... but let me try
Edit: Still doing it...

### Gnarf · 2004-11-07 07:36 · #B122250

Try this...
And use the pause method I made, it is really helpful and only lets the user press ENter, or the mwin wont terminate.
To use it just type #pause().
Don't forget to change the coordinates on the text so it works...

**Code:**

```
#method mymwin(line1$, line2$, line3$)

{

#SaveScreen()

#SetImage("abbey1.gif", 10, 10, 50, 50)

#text(2,2,line1$)

#text(2,4,line2$)

#text(2,6,line3$)

#pause()

#kill(line1$)

#kill(line2$)

#kill(line3$)

#RestoreScreen()

}

*************************************************************

#Method pause()

{

#terminate!=0

#while(terminate!=0)

{

   #wait(enter$)

   #if(enter$=="ENTER")

   {

      #terminate!=1

   }

}

#kill(terminate!)

#kill(enter$)

}
```

Save that as mwinmethod.prg ^^^
That should do it...
When you type out the code do it like this...

**Code:**

```
#include("mwinmethod.prg")

#mymwin("Hi","How Are","You?")

*If you are not going to put anything for the line, just use "" with nothing

*inside
```

Kinda complex, but you could PM me if you have trouble with it.

### Kabuki · 2004-11-07 07:41 · #B122254

Thanks a ton!

### Gnarf · 2004-11-07 07:42 · #B122255

**Kabuki wrote:**

> Thanks a ton!
>

No problem, and I know it's sort of messy, but it's the best I could come up with, although, there might still be problems...
I hope not...

### Kabuki · 2004-11-07 07:46 · #B122259

am I suppose to put the #wait command in there and...
Error: Method not found!-- #mywin("Hello","How are","you?")
is it suppose to be mwin? or mywin or... Nvm I found the problem

### Gnarf · 2004-11-07 07:49 · #B122260

**Kabuki wrote:**

> am I suppose to put the #wait command in there and...
> Error: Method not found!-- #mywin("Hello","How are","you?")
> is it suppose to be mwin? or mywin or... Nvm I found the problem
>

No need for #wait...
#pause() method does it all.
In place of the #wait, just use #pause()
But before you can use it you need to include the file.prg with the #pause method, and I told you to save it as mwinmethod.prg so include that before use of #pause or #mymwin.
Like:

**Code:**

```
#include("mwinmethod.prg")
```

### Kabuki · 2004-11-07 07:52 · #B122261

Yes i've put that in there, and it has pause in it, do I have to put a another pause in? The #mymwin is doesn't work... it says I can not find that method.

### Dont_Think_So · 2004-11-07 07:55 · #B122263

Your sure you put #include("mymwin.prg") at the top of your program?

### Kabuki · 2004-11-07 08:04 · #B122264

yes... :
#Include("mwinmethod.prg")
#mymwin("Hello","how are","you?")
It says:
Error: can not find Method

### Dont_Think_So · 2004-11-07 08:10 · #B122266

err... this may sound stupid, but did you put the method in a file called mwinmethod.prg? Smile

### Nick · 2004-11-07 14:49 · #B122313

**Kabuki wrote:**

> I'm using tk 2.2, tk3 doesn't work on my computer... but let me try
> Edit: Still doing it...
>

Then why the hell are you posting in the Toolkit 3 forums?

### Asimir · 2004-11-07 19:33 · #B122403

**Code:**

```
#clear

#Mymwin("sdlkj","dfd","fdfd",10,10,"graphic.jpg")

#method mymwin(line1$, line2$, line3$, x!, y!, graphic)

{

#SaveScreen()

#SetImage("abbey1.gif", 10, 10, 50, 50)

#y!=y!+2

#text(2,y!,"Hello")

#y!=y!+2

#text(2,y!,"How Are")

#y!=y!+2

#text(2,y!,"You")

#while(enter_press!=0)

{

#wait(enter$)

#If(enter$="ENTER")

{

#RestoreScreen()

#Enter_Press!=1

}

}

}
```

### Kabuki · 2004-11-07 20:55 · #B122445

**Quote:**

> #clear
> #Mymwin("sdlkj","dfd","fdfd",10,10,"graphic.jpg")
> #method mymwin(line1$, line2$, line3$, x!, y!, graphic)
> {
> #SaveScreen()
> #SetImage("abbey1.gif", 10, 10, 50, 50)
> #y!=y!+2
> #text(2,y!,"Hello")
> #y!=y!+2
> #text(2,y!,"How Are")
> #y!=y!+2
> #text(2,y!,"You")
> #while(enter_press!=0)
> {
> #wait(enter$)
> #If(enter$="ENTER")
> {
> #RestoreScreen()
> #Enter_Press!=1
> }
> }
> }
>

Thank You

**Quote:**

> Then why the hell are you posting in the Toolkit 3 forums?
>

Because I use TK3 to do all the stuff for my game, Tiles boards, programs, ect... I would use it to make a game if it didn't do this when I tryed to make one:
![](http://img.photobucket.com/albums/v456/KabukiBlitz/Dark%20angel%20Designs/Amessup.jpg)

**Quote:**

> err... this may sound stupid, but did you put the method in a file called mwinmethod.prg?
>

Yes I'm positive, Thanks to Asimir it works now ^-^
Thanks for helping Gnarf.

### Alex0Xander · 2004-11-10 23:20 · #B123595

**Asimir wrote:**

>
> **Code:**
>
> ```
> #clear
>
>
> #Mymwin("sdlkj","dfd","fdfd",10,10,"graphic.jpg")
>
>
> #method mymwin(line1$, line2$, line3$, x!, y!, graphic)
>
>
> {
>
>
> #SaveScreen()
>
>
> #SetImage("abbey1.gif", 10, 10, 50, 50)
>
>
> #y!=y!+2
>
>
> #text(2,y!,"Hello")
>
>
> #y!=y!+2
>
>
> #text(2,y!,"How Are")
>
>
> #y!=y!+2
>
>
> #text(2,y!,"You")
>
>
> #while(enter_press!=0)
>
>
> {
>
>
> #wait(enter$)
>
>
> #If(enter$="ENTER")
>
>
> {
>
>
> #RestoreScreen()
>
>
> #Enter_Press!=1
>
>
> }
>
>
> }
>
>
> }
> ```
>

This may just sound stupid, but should'nt you put the variables withing the Text commands? like;

**Code:**

```

Text(2,y!,line1$)

y!=y!+2

Text(2,y!,line2$)

y!=y!+2
```

Confused

### Kabuki · 2004-11-11 01:28 · #B123681

LOL, I already added that myself. I ain't retarded... I made it work =p
