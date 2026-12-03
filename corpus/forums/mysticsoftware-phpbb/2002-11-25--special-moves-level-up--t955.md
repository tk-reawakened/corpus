---
kind: forum-thread
id: "mysticsoftware-phpbb/955"
site: "mysticsoftware.net"
board: "forums.mysticsoftware.net (phpBB3)"
forum: null
skin: "phpbb"
thread_id: "955"
title: "Special moves level up?"
original_url: "http://forums.mysticsoftware.net/viewtopic.php?t=955"
written: "2002-11-25T12:37:00"
last_post: "2002-12-22T04:15:00"
date_confidence: "exact"
captured: ["20030613034715"]
author: "X-Treme984"
repliers: ["Zer0 Q", "Balmug of the Azure Sky", "Taryn Winterblade"]
authors: ["X-Treme984", "Zer0 Q", "Balmug of the Azure Sky", "Taryn Winterblade"]
posts_present: 6
pages_present: []
pages_total: null
posts_per_page: null
complete: null
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/mysticsoftware.net/forums.mysticsoftware.net/viewtopic.php__t_955_amp_", captured: "20030613034715", sha256: "a1a68267444a712c6246e95319d991e820801ba31104f87492a66f2f4f592d87", wayback_url: "https://web.archive.org/web/20030613034715/http://forums.mysticsoftware.net:80/viewtopic.php?t=955&amp"}
links: []
---

# Special moves level up?

### X-Treme984 · 2002-11-25 12:37 · #P8958

Is there a way to add/remove or replace a special move with RPGCode
I need it for a game where you can level up spells
like Fire becomes Fire2 or something like that.
Greetzzz X-TREME984

### Zer0 Q · 2002-11-25 14:28 · #P8964

**just testing**

just testing

### Balmug of the Azure Sky · 2002-12-01 15:43 · #P9226

**Not sure...........**

Ok on each of your special moves they need to have varibles like:
#Fire!==2 is to add a spell and when you want it to evole do the mwin thing say
"Fire has evolved to Fire2!"
#Fire!==1
#Fire2!==2im not sure if this works or not test it out before you do a victory dance

### Taryn Winterblade · 2002-12-01 19:20 · #P9236

or, have one variable for each of your various 'Special Moves' of a certain category (such as Fire, Blizard, Thunder)
So, in the variable field on the learning requirements (Character->Special Moves->Special Move Info), have the the variable of the category equal the level of the spell:
Hence:
Spell | | Variable Name | | Equals
Fire | | Fire | | 1
Fire 2 | | Fire | | 2
Firaga | | Fire | | 3
Blizard | | Blizard | | 1
(etc)
Then, when the character learns the new move, just set the category variable to the next one
#Fire!=2
#Mwin("You have just learned Fire 2... or Fira if you're illiterate")
#Wait(a$)
#MWinCls

### Balmug of the Azure Sky · 2002-12-01 20:12 · #P9237

yeah you could do that too icon_biggrin.gif

### X-Treme984 · 2002-12-22 04:15 · #P9914

**Revive method needed!**

thnx guys!
This time I need help with a revive method.
I tried to make one but it freezes the game when it's used.
Also it doesn't work to revive the target, it will revive all the chars but I only want the target to be revived.
This is what i've done so far:
[b]#Gethp(Playerhandle[0]$,hp!)
#GetMaxhp(Playerhandle[0]$,maxhp!)
#Gethp(Playerhandle[1]$,hp1!)
#GetMaxhp(Playerhandle[1]$,maxhp1!)
#Gethp(Playerhandle[2]$,hp2!)
#GetMaxhp(Playerhandle[2]$,maxhp2!)
#Gethp(Playerhandle[3]$,hp3!)
#GetMaxhp(Playerhandle[3]$,maxhp3!)
#Half="maxhp!/2"
#Half1="maxhp1!/2"
#Half2="maxhp2!/2"
#Half3="maxhp3!/2"
#Method Revive()
{
#If(hp!=="0")
{
#GiveHp(half!)
}
#If(hp1!=="0")
{
#GiveHp(half1!)
}
#If(hp2!=="0")
{
#GiveHp(half2!)
}
#If(hp3!=="0")
{
#GiveHp(half3!)
}
}[/b]
