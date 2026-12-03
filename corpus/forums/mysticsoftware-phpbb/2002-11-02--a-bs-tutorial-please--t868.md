---
kind: forum-thread
id: "mysticsoftware-phpbb/868"
site: "mysticsoftware.net"
board: "forums.mysticsoftware.net (phpBB3)"
forum: null
skin: "phpbb"
thread_id: "868"
title: "A BS Tutorial please"
original_url: "http://forums.mysticsoftware.net/viewtopic.php?t=868"
written: "2002-11-02T05:41:00"
last_post: "2002-11-04T02:11:00"
date_confidence: "exact"
captured: ["20030123030524"]
author: "RabbitGOD"
repliers: ["Xzar", "Dont_Think_So", "Jer1400", "CG-I"]
authors: ["RabbitGOD", "Xzar", "Dont_Think_So", "Jer1400", "CG-I"]
posts_present: 6
pages_present: []
pages_total: null
posts_per_page: null
complete: null
encoding: "utf-8"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/mysticsoftware.net/forums.mysticsoftware.net/viewtopic.php__t_868_amp_", captured: "20030123030524", sha256: "ca78f41def2589ce311fdf389f3753b2ebd0ae5df4da17af750c177c82c03952", wayback_url: "https://web.archive.org/web/20030123030524/http://forums.mysticsoftware.net:80/viewtopic.php?t=868&amp"}
links:
  - {url: "http://mrgoldsoft.mysticsoftware.net", status: "captured", local: "wayback/mysticsoftware.net/mrgoldsoft.mysticsoftware.net/index-b46dea"}
---

# A BS Tutorial please

### RabbitGOD · 2002-11-02 05:41 · #P8256

Please post a good BS tutorial here.

### Xzar · 2002-11-02 09:54 · #P8264

Battle system totorial??
Then go to [here](http://mrgoldsoft.mysticsoftware.net) and get the vortex. Most useful TK thing ever! You ca use it to program and it a tutorials for Battle Systems and everything!!!!
MrG better thank me for promoting his web site or else I will post more than usual!!!!!!!!
Hey thats no threat.
Shad Ap!!!!!!!

### Dont_Think_So · 2002-11-02 13:57 · #P8272

Hmmm....
BS tut...
Now, I believe that the best place to start with a battle system tutorial would be with some sort of vague concept of what you are doing.
Now, first we must decide what we want to do. How's this? You are swept off to a screen, where, in real-time, you battle enemies.
So, now we have a concept. Let's figure out how we are generally going to do it. I think that we should use items as enemies, as they already have the ability to push things around. We will have a console at the bottom of the screen to choose what action we will do.
For the AI (artificial intelligence), we will have the computer walk up to the player, and then attack when in range.
Next, we will make the general outline of our BS:
Set up the stats
Go to fight screen
Show console
#while(gameover!=0)
{
Update the stat screen
player selects action
player's turn
enemy figures out action
enemy's turn
}
#if(playerwon!==1)
{
You win!!!
#wait(a$)
Give rewards
kill item
}
#if(enemywon!==1)
{
You lose!
#wait(a$)
#over
}
From this point, we get to choose what to work on next. I would start with creating a console and setting up the buttons to go on it. Why don't you go ahead and do that, then come back. Don't feel rushed, put a lot of work into the console - it will be viewed in every fight. Go ahead, eat some food, take a bathroom break, or whatever, this is the time to do it. Just remember, this console is going to go onto the **bottom** of the screen. Also, try to make it fill the entire bottom of the screen.
You done with that interface? Good. Now, only you know where the buttons should go, but I could take a good guess. Now, lets say you had an attack button built-in to your interface. Lets say it was 20 pixels down and 37 pixels to the right of your interface (you can find out by hovering your mouse over the upper-left hand corner of the button). Also, lets say you had the button 20 pixels by 20 pixels wide:
#setbutton("",0,20,37,20,20) *Dont put anything into the first part with the two "'s because it that means that it wont put its own picture down.
Now, this wont work, because this means the button will be at the top of the screen. We want it 20 x 37 from the upper-left of the image, not the upper-left corner of the screen. So, lets say we want your console to be 400 pixels from the top, and at the very left. So, 37+400 = 437 (lol).now it will look like this:
#setbutton("",0,20,437,20,20)
Oh, goody! Now we get to add this to our battle system!!!
Set up the stats
Go to fight screen
*Show console
#setimage("console.bmp",0,400,208,352)
*Set up buttons
#setbutton("",0,20,437,20,20)
#while(gameover!=0)
{
Update the stat screen
player selects action
player's turn
enemy figures out action
enemy's turn
}
#if(playerwon!==1)
{
You win!!!
#wait(a$)
Give rewards
kill item
}
#if(enemywon!==1)
{
You lose!
#wait(a$)
#over
}
Now, add a move button. I would put it right next to the attack button, so...
Set up the stats
Go to fight screen
*Show console
#setimage("console.bmp",0,400,208,352)
Set up buttons
#setbutton("",0,20,437,20,20)
#setbutton("",1,40,437,20,20)
#while(gameover!=0)
{
Update the stat screen
player selects action
player's turn
enemy figures out action
enemy's turn
}
#if(playerwon!==1)
{
You win!!!
#wait(a$)
Give rewards
kill item
}
#if(enemywon!==1)
{
You lose!
#wait(a$)
#over
}
Now, the rest is entirely up to how you want to do it, but here is a general step-by-step method in which to do things:
1.make it send you to a board (ie:#send(fightboard$,0,0)
2.Set up some stuff, like where it puts the enemies on the screen.
3.make the part of the console that shows the stats update once-a-turn.
4.use #mouseclick and #checkbutton to check if a button was clicked.
5.make the user perform the action
6. make your own AI system.
7.Make something happen when you win/lose
8.Have fun!
7.

### Jer1400 · 2002-11-02 14:37 · #P8280

Hmmm...I posted one for Zepher a while ago, anyone know where that is? Or Z, do you still have it? I would, but it got deleted when my hard drive crashed a few months ago.

### RabbitGOD · 2002-11-03 01:21 · #P8299

**TYVM**

Cool TYVM everyone who posted!
P.S. Vortex is very cool a must download!!!

### CG-I · 2002-11-04 02:11 · #P8326

Hah, good way to start, Dont_Think_So. i'll be sure to refer to that when I start programming my own BS.
-CG-I
