---
kind: page
id: "rpgstudio.mysticsoftware.net/rpgstudio.mysticsoftware.net/battle1.htm"
site: "rpgstudio.mysticsoftware.net"
title: "INFO"
original_url: "http://www.rpgstudio.mysticsoftware.net/battle1.htm"
written: null
date_confidence: "unknown"
updated: null
captured: ["20041212121501", "20041212121501"]
author: null
repliers: []
authors: []
comments_present: 0
converter_version: "2"
source_captures:
  - {path: "wayback/mysticsoftware.net/rpgstudio.mysticsoftware.net/battle1.htm", captured: "20041212121501", sha256: "8097064ab3f3a10d34fb52506c408a701d1fc72783e84a47410f27dc7e2cab00", wayback_url: "https://web.archive.org/web/20041212121501/http://www.rpgstudio.mysticsoftware.net/battle1.htm"}
  - {path: "wayback/mysticsoftware.net/www.rpgstudio.mysticsoftware.net/battle1.htm", captured: "20041212121501", sha256: "8097064ab3f3a10d34fb52506c408a701d1fc72783e84a47410f27dc7e2cab00", wayback_url: "https://web.archive.org/web/20041212121501/http://www.rpgstudio.mysticsoftware.net/battle1.htm"}
---

# INFO

Simple Battle System
Battle picture:
![Battle System](battle3.PNG)
This is the code:
***********INFO**********
*First we put a black *
*background and put the *
*text size and color *
*into the right color *
*and size. Then we have *
*all the text options. *
*We also put the enemy *
*graphic on the board. *
*************************
#enehp!=30
#enefp!=15
#gp!=10
#exp!=15
#healing!=healing!+1
#mana!=mana!+1
*#bitmap("fight.bmp")
:top
#bitmap("back.bmp")
#bordercolor(0,0,0)
#SetImage("mwin.gif", 200, 10, 210, 60)
#enefp!=15
#fight!=1
:fight1
#While (fight!==1)
{
#SetImage("enemy.bmp", 100, 100, 32, 64)
#fontsize(15)
#colorRGB(255,255,255)
#Text(5,2,"Guard:")
#Text(5,3,"Damage: <enefp!>")
#Text(5,4,"Defense: 5")
#Text(5,5,"Health: <enehp!>/30")
#GetHP("Target",hp!)
#GetMaxHP(playerHandle[0]$,Max!)
#GetFP("Target",FP!)
#GetDP("Target",DP!)
#getsmp(playerhandle[0]$,smp!)
#getmaxsmp(playerhandle[0]$,maxsmp!)
#colorRGB(255,255,255)
#Text(30,18,"William:")
#Text(30,19,"Damage: <fp!>")
#Text(30,20,"Defense: <dp!>")
#Text(30,21,"Health: <hp!>/<max!>")
#Text(30,22,"Magic: <smp!>/<maxsmp!>")
#colorRGB(255,255,255)
#underline(on)
#Text(4,17,"Main Menu:")
#underline(off)
#Text(4,18,"Attack")
#Text(4,19,"Item")
#Text(4,20,"Run")
#color(55)
#Text(4,18,"Attack")
#Wait(a$)
***********INFO**********
*This is the command so *
*we can move between the*
*options. if we go up *
*with the arrow button *
*then we will come to *
*run and if we go down, *
*then we come to healing*
*************************
#If (a$=="UP")
{
#fight!==3
#Branch(:fight3)
}
#If (a$=="DOWN")
{
#fight!==2
#Branch(:fight2)
}
************Attack start************
#If (a$=="ENTER")
{
#attack!=1
:attack1
#While (attack!==1)
{
#colorRGB(255,255,255)
#Text(4,18,"Attack")
#underline(on)
#Text(9,17,"Target:")
#underline(off)
#color(55)
#Text(9,18,"Goblin")
#colorRGB(255,255,255)
#Text(9,19,"Back to Main Menu")
#Wait(a$)
#If (a$=="UP")
{
#attack!==2
#Branch(:attack2)
}
#If (a$=="DOWN")
{
#attack!==2
#Branch(:attack2)
}
***********INFO**********
*If the player press *
*enter here, then he *
*will attack the enemy *
*************************
#If (a$=="ENTER")
{
***
*#enehp!=30
*#enefp!=15
***
#sword!==1
:sword1
#While (sword!==1)
{
#colorRGB(255,255,255)
#Text(17,19,"Magic Attack 5 SMP")
#underline(on)
#Text(17,17,"Attack:")
#underline(off)
#color(55)
#Text(17,18,"Normal Sword Attack")
#Wait(a$)
#If (a$=="UP")
{
#sword!==2
#Branch(:sword2)
}
*******************************
#If (a$=="DOWN")
{
#sword!==2
#Branch(:sword2)
}
#If (a$=="ENTER")
{
*******************attack
#random(4,result!)
#if(result!=1)
{
#enehp!=enehp!-fp!
}
#if(result!=2)
{
#fp!=fp!-2
#enehp!=enehp!-fp!
}
#if(result!=3)
{
#fp!=fp!+2
#enehp!=enehp!-fp!
}
#if(result!=4)
{
#Text(15,2,"The enemy blocked your attack.")
#delay(2)
#SetImage("mwin.gif", 200, 10, 210, 60)
#if(enehp!>=1)
{
#random(2,result!)
#if(result!=1)
{
#Text(15,2,"You blocked the enemy attack.")
#delay(2)
#branch(:top)
}
#if(result!=2)
{
}
*#hp!=hp!-enefp!
#GiveHP("Target",-15)
#GetHP("Target",hp!)
#GetMaxHP(playerHandle[0]$,Max!)
#Text(15,2,"The enemy have <enehp!> left. Enemy")
#Text(15,3,"attacked you with <enefp!> damage.")
#Text(15,4,"You have <hp!>/<max!> Health.")
#delay(4)
#if(hp!<=0)
{
#SetImage("mwin.gif", 200, 10, 210, 60)
#Text(15,2,"<playerHandle[0]$> has been killed!")
#delay(3)
#sword!==99
#attack!==99
#fight!==99
#over()
#reset()
}
#if(hp!>=1)
{
#branch(:top)
}
}
#branch(:top)
}
#Text(15,2,"You attacked the enemy with")
#Text(15,3,"<fp!> damage. The enemy lose")
#Text(15,4,"<fp!> health.")
#delay(4)
#SetImage("mwin.gif", 200, 10, 210, 60)
#if(enehp!<=0)
{
#Text(15,2,"You killed the enemy.")
#Text(15,3,"You gain <gp!> Gold and <exp!> exp.")
#giveexp(playerHandle[0]$,exp!)
#givegp(gp!)
#delay(4)
#fight!==99
#sword!==99
#item!==99
#attack!==99
#run("empty.prg")
}
#if(enehp!>=1)
{
*#hp!=hp!-enefp!
#GiveHP("Target",-15)
#GetHP("Target",hp!)
#GetMaxHP(playerHandle[0]$,Max!)
#Text(15,2,"The enemy have <enehp!> left. Enemy")
#Text(15,3,"attacked you with <enefp!> damage.")
#Text(15,4,"You have <hp!>/<max!> Health.")
#delay(4)
#if(hp!<=0)
{
#SetImage("mwin.gif", 200, 10, 210, 60)
#Text(15,2,"<playerHandle[0]$> has been killed!")
#delay(3)
#sword!==99
#attack!==99
#fight!==99
#over()
#reset()
}
#if(hp!>=1)
{
#branch(:top)
}
}
***
:sword2
#While (sword!==2)
{
#colorRGB(255,255,255)
#Text(17,18,"Normal Sword Attack")
#underline(on)
#Text(17,17,"Attack:")
#underline(off)
#color(55)
#Text(17,19,"Magic Attack 5 SMP")
#Wait(a$)
#If (a$=="UP")
{
#sword!==1
#Branch(:sword1)
}
*******************************
#If (a$=="DOWN")
#sword!==1
#Branch(:sword1)
}
#If (a$=="ENTER")
{
#if(smp!<=0)
{
#Text(15,2,"You don't have enough")
#Text(15,3,"magic to attack")
#delay(3)
#branch(:top)
}
#if(smp!>=1)
{
#GiveSMP("Target",-5)
***smp attack
#fp!=fp!+5
#enehp!=enehp!-fp!
#Text(15,2,"You attacked the enemy with")
#Text(15,3,"<fp!> damage. The enemy lose")
#Text(15,4,"<fp!> health.")
#delay(4)
#SetImage("mwin.gif", 200, 10, 210, 60)
#if(enehp!<=0)
{
#Text(15,2,"You killed the enemy.")
#Text(15,3,"You gain <gp!> Gold and <exp!> exp.")
#giveexp(playerHandle[0]$,exp!)
#givegp(gp!)
#delay(4)
#fight!==99
#sword!==99
#item!==99
#attack!==99
#run("empty.prg")
}
#if(enehp!>=1)
{
*#hp!=hp!-enefp!
#GiveHP("Target",-15)
#GetHP("Target",HP!)
#GetMaxHP(playerHandle[0]$,Max!)
#Text(15,2,"The enemy have <enehp!> left. Enemy")
#Text(15,3,"attacked you with <enefp!> damage.")
#Text(15,4,"You have <hp!>/<max!> Health.")
#delay(4)
#if(hp!<=0)
{
#SetImage("mwin.gif", 200, 10, 210, 60)
#Text(15,2,"<playerHandle[0]$> has been killed!")
#delay(3)
#sword!==99
#attack!==99
#fight!==99
#over()
#reset()
}
#if(hp!>=1)
{
#branch(:top)
}
}
}
***
}
***
}
#branch(:top)
}
***
}
}
}
**************
:attack2
#While (attack!==2)
{
#colorRGB(255,255,255)
#Text(4,18,"Attack")
#underline(on)
#Text(9,17,"Target:")
#underline(off)
#color(55)
#Text(9,19,"Back to Main Menu")
#colorRGB(255,255,255)
#Text(9,18,"Goblin")
#Wait(a$)
#If (a$=="UP")
{
#attack!==1
#Branch(:attack1)
}
*******************************
#If (a$=="DOWN")
{
#attack!==1
#Branch(:attack1)
}
#If (a$=="ENTER")
{
****Branch to the top
}
#branch(:top)
}
************Attack End**************
}
*******Go down to next text**********
:fight2
#While (fight!==2)
{
#colorRGB(255,255,255)
#underline(on)
#Text(4,17,"Main Menu:")
#underline(off)
#Text(4,18,"Attack")
#Text(4,20,"Run")
#color(55)
#Text(4,19,"Item")
#Wait(a$)
#If (a$=="UP")
{
#fight!==1
#Branch(:fight1)
}
#If (a$=="DOWN")
{
#fight!==3
#Branch(:fight3)
}
************Healing options************
#If (a$=="ENTER")
{
************
#item!==1
:item1
#While (item!==1)
{
#colorRGB(255,255,255)
#underline(on)
#Text(9,17,"Item:")
#underline(off)
#Text(9,19,"Mana")
#Text(9,20,"Back to Main Menu")
#color(55)
#Text(9,18,"Healing")
#Wait(a$)
#If (a$=="UP")
{
#item!==3
#Branch(:item3)
}
#If (a$=="DOWN")
{
#item!==2
#Branch(:item2)
}
#If (a$=="ENTER")
{
#If(healing!<1) *checks if the char have less than 0 potions.
{
#colorRGB(255,255,255)
#Text(15,2,"You don't have any healing potion.")
#Text(15,3,"You still have <hp!>/<max!>.")
#delay(3)
}
#If(healing!>0) *checks if the char have more than 0 potions.
{
#color(299)
#Text(30,18,"William:")
#Text(30,19,"Damage: <fp!>")
#Text(30,20,"Defense: <dp!>")
#Text(30,21,"Health: <hp!>/<max!>")
#Text(30,22,"Magic: <smp!>/<maxsmp!>")
#healing!=healing!-1
#GiveHP("Target",20)
#GetHP("Target",hp!)
#GetMaxHP(playerHandle[0]$,Max!)
#GetFP("Target",FP!)
#GetDP("Target",DP!)
#colorRGB(255,255,255)
#Text(30,18,"William:")
#Text(30,19,"Damage: <fp!>")
#Text(30,20,"Defense: <dp!>")
#Text(30,21,"Health: <hp!>/<max!>")
#Text(30,22,"Magic: <smp!>/<maxsmp!>")
#Text(15,2,"You gain 20 Health Points.")
#Text(15,3,"Now you have <hp!>/<max!>.")
#delay(3)
}
#SetImage("mwin.gif", 200, 10, 210, 60)
#random(3,result!)
#if(result!=1)
{
#Text(15,2,"The enemy attacked you. But")
#Text(15,3,"you blocked the attack.")
#delay(3)
#Branch(:top)
}
#if(result!=2)
{
#Text(15,2,"The enemy attacked you. You")
#Text(15,3,"lose 8 Health.")
#delay(3)
#GiveHP("Target",-5)
#Branch(:top)
}
#if(result!=3)
{
#Text(15,2,"The enemy attacked you. But")
#Text(15,3,"you blocked the attack.")
#delay(3)
#Branch(:top)
}
}
************
}
*********************************
:item2
#While (item!==2)
{
#colorRGB(255,255,255)
#underline(on)
#Text(9,17,"Item:")
#underline(off)
#Text(9,18,"Healing")
#Text(9,20,"Back to Main Menu"
#color(55)
#Text(9,19,"Mana")
#Wait(a$)
#If (a$=="UP")
{
#item!==1
#Branch(:item1)
}
#If (a$=="DOWN")
{
#item!==3
#Branch(:item3)
}
#If (a$=="ENTER")
{
#If(mana!<1) *checks if the char have less than 0 potions.
{
#colorRGB(255,255,255)
#Text(15,2,"You don't have any mana potion.")
#Text(15,3,"You still have <smp!>/<maxsmp!>.")
#delay(3)
}
#If(mana!>0) *checks if the char have more than 0 potions.
{
#color(299)
#Text(30,18,"William:")
#Text(30,19,"Damage: <fp!>")
#Text(30,20,"Defense: <dp!>")
#Text(30,21,"Health: <hp!>/<max!>")
#Text(30,22,"Magic: <smp!>/<maxsmp!>")
#mana!=mana!-1
#Givesmp("Target",20)
#GetHP("Target",hp!)
#GetMaxHP(playerHandle[0]$,Max!)
#GetFP("Target",FP!)
#GetDP("Target",DP!)
#getsmp(playerhandle[0]$,smp!)
#getmaxsmp(playerhandle[0]$,maxsmp!)
#colorRGB(255,255,255)
#Text(30,18,"William:")
#Text(30,19,"Damage: <fp!>")
#Text(30,20,"Defense: <dp!>")
#Text(30,21,"Health: <hp!>/<max!>")
#Text(30,22,"Magic: <smp!>/<maxsmp!>")
#Text(15,2,"You gain 20 Magic Points.")
#Text(15,3,"Now you have <smp!>/<maxsmp!>.")
#delay(3)
}
#SetImage("mwin.gif", 200, 10, 210, 60)
#random(3,result!)
#if(result!=1)
{
#Text(15,2,"The enemy attacked you. But")
#Text(15,3,"you blocked the attack.")
#delay(3)
#Branch(:top)
}
#if(result!=2)
{
#Text(15,2,"The enemy attacked you. You")
#Text(15,3,"lose 8 Health.")
#delay(3)
#GiveHP("Target",-5)
#Branch(:top)
}
#if(result!=3)
{
#Text(15,2,"The enemy attacked you. But")
#Text(15,3,"you blocked the attack.")
#delay(3)
#Branch(:top)
}
}
************
}
:item3
#While (item!==3)
{
#colorRGB(255,255,255)
#underline(on)
#Text(9,17,"Item:")
#underline(off)
#Text(9,18,"Healing")
#Text(9,19,"Mana")
#color(55)
#Text(9,20,"Back to Main Menu"
#Wait(a$)
#If (a$=="UP")
{
#item!==2
#Branch(:item2)
}
#If (a$=="DOWN")
{
#item!==1
#Branch(:item1)
}
#If (a$=="ENTER")
{
#Branch(:top)
}
*********************************
:fight3
#While (fight!==3)
{
#colorRGB(255,255,255)
#underline(on)
#Text(4,17,"Main Menu:")
#underline(off)
#Text(4,18,"Attack")
#Text(4,19,"Item")
#color(55)
#Text(4,20,"Run")
#Wait(a$)
#If (a$=="UP")
{
#fight!==2
#Branch(:fight2)
}
#If (a$=="DOWN")
{
#fight!==1
#Branch(:fight1)
}
************Run options************
#If (a$=="ENTER")
{
#random(3,result!)
#if(result!=1)
{
#colorRGB(255,255,255)
#Text(15,2,"You've escaped.")
#Text(15,3,"You ran away from the enemy.")
#Text(15,4,"Gain 0 exp and 0 Gold.")
#delay(4)
#fight!==99
#sword!==99
#item!==99
#attack!==99
#end()
#run("empty.prg")
}
#if(result!=2)
{
#colorRGB(255,255,255)
#Text(15,2,"Couldn't get away, you have to fight.")
#delay(2)
#random(3,result!)
#if(result!=1)
{
#Text(15,3,"The enemy attacked you. You")
#Text(15,4,"lose 5 Health.")
#delay(3)
#GiveHP("Target",-5)
#Branch(:top)
}
#if(result!=2)
{
#Text(15,3,"The enemy attacked you. You")
#Text(15,4,"lose 8 Health.")
#delay(3)
#GiveHP("Target",-8)
#Branch(:top)
}
#if(result!=3)
{
#Text(15,3,"The enemy attacked you. But")
#Text(15,4,"you blocked the attack.")
#delay(3)
#Branch(:top)
}
}
#if(result!=3)
{
#colorRGB(255,255,255)
#Text(15,2,"Couldn't get away, you have to fight.")
#delay(3)
#random(3,result!)
#if(result!=1)
{
#Text(15,3,"The enemy attacked you. You")
#Text(15,4,"lose 5 Health.")
#delay(3)
#GiveHP("Target",-5)
#Branch(:top)
}
#if(result!=2)
{
#Text(15,3,"The enemy attacked you. You")
#Text(15,4,"lose 8 Health.")
#delay(3)
#GiveHP("Target",-8)
#Branch(:top)
}
#if(result!=3)
{
#Text(15,3,"The enemy attacked you. But")
#Text(15,4,"you blocked the attack.")
#delay(3)
#Branch(:top)
}
}
}*program End*
