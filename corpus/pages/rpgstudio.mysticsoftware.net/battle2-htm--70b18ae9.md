---
kind: page
id: "rpgstudio.mysticsoftware.net/rpgstudio.mysticsoftware.net/battle2.htm"
site: "rpgstudio.mysticsoftware.net"
title: "CREATED BY"
original_url: "http://www.rpgstudio.mysticsoftware.net/battle2.htm"
written: null
date_confidence: "unknown"
updated: null
captured: ["20041212122005", "20041212122005"]
author: null
repliers: []
authors: []
comments_present: 0
converter_version: "2"
source_captures:
  - {path: "wayback/mysticsoftware.net/rpgstudio.mysticsoftware.net/battle2.htm", captured: "20041212122005", sha256: "94e52084debd3326cf4acf787f056b35c90eb92957e3ae47c48343a92069492c", wayback_url: "https://web.archive.org/web/20041212122005/http://www.rpgstudio.mysticsoftware.net/battle2.htm"}
  - {path: "wayback/mysticsoftware.net/www.rpgstudio.mysticsoftware.net/battle2.htm", captured: "20041212122005", sha256: "94e52084debd3326cf4acf787f056b35c90eb92957e3ae47c48343a92069492c", wayback_url: "https://web.archive.org/web/20041212122005/http://www.rpgstudio.mysticsoftware.net/battle2.htm"}
---

# CREATED BY

Walk Attack Battle System
Battle System:
![Battle System](battle1.PNG)
Special Attack:
![Battle System](battle2.PNG)
This is the code:
****************CREATED BY******************
*This Battle System is created by William *
*********2004-02-12/2004-02-14**************
* Webpage: *
* http://mysticsoftware.net/rpgstudio *
*Email and MSN: (redacted: email) *
*If you need any help, please contact me. *
*Report bugs to me! *
********************************************
*******************OTHER INFORMATION******************
*This program isn't easy to understand, I have a lot *
*of different codes in this program. But I have a few*
*information text's... The program is based on *
*buttons, and on random attacks. So the enemy wont *
*allways attack the character, the enemy will miss *
*sometimes. And the same with the character. And if *
*the character atacks the head, then he have 3/6 to *
*be blocked. And if he attack the chest, then he have*
*2/6 to be blocked, and if he attack the legs, then *
*he have 1/6 to be blocked. So the character decide *
*were he shall attack. And if the character or enemy *
*is dead, then I have a large code, that stops some *
*while loops, and kill some other codes. *
******************************************************
****************INFORMATION****************
*This is the beginning of the program, and*
*we add the enemy stats here. If we change*
*the numbers, then the enemy will have *
*different hp or fp. And we also use some *
*other command. *
*******************************************
#GetBoardName(board$)
#TargetLocation(ax!,ay!)
#LayerPut (ax!,ay!,1,"blank.tst1")
#enehpmax!=30
#enehp!=30
#enefp!=15
#gp!=10
#exp!=15
#PutPlayer("warrior",14,7,1)
#delay(0.4)
#Push("W","warrior")
#delay(0.2)
#healing!=healing!+2
#magic!=magic!+2
******This is just for a try, delete healing and magic******
****************INFORMATION****************
*This is the delay commands, if you change*
*any of these numbers, then it will effect*
*the battle system. First we have delay!.*
*Thats the character speed on a normal *
*attack. Enemydelay! is the enemy attack, *
*not the damage, the speed. Rundelay, is *
*the speed of the character when the run *
*button is pressed. Specialldelay! is the *
*speciall attack speed. And we also have *
*the damage of the different speciall *
*attacks. 1 is the first and so on. *
*I suggest you leave this as the default. *
*******************************************
#delay!=0.2
#enemydelay!=0.3
#rundelay!=0.2
#specialldelay!=0.2
#1attack!=5
#2attack!=10
#3attack!=15
#CreateItem("enemy.itm",pos!)*load an item into a slot
#PutItem(pos!,9,7,1) *put the item at 7,6, layer 1
:top
#SetImage("win.bmp", 30, 270, 250, 80)
#enefp!=15
#bordercolor(0,0,0)
****************Get char and Enemy stats****************
#setimage("stat.bmp",150,15,140,80)
#setimage("stat.bmp",405,10,165,120)
#setimage("window.bmp",0,115,130,155)
#setimage("window1.bmp",337,250,125,90)
#underline(on)
#Text(9,2,"Goblin:")
#underline(off)
#Text(9,3,"Damage: <enefp!>")
#Text(9,4,"Health: <enehp!> /<enehpmax!>")
*#Text(9,5,"Defense: 5")
#GetHP("Target",hp!)
#GetMaxHP(playerHandle[0]$,Max!)
#GetFP("Target",FP!)
#GetDP("Target",DP!)
#getsmp(playerhandle[0]$,smp!)
#getmaxsmp(playerhandle[0]$,maxsmp!)
#underline(on)
#Text(22,2,"William:")
#underline(off)
#Text(22,3,"Damage: <fp!>")
#Text(22,4,"Defense: <dp!>")
#Text(22,5,"Health: <hp!> /<max!>")
#Text(22,6,"Magic: <smp!> /<maxsmp!>")
****************Enemy and char stats end******************
****************INFORMATION****************
*This is the place for the buttons. It is *
*five different buttons. Three for the *
*attack, and one for RUN and one for tiems*
*Then we start a loop, so if the player *
*pressed outside a button, then nothing *
*shall happen. I will use a method in the *
*button, it's easier to use and I put all *
*the methods in the bottom of the program *
*******************************************
#SetButton("battle-button-head.bmp",1,13,130,100,30) *create a button in a slot
#SetButton("battle-button-chest.bmp",2,13,180,100,30) *create a button in a slot
#SetButton("battle-button-legs.bmp",3,13,230,100,30) *create a button in a slot
#SetButton("battle-button-items.bmp",4,350,260,100,30) *create a button in a slot
#SetButton("battle-button-run.bmp",5,350,300,100,30) *create a button in a slot
#done!=0
#While(done!=0)
{
#MouseClick(x!,y!)
#CheckButton(x!,y!,num!)*check if a button was pressed
#if (num!==1)
{
#SetImage("battle-button-head1.BMP", 13,130,100,30)
#delay(0.4)
#attackhead()
}
#if (num!==2)
{
#SetImage("battle-button-chest1.BMP", 13,180,100,30)
#delay(0.4)
#attackchest()
}
#if (num!==3)
{
#SetImage("battle-button-legs1.BMP", 13,230,100,30)
#delay(0.4)
#attacklegs()
}
#if (num!==4)
{
#SetImage("battle-button-items1.BMP", 350, 260, 100, 30)
#delay(0.4)
#items()
}
#if (num!==5)
{
#SetImage("battle-button-run1.BMP", 350, 300, 100, 30)
#delay(0.4)
#runing()
}
} *While loop END
****************INFORMATION****************
*This is the place for all the methods. *
*******************************************
#Method attackhead()************************ATTACK HEAD
{
*#setimage("window.bmp",125,115,130,155)
#SetButton("battle-button-normal.bmp",1,139,140,100,30)
#SetButton("battle-button-speciall.bmp",2,139,180,100,30)
#SetButton("battle-button-back.bmp",3,139,220,100,30)
#done!=0
#While(done!=0)
{
#MouseClick(x!,y!)
#CheckButton(x!,y!,om!)
#if (om!==1)
{
#SetImage("battle-button-normal1.BMP", 139,140,100,30)
#delay(0.4)
#Branch(:head)
}
#if (om!==2)
{
#SetImage("battle-button-speciall1.BMP", 139,180,100,30)
#delay(0.4)
#speciallhead()
}
#if (om!==3)
{
#SetImage("battle-button-back1.BMP", 139,220,100,30)
#delay(0.4)
#smalenemyattack()
#Branch(:top)
}
}
****************INFORMATION****************
*I have a random number of six, the char *
*will not attack the enemy all the time. *
*because the enemy will block it. If the *
*character attack the head, then it have *
*higher damage but he have 3/6 to miss the*
*attack. *
*******************************************
:head
#random(6,result!)
#if(result!=1)
{
#Push("W","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#Push("N","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#Stance(33,"warrior")
#delay(delay!)
#Stance(34,"warrior")
#delay(delay!)
#Stance(35,"warrior")
#delay(delay!)
#Push("S","warrior")
#delay(delay!)
#fp!=fp!+4
#enehp!=enehp!-fp!
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#SetImage("win.bmp", 30, 270, 250, 80)
#text(3,15,"You attacked the enemys head")
#text(3,16,"with <fp!> damage, and the")
#text(3,17,"enemy lose <fp!> health.")
#delay(3)
#if(enehp!<=0)
{
#SetImage("win.bmp", 30, 270, 250, 80)
#Text(3,15,"You killed the enemy.")
#Text(3,16,"You gain <gp!> Gold and <exp!> exp.")
#giveexp(playerHandle[0]$,exp!)
#givegp(gp!)
#delay(2)
#EraseItem(pos!)
#DestroyItem(pos!)
#done!=1
#shead!=99
#schest!=99
#slegs!=99
#fight!==99
#clearbuttons()
#kill(num!)
#Send(board$, aX!, aY!, 1)
#run("empty.prg")
#end()
}
#if(enehp!>=1)
{
#enemyattack()
}
}
#if(result!=2)
{
#Push("W","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#Push("N","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#Stance(33,"warrior")
#delay(delay!)
#Stance(34,"warrior")
#delay(delay!)
#Stance(35,"warrior")
#delay(delay!)
#Push("S","warrior")
#delay(0.2)
#fp!=fp!+4
#enehp!=enehp!-fp!
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#SetImage("win.bmp", 30, 270, 250, 80)
#text(3,15,"You attacked the enemys head")
#text(3,16,"with <fp!> damage, and the")
#text(3,17,"enemy lose <fp!> health.")
#delay(3)
#if(enehp!<=0)
{
#SetImage("win.bmp", 30, 270, 250, 80)
#Text(3,15,"You killed the enemy.")
#Text(3,16,"You gain <gp!> Gold and <exp!> exp.")
#giveexp(playerHandle[0]$,exp!)
#givegp(gp!)
#delay(2)
#EraseItem(pos!)
#DestroyItem(pos!)
#done!=1
#shead!=99
#fight!==99
#schest!=99
#slegs!=99
#clearbuttons()
#kill(num!)
#Send(board$, aX!, aY!, 1)
#run("empty.prg")
#end()
}
#if(enehp!>=1)
{
#enemyattack()
}
}
#if(result!=3)
{
#Push("W","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#Push("N","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#Stance(33,"warrior")
#delay(delay!)
#Stance(34,"warrior")
#delay(delay!)
#Stance(35,"warrior")
#delay(delay!)
#Push("S","warrior")
#delay(delay!)
#fp!=fp!+4
#enehp!=enehp!-fp!
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(0.2)
#SetImage("win.bmp", 30, 270, 250, 80)
#text(3,15,"You attacked the enemys head")
#text(3,16,"with <fp!> damage, and the")
#text(3,17,"enemy lose <fp!> health.")
#delay(3)
#if(enehp!<=0)
{
#SetImage("win.bmp", 30, 270, 250, 80)
#Text(3,15,"You killed the enemy.")
#Text(3,16,"You gain <gp!> Gold and <exp!> exp.")
#giveexp(playerHandle[0]$,exp!)
#givegp(gp!)
#delay(2)
#EraseItem(pos!)
#DestroyItem(pos!)
#done!=1
#schest!=99
#slegs!=99
#shead!=99
#fight!==99
#clearbuttons()
#kill(num!)
#Send(board$, aX!, aY!, 1)
#run("empty.prg")
#end()
}
#if(enehp!>=1)
{
#enemyattack()
}
}
#if(result!=4)
{
#Push("W","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#Push("N","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#Stance(33,"warrior")
#delay(delay!)
#Stance(34,"warrior")
#delay(delay!)
#Stance(35,"warrior")
#delay(delay!)
#Push("S","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#SetImage("win.bmp", 30, 270, 250, 80)
#text(3,15,"You attacked the enemys head")
#text(3,16,"but he blocked the attack.")
#delay(3)
#enemyattack()
}
#if(result!=5)
{
#Push("W","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#Push("N","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#Stance(33,"warrior")
#delay(delay!)
#Stance(34,"warrior")
#delay(delay!)
#Stance(35,"warrior")
#delay(delay!)
#Push("S","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#SetImage("win.bmp", 30, 270, 250, 80)
#text(3,15,"You attacked the enemys head")
#text(3,16,"but he blocked the attack.")
#delay(3)
#enemyattack()
}
#if(result!=6)
{
#Push("W","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#Push("N","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#Stance(33,"warrior")
#delay(delay!)
#Stance(34,"warrior")
#delay(delay!)
#Stance(35,"warrior")
#delay(delay!)
#Push("S","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#SetImage("win.bmp", 30, 270, 250, 80)
#text(3,15,"You attacked the enemys head")
#text(3,16,"but he blocked the attack.")
#delay(3)
#enemyattack()
}
} *attackhead END
#method enemyattack() ************************ENEMY ATTACK
{
#random(4,result!)
#if(result!=1)
{
#PushItem(pos!,"E")
#delay(enemydelay!)
#PushItem(pos!,"E")
#delay(enemydelay!)
#PushItem(pos!,"E")
#delay(enemydelay!)
#random(4,result!)
#if(result!=1)
{
#enefp!=enefp!+2
#enefp!=enefp!-dp!
#If(enefp!<0){#enefp!=2}
#warrior[health]!=warrior[health]!-enefp!
}
#if(result!=2)
{
#enefp!=enefp!+1
#enefp!=enefp!-dp!
#If(enefp!<0){#enefp!=1}
#warrior[health]!=warrior[health]!-enefp!
}
#if(result!=3)
{
#enefp!=enefp!-2
#enefp!=enefp!-dp!
#If(enefp!<0){#enefp!=2}
#warrior[health]!=warrior[health]!-enefp!
}
#if(result!=4)
{
#enefp!=enefp!-dp!
#If(enefp!<0){#enefp!=1}
#warrior[health]!=warrior[health]!-enefp!
}
#PushItem(pos!,"W")
#delay(enemydelay!)
#PushItem(pos!,"W")
#delay(enemydelay!)
#PushItem(pos!,"W")
#delay(enemydelay!)
#PushItem(pos!,"W")
#delay(enemydelay!)
#PushItem(pos!,"E")
#delay(enemydelay!)
#SetImage("win.bmp", 30, 270, 250, 80)
#text(3,15,"The enemy attacked you with")
#text(3,16,"<enefp!> damage. And you lose")
#text(3,17,"<enefp!> health.")
#delay(3)
#Dead()
}
#if(result!=2)
{
#PushItem(pos!,"E")
#delay(enemydelay!)
#PushItem(pos!,"E")
#delay(enemydelay!)
#PushItem(pos!,"E")
#delay(enemydelay!)
#random(4,result!)
#if(result!=1)
{
#enefp!=enefp!+2
#enefp!=enefp!-dp!
#If(enefp!<0){#enefp!=2}
#warrior[health]!=warrior[health]!-enefp!
}
#if(result!=2)
{
#enefp!=enefp!+1
#enefp!=enefp!-dp!
#If(enefp!<0){#enefp!=1}
#warrior[health]!=warrior[health]!-enefp!
}
#if(result!=3)
{
#enefp!=enefp!-2
#enefp!=enefp!-dp!
#If(enefp!<0){#enefp!=2}
#warrior[health]!=warrior[health]!-enefp!
}
#if(result!=4)
{
#enefp!=enefp!-dp!
#If(enefp!<0){#enefp!=1}
#warrior[health]!=warrior[health]!-enefp!
}
#PushItem(pos!,"W")
#delay(enemydelay!)
#PushItem(pos!,"W")
#delay(enemydelay!)
#PushItem(pos!,"W")
#delay(enemydelay!)
#PushItem(pos!,"W")
#delay(enemydelay!)
#PushItem(pos!,"E")
#delay(enemydelay!)
#SetImage("win.bmp", 30, 270, 250, 80)
#text(3,15,"The enemy attacked you with")
#text(3,16,"<enefp!> damage. And you lose")
#text(3,17,"<enefp!> health.")
#delay(3)
#Dead()
}
#if(result!=3)
{
#PushItem(pos!,"E")
#delay(enemydelay!)
#PushItem(pos!,"E")
#delay(enemydelay!)
#PushItem(pos!,"E")
#delay(enemydelay!)
#random(4,result!)
#if(result!=1)
{
#enefp!=enefp!+2
#enefp!=enefp!-dp!
#If(enefp!<0){#enefp!=2}
#warrior[health]!=warrior[health]!-enefp!
}
#if(result!=2)
{
#enefp!=enefp!+1
#enefp!=enefp!-dp!
#If(enefp!<0){#enefp!=1}
#warrior[health]!=warrior[health]!-enefp!
}
#if(result!=3)
{
#enefp!=enefp!-2
#enefp!=enefp!-dp!
#If(enefp!<0){#enefp!=2}
#warrior[health]!=warrior[health]!-enefp!
}
#if(result!=4)
{
#enefp!=enefp!-dp!
#If(enefp!<0){#enefp!=1}
#warrior[health]!=warrior[health]!-enefp!
}
#PushItem(pos!,"W")
#delay(enemydelay!)
#PushItem(pos!,"W")
#delay(enemydelay!)
#PushItem(pos!,"W")
#delay(enemydelay!)
#PushItem(pos!,"W")
#delay(enemydelay!)
#PushItem(pos!,"E")
#delay(enemydelay!)
#SetImage("win.bmp", 30, 270, 250, 80)
#text(3,15,"The enemy attacked you with")
#text(3,16,"<enefp!> damage. And you lose")
#text(3,17,"<enefp!> health.")
#delay(3)
#Dead()
}
#if(result!=4)
{
#PushItem(pos!,"E")
#delay(enemydelay!)
#PushItem(pos!,"E")
#delay(enemydelay!)
#PushItem(pos!,"E")
#delay(enemydelay!)
#PushItem(pos!,"W")
#delay(enemydelay!)
#PushItem(pos!,"W")
#delay(enemydelay!)
#PushItem(pos!,"W")
#delay(enemydelay!)
#PushItem(pos!,"W")
#delay(enemydelay!)
#PushItem(pos!,"E")
#delay(enemydelay!)
#SetImage("win.bmp", 30, 270, 250, 80)
#text(3,15,"The enemy attacked you but")
#text(3,16,"you blocked the attack.")
#delay(3)
#Dead()
}
}*enemyattack END
#Method Dead()************************DEAD METHOD
{
#if(enehp!<=0)
{
#SetImage("win.bmp", 30, 270, 250, 80)
#Text(3,15,"You killed the enemy.")
#Text(3,16,"You gain <gp!> Gold and <exp!> exp.")
#giveexp(playerHandle[0]$,exp!)
#givegp(gp!)
#delay(2)
#EraseItem(pos!)
#DestroyItem(pos!)
#done!=1
#schest!=99
#slegs!=99
#shead!=99
#fight!==99
#clearbuttons()
#kill(num!)
#Send(board$, aX!, aY!, 1)
#run("empty.prg")
#end()
}
#if(enehp!>=1)
{
#branch(:top)
}
#if(warrior[health]!<=0)
{
#SetImage("win.bmp", 30, 270, 250, 80)
#Text(3,15,"<playerHandle[0]$> has been killed!")
#EraseItem(pos!)
#DestroyItem(pos!)
#DestroyPlayer("warrior")
#delay(3)
#schest!=99
#slegs!=99
#shead!=99
#fight!==99
#done!=1
#over()
#reset()
}
#if(warrior[health]!>=1)
{
#branch(:top)
}
}
#Method runing()************************RUN METHOD
{
#random(3,result!)
#if(result!=1)
{
#Push("E","warrior")
#delay(rundelay!)
#Push("E","warrior")
#delay(rundelay!)
#Push("E","warrior")
#delay(rundelay!)
#Push("E","warrior")
#delay(rundelay!)
#Push("E","warrior")
#delay(rundelay!)
#Push("E","warrior")
#delay(rundelay!)
#SetImage("win.bmp", 30, 270, 250, 80)
#Text(3,15,"You've escaped. You ran away")
#Text(3,16,"from the enemy.")
#delay(2)
#EraseItem(pos!)
#DestroyItem(pos!)
#done!=1
#clearbuttons()
#kill(num!)
#kill(pos!)
#schest!=99
#slegs!=99
#shead!==99
#fight!==99
#Send(board$, aX!, aY!, 1)
#run("empty.prg")
#end()
}
#if(result!=2)
{
#Push("E","warrior")
#delay(rundelay!)
#Push("E","warrior")
#delay(rundelay!)
#Push("E","warrior")
#delay(rundelay!)
#Push("E","warrior")
#delay(rundelay!)
#Push("E","warrior")
#delay(rundelay!)
#Push("E","warrior")
#delay(rundelay!)
*
#Push("W","warrior")
#delay(rundelay!)
#Push("W","warrior")
#delay(rundelay!)
#Push("W","warrior")
#delay(rundelay!)
#Push("W","warrior")
#delay(rundelay!)
#Push("W","warrior")
#delay(rundelay!)
#Push("W","warrior")
#delay(rundelay!)
#SetImage("win.bmp", 30, 270, 250, 80)
#Text(3,15,"Couldn't get away, you")
#Text(3,16,"have to fight.")
#delay(2)
#enemyattack()
#Branch(:top)
}
#if(result!=3)
{
#Push("E","warrior")
#delay(rundelay!)
#Push("E","warrior")
#delay(rundelay!)
#Push("E","warrior")
#delay(rundelay!)
#Push("E","warrior")
#delay(rundelay!)
#Push("E","warrior")
#delay(rundelay!)
#Push("E","warrior")
#delay(rundelay!)
*
#Push("W","warrior")
#delay(rundelay!)
#Push("W","warrior")
#delay(rundelay!)
#Push("W","warrior")
#delay(rundelay!)
#Push("W","warrior")
#delay(rundelay!)
#Push("W","warrior")
#delay(rundelay!)
#Push("W","warrior")
#delay(rundelay!)
#SetImage("win.bmp", 30, 270, 250, 80)
#Text(3,15,"Couldn't get away, you")
#Text(3,16,"have to fight.")
#delay(2)
#enemyattack()
#Branch(:top)
}
}
#Method items()************************ITEM METHOD
{
:heal
#setimage("stat.bmp",405,10,165,120)
#GetHP("Target",hp!)
#GetMaxHP(playerHandle[0]$,Max!)
#GetFP("Target",FP!)
#GetDP("Target",DP!)
#getsmp(playerhandle[0]$,smp!)
#getmaxsmp(playerhandle[0]$,maxsmp!)
#underline(on)
#Text(22,2,"William:")
#underline(off)
#Text(22,3,"Damage: <fp!>")
#Text(22,4,"Defense: <dp!>")
#Text(22,5,"Health: <hp!> /<max!>")
#Text(22,6,"Magic: <smp!> /<maxsmp!>")
:fight1
#fight!==1
#While (fight!==1)
{
#color(299)
#SetImage("win.bmp", 30, 270, 250, 80)
#Text(4,16,"Healing")
#colorRGB(255,255,255)
#Text(4,17,"Magic")
#underline(on)
#Text(4,15,"Inventory:")
#underline(off)
#Wait(a$)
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
#If (a$=="ENTER")
{
****Healing option*****
#If(healing!<1) *checks if the char have less than 0 potions.
{
#colorRGB(255,255,255)
#SetImage("win.bmp", 30, 270, 250, 80)
#Text(3,15,"You don't have any healing")
#Text(3,16,"potion. You still have <hp!>/<max!>.")
#Text(3,17,"")
#delay(3)
#Branch(:heal)
}
#If(healing!>0) *checks if the char have more than 0 potions.
{
#healing!=healing!-1
#GiveHP("Target",20)
#GetHP("Target",hp!)
#GetMaxHP(playerHandle[0]$,Max!)
#SetImage("win.bmp", 30, 270, 250, 80)
#Text(3,15,"You gain 20 Health Points.")
#Text(3,16,"Now you have <hp!>/<max!>.")
#delay(3)
#Branch(:heal)
}
*****Healing option END*****
}
}
:fight2
#fight!==2
#While (fight!==2)
{
#color(299)
#SetImage("win.bmp", 30, 270, 250, 80)
#Text(4,17,"Magic")
#colorRGB(255,255,255)
#Text(4,16,"Healing")
#underline(on)
#Text(4,15,"Inventory:")
#underline(off)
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
#If (a$=="ENTER")
{
#getsmp(playerhandle[0]$,smp!)
#getmaxsmp(playerhandle[0]$,maxsmp!)
****Magic option*****
#If(magic!<1) *checks if the char have less than 0 potions.
{
#colorRGB(255,255,255)
#SetImage("win.bmp", 30, 270, 250, 80)
#Text(3,15,"You don't have any magic")
#Text(3,16,"potion. You still have <smp!>/<maxsmp!>.")
#Text(3,17,"")
#delay(3)
#Branch(:heal)
}
#If(magic!>0) *checks if the char have more than 0 potions.
{
#magic!=magic!-1
#GiveSMP("Target",20)
#getsmp(playerhandle[0]$,smp!)
#GetMaxHP(playerHandle[0]$,Max!)
#SetImage("win.bmp", 30, 270, 250, 80)
#Text(3,15,"You gain 20 Magic Points.")
#Text(3,16,"Now you have <smp!>/<maxsmp!>.")
#delay(3)
#Branch(:heal)
}
*****Magic option END*****
}
}
:fight3
#fight!==3
#While (fight!==3)
{
#color(299)
#SetImage("win.bmp", 30, 270, 250, 80)
#Text(4,17,"Back")
#colorRGB(255,255,255)
#Text(4,16,"Magic")
#underline(on)
#Text(4,15,"Inventory:")
#underline(off)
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
#If (a$=="ENTER")
{
#enemyattack()
#Branch(:top)
}
}
}*method END
#Method attackchest() ************************ATTACK CHEST
{
*#setimage("window.bmp",125,115,130,155)
#SetButton("battle-button-normal.bmp",1,139,140,100,30)
#SetButton("battle-button-speciall.bmp",2,139,180,100,30)
#SetButton("battle-button-back.bmp",3,139,220,100,30)
#done!=0
#While(done!=0)
{
#MouseClick(x!,y!)
#CheckButton(x!,y!,om!)
#if (om!==1)
{
#SetImage("battle-button-normal1.BMP", 139,140,100,30)
#delay(0.4)
#Branch(:chest)
}
#if (om!==2)
{
#SetImage("battle-button-speciall1.BMP", 139,180,100,30)
#delay(0.4)
#speciallchest()
}
#if (om!==3)
{
#SetImage("battle-button-back1.BMP", 139,220,100,30)
#delay(0.4)
#smalenemyattack()
#Branch(:top)
}
}
:chest
#random(6,result!)
#if(result!=1)
{
#Push("W","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#Stance(33,"warrior")
#delay(delay!)
#Stance(34,"warrior")
#delay(delay!)
#Stance(35,"warrior")
#delay(delay!)
#fp!=fp!+2
#enehp!=enehp!-fp!
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#SetImage("win.bmp", 30, 270, 250, 80)
#text(3,15,"You attacked the enemys chest")
#text(3,16,"with <fp!> damage, and the")
#text(3,17,"enemy lose <fp!> health.")
#delay(3)
#if(enehp!<=0)
{
#SetImage("win.bmp", 30, 270, 250, 80)
#Text(3,15,"You killed the enemy.")
#Text(3,16,"You gain <gp!> Gold and <exp!> exp.")
#giveexp(playerHandle[0]$,exp!)
#givegp(gp!)
#delay(2)
#EraseItem(pos!)
#DestroyItem(pos!)
#done!=1
#schest!=99
#slegs!=99
#shead!=99
#fight!==99
#clearbuttons()
#kill(num!)
#Send(board$, aX!, aY!, 1)
#run("empty.prg")
#end()
}
#if(enehp!>=1)
{
#enemyattack()
}
}
#if(result!=2)
{
#Push("W","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#Stance(33,"warrior")
#delay(delay!)
#Stance(34,"warrior")
#delay(delay!)
#Stance(35,"warrior")
#delay(delay!)
#fp!=fp!+2
#enehp!=enehp!-fp!
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#SetImage("win.bmp", 30, 270, 250, 80)
#text(3,15,"You attacked the enemys chest")
#text(3,16,"with <fp!> damage, and the")
#text(3,17,"enemy lose <fp!> health.")
#delay(3)
#if(enehp!<=0)
{
#SetImage("win.bmp", 30, 270, 250, 80)
#Text(3,15,"You killed the enemy.")
#Text(3,16,"You gain <gp!> Gold and <exp!> exp.")
#giveexp(playerHandle[0]$,exp!)
#givegp(gp!)
#delay(2)
#EraseItem(pos!)
#DestroyItem(pos!)
#done!=1
#schest!=99
#slegs!=99
#shead!=99
#fight!==99
#clearbuttons()
#kill(num!)
#Send(board$, aX!, aY!, 1)
#run("empty.prg")
#end()
}
#if(enehp!>=1)
{
#enemyattack()
}
}
#if(result!=3)
{
#Push("W","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#Stance(33,"warrior")
#delay(delay!)
#Stance(34,"warrior")
#delay(delay!)
#Stance(35,"warrior")
#delay(delay!)
#fp!=fp!+2
#enehp!=enehp!-fp!
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#SetImage("win.bmp", 30, 270, 250, 80)
#text(3,15,"You attacked the enemys chest")
#text(3,16,"with <fp!> damage, and the")
#text(3,17,"enemy lose <fp!> health.")
#delay(3)
#if(enehp!<=0)
{
#SetImage("win.bmp", 30, 270, 250, 80)
#Text(3,15,"You killed the enemy.")
#Text(3,16,"You gain <gp!> Gold and <exp!> exp.")
#giveexp(playerHandle[0]$,exp!)
#givegp(gp!)
#delay(2)
#EraseItem(pos!)
#DestroyItem(pos!)
#done!=1
#shead!=99
#schest!=99
#slegs!=99
#fight!==99
#clearbuttons()
#kill(num!)
#Send(board$, aX!, aY!, 1)
#run("empty.prg")
#end()
}
#if(enehp!>=1)
{
#enemyattack()
}
}
#if(result!=4)
{
#Push("W","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#Stance(33,"warrior")
#delay(delay!)
#Stance(34,"warrior")
#delay(delay!)
#Stance(35,"warrior")
#delay(delay!)
#fp!=fp!+2
#enehp!=enehp!-fp!
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(0.4)
#SetImage("win.bmp", 30, 270, 250, 80)
#text(3,15,"You attacked the enemys chest")
#text(3,16,"with <fp!> damage, and the")
#text(3,17,"enemy lose <fp!> health.")
#delay(3)
#if(enehp!<=0)
{
#SetImage("win.bmp", 30, 270, 250, 80)
#Text(3,15,"You killed the enemy.")
#Text(3,16,"You gain <gp!> Gold and <exp!> exp.")
#giveexp(playerHandle[0]$,exp!)
#givegp(gp!)
#delay(2)
#EraseItem(pos!)
#DestroyItem(pos!)
#done!=1
#shead!=99
#schest!=99
#slegs!=99
#fight!==99
#clearbuttons()
#kill(num!)
#Send(board$, aX!, aY!, 1)
#run("empty.prg")
#end()
}
#if(enehp!>=1)
{
#enemyattack()
}
}
#if(result!=5)
{
#Push("W","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#Stance(33,"warrior")
#delay(delay!)
#Stance(34,"warrior")
#delay(delay!)
#Stance(35,"warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#SetImage("win.bmp", 30, 270, 250, 80)
#text(3,15,"You attacked the enemys chest")
#text(3,16,"but he blocked the attack.")
#delay(3)
#enemyattack()
}
#if(result!=6)
{
#Push("W","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#Stance(33,"warrior")
#delay(delay!)
#Stance(34,"warrior")
#delay(delay!)
#Stance(35,"warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#SetImage("win.bmp", 30, 270, 250, 80)
#text(3,15,"You attacked the enemys chest")
#text(3,16,"but he blocked the attack.")
#delay(3)
#enemyattack()
}
} *attackchest END
#Method attacklegs() ************************ATTACK LEGS
{
*#setimage("window.bmp",125,115,130,155)
#SetButton("battle-button-normal.bmp",1,139,140,100,30)
#SetButton("battle-button-speciall.bmp",2,139,180,100,30)
#SetButton("battle-button-back.bmp",3,139,220,100,30)
#done!=0
#While(done!=0)
{
#MouseClick(x!,y!)
#CheckButton(x!,y!,om!)
#if (om!==1)
{
#SetImage("battle-button-normal1.BMP", 139,140,100,30)
#delay(0.4)
#Branch(:legs)
}
#if (om!==2)
{
#SetImage("battle-button-speciall1.BMP", 139,180,100,30)
#delay(0.4)
#specialllegs()
}
#if (om!==3)
{
#SetImage("battle-button-back1.BMP", 139,220,100,30)
#delay(0.4)
#smalenemyattack()
#Branch(:top)
}
}
:legs
#random(6,result!)
#if(result!=1)
{
#Push("W","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#Push("S","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#Stance(33,"warrior")
#delay(delay!)
#Stance(34,"warrior")
#delay(delay!)
#Stance(35,"warrior")
#delay(delay!)
#enehp!=enehp!-fp!
#Push("N","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#SetImage("win.bmp", 30, 270, 250, 80)
#text(3,15,"You attacked the enemys legs")
#text(3,16,"with <fp!> damage, and the")
#text(3,17,"enemy lose <fp!> health.")
#delay(3)
#if(enehp!<=0)
{
#SetImage("win.bmp", 30, 270, 250, 80)
#Text(3,15,"You killed the enemy.")
#Text(3,16,"You gain <gp!> Gold and <exp!> exp.")
#giveexp(playerHandle[0]$,exp!)
#givegp(gp!)
#delay(2)
#EraseItem(pos!)
#DestroyItem(pos!)
#done!=1
#schest!=99
#slegs!=99
#shead!=99
#fight!==99
#clearbuttons()
#kill(num!)
#Send(board$, aX!, aY!, 1)
#run("empty.prg")
#end()
}
#if(enehp!>=1)
{
#enemyattack()
}
}
#if(result!=2)
{
#Push("W","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#Push("S","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#Stance(33,"warrior")
#delay(delay!)
#Stance(34,"warrior")
#delay(delay!)
#Stance(35,"warrior")
#delay(delay!)
#enehp!=enehp!-fp!
#Push("N","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(0.4)
#SetImage("win.bmp", 30, 270, 250, 80)
#text(3,15,"You attacked the enemys legs")
#text(3,16,"with <fp!> damage, and the")
#text(3,17,"enemy lose <fp!> health.")
#delay(3)
#if(enehp!<=0)
{
#SetImage("win.bmp", 30, 270, 250, 80)
#Text(3,15,"You killed the enemy.")
#Text(3,16,"You gain <gp!> Gold and <exp!> exp.")
#giveexp(playerHandle[0]$,exp!)
#givegp(gp!)
#delay(2)
#EraseItem(pos!)
#DestroyItem(pos!)
#done!=1
#fight!==99
#schest!=99
#slegs!=99
#shead!=99
#clearbuttons()
#kill(num!)
#Send(board$, aX!, aY!, 1)
#run("empty.prg")
#end()
}
#if(enehp!>=1)
{
#enemyattack()
}
}
#if(result!=3)
{
#Push("W","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#Push("S","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#Stance(33,"warrior")
#delay(delay!)
#Stance(34,"warrior")
#delay(delay!)
#Stance(35,"warrior")
#delay(delay!)
#enehp!=enehp!-fp!
#Push("N","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#SetImage("win.bmp", 30, 270, 250, 80)
#text(3,15,"You attacked the enemys legs")
#text(3,16,"with <fp!> damage, and the")
#text(3,17,"enemy lose <fp!> health.")
#delay(3)
#if(enehp!<=0)
{
#SetImage("win.bmp", 30, 270, 250, 80)
#Text(3,15,"You killed the enemy.")
#Text(3,16,"You gain <gp!> Gold and <exp!> exp.")
#giveexp(playerHandle[0]$,exp!)
#givegp(gp!)
#delay(2)
#EraseItem(pos!)
#DestroyItem(pos!)
#done!=1
#shead!=99
#schest!=99
#slegs!=99
#fight!==99
#clearbuttons()
#kill(num!)
#Send(board$, aX!, aY!, 1)
#run("empty.prg")
#end()
}
#if(enehp!>=1)
{
#enemyattack()
}
}
#if(result!=4)
{
#Push("W","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#Push("S","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#Stance(33,"warrior")
#delay(delay!)
#Stance(34,"warrior")
#delay(delay!)
#Stance(35,"warrior")
#delay(delay!)
#enehp!=enehp!-fp!
#Push("N","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#SetImage("win.bmp", 30, 270, 250, 80)
#text(3,15,"You attacked the enemys legs")
#text(3,16,"with <fp!> damage, and the")
#text(3,17,"enemy lose <fp!> health.")
#delay(3)
#if(enehp!<=0)
{
#SetImage("win.bmp", 30, 270, 250, 80)
#Text(3,15,"You killed the enemy.")
#Text(3,16,"You gain <gp!> Gold and <exp!> exp.")
#giveexp(playerHandle[0]$,exp!)
#givegp(gp!)
#delay(2)
#EraseItem(pos!)
#DestroyItem(pos!)
#done!=1
#schest!=99
#slegs!=99
#shead!=99
#fight!==99
#clearbuttons()
#kill(num!)
#Send(board$, aX!, aY!, 1)
#run("empty.prg")
#end()
}
#if(enehp!>=1)
{
#enemyattack()
}
}
#if(result!=5)
{
#Push("W","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#Push("S","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#Stance(33,"warrior")
#delay(delay!)
#Stance(34,"warrior")
#delay(delay!)
#Stance(35,"warrior")
#delay(delay!)
#enehp!=enehp!-fp!
#Push("N","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#SetImage("win.bmp", 30, 270, 250, 80)
#text(3,15,"You attacked the enemys legs")
#text(3,16,"with <fp!> damage, and the")
#text(3,17,"enemy lose <fp!> health.")
#delay(3)
#if(enehp!<=0)
{
#SetImage("win.bmp", 30, 270, 250, 80)
#Text(3,15,"You killed the enemy.")
#Text(3,16,"You gain <gp!> Gold and <exp!> exp.")
#giveexp(playerHandle[0]$,exp!)
#givegp(gp!)
#delay(2)
#EraseItem(pos!)
#DestroyItem(pos!)
#done!=1
#schest!=99
#slegs!=99
#shead!=99
#fight!==99
#clearbuttons()
#kill(num!)
#Send(board$, aX!, aY!, 1)
#run("empty.prg")
#end()
}
#if(enehp!>=1)
{
#enemyattack()
}
}
#if(result!=6)
{
#Push("W","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#Push("S","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#Stance(33,"warrior")
#delay(delay!)
#Stance(34,"warrior")
#delay(delay!)
#Stance(35,"warrior")
#delay(delay!)
#Push("N","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#SetImage("win.bmp", 30, 270, 250, 80)
#text(3,15,"You attacked the enemys legs")
#text(3,16,"but he blocked the attack.")
#delay(3)
#enemyattack()
}
} *attacklegs END
#Method smalenemyattack()************************SMAL ENEMY ATTACK
{
#random(2,result!)
#if(result!=1)
{
#PushItem(pos!,"E")
#delay(enemydelay!)
#PushItem(pos!,"E")
#delay(enemydelay!)
#PushItem(pos!,"E")
#delay(enemydelay!)
#random(4,result!)
#if(result!=1)
{
#enefp!=enefp!-1
#enefp!=enefp!-dp!
#If(enefp!<0){#enefp!=2}
#warrior[health]!=warrior[health]!-enefp!
}
#if(result!=2)
{
#enefp!=enefp!+1
#enefp!=enefp!-dp!
#If(enefp!<0){#enefp!=1}
#warrior[health]!=warrior[health]!-enefp!
}
#if(result!=3)
{
#enefp!=enefp!-2
#enefp!=enefp!-dp!
#If(enefp!<0){#enefp!=2}
#warrior[health]!=warrior[health]!-enefp!
}
#if(result!=4)
{
#enefp!=enefp!-dp!
#If(enefp!<0){#enefp!=1}
#warrior[health]!=warrior[health]!-enefp!
}
#PushItem(pos!,"W")
#delay(enemydelay!)
#PushItem(pos!,"W")
#delay(enemydelay!)
#PushItem(pos!,"W")
#delay(enemydelay!)
#PushItem(pos!,"W")
#delay(enemydelay!)
#PushItem(pos!,"E")
#delay(enemydelay!)
#SetImage("win.bmp", 30, 270, 250, 80)
#text(3,15,"The enemy attacked you with")
#text(3,16,"<enefp!> damage. And you lose")
#text(3,17,"<enefp!> health.")
#delay(3)
#Dead()
}
#if(result!=2)
{
#PushItem(pos!,"E")
#delay(enemydelay!)
#PushItem(pos!,"E")
#delay(enemydelay!)
#PushItem(pos!,"E")
#delay(enemydelay!)
#PushItem(pos!,"W")
#delay(enemydelay!)
#PushItem(pos!,"W")
#delay(enemydelay!)
#PushItem(pos!,"W")
#delay(enemydelay!)
#PushItem(pos!,"W")
#delay(enemydelay!)
#PushItem(pos!,"E")
#delay(enemydelay!)
#SetImage("win.bmp", 30, 270, 250, 80)
#text(3,15,"The enemy attacked you but")
#text(3,16,"you blocked the attack.")
#delay(3)
#Dead()
}
}*smalenemyattack END
#Method speciallhead()************************SPECIALL HEAD ATTACK
{
:shead1
#shead!==1
#While (shead!==1)
{
#color(299)
#SetImage("win.bmp", 30, 270, 250, 80)
#Text(4,16,"Slash 5 Magic")
#colorRGB(255,255,255)
#Text(4,17,"Sword Strike 10 Magic")
#underline(on)
#Text(4,15,"Speciall Attacks:")
#underline(off)
#Wait(a$)
#If (a$=="UP")
{
#shead!==3
#Branch(:shead3)
}
#If (a$=="DOWN")
{
#shead!==2
#Branch(:shead2)
}
#If (a$=="ENTER")
{
#getsmp(playerhandle[0]$,smp!)
#getmaxsmp(playerhandle[0]$,maxsmp!)
#If(smp!<5)
{
#colorRGB(255,255,255)
#SetImage("win.bmp", 30, 270, 250, 80)
#Text(3,15,"You don't have enough magic")
#Text(3,16,"to use that speciall attack.")
#delay(3)
#smalenemyattack()
#Branch(:top)
}
#If(smp!>4)
{
#GiveSMP("Target",-5)
#Push("W","warrior")
#delay(specialldelay!)
#Push("W","warrior")
#delay(specialldelay!)
#Push("N","warrior")
#delay(specialldelay!)
#Push("W","warrior")
#delay(specialldelay!)
#Stance(33,"warrior")
#delay(specialldelay!)
#Stance(34,"warrior")
#delay(specialldelay!)
#Stance(35,"warrior")
#delay(specialldelay!)
***
#Push("N","warrior")
#delay(specialldelay!)
#Push("W","warrior")
#delay(specialldelay!)
#Push("W","warrior")
#delay(specialldelay!)
#Push("W","warrior")
#delay(specialldelay!)
#Push("S","warrior")
#delay(specialldelay!)
#Push("E","warrior")
#delay(specialldelay!)
#Stance(36,"warrior")
#delay(specialldelay!)
#Stance(37,"warrior")
#delay(specialldelay!)
#Stance(38,"warrior")
#delay(specialldelay!)
#Push("N","warrior")
#delay(specialldelay!)
#Push("E","warrior")
#delay(specialldelay!)
#Push("E","warrior")
#delay(specialldelay!)
***
#Push("S","warrior")
#delay(specialldelay!)
#Push("S","warrior")
#delay(specialldelay!)
#fp!=fp!+1attack!
#enehp!=enehp!-fp!
#Push("E","warrior")
#delay(specialldelay!)
#Push("E","warrior")
#delay(specialldelay!)
#Push("E","warrior")
#delay(specialldelay!)
#Push("E","warrior")
#delay(specialldelay!)
#Push("W","warrior")
#delay(specialldelay!)
#SetImage("win.bmp", 30, 270, 250, 80)
#text(3,15,"You attacked the enemys head")
#text(3,16,"with Slash, and the enemy")
#text(3,17,"lose <fp!> health.")
#delay(3)
#if(enehp!<=0)
{
#SetImage("win.bmp", 30, 270, 250, 80)
#Text(3,15,"You killed the enemy.")
#Text(3,16,"You gain <gp!> Gold and <exp!> exp.")
#giveexp(playerHandle[0]$,exp!)
#givegp(gp!)
#delay(2)
#EraseItem(pos!)
#DestroyItem(pos!)
#done!=1
#schest!=99
#slegs!=99
#shead!==99
#fight!==99
#clearbuttons()
#kill(num!)
#Send(board$, aX!, aY!, 1)
#run("empty.prg")
#end()
}
#if(enehp!>=1)
{
#enemyattack()
}
}
}
}
:shead2
#shead!==2
#While (shead!==2)
{
#color(299)
#SetImage("win.bmp", 30, 270, 250, 80)
#Text(4,17,"Sword Strike 10 Magic")
#colorRGB(255,255,255)
#Text(4,16,"Slash 5 Magic")
#underline(on)
#Text(4,15,"Speciall Attacks:")
#underline(off)
#Wait(a$)
#If (a$=="UP")
{
#shead!==1
#Branch(:shead1)
}
#If (a$=="DOWN")
{
#shead!==3
#Branch(:shead3)
}
#If (a$=="ENTER")
{
#getsmp(playerhandle[0]$,smp!)
#getmaxsmp(playerhandle[0]$,maxsmp!)
#If(smp!<10)
{
#colorRGB(255,255,255)
#SetImage("win.bmp", 30, 270, 250, 80)
#Text(3,15,"You don't have enough magic")
#Text(3,16,"to use that speciall attack.")
#delay(3)
#smalenemyattack()
#Branch(:top)
}
#If(smp!>9)
{
#GiveSMP("Target",-10)
#Push("W","warrior")
#delay(specialldelay!)
#Push("W","warrior")
#delay(specialldelay!)
#Push("N","warrior")
#delay(specialldelay!)
#Push("W","warrior")
#delay(specialldelay!)
#Stance(33,"warrior")
#delay(specialldelay!)
#Stance(34,"warrior")
#delay(specialldelay!)
#Stance(35,"warrior")
#delay(specialldelay!)
#Stance(33,"warrior")
#delay(specialldelay!)
#Stance(34,"warrior")
#delay(specialldelay!)
#Stance(35,"warrior")
#delay(specialldelay!)
***
#Push("S","warrior")
#delay(specialldelay!)
#fp!=fp!+2attack!
#enehp!=enehp!-fp!
#Push("E","warrior")
#delay(specialldelay!)
#Push("E","warrior")
#delay(specialldelay!)
#Push("E","warrior")
#delay(specialldelay!)
#Push("E","warrior")
#delay(specialldelay!)
#Push("W","warrior")
#delay(specialldelay!)
#SetImage("win.bmp", 30, 270, 250, 80)
#text(3,15,"You attacked the enemys head")
#text(3,16,"with Sword Strike, and the")
#text(3,17,"enemy lose <fp!> health.")
#delay(3)
#if(enehp!<=0)
{
#SetImage("win.bmp", 30, 270, 250, 80)
#Text(3,15,"You killed the enemy.")
#Text(3,16,"You gain <gp!> Gold and <exp!> exp.")
#giveexp(playerHandle[0]$,exp!)
#givegp(gp!)
#delay(2)
#EraseItem(pos!)
#DestroyItem(pos!)
#done!=1
#shead!==99
#schest!=99
#slegs!=99
#fight!==99
#clearbuttons()
#kill(num!)
#Send(board$, aX!, aY!, 1)
#run("empty.prg")
#end()
}
#if(enehp!>=1)
{
#enemyattack()
}
}
}
}
:shead3
#shead!==3
#While (shead!==3)
{
#color(299)
#SetImage("win.bmp", 30, 270, 250, 80)
#Text(4,17,"Sneak Attack 15 Magic")
#colorRGB(255,255,255)
#Text(4,16,"Sword Strike 10 Magic")
#underline(on)
#Text(4,15,"Speciall Attacks:")
#underline(off)
#Wait(a$)
#If (a$=="UP")
{
#shead!==2
#Branch(:shead2)
}
#If (a$=="DOWN")
{
#shead!==1
#Branch(:shead1)
}
#If (a$=="ENTER")
{
#getsmp(playerhandle[0]$,smp!)
#getmaxsmp(playerhandle[0]$,maxsmp!)
#If(smp!<15)
{
#colorRGB(255,255,255)
#SetImage("win.bmp", 30, 270, 250, 80)
#Text(3,15,"You don't have enough magic")
#Text(3,16,"to use that speciall attack.")
#delay(3)
#smalenemyattack()
#Branch(:top)
}
#If(smp!>14)
{
#GiveSMP("Target",-15)
#Push("W","warrior")
#delay(specialldelay!)
#Push("N","warrior")
#delay(specialldelay!)
#Push("N","warrior")
#delay(specialldelay!)
#Push("W","warrior")
#delay(specialldelay!)
#Push("W","warrior")
#delay(specialldelay!)
#Push("W","warrior")
#delay(specialldelay!)
#Push("W","warrior")
#delay(specialldelay!)
#Push("W","warrior")
#delay(specialldelay!)
#Push("W","warrior")
#delay(specialldelay!)
#Push("W","warrior")
#delay(specialldelay!)
#Push("W","warrior")
#delay(specialldelay!)
#Push("W","warrior")
#delay(specialldelay!)
#Push("S","warrior")
#delay(specialldelay!)
#Push("E","warrior")
#delay(0.1)
#Push("E","warrior")
#delay(0.1)
#Push("E","warrior")
#delay(0.1)
#Push("E","warrior")
#delay(0.1)
#Push("E","warrior")
#delay(0.1)
#Push("E","warrior")
#delay(0.1)
#Push("E","warrior")
#delay(specialldelay!)
#Push("E","warrior")
#delay(specialldelay!)
#Push("E","warrior")
#delay(specialldelay!)
#Push("E","warrior")
#delay(specialldelay!)
#Push("E","warrior")
#delay(specialldelay!)
#Push("S","warrior")
#delay(specialldelay!)
#Push("W","warrior")
#delay(specialldelay!)
***
#fp!=fp!+3attack!
#enehp!=enehp!-fp!
#SetImage("win.bmp", 30, 270, 250, 80)
#text(3,15,"You attacked the enemys head")
#text(3,16,"with Sneak Attack, and the")
#text(3,17,"enemy lose <fp!> health.")
#delay(3)
#if(enehp!<=0)
{
#SetImage("win.bmp", 30, 270, 250, 80)
#Text(3,15,"You killed the enemy.")
#Text(3,16,"You gain <gp!> Gold and <exp!> exp.")
#giveexp(playerHandle[0]$,exp!)
#givegp(gp!)
#delay(2)
#EraseItem(pos!)
#DestroyItem(pos!)
#done!=1
#schest!=99
#slegs!=99
#shead!==99
#fight!==99
#clearbuttons()
#kill(num!)
#Send(board$, aX!, aY!, 1)
#run("empty.prg")
#end()
}
#if(enehp!>=1)
{
#enemyattack()
}
}
}
}
}
}
#Method speciallchest()************************SPECIALL CHEST ATTACK
{
:schest1
#schest!==1
#While (schest!==1)
{
#color(299)
#SetImage("win.bmp", 30, 270, 250, 80)
#Text(4,16,"Slash 5 Magic")
#colorRGB(255,255,255)
#Text(4,17,"Level Strike 10 Magic")
#underline(on)
#Text(4,15,"Speciall Attacks:")
#underline(off)
#Wait(a$)
#If (a$=="UP")
{
#schest!==3
#Branch(:schest3)
}
#If (a$=="DOWN")
{
#schest!==2
#Branch(:schest2)
}
#If (a$=="ENTER")
{
#getsmp(playerhandle[0]$,smp!)
#getmaxsmp(playerhandle[0]$,maxsmp!)
#If(smp!<5)
{
#colorRGB(255,255,255)
#SetImage("win.bmp", 30, 270, 250, 80)
#Text(3,15,"You don't have enough magic")
#Text(3,16,"to use that speciall attack.")
#delay(3)
#smalenemyattack()
#Branch(:top)
}
#If(smp!>4)
{
#GiveSMP("Target",-5)
#Push("W","warrior")
#delay(specialldelay!)
#Push("W","warrior")
#delay(specialldelay!)
#Push("W","warrior")
#delay(specialldelay!)
#Stance(33,"warrior")
#delay(specialldelay!)
#Stance(34,"warrior")
#delay(specialldelay!)
#Stance(35,"warrior")
#delay(specialldelay!)
#Stance(33,"warrior")
#delay(specialldelay!)
#Stance(34,"warrior")
#delay(specialldelay!)
#Stance(35,"warrior")
#delay(specialldelay!)
#fp!=fp!+1attack!
#enehp!=enehp!-fp!
#Push("E","warrior")
#delay(specialldelay!)
#Push("E","warrior")
#delay(specialldelay!)
#Push("E","warrior")
#delay(specialldelay!)
#Push("E","warrior")
#delay(specialldelay!)
#Push("W","warrior")
#delay(specialldelay!)
#SetImage("win.bmp", 30, 270, 250, 80)
#text(3,15,"You attacked the enemys chest")
#text(3,16,"with Slash, and the")
#text(3,17,"enemy lose <fp!> health.")
#delay(3)
#if(enehp!<=0)
{
#SetImage("win.bmp", 30, 270, 250, 80)
#Text(3,15,"You killed the enemy.")
#Text(3,16,"You gain <gp!> Gold and <exp!> exp.")
#giveexp(playerHandle[0]$,exp!)
#givegp(gp!)
#delay(2)
#EraseItem(pos!)
#DestroyItem(pos!)
#done!=1
#shead!=99
#schest!=99
#slegs!=99
#fight!==99
#clearbuttons()
#kill(num!)
#Send(board$, aX!, aY!, 1)
#run("empty.prg")
#end()
}
#if(enehp!>=1)
{
#enemyattack()
}
}
}
}
:schest2
#schest!==2
#While (schest!==2)
{
#color(299)
#SetImage("win.bmp", 30, 270, 250, 80)
#Text(4,17,"Level Strike 10 Magic")
#colorRGB(255,255,255)
#Text(4,16,"Slash 5 Magic")
#underline(on)
#Text(4,15,"Speciall Attacks:")
#underline(off)
#Wait(a$)
#If (a$=="UP")
{
#schest!==1
#Branch(:schest1)
}
#If (a$=="DOWN")
{
#schest!==3
#Branch(:schest3)
}
#If (a$=="ENTER")
{
#getsmp(playerhandle[0]$,smp!)
#getmaxsmp(playerhandle[0]$,maxsmp!)
#If(smp!<10)
{
#colorRGB(255,255,255)
#SetImage("win.bmp", 30, 270, 250, 80)
#Text(3,15,"You don't have enough magic")
#Text(3,16,"to use that speciall attack.")
#delay(3)
#smalenemyattack()
#Branch(:top)
}
#If(smp!>9)
{
#GiveSMP("Target",-10)
#Push("W","warrior")
#delay(specialldelay!)
#Push("W","warrior")
#delay(specialldelay!)
#Push("W","warrior")
#delay(specialldelay!)
#Stance(33,"warrior")
#delay(specialldelay!)
#Stance(34,"warrior")
#delay(specialldelay!)
#Stance(35,"warrior")
#delay(specialldelay!)
#Stance(33,"warrior")
#delay(specialldelay!)
#Stance(34,"warrior")
#delay(specialldelay!)
#Stance(35,"warrior")
#delay(specialldelay!)
#Stance(33,"warrior")
#delay(specialldelay!)
#Stance(34,"warrior")
#delay(specialldelay!)
#Stance(35,"warrior")
#delay(specialldelay!)
#Push("E","warrior")
#delay(specialldelay!)
#Push("W","warrior")
#delay(specialldelay!)
#Stance(33,"warrior")
#delay(specialldelay!)
#Stance(34,"warrior")
#delay(specialldelay!)
#Stance(35,"warrior")
#delay(specialldelay!)
#fp!=fp!+2attack!
#enehp!=enehp!-fp!
#Push("E","warrior")
#delay(specialldelay!)
#Push("E","warrior")
#delay(specialldelay!)
#Push("E","warrior")
#delay(specialldelay!)
#Push("E","warrior")
#delay(specialldelay!)
#Push("W","warrior")
#delay(specialldelay!)
#SetImage("win.bmp", 30, 270, 250, 80)
#text(3,15,"You attacked the enemys chest")
#text(3,16,"with Level Strike, and")
#text(3,17,"the enemy lose <fp!> health.")
#delay(3)
#if(enehp!<=0)
{
#SetImage("win.bmp", 30, 270, 250, 80)
#Text(3,15,"You killed the enemy.")
#Text(3,16,"You gain <gp!> Gold and <exp!> exp.")
#giveexp(playerHandle[0]$,exp!)
#givegp(gp!)
#delay(2)
#EraseItem(pos!)
#DestroyItem(pos!)
#done!=1
#schest!=99
#slegs!=99
#shead!=99
#fight!==99
#clearbuttons()
#kill(num!)
#Send(board$, aX!, aY!, 1)
#run("empty.prg")
#end()
}
#if(enehp!>=1)
{
#enemyattack()
}
}
}
}
:schest3
#schest!==3
#While (schest!==3)
{
#color(299)
#SetImage("win.bmp", 30, 270, 250, 80)
#Text(4,17,"Power Attack 15 Magic")
#colorRGB(255,255,255)
#Text(4,16,"Level Strike 10 Magic")
#underline(on)
#Text(4,15,"Speciall Attacks:")
#underline(off)
#Wait(a$)
#If (a$=="UP")
{
#schest!==2
#Branch(:schest2)
}
#If (a$=="DOWN")
{
#schest!==1
#Branch(:schest1)
}
#If (a$=="ENTER")
{
#getsmp(playerhandle[0]$,smp!)
#getmaxsmp(playerhandle[0]$,maxsmp!)
#If(smp!<15)
{
#colorRGB(255,255,255)
#SetImage("win.bmp", 30, 270, 250, 80)
#Text(3,15,"You don't have enough magic")
#Text(3,16,"to use that speciall attack.")
#delay(3)
#smalenemyattack()
#Branch(:top)
}
#If(smp!>14)
{
#GiveSMP("Target",-15)
#Push("W","warrior")
#delay(specialldelay!)
#Push("W","warrior")
#delay(specialldelay!)
#Push("W","warrior")
#delay(specialldelay!)
#Stance(33,"warrior")
#delay(specialldelay!)
#Stance(34,"warrior")
#delay(specialldelay!)
#Stance(35,"warrior")
#delay(specialldelay!)
#Stance(33,"warrior")
#delay(specialldelay!)
#Stance(34,"warrior")
#delay(specialldelay!)
#Stance(35,"warrior")
#delay(specialldelay!)
#Push("N","warrior")
#delay(specialldelay!)
#Push("N","warrior")
#delay(specialldelay!)
#Push("W","warrior")
#delay(specialldelay!)
#Push("W","warrior")
#delay(specialldelay!)
#Push("S","warrior")
#delay(specialldelay!)
#Push("S","warrior")
#delay(specialldelay!)
#Push("W","warrior")
#delay(specialldelay!)
#Push("E","warrior")
#delay(specialldelay!)
#Stance(36,"warrior")
#delay(specialldelay!)
#Stance(37,"warrior")
#delay(specialldelay!)
#Stance(38,"warrior")
#delay(specialldelay!)
#Stance(36,"warrior")
#delay(specialldelay!)
#Stance(37,"warrior")
#delay(specialldelay!)
#Stance(38,"warrior")
#delay(specialldelay!)
#Push("N","warrior")
#delay(specialldelay!)
#Push("N","warrior")
#delay(specialldelay!)
#Push("E","warrior")
#delay(specialldelay!)
#Push("E","warrior")
#delay(specialldelay!)
#Push("S","warrior")
#delay(specialldelay!)
#Push("S","warrior")
#delay(specialldelay!)
#fp!=fp!+3attack!
#enehp!=enehp!-fp!
#Push("E","warrior")
#delay(specialldelay!)
#Push("E","warrior")
#delay(specialldelay!)
#Push("E","warrior")
#delay(specialldelay!)
#Push("E","warrior")
#delay(specialldelay!)
#Push("W","warrior")
#delay(specialldelay!)
#SetImage("win.bmp", 30, 270, 250, 80)
#text(3,15,"You attacked the enemys chest")
#text(3,16,"with Power Attack, and")
#text(3,17,"the enemy lose <fp!> health.")
#delay(3)
#if(enehp!<=0)
{
#SetImage("win.bmp", 30, 270, 250, 80)
#Text(3,15,"You killed the enemy.")
#Text(3,16,"You gain <gp!> Gold and <exp!> exp.")
#giveexp(playerHandle[0]$,exp!)
#givegp(gp!)
#delay(2)
#EraseItem(pos!)
#DestroyItem(pos!)
#done!=1
#shead!=99
#schest!=99
#slegs!=99
#fight!==99
#clearbuttons()
#kill(num!)
#Send(board$, aX!, aY!, 1)
#run("empty.prg")
#end()
}
#if(enehp!>=1)
{
#enemyattack()
}
}
}
}
}
#Method specialllegs()************************SPECIALL LEGS ATTACK
{
:slegs1
#slegs!==1
#While (slegs!==1)
{
#color(299)
#SetImage("win.bmp", 30, 270, 250, 80)
#Text(4,16,"Slash 5 Magic")
#colorRGB(255,255,255)
#Text(4,17,"Under Strike 10 Magic")
#underline(on)
#Text(4,15,"Speciall Attacks:")
#underline(off)
#Wait(a$)
#If (a$=="UP")
{
#slegs!==3
#Branch(:slegs3)
}
#If (a$=="DOWN")
{
#slegs!==2
#Branch(:slegs2)
}
#If (a$=="ENTER")
{
#getsmp(playerhandle[0]$,smp!)
#getmaxsmp(playerhandle[0]$,maxsmp!)
#If(smp!<5)
{
#colorRGB(255,255,255)
#SetImage("win.bmp", 30, 270, 250, 80)
#Text(3,15,"You don't have enough magic")
#Text(3,16,"to use that speciall attack.")
#delay(3)
#smalenemyattack()
#Branch(:top)
}
#If(smp!>4)
{
#GiveSMP("Target",-5)
#Push("W","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#Push("S","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#Stance(33,"warrior")
#delay(delay!)
#Stance(34,"warrior")
#delay(delay!)
#Stance(35,"warrior")
#delay(delay!)
#Stance(33,"warrior")
#delay(delay!)
#Stance(34,"warrior")
#delay(delay!)
#Stance(35,"warrior")
#delay(delay!)
#fp!=fp!+1attack!
#enehp!=enehp!-fp!
#Push("N","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#SetImage("win.bmp", 30, 270, 250, 80)
#text(3,15,"You attacked the enemys legs")
#text(3,16,"with slash, and the")
#text(3,17,"enemy lose <fp!> health.")
#delay(3)
#if(enehp!<=0)
{
#SetImage("win.bmp", 30, 270, 250, 80)
#Text(3,15,"You killed the enemy.")
#Text(3,16,"You gain <gp!> Gold and <exp!> exp.")
#giveexp(playerHandle[0]$,exp!)
#givegp(gp!)
#delay(2)
#EraseItem(pos!)
#DestroyItem(pos!)
#done!=1
#schest!=99
#slegs!=99
#shead!=99
#fight!==99
#clearbuttons()
#kill(num!)
#Send(board$, aX!, aY!, 1)
#run("empty.prg")
#end()
}
#if(enehp!>=1)
{
#enemyattack()
}
}
}
}
:slegs2
#slegs!==2
#While (slegs!==2)
{
#color(299)
#SetImage("win.bmp", 30, 270, 250, 80)
#Text(4,17,"Under Strike 10 Magic")
#colorRGB(255,255,255)
#Text(4,16,"Slash 5 Magic")
#underline(on)
#Text(4,15,"Speciall Attacks:")
#underline(off)
#Wait(a$)
#If (a$=="UP")
{
#slegs!==1
#Branch(:slegs1)
}
#If (a$=="DOWN")
{
#slegs!==3
#Branch(:slegs3)
}
#If (a$=="ENTER")
{
#getsmp(playerhandle[0]$,smp!)
#getmaxsmp(playerhandle[0]$,maxsmp!)
#If(smp!<10)
{
#colorRGB(255,255,255)
#SetImage("win.bmp", 30, 270, 250, 80)
#Text(3,15,"You don't have enough magic")
#Text(3,16,"to use that speciall attack.")
#delay(3)
#smalenemyattack()
#Branch(:top)
}
#If(smp!>9)
{
#GiveSMP("Target",-10)
#Push("W","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#Push("S","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#Stance(33,"warrior")
#delay(delay!)
#Stance(34,"warrior")
#delay(delay!)
#Stance(35,"warrior")
#delay(delay!)
#Push("S","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#Push("N","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Stance(36,"warrior")
#delay(delay!)
#Stance(37,"warrior")
#delay(delay!)
#Stance(38,"warrior")
#delay(delay!)
#Push("S","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("N","warrior")
#delay(delay!)
#Push("N","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#fp!=fp!+2attack!
#enehp!=enehp!-fp!
#SetImage("win.bmp", 30, 270, 250, 80)
#text(3,15,"You attacked the enemys legs")
#text(3,16,"with Under Attack, and the")
#text(3,17,"enemy lose <fp!> health.")
#delay(3)
#if(enehp!<=0)
{
#SetImage("win.bmp", 30, 270, 250, 80)
#Text(3,15,"You killed the enemy.")
#Text(3,16,"You gain <gp!> Gold and <exp!> exp.")
#giveexp(playerHandle[0]$,exp!)
#givegp(gp!)
#delay(2)
#EraseItem(pos!)
#DestroyItem(pos!)
#done!=1
#schest!=99
#slegs!=99
#shead!=99
#fight!==99
#clearbuttons()
#kill(num!)
#Send(board$, aX!, aY!, 1)
#run("empty.prg")
#end()
}
#if(enehp!>=1)
{
#enemyattack()
}
}
}
}
:slegs3
#slegs!==3
#While (slegs!==3)
{
#color(299)
#SetImage("win.bmp", 30, 270, 250, 80)
#Text(4,17,"Sword Hit 15 Magic")
#colorRGB(255,255,255)
#Text(4,16,"Under Strike 10 Magic")
#underline(on)
#Text(4,15,"Speciall Attacks:")
#underline(off)
#Wait(a$)
#If (a$=="UP")
{
#slegs!==2
#Branch(:slegs2)
}
#If (a$=="DOWN")
{
#slegs!==1
#Branch(:slegs1)
}
#If (a$=="ENTER")
{
#getsmp(playerhandle[0]$,smp!)
#getmaxsmp(playerhandle[0]$,maxsmp!)
#If(smp!<15)
{
#colorRGB(255,255,255)
#SetImage("win.bmp", 30, 270, 250, 80)
#Text(3,15,"You don't have enough magic")
#Text(3,16,"to use that speciall attack.")
#delay(3)
#smalenemyattack()
#Branch(:top)
}
#If(smp!>14)
{
#GiveSMP("Target",-15)
#Push("W","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#Push("S","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#Stance(33,"warrior")
#delay(delay!)
#Stance(34,"warrior")
#delay(delay!)
#Stance(35,"warrior")
#delay(delay!)
#Stance(33,"warrior")
#delay(delay!)
#Stance(34,"warrior")
#delay(delay!)
#Stance(35,"warrior")
#delay(delay!)
#Stance(33,"warrior")
#delay(delay!)
#Stance(34,"warrior")
#delay(delay!)
#Stance(35,"warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#Stance(33,"warrior")
#delay(delay!)
#Stance(34,"warrior")
#delay(delay!)
#Stance(35,"warrior")
#delay(delay!)
#Push("N","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("E","warrior")
#delay(delay!)
#Push("W","warrior")
#delay(delay!)
#fp!=fp!+3attack!
#enehp!=enehp!-fp!
#SetImage("win.bmp", 30, 270, 250, 80)
#text(3,15,"You attacked the enemys legs")
#text(3,16,"with Sword Hit, and the")
#text(3,17,"enemy lose <fp!> health.")
#delay(3)
#if(enehp!<=0)
{
#SetImage("win.bmp", 30, 270, 250, 80)
#Text(3,15,"You killed the enemy.")
#Text(3,16,"You gain <gp!> Gold and <exp!> exp.")
#giveexp(playerHandle[0]$,exp!)
#givegp(gp!)
#delay(2)
#EraseItem(pos!)
#DestroyItem(pos!)
#done!=1
#schest!=99
#slegs!=99
#shead!=99
#fight!==99
#clearbuttons()
#kill(num!)
#Send(board$, aX!, aY!, 1)
#run("empty.prg")
#end()
}
#if(enehp!>=1)
{
#enemyattack()
}
}
}
}
******************INFORMATION*****************
*If you don't understand this program or need*
*any help, please e-mail me or add me on MSN *
*(redacted: email) *
**********************************************
