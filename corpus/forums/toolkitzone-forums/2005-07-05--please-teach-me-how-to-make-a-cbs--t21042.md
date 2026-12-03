---
kind: forum-thread
id: "toolkitzone-forums/21042"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "Legacy Support"
skin: "phpbb2"
thread_id: "21042"
title: "Please teach me how to make a CBS"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=21042"
written: "2005-07-05T21:29:00"
last_post: "2005-08-11T00:22:00"
date_confidence: "exact"
captured: ["20051101040436", "20051112092844"]
author: "SonodroidStar"
repliers: ["Talyn", "p90m16mp5a4", "Gem_S", "RPGOtaku", "Pezzer"]
authors: ["SonodroidStar", "Talyn", "p90m16mp5a4", "Gem_S", "RPGOtaku", "Pezzer"]
posts_present: 16
pages_present: [1, 2]
pages_total: 2
posts_per_page: 15
complete: true
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__p_244117_amp_3Bsid_7a756daddd94b481c1a0ae68fde4b02a", captured: "20051112092844", sha256: "5e6e17b796eb724d0db8ce645f89a165d72dae2bf35bc7fd6f479b1653fe4f05", wayback_url: "https://web.archive.org/web/20051112092844/http://www.toolkitzone.com/forums/viewtopic.php?p=244117&amp%3Bsid=7a756daddd94b481c1a0ae68fde4b02a"}
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_21042_amp_3Bstart_0_amp_3Bsid_7a756daddd94b481c1a0ae68fde4b02a", captured: "20051101040436", sha256: "6923d78636efd8facba72049c51bb60febe2c8126ccbbc9c51a0f9c9fb933f45", wayback_url: "https://web.archive.org/web/20051101040436/http://www.toolkitzone.com/forums/viewtopic.php?t=21042&amp%3Bstart=0&amp%3Bsid=7a756daddd94b481c1a0ae68fde4b02a"}
links: []
---

# Please teach me how to make a CBS

### SonodroidStar · 2005-07-05 21:29 · #B228242

I really need to know. As soon as I learn how, I'll try and make a 2 player BS. (Actually, the 2 player part doesn't seem that hard)
I'll give you guys the 2 Player CBS as soon as I learn how to make a CBS. So please help me.

### Talyn · 2005-07-05 21:52 · #B228250

Sono, if you can't figure out how to code a BS, then you aren't ready to be coding one.
They are complex, fickle, difficult little buggers which require quite a lot of customization on the part of the writer.
I know this sounds harsh, but your first BS is like a coming of age ceremony, and one that you need to reach yourself. Chances are, if we provided you with the stuff to write one, you wouldn't understand most of it.

### SonodroidStar · 2005-07-07 14:40 · #B228933

Wrong! I figured out some stuff, it's just I need help, whenever I get to a sertent part when I'm thinking my brain shuts down and won't let me think that far... I've made a CBS before, but it wasn't something I needed. (then why did I make it) It worked, but it wasn't very good. All I need is to learn how to make a CBS so I can make a multiplayer one. Here's as far as I got before my brain was on lockdown:

**Code:**

```
#GetHP("Kevin",Kevhp!)

#GetHP("Keg:,Keghp!)

#getfp("Keg",Kegfp!)

#Getdp("Keg",Kegdp!)

#getlevel("Keg",Keglevel!)

#getmaxhp("Keg",Kegmhp!)

#getsmp("Keg",Kegsmp!)

#getmaxsmp("Keg",Kegmsmp!)

#getfp("Kevin",Kegfp!)

#Getdp("Kevin",Kegdp!)

#getlevel("Kevin",Keglevel!)

#getmaxhp("Kevin",Kegmhp!)

#getsmp("Kevin",Kegsmp!)

#getmaxsmp("Kevin",Kegmsmp!)

#If(name$==CJ)

{

 #GetHP("CJ",hp!)

 #getfp("CJ",fp!)

 #Getdp("CJ",dp!)

 #getlevel("CJ",level!)

 #getmaxhp("CJ",mhp!)

 #getsmp("CJ",smp!)

 #getmaxsmp("CJ",msmp!)

}

#if(name$~=CJ)

{

 #gethp("You",hp!)

 #getfp("You",fp!)

 #Getdp("You",dp!)

 #getlevel("You",level!)

 #getmaxhp("You",mhp!)

 #getsmp("You",smp!)

 #getmaxsmp("You",msmp!)

}

#putplayer("Kevin",x!,y!,layer!)

#putplayer("Keg",x!,y!,layer!)

#if(name$==CJ)

{

 #putplayer("CJ",x!,y!,layer!)

}

#if(name$~=CJ)

{

 #putplayer("You",x!,y!,layer!)

}
```

Then after that my brain completely stopped.

### p90m16mp5a4 · 2005-07-13 21:54 · #B231176

I have a few answers for you that will help you out tons. ( I know because you told me a clear, common problem. )
The most important part in programming is planning. Start out by creating a simple one or two sentence idea that describes the project you are working on, this is the main idea of the program.
Step two, list everything that is involved in your program, characters, items, functions, that sort of thing.
Then explain how they work. This is the part in the plan youw ill change most often, due to it wont work the way you want it to the first time -.-
Then start coding, work with the most obvious details first, then go into the more complex ones. Unless you'd rather go into the complex first, lol and lol again.
If your program doesn't work, look for typos first, followed by logical errors. Easiest example being, an end statement on the first line of your program. As you are planning out your proggie's resources and how they work, you will need to devise schemes or 'algorithyms' to accomplish the task. Such as threading, ( multitasking ) and organising your events to run in time with each other.
In case i said some crap wrong, here is a more abbreviated version.
Write down your main idea, followed by what it will take to accomplish that idea. Code that idea, check for typos and errors. Create algorithyms to accomplish your task. Dont forget to comment your stuff as you code so you wont have to check your plan 3000 times :)

### SonodroidStar · 2005-07-26 17:55 · #B238382

**p90m16mp5a4 wrote:**

> I have a few answers for you that will help you out tons. ( I know because you told me a clear, common problem. )
> The most important part in programming is planning. Start out by creating a simple one or two sentence idea that describes the project you are working on, this is the main idea of the program.
> Step two, list everything that is involved in your program, characters, items, functions, that sort of thing.
> Then explain how they work. This is the part in the plan youw ill change most often, due to it wont work the way you want it to the first time -.-
> Then start coding, work with the most obvious details first, then go into the more complex ones. Unless you'd rather go into the complex first, lol and lol again.
> If your program doesn't work, look for typos first, followed by logical errors. Easiest example being, an end statement on the first line of your program. As you are planning out your proggie's resources and how they work, you will need to devise schemes or 'algorithyms' to accomplish the task. Such as threading, ( multitasking ) and organising your events to run in time with each other.
> In case i said some crap wrong, here is a more abbreviated version.
> Write down your main idea, followed by what it will take to accomplish that idea. Code that idea, check for typos and errors. Create algorithyms to accomplish your task. Dont forget to comment your stuff as you code so you wont have to check your plan 3000 times Smile
>

OK, thanks. So far I've got the basics (what basics?) down.

### Gem_S · 2005-08-01 15:07 · #B240503

**SonodroidStar wrote:**

>
> **p90m16mp5a4 wrote:**
>
> > I have a few answers for you that will help you out tons. ( I know because you told me a clear, common problem. )
> > The most important part in programming is planning. Start out by creating a simple one or two sentence idea that describes the project you are working on, this is the main idea of the program.
> > Step two, list everything that is involved in your program, characters, items, functions, that sort of thing.
> > Then explain how they work. This is the part in the plan youw ill change most often, due to it wont work the way you want it to the first time -.-
> > Then start coding, work with the most obvious details first, then go into the more complex ones. Unless you'd rather go into the complex first, lol and lol again.
> > If your program doesn't work, look for typos first, followed by logical errors. Easiest example being, an end statement on the first line of your program. As you are planning out your proggie's resources and how they work, you will need to devise schemes or 'algorithyms' to accomplish the task. Such as threading, ( multitasking ) and organising your events to run in time with each other.
> > In case i said some crap wrong, here is a more abbreviated version.
> > Write down your main idea, followed by what it will take to accomplish that idea. Code that idea, check for typos and errors. Create algorithyms to accomplish your task. Dont forget to comment your stuff as you code so you wont have to check your plan 3000 times Smile
> >
>
> OK, thanks. So far I've got the basics (what basics?) down.
>

Good. I would give you my CBS, which allows you to choose between Real time and the Final Fantasy-like battle system... but I value it too much.

### RPGOtaku · 2005-08-02 00:04 · #B240678

I could really use that! Can I please use it????? I'll add you to my team. I really need a CBS like that.

### SonodroidStar · 2005-08-03 01:38 · #B241053

**RPGOtaku wrote:**

> I could really use that! Can I please use it????? I'll add you to my team. I really need a CBS like that.
>

Evil or Very Mad
He stole my idea for a game I was going to make in the future (3 to 4 years from now) called Chao Adventure! Evil or Very Mad
*tosses Gem_S into a garbage can and throws him on top of a person I really hate*

### Gem_S · 2005-08-03 01:53 · #B241071

**RPGOtaku wrote:**

> I could really use that! Can I please use it????? I'll add you to my team. I really need a CBS like that.
>

I could just give it to you if I wanted... but I won't. I told you I value it too much to just give it away!

### Pezzer · 2005-08-03 22:42 · #B241336

Sono, first of all I would suggest downloading some premade BS and seeing how they work.
Secondly I'd advise you to use PlayerHandle[[0]$ to get the name of the the first character and PlayerHandle[[1]$ to get the name of the second player and etc etc.
Finally, good luck.

### SonodroidStar · 2005-08-03 23:09 · #B241349

**Pezzer wrote:**

> Sono, first of all I would suggest downloading some premade BS and seeing how they work.
> Secondly I'd advise you to use PlayerHandle[[0]$ to get the name of the the first character and PlayerHandle[[1]$ to get the name of the second player and etc etc.
> Finally, good luck.
>

I figured that out a few weeks ago. Here's the program so far. I was going to give it to someone *stares at RPGT* bu they don't want it so I'll give it to TKZ As Soon As I finish.

**Code:**

```
**Custom Battle System**

**Includes a second charge time for ultimate move**

**It also includes a double attack for enemies and players**

**so that they can do more damage. When the enemies' hp is down**

**to 1/10 of it's max, then all character's charge times are at**

**max to finish the job! Each player does a critical hit causing**

**extra damage! If the enemy is destroyed early, then they'll go**

**to the next enemy to attack! Just press ENTER before time runs**

**out to do this Hyper Team Attack!**

**Well, in genral, this CBS includes alot of things. It's a combination**

**of alot of battle systems I've seen not only on TK, but in other**

**RPG games too! I hope you enjoy this battle system. It's my first...**

#method Modulus(mod_1!,mod_2!,mod_dest!)

{

   #mod_dest!=mod_1!/mod_2!

   #CastInt(mod_dest!,mod_dest!)

   #mod_dest!=mod_dest!*mod_2!

   #mod_dest!=mod_1!-mod_dest!

   #ReturnMethod(mod_dest!)

   #Kill(mod_dest!)

   #kill(mod_1!)

   #kill(mod_2!)

}

#time! = gametime!

#char1$=PlayerHandle[0]$

#char2$=PlayerHandle[1]$

#char3$=PlayerHandle[2]$

#char4$=PlayerHandle[3]$

#char5$=PlayerHandle[4]$

#getfp(char1$, fp1!)

#getfp(char2$, fp2!)

#getfp(char3$, fp3!)

#getfp(char4$, fp4!)

#getfp(char5$, fp5!)

#gethp(char1$, hp1!)

#gethp(char2$, hp2!)

#gethp(char3$, hp3!)

#gethp(char4$, hp4!)

#gethp(char5$, hp5!)

#getmaxhp(char1$, mhp1!)

#getmaxhp(char2$, mhp2!)

#getmaxhp(char3$, mhp3!)

#getmaxhp(char4$, mhp4!)

#getmaxhp(char5$, mhp5!)

#getsmp(char1$, mp1!)

#getsmp(char2$, mp2!)

#getsmp(char3$, mp3!)

#getsmp(char4$, mp4!)

#getsmp(char5$, mp5!)

#getmaxsmp(char1$, mmp1!)

#getmaxsmp(char2$, mmp2!)

#getmaxsmp(char3$, mmp3!)

#getmaxsmp(char4$, mmp4!)

#getmaxsmp(char5$, mmp5!)

#getdp(char1$, dp1!)

#getdp(char2$, dp2!)

#getdp(char3$, dp3!)

#getdp(char4$, dp4!)

#getdp(char5$, dp5!)

#method Chargetime(seconds!)

{

   #Castint(time!,time!)

   #charge!=1

   #while(charge!=1)

   {

      #if(seconds!=time!)

      {

         #charge!=2

      }

   }

}

#method Ultimacharge(handle$,seconds2!)

{

   #ultima!=1

   #while(ultima!=1)

   {

      #gethp(handle$, ultihp!)

      #if(ultihp!>=35)

      {

         #ultima!=2

         #charge2!=1

         #while(charge2!=1)

         {

            #castint(time!,time!)

            #if(seconds2!=time!)

            {

               #charge2!=2

               #Text(x!,y!,"Ultima Move!")

            }

         }

      }

   }

}

#method Enemycharge(seconds3!)

{

   #Castint(time!,time!)

   #enecharge!=1

   #while(enecharge!=1)

   {

      #if(seconds3!=time!)

      {

         #enecharge!=2

         #enemyturn()

      }

   }

}

#method 1Playerturn(playerturn!)

{

   #chargetime(2)

   #Ultimacharge(char1$,10)

   #playerfight!=1

   #Text(x!,y!,"Attack")

   #Text(x!,y!,"Items")

   #Text(x!,y!,special[playerturn!]$)

   #if(run!=1)

   {

      #Text(x!,y!,"Run")

   }

   #PutCursor(x!,y!,"Cursor.GIF")

   #MoveCursor(command$)

   #if(command$==Attack)

   {

      #damagephase(char1$, fp1!)

   }

   #if(command$==Items)

   {

      :items

      #done!=0

      #while(done!=0)

      {

         #setimage("itemmenu.bmp",x!,y!,w!,h!)
```

So far not done. Besides pu-... wai, wha! Shocked Pezzer uses the TK? I didn't know that! Learn somethin' new everyday. Anyways, besides puting in the enemies and items and special moves, I pretty much know what I'm doing... Pretty much...

### Gem_S · 2005-08-03 23:15 · #B241353

Heh... pretty much everyone besides me and Cesque still use the TK. I just go in every once in a while to see what other people are talking about and so I won't get rusty if I deside to use it again. BTW, Sono, you're program will NEVER be as good as mine...

### Pezzer · 2005-08-03 23:29 · #B241363

I occasionally use the toolkit, but then again I have to visit something called the "real" world once and a while.

### Gem_S · 2005-08-03 23:31 · #B241364

**Pezzer wrote:**

> I occasionally use the toolkit, but then again I have to visit something called the "real" world once and a while.
>

Laughing Teach Sono that. I keep telling him but he won't listen! He kinda sorta looks up to you, so he'll listen to you Wink

### p90m16mp5a4 · 2005-08-10 21:03 · #B243975

Ah, I really cant stop laughing at a real time battle system in version 2.
Coming from someone who has used version two for three years, it's just not possible for the toolkit to run it at any "fun" speed. The only possible way, is if you made plugins out of your butt. TK2 is very slow on multitasking, and would laggg its butt off trying to run more than one or two enemies on screen.

### RPGOtaku · 2005-08-11 00:22 · #B244117

**SonodroidStar wrote:**

>
> **Pezzer wrote:**
>
> > Sono, first of all I would suggest downloading some premade BS and seeing how they work.
> > Secondly I'd advise you to use PlayerHandle[[0]$ to get the name of the the first character and PlayerHandle[[1]$ to get the name of the second player and etc etc.
> > Finally, good luck.
> >
>
> I figured that out a few weeks ago. Here's the program so far. I was going to give it to someone *stares at RPGT* bu they don't want it so I'll give it to TKZ As Soon As I finish.
>

Hey, I never said I didn't want it...did I? I really can't remember. I'd still appreciate it, if that's okay.
