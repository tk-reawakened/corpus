---
kind: page
id: "mysticsoftware.net/mysticsoftware.net/resources/426_battles.prg"
site: "mysticsoftware.net"
title: "fontsize(16)"
original_url: "http://www.mysticsoftware.net/resources/426_battles.prg"
written: null
date_confidence: "unknown"
updated: null
captured: ["20211129122904"]
author: null
repliers: []
authors: []
comments_present: 0
converter_version: "2"
source_captures:
  - {path: "wayback/mysticsoftware.net/resources/426_battles.prg", captured: "20211129122904", sha256: "7995e18c168cb4323cd37be28f9f62d06194a5fbb17c93e4f8fa49c1be4abf69", wayback_url: "https://web.archive.org/web/20211129122904/http://www.mysticsoftware.net/resources/426_battles.prg"}
---

# fontsize(16)

```
fontsize(16)
PlayerCoords
Method PlayerCoords
{
SetConstants()
oldx! = playerX[0]!
oldy! = playerY[0]!
oldlayer! = playerLayer[0]!
board$ = GetBoardName()
}
amount! = random(3)
if(amount! == 1)
{
 hp[1]! = 0
 hp[2]! = 0
}
if(amount! == 2)
{
 hp[2]! = 0
}
for(t! = 1; t! <= amount!; t!++)
{
 i! = t! - 1
 if(boardskill! == 1)
 {
  enemy[i!]$ = "Weak Hollow"
  file[i!]$ = "hollow.bmp"
  fp[i!]! = 20
  dp[i!]! = 10
  hp[i!]! = 40
  maxhp[i!]! = 40
  smp[i!]! = 10
  msmp[i]! = 10
  exp[i!]! = 20
  gold[i!]! = 10
 }
 if(boardskill! == 2)
 {
  enemy[i!]$ = "Mole"
  file[i!]$ = "mole.gif"
  fp[i!]! = 24
  dp[i!]! = 14
  hp[i!]! = 65
  maxhp[i!]! = 65
  smp[i!]! = 13
  msmp[i]! = 13
  exp[i!]! = 23
  gold[i!]! = 11
 }
 if(boardskill! == 3)
 {
  enemy[i!]$ = "Weak Hollow"
  file[i!]$ = "hollow.bmp"
  fp[i!]! = 28
  dp[i!]! = 18
  hp[i!]! = 90
  maxhp[i!]! = 90
  smp[i!]! = 16
  msmp[i!]! = 16
  exp[i!]! = 26
  gold[i!]! = 12
  // drop[i!]$ = what does it drop item wise
 }
 if(boardskill! == 5)
 {
  enemy[i!]$ = "Weak Hollow"
  file[i!]$ = "hollow.bmp"
  fp[i!]! = 36
  dp[i!]! = 26
  hp[i!]! = 140
  maxhp[i!]! = 140
  smp[i!]! = 22
  msmp[i]! = 22
  exp[i!]! = 35
  gold[i!]! = 15
 }
 if(boardskill! == 12)
 {
  enemy[i!]$ = "Medium Hollow"
  file[i!]$ = "hollow2.jpg"
  fp[i!]! = 64
  dp[i!]! = 54
  hp[i!]! = 315
  maxhp[i!]! = 315
  smp[i!]! = 43
  msmp[i]! = 43
  exp[i!]! = 93
  gold[i!]! = 29
 }
 if(boardskill! == 15)
 {
  enemy[i!]$ = "Medium Hollow"
  file[i!]$ = "hollow2.jpg"
  fp[i!]! = 76
  dp[i!]! = 66
  hp[i!]! = 390
  maxhp[i!]! = 390
  smp[i!]! = 52
  msmp[i]! = 52
  exp[i!]! = 141
  gold[i!]! = 38
 }
 if(boardskill! == 20)
 {
  enemy[i!]$ = "Strong Hollow"
  file[i!]$ = "hollow3.jpg"
  fp[i!]! = 96
  dp[i!]! = 86
  hp[i!]! = 515
  maxhp[i!]! = 515
  smp[i!]! = 67
  msmp[i]! = 67
  exp[i!]! = 385
  gold[i!]! = 61
 }
}
loot! = gold[0]!+gold[1]!+gold[2]!
totaldamage! = 0
battleover! = 0
experience! = exp[0]!+exp[1]!+exp[2]!
If(boardskill! == 1)
{
battleboard$ = "backField.brd"
}
If(boardskill! == 2)
{
battleboard$ = "backCave2.brd"
}
If(boardskill! == 3)
{
battleboard$ = "backForest.brd"
}
If(boardskill! == 5)
{
battleboard$ = "backField.brd"
}
If(boardskill! == 12)
{
battleboard$ = "backGrave.brd"
}
If(boardskill! == 15)
{
battleboard$ = "backForest.brd"
}
If(boardskill! == 20)
{
battleboard$ = "backField.brd")
}
If(boardskill! == 22)
{
battleboard$ = "backFieldD.brd")
}
If(boardskill! == 35)
{
battleboard$ = "backBeach.brd"
}
If(boardskill! == 40)
{
battleboard$ = "backMountain.brd"
}
If(boardskill! == 50)
{
battleboard$ = "backMountain.brd"
}
send(battleboard$,15,4,1)
Stance(43,playerhandle[0]$)
stats(0)
setimagetransparent(file[0]$,5,5,100,100,255,255,255)
if(enemy[1]$ ~= "")
{
 setimagetransparent(file[1]$,105,105,100,100,255,255,255)
 if(enemy[2]$ ~= "")
 {
  setimagetransparent(file[2]$,5,205,100,100,255,255,255)
 }
}
box()
cursor(0)
method stats(a!)
{
GetHP(playerhandle[a!]$, playerhp[a!]!)
GetMaxHP(playerhandle[a!]$, playermhp[a!]!)
GetSMP(playerhandle[a!]$, playersmp[a!]!)
GetMaxSMP(playerhandle[a!]$, playermsmp[a!]!)
GetFP(playerhandle[a!]$, playerfp[a!]!)
GetDP(playerhandle[a!]$, playerdp[a!]!)
GetLevel(playerhandle[a!]$, playerlevel[a!]!)
}
Method box()
{
if(battleover! == 0)
{
killcanvas(cnv!)
killcanvas(cnv2!)
killcanvas(cnv3!)
cnv! = createcanvas(200,90)
cnv2! = createcanvas(320,90)
cnv3! = createcanvas(120,90)
bitmap("mwin.jpg",cnv!)
bitmap("mwin.jpg",cnv2!)
bitmap("mwin.jpg",cnv3!)
If(hp[0]! > 0)
{
 pixelText(3, 5, "<enemy[0]$>",cnv!)
 pixelText(100, 5, "<hp[0]!>/<maxhp[0]!>",cnv!)
}
If(hp[1]! > 0)
{
 pixelText(3, 23, "<enemy[1]$>",cnv!)
 pixelText(100, 23, "<hp[1]!>/<maxhp[1]!>",cnv!)
}
If(hp[2]! > 0)
{
 pixelText(3, 41, "<enemy[2]$>",cnv!)
 pixelText(100, 41, "<hp[2]!>/<maxhp[2]!>",cnv!)
}
pixelText(45, 3, "<playerhandle[0]$>",cnv2!)
pixelText(128, 3, "HP: <playerhp[0]!>/<playermhp[0]!> SMP: <playersmp[0]!>/<playermsmp[0]!>",cnv2!)
pixelText(50, 3, "Fight",cnv3!)
pixelText(50, 21, "Magic",cnv3!)
pixelText(50, 39, "Items",cnv3!)
pixelText(50, 57, "Run",cnv3!)
drawcanvas(cnv!,10,340)
drawcanvas(cnv2!,250,340)
drawcanvas(cnv3!,160,340)
}
}
method cursor(which!)
{
if(battleover! == 0)
{
if(playerhp[which!]! > 0)
{
 done! = 0
 while(done! == 0)
 {
  cMap! = CreateCursorMap()
  CursorMapAdd( 220, 350, cMap! )
  CursorMapAdd( 220, 370, cMap! )
  CursorMapAdd( 220, 390, cMap! )
  CursorMapAdd( 220, 410, cMap! )
  res! = CursorMapRun( cMap! )
  KillCursorMap( cMap! )
  if(res! == 0)
  {
   done! = 1
   if(which! == 0){attack(0)}
   if(which! == 1){attack(1)}
   if(which! == 2){attack(2)}
   if(which! == 3){attack(3)}
  }
  if(res! == 1)
  {
   done! = 1
   magic()
  }
  if(res! == 2)
  {
   done! = 1
   item()
  }
  if(res! == 3)
  {
   done! = 1
   runaway()
  }
 }
}
}
}
method attack(turn!)
{
if(battleover! == 0)
{
  Map! = CreateCursorMap()
  if(enemy[0]$ ~= ""){CursorMapAdd( 100, 100, Map! )}
  if(enemy[1]$ ~= ""){CursorMapAdd( 200, 200, Map! )}
  if(enemy[2]$ ~= ""){CursorMapAdd( 100, 300, Map! )}
  res! = CursorMapRun( Map! )
  KillCursorMap( Map! )
  if ( res! == 0 )
  {
   if(hp[0]! ~= 0)
   {
    damage! = playerfp[0]!
    actdamage! = damage! - dp[0]!
    if(actdamage! <= 0)
    {
     actdamage! = 1
    }
    critical! = random(10)
    if(critical! == 10)
    {
     actdamage = playerfp[0]! + random(5)
    }
    hp[0]! = hp[0]! - actdamage!
    checkdead()
    box()
    enemyturn()
   }
   if(hp[0]! == 0)
   {
    if(hp[1]! ~= 0)
    {
     damage! = playerfp[0]!
     actdamage! = damage! - dp[1]!
     if(actdamage! <= 0)
     {
      actdamage! = 1
     }
     critical! = random(10)
     if(critical! == 10)
     {
      actdamage = playerfp[0]! + random(5)
     }
     hp[1]! = hp[1]! - actdamage!
     checkdead()
     box()
     enemyturn()
    }
   }
   if(hp[0]! == 0)
   {
    if(hp[1]! == 0)
    {
     if(hp[2]! ~= 0)
     {
      damage! = playerfp[0]!
      actdamage! = damage! - dp[2]!
      if(actdamage! <= 0)
      {
       actdamage! = 1
      }
      critical! = random(10)
      if(critical! == 10)
      {
       actdamage = playerfp[0]! + random(5)
      }
      hp[2]! = hp[2]! - actdamage!
      checkdead()
      box()
      enemyturn()
     }
    }
   }
  }
  if(res! == 1)
  {
   if(hp[1]! ~= 0)
   {
    damage! = playerfp[0]!
    actdamage! = damage! - dp[1]!
    if(actdamage! <= 0)
    {
     actdamage! = 1
    }
    critical! = random(10)
    if(critical! == 10)
    {
     actdamage = playerfp[0]! + random(5)
    }
    hp[1]! = hp[1]! - actdamage!
    checkdead()
    box()
    enemyturn()
   }
   if(hp[1]! == 0)
   {
    if(hp[2]! ~= 0)
    {
     damage! = playerfp[0]!
     actdamage! = damage! - dp[2]!
     if(actdamage! <= 0)
     {
      actdamage! = 1
     }
     critical! = random(10)
     if(critical! == 10)
     {
      actdamage = playerfp[0]! + random(5)
     }
     hp[2]! = hp[2]! - actdamage!
     checkdead()
     box()
     enemyturn()
    }
   }
  }
  if(res! == 2)
  {
   if(hp[2]! ~= 0)
   {
    damage! = playerfp[0]!
    actdamage! = damage! - dp[2]!
    if(actdamage! <= 0)
    {
     actdamage! = 1
    }
    critical! = random(10)
    if(critical! == 10)
    {
     actdamage = playerfp[0]! + random(5)
    }
    hp[2]! = hp[2]! - actdamage!
    checkdead()
    box()
    enemyturn()
   }
  }
}
}
method checkdead()
{
if(hp[0]! <= 0)
{
 enemy[0]$ = ""
 hp[0]! = 0
 restoreScreen(5, 5, 105, 105, 5, 5)
}
if(hp[1]! <= 0)
{
 enemy[1]$ = ""
 hp[1]! = 0
 restorescreen(105, 105, 205, 205, 105, 105)
}
if(hp[2]! <= 0)
{
 enemy[2]$ = ""
 hp[2]! = 0
 restorescreen(5,205,105,305,5,205)
}
if(enemy[0]$ == "")
{
 if(enemy[1]$ == "")
 {
  if(enemy[2]$ == "")
  {
   leave
  }
 }
}
}
method leave
{
battleover! = 1
mwin("You gain <experience!> experience and <loot!> GP!")
Delay(1)
newhp! = playermhp[0]! - totaldamage!
send(board$,oldx!,oldy!,oldlayer!)
HP("Diaou Jon", newhp!)
GiveGP(loot!)
GiveEXP(playerhandle[0]$,experience!)
killcanvas(cnv!)
killcanvas(cnv2!)
killcanvas(cnv3!)
killcursormap(cMap!)
killcursormap(Map!)
}
method enemyturn()
{
if(hp[0]! ~= 0)
{
 mwin("<enemy[0]$> Attacks")
 wait()
 mwincls()
 damage! = fp[0]! - playerdp[0]!
 if(damage! <= 0)
 {
  damage! = 1
 }
 critical! = random(10)
 if(critical! == 10)
 {
  damage! = fp[0]! + random(5)
 }
 playerhp[0]! = playerhp[0]! - damage!
 totaldamage! = totaldamage! + damage!
 playerdead()
 box()
}
if(hp[1]! ~= 0)
{
 mwin("<enemy[1]$> Attacks")
 wait()
 mwincls()
 damage! = fp[1]! - playerdp[0]!
 if(damage! <= 0)
 {
  damage! = 1
 }
 critical! = random(10)
 if(critical! == 10)
 {
  damage! = fp[1]! + random(5)
 }
 playerhp[0]! = playerhp[0]! - damage!
 totaldamage! = totaldamage! + damage!
 playerdead()
 box()
}
if(hp[2]! ~= 0)
{
 mwin("<enemy[2]$> Attacks")
 wait()
 mwincls()
 damage! = fp[2]! - playerdp[0]!
 if(damage! <= 0)
 {
  damage! = 1
 }
 critical! = random(10)
 if(critical! == 10)
 {
  damage! = fp[2]! + random(5)
 }
 playerhp[0]! = playerhp[0]! - damage!
 totaldamage! = totaldamage! + damage!
 playerdead()
 box()
}
cursor(0)
}
method playerdead()
{
if(playerhp[0]! <= 0)
{
 battleover! = 1
 mwin("Oh dear...")
 wait()
 mwincls()
 run("start.prg")
}
}
method runaway()
{
run! = random(3)
if(which! >= 1)
{
 mwin("Can't Run!")
 wait()
 mwincls()
 cursor(which!)
}
if(which! == 0)
{
 if(run! <= 2)
 {
  battleover! = 1
  mwin("Ran Away")
  wait()
  mwincls()
  leave
 }
 if(run! == 3)
 {
  mwin("Couldn't Get Away")
  wait()
  mwincls()
 }
}
}
method magic()
{
cursor(which!)
}
method item()
{
cursor(which!)
}
end()
```
