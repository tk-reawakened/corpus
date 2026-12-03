---
kind: page
id: "mysticsoftware.net/mysticsoftware.net/resources/Stats.prg"
site: "mysticsoftware.net"
title: "This Program Shows Player1's Stats And Items Received"
original_url: "http://mysticsoftware.net/resources/Stats.prg"
written: null
date_confidence: "unknown"
updated: null
captured: ["20221201105149"]
author: null
repliers: []
authors: []
comments_present: 0
converter_version: "2"
source_captures:
  - {path: "wayback/mysticsoftware.net/resources/Stats.prg", captured: "20221201105149", sha256: "87dc60bebf2e336feded61f99446b2db9a72c5ec93120a4ecdfb841b6bd4b1f5", wayback_url: "https://web.archive.org/web/20221201105149/http://mysticsoftware.net/resources/Stats.prg"}
---

# This Program Shows Player1's Stats And Items Received

```
*********************************************************
*  This Program Shows Player1's Stats And Items Received*
*   when you win a battle. Items are Randomized         *
*********************************************************
*   Created By: RPG Master Copyright 20022003           *
*  If you use this in your game you must include my name*
*  in the credits of your game! Enjoy!                  *
*  (TBD) - I already filled them in but you might wanna *
*    change them, especially the items!                 *
*********************************************************
#ColorRGB(0,0,128)*Gives Color to the Square
#FillRect(10,10,300,260)*Draws the Square
#ColorRGB(256,256,256)*Text Color
#fontSize(20)
#Bold(on)
#Text(2,2,"Current Stats")
#Bold(off)
******************************************
#Random(10,getitem!) * This creates a random # from 1 to 10
*If you want more then 10 #'s then change it! Read "Add more section"
#If(getitem!==1)*This happens if the random # is 1
	{
	#GiveItem("Sword1.itm")*(TBD)
	#Text(2,9,"Items Received: Sword!")(TBD)
	#Wav("item.wav")
	}
#If(getitem!==2)*This happens if the random # is 2
	{
	#GiveItem("Potion.itm")
	#Text(2,9,"Items Received: Potion!")
	#Wav("item.wav")
	}
#If(getitem!==3)*This happens if the random # is 3
	{
	#GiveItem("Ether.itm")
	#Text(2,9,"Items Received: Ether!")
	#Wav("item.wav")
	}
#If(getitem!==4)*This happens if the random # is 4
	{
	#GiveItem("MPotion.itm")
	#Text(2,9,"Items Received: Mega Potion!")
	#Wav("item.wav")
	}
#If(getitem!==5)*This happens if the random # is 5
	{
	#GiveItem("Elixer.itm")
	#Text(2,9,"Items Received: Elixer!")
	#Wav("item.wav")
	}
#If(getitem!==6)*This happens if the random # is 6
	{
	#GiveItem("Potion.itm")
	#GiveItem("Ether.itm")
	#Text(2,9,"Items Received: Potion & Ether!")
	#Wav("item.wav")
	}
#If(getitem!==7)  *7,8,9,10 give you no items, but you can change that!
	{
	#Text(2,9,"Items Received: None")
		}
#If(getitem!==8)
	{
	#Text(2,9,"Items Received: None!")
		}
#If(getitem!==9)
	{
	#Text(2,9,"Items Received: None!")
		}
#If(getitem!==10)
	{
	#Text(2,9,"Items Received: None!")
		}
***********************************************
*            Add more Section!                *
*if you want to give more then 10 chances,    *
*read this section to find out how!           *
***********************************************
* Ok. if you want more chances just keep adding this
*code below: #If(getitem!==10)
*	{
*	#Text(2,9,"Items Received: None!")
*		}
*This is where you would put the new code!
*Ok now the code is the same thing above, but change the #10
*into the next number. Which is 11, then 12, then 13...
*If you want to give an item add this above the #text
* #GiveItem("??????.itm") (Fill the ? with an item!)
*Then in the #text you change the none into the item name!
*then you would put: #Wav("item.wav") under the #text.
*This tells the player he got an item! (if he didnt bother to read!
*if you dont want to give an item, like when u win but dont get anything,
* you would do this! Add the above code but without the
*#GiveItem & #wav. This means the player won but didnt get anything!
*its really easy trust me just look how i did it!
*I have 10 random #'s. 4 of them dont give any items.
*this means you have a 6 in 10 chance of getting an item!
*It would be stupid if you get an item after every item!
*If you want to generate 20 #'s, make a 12/20 chance!
***********************************************
*Warning!Do not change any of the below code!!*
***********************************************
#GetHP(playerHandle[0]$,Hp!)
#GetMaxHp(playerHandle[0]$,MaxHp!)
#GetSMP(playerHandle[0]$,SMP!)
#GetMaxSMP(playerHandle[0]$,MaxSMP!)
#GetFP(playerHandle[0]$,Fp!)
#GetDP(playerHandle[0]$,Dp!)
#GetGP(Gp!)
#Text(2,3,"Name: <playerHandle[0]$>")
#Text(2,4,"Health: <Hp!>/<MaxHp!>")
#Text(2,5,"SMP:  <SMP!>/<MaxSMP!>")
#Text(2,6,"Attack: <Fp!>")
#Text(2,7,"Defense: <Dp!>")
#Text(2,8,"Money: <Gp!>")
#Text(2,10,"Press Any Key To Continue!")
#Wait(a$)
```
