---
kind: page
id: "mrgoldsoft.mysticsoftware.net/mrgoldsoft.mysticsoftware.net/shack/uploads/JAMs_method_pack.prg"
site: "mrgoldsoft.mysticsoftware.net"
title: "Jam's shortcut method pack SM0103 (<-Shortcuts1->)"
original_url: "http://mrgoldsoft.mysticsoftware.net/shack/uploads/JAMs_method_pack.prg"
written: null
date_confidence: "unknown"
updated: null
captured: ["20030902191612"]
author: null
repliers: []
authors: []
comments_present: 0
converter_version: "2"
source_captures:
  - {path: "wayback/mysticsoftware.net/mrgoldsoft.mysticsoftware.net/shack/uploads/JAMs_method_pack.prg", captured: "20030902191612", sha256: "3fadaf01741773cdef38d2058596c6f25afc0bd80a179ae9c5a6db13f944dc56", wayback_url: "https://web.archive.org/web/20030902191612/http://mrgoldsoft.mysticsoftware.net/shack/uploads/JAMs_method_pack.prg"}
---

# Jam's shortcut method pack SM0103 (<-Shortcuts1->)

```
************************************************************
*                <_-_> :D    ||||||||----------------------*
*Jam's shortcut method pack  SM0103 (<-Shortcuts1->)       *
*/  _____       ^         /\    /\      !!!!               *
*\      /      / \       /  \  /  \      !!                *
*/     /__    / - \     /    \/    \     ()                *
* sZam  SOFTWARE    2003    RaGeMaChInE publishing         *
* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/*
*if d methods dont work just copy & past them              *
************************************************************
*Hello people of the toolkit i am a newbie
*so my first method pack isn't that good.
************************************************************
* the first method is called #sleep put this on a bed or
* something. it will fade and all SMP and HP will be restored
************************************************************
#method sleep
#Mwin("Sleepy time!")        *change the message if u want
#wait(a$)
#fade(3)
#inn()
#wait(a$)
#return
************************************************************
*this isn't a method. this is an engine for a toilet
************************************************************
#Toilet!=Toilet!+1             *put this on an item like water or soming'
#if(Toilet!=10)
{
#mwin("I need to go!!!!!")
#wait(a$)
____________________________________________________________
#toilet!=toilet!-10          *put this on a toilet
#mwin("AHHHHHH")
#wait(a$)
************************************************************
*ever played Metal Gear Solid? if you have you'll know it's
*a stealth game so this is my stealth engine.put #wander
*on the item and put this in 'prg when item is picked up'
*(this is used in my game hellish legends)
************************************************************
#method stealth
#Mwin("fool")
#wait(a$)
#fade(3)
#reset()
*or put #over
************************************************************
*this is to fight a boss and so you don't fight it l8r
************************************************************
#bosskil!=1       *put this 'on prg to run upon defeating enemy'
************************************************************
#method bossfight
#if(bosskil!=0)              *put this where the boss is
{
#fightenemy(bossname.ene,background.bkg)*fill this in
}
#if(bosskil!=1)
{
#Mwin("he dead!")
#wait(a$)
}
************************************************************
*this is a message window to tell you your stats.
************************************************************
#method seestats
#mwin("Level <level!>")
#mwin("HP <hp!>")
#mwin("SMP <smp!>")
#mwin("EXP <exp$>")
#wait(a$)
************************************************************
*This method allows the player to choose a name
*once you do this put <name$> in a sentance in your Mwins
*whenever you ned to write the name.
************************************************************
#method yourname
#Prompt ("What is your name?",name$)
************************************************************
*if you don't know what you want your people in the town to
*use this method
************************************************************
#method convers1
#mwin("aaaa shadup a yo mouth!")
#wait(a$)
************************************************************
*put this on an angry man
************************************************************
#earthquake(10)
#mwin("I'm very ANGRY!!!")
#Wait(a$)
************************************************************
*hey i've just had a crzy idea! how about a Bank!!!!
*but it might not work, ust try it.
************************************************************
#method bank
#mwin("1-WITHDRAW")
#mwin("2-BALANCE")
#wait(q$)
#if(q$=1!)
{
#Prompt("How much?",give!)
#If(give!<have!)
{
#GiveGP(give!)
#Return
}
#If(give!>have!)
{
#MWin("NOT ENOUGH MONEY IN BANK!")
#Wait(a$)
}
}
#if(q$=2!)
{
#getgp(gp!)
#Prompt("How much?",take!)
#If(gp!<take!)
{
#takeGP(take!)
#have!=have!+take!
#wait(a$)
#Return
}
#If(take!>gp!)
{
#mwin("YOU NEED MORE MONEY!")
#wait(a$)
}
}
************************************************************
*heres a simple one. its just an invisable key.
************************************************************
#key!=1                        *put this where the key is
#mwin("Got the key")
____________________________________________________________
#if(key!=1)               *put this on the door
{
#send(board.brd, x, y, L!)
}
************************************************************
* THE
*  ________         ^      /    ___
*  1               / \    /     1  \
*  !___           /   \  /      1  1
*  1_______      /     \/       1__/
*of my crap methods pack
*_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_
*-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-
* (:.--o--.:)  sdhgogot igdfirovt bfofy egdhion
*Goodbye               (ENGLISH)
*Aufwiedersehen        (GERMAN)
*Orvwa                 (FRENCH)
*Alahaffiz             (URDU)
*Ciao                  (ITALLIAN, YUGOSLAVIAN, RUSSIAN, MACADONIAN, POLLISH)
*Gruss dich            (AUSTRIAN)
*Salam                 (ARABIC)
************************************************************
*                 AGREEMENT!
* Insulting of 'SZAM software' 'rAgEmAcHiNe publishing' is
* not permited in any way shape or form. ediing the information
* and selling it is permited. PLEASE FEEL FREE TO DONATE MONEY
* TO SZAM SOFTWARE. the name 'Hellish Legends' is not to be
* used in any RPG toolkit game. RPG maker 2000 isn't very
* good at all. Downloading this software means that you are not
* mentaly, physicaly or sarchasticly allowed to regret it
* the 'hello' transations may not be accurate.If you have
* downloaded this and you support war against iraq delete
* this NOW! Mr G is very good at RPG code.
************************************************************
* My eyes are red! my fingers are bleeding! im late 4 school!
* oh i'm da jam 13 years old.
************************************************************
```
