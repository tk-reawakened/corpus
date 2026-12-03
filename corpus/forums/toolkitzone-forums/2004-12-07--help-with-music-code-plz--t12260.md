---
kind: forum-thread
id: "toolkitzone-forums/12260"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "rpg code"
skin: "phpbb2"
thread_id: "12260"
title: "Help with music code! plz?"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=12260"
written: "2004-12-07T02:12:00"
last_post: "2004-12-09T02:47:00"
date_confidence: "exact"
captured: ["20041227215355", "20050106135104"]
author: "solaceinsilence"
repliers: ["p90m16mp5a4", "Dont_Think_So", "Guest"]
authors: ["solaceinsilence", "p90m16mp5a4", "Dont_Think_So", "Guest"]
posts_present: 21
pages_present: [1, 2]
pages_total: 2
posts_per_page: 15
complete: true
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__p_136800_amp_", captured: "20041227215355", sha256: "610b9ffde74fbb617f389af9f9b36442d148e05e04e7812b923f76bc5b14d9da", wayback_url: "https://web.archive.org/web/20041227215355/http://www.toolkitzone.com/forums/viewtopic.php?p=136800&amp="}
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_12260_amp_", captured: "20050106135104", sha256: "496952ea53a40b4b24b098ded6abe7cc015cba8f4854e0a86ff7acfa9219e3c5", wayback_url: "https://web.archive.org/web/20050106135104/http://www.toolkitzone.com/forums/viewtopic.php?t=12260&amp="}
links: []
---

# Help with music code! plz?

### solaceinsilence · 2004-12-07 02:12 · #B135834

Ok, I am wanting to allow the player to be able to control wether or not the bgground music i play can be turned on or off @ anytime. I have the code, it is below:
music$ = "theme.mid"
Mediaplay(music$)
done! = 0
key$ = ""
Until(done!)
{
key$ = Wait() *Waits for keypress
Switch(key$)
{
Case("S") *if key is S then stop media
{
MediaStop(music$)
done! = 1
}
Case("P")
{
MediaPlay(music$) *if key is P then play media
done! = 1
}
}
}
ReturnMethod(key$)
That is the code i came up with. I'm 50/50 % sure that its right, but there is bound to be a few errors in the code. So, if there is could you fix it? But anyway back to the question @ hand. Where would i put this in my start.prg to be able to control the music? Also, if i put this on a board, where do i need to put it? can i just set some time to run this program? or do i need to set this as a runtime program? Any help is appreciated!!! Wink

### p90m16mp5a4 · 2004-12-07 02:23 · #B135842

Ok, first off your code does not appear to have anything flawed that i miss, but im not the best rookie coder on the block so. Do you want this program to stop ANY music? at ANY time? Becuase currently it's playing THEME.mid
So yor code will only start or stop theme.mid.
Actually I see where you made it a variable so you would be making this a method no? and for each time you put in a different mid. ok... I could probably answer this one for you.. but i have never used until code lol...
if you add this code to a board, click rpg code, threading and add it as a thread. that would keep looping the program over and over, however, i'm unsure if it would RESTART the music each time it did. So until i know what '#until' is im screwed lol.. but i would say pu that as a thread on your board. ich would mean probably erasing #returnmethod at bottom.
So try that and if it restarts the song every second ill post a possible answer.. i'm really unsure on this one because im green.

### solaceinsilence · 2004-12-07 02:25 · #B135846

**Quote:**

> Ok, I am wanting to allow the player to be able to control wether or not the bgground music i play can be turned on or off @ anytime. I have the code, it is below:
>
> **rpgcode:**
>
> ```
> music$ = "theme.mid"
>
>
> Mediaplay(music$)
>
>
>
>
>
> done! = 0
>
>
> key$ = ""
>
>
>
>
>
> Until(done!)
>
>
> {
>
>
>      key$ = Wait() *Waits for keypress
>
>
>      Switch(key$)
>
>
>      {
>
>
>           Case("S") *if key is S then stop media
>
>
>           {
>
>
>                MediaStop(music$)
>
>
>                done! = 1
>
>
>           }
>
>
>           Case("P")
>
>
>           {
>
>
>                MediaPlay(music$) *if key is P then play media
>
>
>                done! = 1
>
>
>           }
>
>
>      }
>
>
> }
>
>
> ReturnMethod(key$)
> ```
>
> That is the code i came up with. I'm 50/50 % sure that its right, but there is bound to be a few errors in the code. So, if there is could you fix it? But anyway back to the question @ hand. Where would i put this in my start.prg to be able to control the music? Also, if i put this on a board, where do i need to put it? can i just set some time to run this program? or do i need to set this as a runtime program? Any help is appreciated!!!
>

Ok really sorry about that. I posted, then i read the sticky at the top... Looks like i made three mistakes. well I cant rename the topic since im not a member but i fixed two Rolling Eyes

### Dont_Think_So · 2004-12-07 02:30 · #B135854

Unfortunately, that won't work because it will loop forever in the start program, never continuing on to actually run the game.
What you will have to do is set a Run-Time prorgam to "S", in the Main file editor, that stops the currently playing music.

### p90m16mp5a4 · 2004-12-07 02:34 · #B135857

huh? did you try making it a thread on the board?
You would have to change yer code for the run time key to work. It would probably be more effective if you did that.

### solaceinsilence · 2004-12-07 02:37 · #B135861

Ok Dont_Think_So, i will try that too. But, will i have to alter any of the source code i posted before?

### Dont_Think_So · 2004-12-07 02:40 · #B135862

Yeah, but it will make it shorter. Put this in the program to be run when you press "S":

**Code:**

```
MediaStop(music$)
```

Then, in your start.prg,

**Code:**

```
music$ = "theme.mid"

MediaPlay(music$)
```

### solaceinsilence · 2004-12-07 02:44 · #B135865

ok, p90m16mp5a4 I tried your idea about adding a thread to the board, but i got an error when i pressed "s", "p", or any of the arrow keys on the keyboard. the debugger came up saying something "case needs to be the same" but then the program freezes and it doesnt respond... Typcial Windows Error... but anyway

### p90m16mp5a4 · 2004-12-07 02:45 · #B135867

i was writing another post when i read dont think so's and in this situation my idea really sux. so just dont concernt mine k. For mine to work you need to ad 9999999999 more lines of code and its not worth it when you can simply have a music program run when you enter a board and a key to turn it off.
..... this is like the fifth tme ive edited this .
%&(&# ( sixth )

### solaceinsilence · 2004-12-07 02:51 · #B135869

i tried that Dont_Think_So, it didnt seen to work... Will the toolkit be able to tell that music$ variable is in the start.prg? i mean i know that all variables are considered global unless declared with Local() but, how does Toolkit know that music$ variable in my stopbgmusic.prg is a reference to my music$ variable in start.prg?

### Guest · 2004-12-07 02:52 · #B135870

**p90m16mp5a4 wrote:**

> i was writing another post when i read dont think so's and in this situation my idea really sux. so just dont concernt mine k. For mine to work you need to ad 9999999999 more lines of code and its not worth it when you can simply have a music program run when you enter a board and a key to turn it off.
> ..... this is like the fifth tme ive edited this .
> %&(&# ( sixth )
>

Ok, thanks for trying to help though

### p90m16mp5a4 · 2004-12-07 02:54 · #B135871

kkk..
heres your s key
#mediarest(music$)
*this will rest any music program thats in music$
heres your p key
#mediaplay(music$)
*this will play whatever is in music$
now in your start program you can set musc$ as whatever you want.
one sec lill finish post here
so lets say in your start program you say
#music$ = "theme.mid"
that is music$'s string, it will be there until you change it.
that works. S stops musc$ and p plays music$ thats quite simple. and music$ can be in any program, and can be redefined infinitely.
why would you need tk to know if music is in start or not?
ok i see now.. yo answered your own question, all variables are global until you use #kill

### p90m16mp5a4 · 2004-12-07 03:06 · #B135878

hell its not working...
wait i think i fixed it...

### solaceinsilence · 2004-12-07 03:14 · #B135887

**p90m16mp5a4 wrote:**

> hell its not working...
> wait i think i fixed it...
>

Well, i got the stop sound program to work. I set it as a run-time program like suggested with "s" key to be pressed then in stop.prg i put the allocated code. Then i did the same with the play.prg and it won't work. The code is right, because after all it is one line of code so i couldnt possibly mess that up! Laughing so i have no clue as to what the problem is now...

### p90m16mp5a4 · 2004-12-07 03:19 · #B135890

i cant get the play to work either.. I'm still trying to .
ok.. i got the midiplay to work, i added music$ = "theme" in the midiplay program. I cant get the music to stop playin at the opening tho. still working

### solaceinsilence · 2004-12-07 03:22 · #B135895

Ok well im getting off here for the night (10:19 PM here), but i will keep trying on the play program and keep checking this post.

### solaceinsilence · 2004-12-07 03:23 · #B135896

ok well thanx for the help, i will keep trying to work on the problem. Im gettin off for the night though but i will keep checkin post

### p90m16mp5a4 · 2004-12-07 03:29 · #B135899

I'm ganna work on this. I'm ganna try to run a seperate program as the start runs to see if that will stop it.

### p90m16mp5a4 · 2004-12-07 18:07 · #B136056

I cannot get the keys to work in the start program. I know that its waiting for cmap! to equal something, so you should just add a button or cursormap (most likely cmap) to toggle music on or off. I also couldn't get the music to do anything in the battle system. I will still try some to get it to work, but to resolve you most likely have to rewrite your start program in a certain way that goes by the order of operations in rpgcode. Whatever, I don't even make sense to myself anymore ^-^()

### solaceinsilence · 2004-12-08 15:44 · #B136481

any updates on trying to start back the music file again?

### solaceinsilence · 2004-12-09 02:47 · #B136800

ok i will do that, i put that aside for now, because i am working on a flash intro also. I ran across some bugs in that so im trying to sort that out Smile but as of nowi might just intergrate the sound options into a custom main menu screen
