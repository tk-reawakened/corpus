---
kind: page
id: "rpgstudio.mysticsoftware.net/rpgstudio.mysticsoftware.net/shop.htm"
site: "rpgstudio.mysticsoftware.net"
title: "WEAPON 1"
original_url: "http://www.rpgstudio.mysticsoftware.net/shop.htm"
written: null
date_confidence: "unknown"
updated: null
captured: ["20050118052613", "20050118052613"]
author: null
repliers: []
authors: []
comments_present: 0
converter_version: "2"
source_captures:
  - {path: "wayback/mysticsoftware.net/rpgstudio.mysticsoftware.net/shop.htm", captured: "20050118052613", sha256: "b7ec17a0b8cbd3adcaf465206a35af17c0aeff019e1d3a338ed9bdfccbb9b3e0", wayback_url: "https://web.archive.org/web/20050118052613/http://www.rpgstudio.mysticsoftware.net/shop.htm"}
  - {path: "wayback/mysticsoftware.net/www.rpgstudio.mysticsoftware.net/shop.htm", captured: "20050118052613", sha256: "b7ec17a0b8cbd3adcaf465206a35af17c0aeff019e1d3a338ed9bdfccbb9b3e0", wayback_url: "https://web.archive.org/web/20050118052613/http://www.rpgstudio.mysticsoftware.net/shop.htm"}
---

# WEAPON 1

Shop Program
I'm not using this shop so feel free to have it.
![Shop](shop.PNG)
This is the program that starting thw shop:
top
#giveGP(350)*****************************money (gold)**********************
#bitmap("title1.BMP")
#getgp(gold!)
#fontsize(20)
#color(0)
#text(13,4,"Shop Owner:")
#text(9,5,"Do you like to buy or sell any items?")
*******************************
#shop!=0
********************************
:shop0
#While (shop!==0)
{
*********WEAPON 1**********************
#fontsize(20)
#color(55)
#Text(13,7,"Buy Items")
#colorRGB(255,255,255)
#Text(13,8,"Sell Items")
#Text(13,9,"Leave the Shop")
#Wait(a$)
*******************************
#If (a$=="UP")
{
#shop!==2
#Branch(:shop2)
}
*******************************
#If (a$=="DOWN")
{
#shop!==1
#Branch(:shop1)
}
*******************************
#If (a$=="ENTER")
{
#run("customshop-buy.prg")
}
}
**************************************************
*******************************
#shop!=1
********************************
:shop1
#While (shop!==1)
{
*********WEAPON 2**********************
#fontsize(20)
#color(55)
#Text(13,8,"Sell Items")
#colorRGB(255,255,255)
#Text(13,7,"Buy Items")
#Text(13,9,"Leave the Shop")
#Wait(a$)
*******************************
#If (a$=="UP")
{
#shop!==0
#Branch(:shop0)
}
*******************************
#If (a$=="DOWN")
{
#shop!==2
#Branch(:shop2)
}
*******************************
#If (a$=="ENTER")
{
#run("customshop-sell.prg")
}
}
**************************************************
***************LEAVE*****************
:shop2
#While (shop!==2)
{
*******************************
#colorRGB(255,255,255)
#Text(13,7,"Buy Items")
#Text(13,8,"Sell Items")
#color(55)
#Text(13,9,"Leave the Shop")
#Wait(a$)
*******************************
#If (a$=="UP")
{
#shop!==1
#Branch(:shop1)
}
*******************************
#If (a$=="DOWN")
{
#shop!==0
#Branch(:shop0)
}
#colorRGB(255,255,255)
*******************************
#If (a$=="ENTER")
{
#color(299)
#text(12.3,12,"Come back anytime.")
#text(11,13,"We have a lot of items for you.")
#delay(3)
#Clearbuffer()
#shop!==99
#run("")
}
}
This is the buy program:
:top
#bitmap("tit.BMP")
#getgp(gold!)
#fontsize(25)
#color(0)
#text(3.4,1.6,"Shop:")
#text(2,5,"What do you")
#text(2,6,"want to buy?")
#text(2,14,"GP: <gold!>")
*******************************
#shop!=0
********************************
:shop0
#While (shop!==0)
{
*********WEAPON 1**********************
#fontsize(20)
#color(55)
#Text(11,3,"Sword 50 GP")
#colorRGB(255,255,255)
#Text(11,4,"Shield 50 GP")
#Text(11,5,"Gem 500 GP")
#Text(11,7,"Boots 500 GP")
#Text(11,8,"Sword 200 GP")
#Text(11,6,"Helm 500 GP")
#Text(11,15,"Leave the Shop")
#Text(11,9,"Sword 300 GP")
#SetImage("smal.BMP", 380, 5, 220, 300)
#Text(24,2,"Sword of Strenght:")
#Text(24,3,"Type: Superior")
#Text(24,4,"Damage: 5")
#Text(24,5,"Defense Power: 0")
#Text(24,6,"Helth Points: 0")
*#Text(24,7,"Mana: 0")
#SetImage("1.BMP", 350, 20, 100, 100)
#Text(11,16,"Sell Items")
#Text(11,17,"Information")
#Wait(a$)
*******************************
#If (a$=="UP")
{
#shop!==9
#Branch(:shop9)
}
*******************************
#If (a$=="DOWN")
{
#shop!==1
#Branch(:shop1)
}
*******************************
#If (a$=="ENTER")
{
#If (gold!>50)
{
#color(299)
#TakeGP(50)
#getgp(gold!)
*#Giveitem("sword.itm")
#text(2,12,"You bought a sword.")
#text(2,13,"It cost you 50 gold.")
#delay(3)
#branch(:top)
}
#If (gold!<50)
{
#color(299)
#text(2,12,"You don't have")
#text(2,13,"enough gold to")
#text(2,14,"buy that item.")
#delay(2)
#branch(:top)
}
}
}
************WEAPON 2*****************
:shop1
#While (shop!==1)
{
*******************************
#Text(11,3,"Sword 50 GP")
#colorRGB(255,255,255)
#color(55)
#Text(11,4,"Shield 50 GP")
#colorRGB(255,255,255)
#Text(11,5,"Gem 500 GP")
#Text(11,8,"Sword 200 GP")
#Text(11,7,"Boots 500 GP")
#Text(11,6,"Helm 500 GP")
#Text(11,9,"Sword 300 GP")
#Text(11,15,"Leave the Shop")
#SetImage("smal.BMP", 380, 5, 220, 300)
#Text(24,2,"Shield of Defense:")
#Text(24,3,"Type: Rusted")
#Text(24,4,"Damage: 5")
#Text(24,5,"Defense Power: 0")
#Text(24,6,"Helth Points: 0")
*#Text(24,7,"Mana: 0")
#SetImage("2.BMP", 350, 20, 100, 100)
#Text(11,16,"Sell Items")
#Text(11,17,"Information")
#Wait(a$)
*******************************
#If (a$=="UP")
{
#shop!==0
#Branch(:shop0)
}
*******************************
#If (a$=="DOWN")
{
#shop!==2
#Branch(:shop2)
}
*******************************
#If (a$=="ENTER")
{
#If (gold!>50)
{
#color(299)
#TakeGP(50)
#getgp(gold!)
*#Giveitem("sword.itm")
#text(2,12,"You bought a sword.")
#text(2,13,"It cost you 50 gold.")
#delay(3)
#branch(:top)
}
#If (gold!<50)
{
#color(299)
#text(2,12,"You don't have")
#text(2,13,"enough gold to")
#text(2,14,"buy that item.")
#delay(2)
#branch(:top)
}
}
}
***************WEAPON 3********************
:shop2
#While (shop!==2)
{
*******************************
#colorRGB(255,255,255)
#Text(11,3,"Sword 50 GP")
#Text(11,4,"Shield 50 GP")
#Text(11,6,"Helm 500 GP")
#Text(11,8,"Sword 200 GP")
#Text(11,9,"Sword 300 GP")
#colorRGB(255,255,255)
#color(55)
#Text(11,5,"Gem 500 GP")
#colorRGB(255,255,255)
#Text(11,7,"Boots 500 GP")
#Text(11,15,"Leave the Shop")
#SetImage("smal.BMP", 380, 5, 220, 300)
#Text(24,2,"Gem:")
#Text(24,3,"Type: Damaged")
#Text(24,4,"Damage: 5")
#Text(24,5,"Defense Power: 0")
#Text(24,6,"Helth Points: 0")
*#Text(24,7,"Mana: 0")
#SetImage("4.BMP", 350, 20, 100, 100)
#Text(11,16,"Sell Items")
#Text(11,17,"Information")
#Wait(a$)
*******************************
#If (a$=="UP")
{
#shop!==1
#Branch(:shop1)
}
*******************************
#If (a$=="DOWN")
{
#shop!==3
#Branch(:shop3
)
}
*******************************
#If (a$=="ENTER")
{
#If (gold!<1000)
{
#color(299)
#text(2,12,"You don't have")
#text(2,13,"enough gold to")
#text(2,14,"buy that item.")
#delay(2)
#branch(:top)
}
#If (gold!>1000)
{
#color(299)
#TakeGP(50)
#getgp(gold!)
*#Giveitem("sword.itm")
#text(2,12,"You bought a sword.")
#text(2,13,"It cost you 50 gold.")
#delay(3)
#branch(:top)
}
}
}
**************WEAPON 4*****************
:shop3
#While (shop!==3)
{
*******************************
#colorrgb(255,255,255)
#Text(11,3,"Sword 50 GP")
#Text(11,4,"Shield 50 GP")
#Text(11,5,"Gem 500 GP")
#Text(11,7,"Boots 500 GP")
#Text(11,15,"Leave the Shop")
#Text(11,9,"Sword 300 GP")
#Text(11,8,"Sword 200 GP")
#color(55)
#Text(11,6,"Helm 500 GP")
#colorrgb(255,255,255)
#SetImage("smal.BMP", 380, 5, 220, 300)
#Text(24,2,"Helm:")
#Text(24,3,"Type: Ragged")
#Text(24,4,"Damage: 5")
#Text(24,5,"Defense Power: 0")
#Text(24,6,"Helth Points: 0")
*#Text(24,7,"Mana: 0")
#SetImage("3.BMP", 350, 20, 100, 100)
#Text(11,16,"Sell Items")
#Text(11,17,"Information")
#Wait(a$)
*******************************
#If (a$=="UP")
{
#shop!==2
#Branch(:shop2)
}
*******************************
#If (a$=="DOWN")
{
#shop!==4
#Branch(:shop4)
}
*******************************
#If (a$=="ENTER")
{
#If (gold!>50)
{
#color(299)
#TakeGP(50)
#getgp(gold!)
*#Giveitem("sword.itm")
#text(2,12,"You bought a sword.")
#text(2,13,"It cost you 50 gold.")
#delay(3)
#branch(:top)
}
#If (gold!<50)
{
#color(299)
#text(2,12,"You don't have")
#text(2,13,"enough gold to")
#text(2,14,"buy that item.")
#delay(2)
#branch(:top)
}
}
}
**************WEAPON 5*****************
:shop4
#While (shop!==4)
{
*******************************
#colorrgb(255,255,255)
#Text(11,3,"Sword 50 GP")
#Text(11,4,"Shield 50 GP")
#Text(11,5,"Gem 500 GP")
#Text(11,8,"Sword 200 GP")
#Text(11,9,"Sword 300 GP")
#color(55)
#Text(11,7,"Boots 500 GP")
#colorrgb(255,255,255)
#Text(11,15,"Leave the Shop")
#Text(11,6,"Helm 500 GP")
#SetImage("smal.BMP", 380, 5, 220, 300)
#Text(24,2,"Boots:")
#Text(24,3,"Type: Normal")
#Text(24,4,"Damage: 0")
#Text(24,5,"Defense Power: 2")
#Text(24,6,"Helth Points: 1")
*#Text(24,7,"Mana: 0")
#SetImage("5.BMP", 350, 20, 100, 100)
#Text(11,16,"Sell Items")
#Text(11,17,"Information")
#Wait(a$)
*******************************
#If (a$=="UP")
{
#shop!==3
#Branch(:shop3)
}
*******************************
#If (a$=="DOWN")
{
#shop!==5
#Branch(:shop5)
}
*******************************
#If (a$=="ENTER")
{
#If (gold!>50)
{
#color(299)
#TakeGP(50)
#getgp(gold!)
*#Giveitem("sword.itm")
#text(2,12,"You bought a sword.")
#text(2,13,"It cost you 50 gold.")
#delay(3)
#branch(:top)
}
#If (gold!<50)
{
#color(299)
#text(2,12,"You don't have")
#text(2,13,"enough gold to")
#text(2,14,"buy that item.")
#delay(2)
#branch(:top)
}
}
}
**************WEAPON 6*****************
:shop5
#While (shop!==5)
{
*******************************
#colorrgb(255,255,255)
#Text(11,3,"Sword 50 GP")
#Text(11,4,"Shield 50 GP")
#Text(11,5,"Gem 500 GP")
#Text(11,7,"Boots 500 GP")
#Text(11,9,"Sword 300 GP")
#color(55)
#Text(11,8,"Sword 200 GP")
#colorrgb(255,255,255)
#Text(11,15,"Leave the Shop")
#Text(11,6,"Helm 500 GP")
#SetImage("smal.BMP", 380, 5, 220, 300)
#Text(24,2,"Long Sword:")
#Text(24,3,"Type: Damaged")
#Text(24,4,"Damage: 4")
#Text(24,5,"Defense Power: 0")
#Text(24,6,"Helth Points: 2")
*#Text(24,7,"Mana: 0")
#SetImage("6.BMP", 350, 20, 100, 100)
#Text(11,16,"Sell Items")
#Text(11,17,"Information")
#Wait(a$)
*******************************
#If (a$=="UP")
{
#shop!==4
#Branch(:shop4)
}
*******************************
#If (a$=="DOWN")
{
#shop!==6
#Branch(:shop6)
}
*******************************
#If (a$=="ENTER")
{
#If (gold!>50)
{
#color(299)
#TakeGP(50)
#getgp(gold!)
*#Giveitem("sword.itm")
#text(2,12,"You bought a sword.")
#text(2,13,"It cost you 50 gold.")
#delay(3)
#branch(:top)
}
#If (gold!<50)
{
#color(299)
#text(2,12,"You don't have")
#text(2,13,"enough gold to")
#text(2,14,"buy that item.")
#delay(2)
#branch(:top)
}
}
}
**************WEAPON 7*****************
:shop6
#While (shop!==6)
{
*******************************
#colorrgb(255,255,255)
#Text(11,3,"Sword 50 GP")
#Text(11,4,"Shield 50 GP")
#Text(11,5,"Gem 500 GP")
#Text(11,7,"Boots 500 GP")
#Text(11,8,"Sword 200 GP")
#color(55)
#Text(11,9,"Sword 300 GP")
#colorrgb(255,255,255)
#Text(11,15,"Leave the Shop")
#Text(11,6,"Helm 500 GP")
#SetImage("smal.BMP", 380, 5, 220, 300)
#Text(24,2,"Master Sword:")
#Text(24,3,"Type: Normal")
#Text(24,4,"Damage: 5")
#Text(24,5,"Defense Power: 0")
#Text(24,6,"Helth Points: 3")
*#Text(24,7,"Mana: 0")
#SetImage("7.BMP", 350, 20, 100, 100)
#Text(11,16,"Sell Items")
#Text(11,17,"Information")
#Wait(a$)
*******************************
#If (a$=="UP")
{
#shop!==5
#Branch(:shop5)
}
*******************************
#If (a$=="DOWN")
{
#shop!==7
#Branch(:shop7)
}
*******************************
#If (a$=="ENTER")
{
#If (gold!>50)
{
#color(299)
#TakeGP(50)
#getgp(gold!)
*#Giveitem("sword.itm")
#text(2,12,"You bought a sword.")
#text(2,13,"It cost you 50 gold.")
#delay(3)
#branch(:top)
}
#If (gold!<50)
{
#color(299)
#text(2,12,"You don't have")
#text(2,13,"enough gold to")
#text(2,14,"buy that item.")
#delay(2)
#branch(:top)
}
}
}
***********************
*This is the place for******************
*more tiems ******************
***********************
***************LEAVE*****************
:shop7
#While (shop!==7)
{
*******************************
#Text(11,3,"Sword 50 GP")
#Text(11,4,"Shield 50 GP")
#Text(11,5,"Gem 500 GP")
#Text(11,6,"Helm 500 GP")
#Text(11,7,"Boots 500 GP")
#Text(11,8,"Sword 200 GP")
#Text(11,16,"Sell Items")
#Text(11,9,"Sword 300 GP")
#Text(11,17,"Information")
#color(55)
#Text(11,15,"Leave the Shop")
#SetImage("smal.BMP", 350, 5, 250, 300)
#Wait(a$)
*******************************
#If (a$=="UP")
{
#shop!==6
#Branch(:shop6)
}
*******************************
#If (a$=="DOWN")
{
#shop!==8
#Branch(:shop8)
}
#colorRGB(255,255,255)
*******************************
#If (a$=="ENTER")
{
#color(299)
#text(2,12,"Come back anytime.")
#text(2,13,"We have a lot of")
#text(2,14,"items for you.")
#delay(2)
#Clearbuffer()
#shop!==99
}
}
***************SELL*****************
:shop8
#While (shop!==8)
{
*******************************
#colorRGB(255,255,255)
#Text(11,3,"Sword 50 GP")
#Text(11,4,"Shield 50 GP")
#Text(11,5,"Gem 500 GP")
#Text(11,6,"Helm 500 GP")
#Text(11,7,"Boots 500 GP")
#Text(11,15,"Leave the Shop")
#Text(11,17,"Information")
#color(55)
#Text(11,16,"Sell Items")
#colorRGB(255,255,255)
#SetImage("smal.BMP", 350, 5, 250, 300)
#Wait(a$)
*******************************
#If (a$=="UP")
{
#shop!==7
#Branch(:shop7)
}
*******************************
#If (a$=="DOWN")
{
#shop!==9
#Branch(:shop9)
}
#colorRGB(255,255,255)
*******************************
#If (a$=="ENTER")
{
#color(299)
#text(2,12,"I don't buy items")
#text(2,13,"from anybody, but")
#text(2,14,"you can sell them")
#text(2,15,"to Marwin, his")
#text(2,16,"outside.")
#delay(5)
#Branch(:top)
}
}
***************INFORMATION*****************
:shop9
#While (shop!==9)
{
*******************************
#colorRGB(255,255,255)
#Text(11,3,"Sword 50 GP")
#Text(11,4,"Shield 50 GP")
#Text(11,5,"Gem 500 GP")
#Text(11,6,"Helm 500 GP")
#Text(11,7,"Boots 500 GP")
#Text(11,15,"Leave the Shop")
#Text(11,16,"Sell Items")
#color(55)
#Text(11,17,"Information")
#colorRGB(255,255,255)
#SetImage("smal.BMP", 350, 5, 250, 300)
#Wait(a$)
*******************************
#If (a$=="UP")
{
#shop!==8
#Branch(:shop8)
}
*******************************
#If (a$=="DOWN")
{
#shop!==0
#Branch(:shop0)
}
#colorRGB(255,255,255)
*******************************
#If (a$=="ENTER")
{
:top
#bitmap("tit.BMP")
#getgp(gold!)
#color(0)
#fontsize(25)
#text(3.4,1.6,"Shop:")
#text(2,5,"What do you")
#text(2,6,"want to buy?")
#text(2,14,"GP: <gold!>")
#fontsize(20)
#Text(18,3,"Item Information:")
#Text(12,4,"We have a lot of different items for you. We")
#Text(12,5,"have Superior, Damaged, Ragged, Rusted, Normal..")
#Text(12,6,"But we don't buy any items, we do just sell items.")
#Text(12,7,"If you like to sell any of your items, then you have")
#Text(12,8,"to go and find Marwin, his outside. I think he can")
#Text(12,9,"help you. / Shop Owner!")
#wait()
#Branch(:top)
}
}
This is the sell program:
*********************************
*create item name:
*n.swordname$
*d.swordname$
*s.swordname$
*ex.
*#n.longsword!=n.longsword!+1
*********************************
:top
#bitmap("tit.BMP")
#getgp(gold!)
#fontsize(25)
#color(0)
#text(3.4,1.6,"Shop:")
#text(2,5,"What do you")
#text(2,6,"want to sell?")
#text(2,14,"Gold: <gold!>")
#fontsize(15)
****************All Items******************Write all the items.
#colorRGB(255,255,255)
#Text(15,3,"Normal Sword of Strength - 30 GP")
#Text(15,4,"Damage Sword of Strength - 25 GP")
#Text(15,5,"Superior Sword of Strength - 35 GP")
#Text(15,6,"Normal Long Sword - 45 GP")
#Text(15,7,"Damage Long Sword - 40 GP")
#Text(15,8,"Superior Long Sword - 50 GP")
#Text(15,9,"Normal Master Sword - 55 GP")
#Text(15,10,"Damage Master Sword - 45 GP")
#Text(15,11,"Superior Master Sword - 65 GP")
#Text(15,12,"Normal Sword of Power - 70 GP")
#Text(15,13,"Damaged Sword of Power - 60 GP")
#Text(15,14,"Superior Sword of Power - 80 GP")
#Text(15,15,"Leave the Shop")
#Text(15,16,"Buy Items")
#Text(15,17,"Information")
*************All End******************
**************Item have*****************
#If (n.swordofstrength!>0) *nomal sword of strenght
{
#Text(14,3,"-")
}
#If (d.swordofstrength!>0) *damage sword of strength
{
#Text(14,4,"-")
}
#If (s.swordofstrength!>0) *superior sword of strength
{
#Text(14,5,"-")
}
#If (n.longsword!>0) *normal long sword
{
#Text(14,6,"-")
}
#If (d.longsword!>0) *damage long sword
{
#Text(14,7,"-")
}
#If (s.longsword!>0) *superior long sword
{
#Text(14,8,"-")
}
#If (n.mastersword!>0) *normal master sword
{
#Text(14,9,"-")
}
#If (d.mastersword!>0) *damage master sword
{
#Text(14,10,"-")
}
#If (s.mastersword!>0) *superior master sword
{
#Text(14,11,"-")
}
#If (n.swordofpower!>0) *normal sword of power
{
#Text(14,12,"-")
}
#If (d.swordofpower!>0) *damage sword of power
{
#Text(14,13,"-")
}
#If (s.swordofpower!>0) *superior sword of power
{
#Text(14,14,"-")
}
****************Item Stop**********Have a item: #longsword!=longsword!+1
***********Start Program********************
#shop!=1
********************************
:shop1
#While (shop!==1)*********WEAPON 1**********************
{
#colorRGB(255,255,255)
#Text(15,4,"Damage Sword of Strength - 25 GP")
#Text(15,5,"Superior Sword of Strength - 35 GP")
#Text(15,6,"Normal Long Sword - 45 GP")
#Text(15,7,"Damage Long Sword - 40 GP")
#Text(15,8,"Superior Long Sword - 50 GP")
#Text(15,9,"Normal Master Sword - 55 GP")
#Text(15,10,"Damage Master Sword - 45 GP")
#Text(15,11,"Superior Master Sword - 65 GP")
#Text(15,12,"Normal Sword of Power - 70 GP")
#Text(15,13,"Damaged Sword of Power - 60 GP")
#Text(15,14,"Superior Sword of Power - 80 GP")
#Text(15,17,"Information")
#color(55)
#Text(15,3,"Normal Sword of Strength - 30 GP")
#Wait(a$)
#If (a$=="UP")
{
#shop!==15
#Branch(:shop15)
}
#If (a$=="DOWN")
{
#shop!==2
#Branch(:shop2)
}
#If (a$=="ENTER")
{
#If (n.swordofstrength!>0)
{
#GiveGP(30)
#getgp(gold!)
#fontsize(20)
#Takeitem("n.swordofstrength.itm")
#text(2,12,"You sold a sword.")
#text(2,13,"You gain 30 gold.")
#n.swordofstrength!=n.swordofstrength!-1
#fontsize(15)
#delay(2)
#Branch(:top)
}
#If (n.swordofstrength!<1)
{
#fontsize(20)
#text(2,12,"You don't have")
#text(2,13,"that sword.")
#fontsize(15)
#delay(2)
#Branch(:top)
}
}
}*********WEAPON 1 END**********************
**************************************************************************************
:shop2
#While (shop!==2)*********WEAPON 2**********************
{
#colorRGB(255,255,255)
#Text(15,3,"Normal Sword of Strength - 30 GP")
#Text(15,5,"Superior Sword of Strength - 35 GP")
#Text(15,6,"Normal Long Sword - 45 GP")
#Text(15,7,"Damage Long Sword - 40 GP")
#Text(15,8,"Superior Long Sword - 50 GP")
#Text(15,9,"Normal Master Sword - 55 GP")
#Text(15,10,"Damage Master Sword - 45 GP")
#Text(15,11,"Superior Master Sword - 65 GP")
#Text(15,12,"Normal Sword of Power - 70 GP")
#Text(15,13,"Damaged Sword of Power - 60 GP")
#Text(15,14,"Superior Sword of Power - 80 GP")
#color(55)
#Text(15,4,"Damage Sword of Strength - 25 GP")
#Wait(a$)
#If (a$=="UP")
{
#shop!==1
#Branch(:shop1)
}
#If (a$=="DOWN")
{
#shop!==3
#Branch(:shop3)
}
#If (a$=="ENTER")
{
#If (d.swordofstrength!>0)
{
#GiveGP(25)
#getgp(gold!)
#fontsize(20)
#Takeitem("d.swordofstrength.itm")
#text(2,12,"You sold a sword.")
#text(2,13,"You gain 25 gold.")
#d.swordofstrength!=d.swordofstrength!-1
#fontsize(15)
#delay(2)
#Branch(:top)
}
#If (d.swordofstrength!<1)
{
#fontsize(20)
#text(2,12,"You don't have")
#text(2,13,"that sword.")
#fontsize(15)
#delay(2)
#Branch(:top)
}
}
}*********WEAPON 2 END**********************
**************************************************************************************
:shop3
#While (shop!==3)*********WEAPON 3**********************
{
#colorRGB(255,255,255)
#Text(15,4,"Damage Sword of Strength - 25 GP")
#Text(15,3,"Normal Sword of Strength - 30 GP")
#Text(15,6,"Normal Long Sword - 45 GP")
#Text(15,7,"Damage Long Sword - 40 GP")
#Text(15,8,"Superior Long Sword - 50 GP")
#Text(15,9,"Normal Master Sword - 55 GP")
#Text(15,10,"Damage Master Sword - 45 GP")
#Text(15,11,"Superior Master Sword - 65 GP")
#Text(15,12,"Normal Sword of Power - 70 GP")
#Text(15,13,"Damaged Sword of Power - 60 GP")
#Text(15,14,"Superior Sword of Power - 80 GP")
#color(55)
#Text(15,5,"Superior Sword of Strength - 35 GP")
#Wait(a$)
#If (a$=="UP")
{
#shop!==2
#Branch(:shop2)
}
#If (a$=="DOWN")
{
#shop!==4
#Branch(:shop4)
}
#If (a$=="ENTER")
{
#If (s.swordofstrength!>0)
{
#GiveGP(35)
#getgp(gold!)
#Takeitem("s.swordofstrength.itm")
#fontsize(20)
#text(2,12,"You sold a sword.")
#text(2,13,"You gain 35 gold.")
#s.swordofstrength!=s.swordofstrength!-1
#fontsize(15)
#delay(2)
#Branch(:top)
}
#If (s.swordofstrength!<1)
{
#fontsize(20)
#text(2,12,"You don't have")
#text(2,13,"that sword.")'
#fontsize(15)
#delay(2)
#Branch(:top)
}
}
}*********WEAPON 3 END**********************
**************************************************************************************
:shop4
#While (shop!==4)*********WEAPON 4**********************
{
#colorRGB(255,255,255)
#Text(15,5,"Superior Sword of Strength - 35 GP")
#Text(15,4,"Damage Sword of Strength - 25 GP")
#Text(15,3,"Normal Sword of Strength - 30 GP")
#Text(15,7,"Damage Long Sword - 40 GP")
#Text(15,8,"Superior Long Sword - 50 GP")
#Text(15,9,"Normal Master Sword - 55 GP")
#Text(15,10,"Damage Master Sword - 45 GP")
#Text(15,11,"Superior Master Sword - 65 GP")
#Text(15,12,"Normal Sword of Power - 70 GP")
#Text(15,13,"Damaged Sword of Power - 60 GP")
#Text(15,14,"Superior Sword of Power - 80 GP")
#color(55)
#Text(15,6,"Normal Long Sword - 45 GP")
#Wait(a$)
#If (a$=="UP")
{
#shop!==3
#Branch(:shop3)
}
#If (a$=="DOWN")
{
#shop!==5
#Branch(:shop5)
}
#If (a$=="ENTER")
{
#If (n.longsword!>0)
{
#GiveGP(45)
#getgp(gold!)
#Takeitem("n.longsword.itm")
#fontsize(20)
#text(2,12,"You sold a sword.")
#text(2,13,"You gain 45 gold.")
#n.longsword!=n.longsword!-1
#fontsize(15)
#delay(2)
#Branch(:top)
}
#If (n.longsword!<1)
{
#fontsize(20)
#text(2,12,"You don't have")
#text(2,13,"that sword.")'
#fontsize(15)
#delay(2)
#Branch(:top)
}
}
}*********WEAPON 4 END**********************
**************************************************************************************
:shop5
#While (shop!==5)*********WEAPON 5**********************
{
#colorRGB(255,255,255)
#Text(15,6,"Normal Long Sword - 45 GP")
#Text(15,5,"Superior Sword of Strength - 35 GP")
#Text(15,4,"Damage Sword of Strength - 25 GP")
#Text(15,3,"Normal Sword of Strength - 30 GP")
#Text(15,8,"Superior Long Sword - 50 GP")
#Text(15,9,"Normal Master Sword - 55 GP")
#Text(15,10,"Damage Master Sword - 45 GP")
#Text(15,11,"Superior Master Sword - 65 GP")
#Text(15,12,"Normal Sword of Power - 70 GP")
#Text(15,13,"Damaged Sword of Power - 60 GP")
#Text(15,14,"Superior Sword of Power - 80 GP")
#color(55)
#Text(15,7,"Damage Long Sword - 40 GP")
#Wait(a$)
#If (a$=="UP")
{
#shop!==4
#Branch(:shop4)
}
#If (a$=="DOWN")
{
#shop!==6
#Branch(:shop6)
}
#If (a$=="ENTER")
{
#If (d.longsword!>0)
{
#GiveGP(40)
#getgp(gold!)
#Takeitem("d.longsword.itm")
#fontsize(20)
#text(2,12,"You sold a sword.")
#text(2,13,"You gain 40 gold.")
#d.longsword!=d.longsword!-1
#fontsize(15)
#delay(2)
#Branch(:top)
}
#If (d.longsword!<1)
{
#fontsize(20)
#text(2,12,"You don't have")
#text(2,13,"that sword.")'
#fontsize(15)
#delay(2)
#Branch(:top)
}
}
}*********WEAPON 5 END**********************
**************************************************************************************
:shop6
#While (shop!==6)*********WEAPON 6**********************
{
#colorRGB(255,255,255)
#Text(15,7,"Damage Long Sword - 40 GP")
#Text(15,6,"Normal Long Sword - 45 GP")
#Text(15,5,"Superior Sword of Strength - 35 GP")
#Text(15,4,"Damage Sword of Strength - 25 GP")
#Text(15,3,"Normal Sword of Strength - 30 GP")
#Text(15,9,"Normal Master Sword - 55 GP")
#Text(15,10,"Damage Master Sword - 45 GP")
#Text(15,11,"Superior Master Sword - 65 GP")
#Text(15,12,"Normal Sword of Power - 70 GP")
#Text(15,13,"Damaged Sword of Power - 60 GP")
#Text(15,14,"Superior Sword of Power - 80 GP")
#color(55)
#Text(15,8,"Superior Long Sword - 50 GP")
#Wait(a$)
#If (a$=="UP")
{
#shop!==5
#Branch(:shop5)
}
#If (a$=="DOWN")
{
#shop!==7
#Branch(:shop7)
}
#If (a$=="ENTER")
{
#If (s.longsword!>0)
{
#GiveGP(50)
#getgp(gold!)
#Takeitem("s.longsword.itm")
#fontsize(20)
#text(2,12,"You sold a sword.")
#text(2,13,"You gain 50 gold.")
#s.longsword!=s.longsword!-1
#fontsize(15)
#delay(2)
#Branch(:top)
}
#If (s.longsword!<1)
{
#fontsize(20)
#text(2,12,"You don't have")
#text(2,13,"that sword.")'
#fontsize(15)
#delay(2)
#Branch(:top)
}
}
}*********WEAPON 6 END**********************
**************************************************************************************
:shop7
#While (shop!==7)*********WEAPON 7**********************
{
#colorRGB(255,255,255)
#Text(15,8,"Superior Long Sword - 50 GP")
#Text(15,7,"Damage Long Sword - 40 GP")
#Text(15,6,"Normal Long Sword - 45 GP")
#Text(15,5,"Superior Sword of Strength - 35 GP")
#Text(15,4,"Damage Sword of Strength - 25 GP")
#Text(15,3,"Normal Sword of Strength - 30 GP")
#Text(15,10,"Damage Master Sword - 45 GP")
#Text(15,11,"Superior Master Sword - 65 GP")
#Text(15,12,"Normal Sword of Power - 70 GP")
#Text(15,13,"Damaged Sword of Power - 60 GP")
#Text(15,14,"Superior Sword of Power - 80 GP")
#color(55)
#Text(15,9,"Normal Master Sword - 55 GP")
#Wait(a$)
#If (a$=="UP")
{
#shop!==6
#Branch(:shop6)
}
#If (a$=="DOWN")
{
#shop!==8
#Branch(:shop8)
}
#If (a$=="ENTER")
{
#If (n.mastersword!>0)
{
#GiveGP(55)
#getgp(gold!)
#Takeitem("n.mastersword.itm")
#fontsize(20)
#text(2,12,"You sold a sword.")
#text(2,13,"You gain 55 gold.")
#n.mastersword!=n.mastersword!-1
#fontsize(15)
#delay(2)
#Branch(:top)
}
#If (n.mastersword!<1)
{
#fontsize(20)
#text(2,12,"You don't have")
#text(2,13,"that sword.")'
#fontsize(15)
#delay(2)
#Branch(:top)
}
}
}
*********WEAPON 7 END**********************
**************************************************************************************
:shop8
#While (shop!==8)*********WEAPON 8**********************
{
#colorRGB(255,255,255)
#Text(15,9,"Normal Master Sword - 55 GP")
#Text(15,8,"Superior Long Sword - 50 GP")
#Text(15,7,"Damage Long Sword - 40 GP")
#Text(15,6,"Normal Long Sword - 45 GP")
#Text(15,5,"Superior Sword of Strength - 35 GP")
#Text(15,4,"Damage Sword of Strength - 25 GP")
#Text(15,3,"Normal Sword of Strength - 30 GP")
#Text(15,11,"Superior Master Sword - 65 GP")
#Text(15,12,"Normal Sword of Power - 70 GP")
#Text(15,13,"Damaged Sword of Power - 60 GP")
#Text(15,14,"Superior Sword of Power - 80 GP")
#color(55)
#Text(15,10,"Damage Master Sword - 45 GP")
#Wait(a$)
#If (a$=="UP")
{
#shop!==7
#Branch(:shop7)
}
#If (a$=="DOWN")
{
#shop!==9
#Branch(:shop9)
}
#If (a$=="ENTER")
{
#If (d.mastersword!>0)
{
#GiveGP(45)
#getgp(gold!)
#Takeitem("d.mastersword.itm")
#fontsize(20)
#text(2,12,"You sold a sword.")
#text(2,13,"You gain 45 gold.")
#d.mastersword!=d.mastersword!-1
#fontsize(15)
#delay(2)
#Branch(:top)
}
#If (d.mastersword!<1)
{
#fontsize(20)
#text(2,12,"You don't have")
#text(2,13,"that sword.")'
#fontsize(15)
#delay(2)
#Branch(:top)
}
}
}
*********WEAPON 8 END**********************
**************************************************************************************
:shop9
#While (shop!==9)*********WEAPON 9**********************
{
#colorRGB(255,255,255)
#Text(15,10,"Damage Master Sword - 45 GP")
#Text(15,9,"Normal Master Sword - 55 GP")
#Text(15,8,"Superior Long Sword - 50 GP")
#Text(15,7,"Damage Long Sword - 40 GP")
#Text(15,6,"Normal Long Sword - 45 GP")
#Text(15,5,"Superior Sword of Strength - 35 GP")
#Text(15,4,"Damage Sword of Strength - 25 GP")
#Text(15,3,"Normal Sword of Strength - 30 GP")
#Text(15,12,"Normal Sword of Power - 70 GP")
#Text(15,13,"Damaged Sword of Power - 60 GP")
#Text(15,14,"Superior Sword of Power - 80 GP")
#color(55)
#Text(15,11,"Superior Master Sword - 65 GP")
#wait(a$)**********************************This shall be #wait(a$)
#If (a$=="UP")
{
#shop!==8
#Branch(:shop8)
}
#If (a$=="DOWN")
{
#shop!==10
#Branch(:shop10)
}
#If (a$=="ENTER")
{
#If (s.mastersword!>0)
{
#GiveGP(65)
#getgp(gold!)
#Takeitem("s.mastersword.itm")
#fontsize(20)
#text(2,12,"You sold a sword.")
#text(2,13,"You gain 65 gold.")
#s.mastersword!=s.mastersword!-1
#fontsize(15)
#delay(2)
#Branch(:top)
}
#If (s.mastersword!<1)
{
#fontsize(20)
#text(2,12,"You don't have")
#text(2,13,"that sword.")'
#fontsize(15)
#delay(2)
#Branch(:top)
}
}
}*********WEAPON 9 END**********************
**************************************************************************************
:shop10
#While (shop!==10)*********WEAPON 10**********************
{
#colorRGB(255,255,255)
#Text(15,11,"Superior Master Sword - 65 GP")
#Text(15,10,"Damage Master Sword - 45 GP")
#Text(15,9,"Normal Master Sword - 55 GP")
#Text(15,8,"Superior Long Sword - 50 GP")
#Text(15,7,"Damage Long Sword - 40 GP")
#Text(15,6,"Normal Long Sword - 45 GP")
#Text(15,5,"Superior Sword of Strength - 35 GP")
#Text(15,4,"Damage Sword of Strength - 25 GP")
#Text(15,3,"Normal Sword of Strength - 30 GP")
#Text(15,13,"Damaged Sword of Power - 60 GP")
#Text(15,14,"Superior Sword of Power - 80 GP")
#color(55)
#Text(15,12,"Normal Sword of Power - 70 GP")
#Wait(a$)
#If (a$=="UP")
{
#shop!==9
#Branch(:shop9)
}
#If (a$=="DOWN")
{
#shop!==11
#Branch(:shop11)
}
#If (a$=="ENTER")
{
#If (n.swordofpower!>0)
{
#GiveGP(70)
#getgp(gold!)
#Takeitem("n.swordofpower.itm")
#fontsize(20)
#text(2,12,"You sold a sword.")
#text(2,13,"You gain 70 gold.")
#n.swordofpower!=.-swordofpower!-1
#fontsize(15)
#delay(2)
#Branch(:top)
}
#If (n.swordofpower!<1)
{
#fontsize(20)
#text(2,12,"You don't have")
#text(2,13,"that sword.")'
#fontsize(15)
#delay(2)
#Branch(:top)
}
}
}*********WEAPON 10 END**********************
**************************************************************************************
:shop11
#While (shop!==11)*********WEAPON 11**********************
{
#colorRGB(255,255,255)
#Text(15,12,"Normal Sword of Power - 70 GP")
#Text(15,11,"Superior Master Sword - 65 GP")
#Text(15,10,"Damage Master Sword - 45 GP")
#Text(15,9,"Normal Master Sword - 55 GP")
#Text(15,8,"Superior Long Sword - 50 GP")
#Text(15,7,"Damage Long Sword - 40 GP")
#Text(15,6,"Normal Long Sword - 45 GP")
#Text(15,5,"Superior Sword of Strength - 35 GP")
#Text(15,4,"Damage Sword of Strength - 25 GP")
#Text(15,3,"Normal Sword of Strength - 30 GP")
#Text(15,14,"Superior Sword of Power - 80 GP")
#color(55)
#Text(15,13,"Damaged Sword of Power - 60 GP")
#Wait(a$)
#If (a$=="UP")
{
#shop!==10
#Branch(:shop10)
}
#If (a$=="DOWN")
{
#shop!==12
#Branch(:shop12)
}
#If (a$=="ENTER")
{
#If (d.swordofpower!>0)
{
#GiveGP(60)
#getgp(gold!)
#Takeitem("d.swordofpower.itm")
#fontsize(20)
#text(2,12,"You sold a sword.")
#text(2,13,"You gain 60 gold.")
#d.swordofpower!=d.swordofpower!-1
#fontsize(15)
#delay(2)
#Branch(:top)
}
#If (d.swordofpower!<1)
{
#fontsize(20)
#text(2,12,"You don't have")
#text(2,13,"that sword.")'
#fontsize(15)
#delay(2)
#Branch(:top)
}
}
}*********WEAPON 11 END**********************
**************************************************************************************
:shop12
#While (shop!==12)*********WEAPON 12**********************
{
#colorRGB(255,255,255)
#Text(15,13,"Damaged Sword of Power - 60 GP")
#Text(15,12,"Normal Sword of Power - 70 GP")
#Text(15,11,"Superior Master Sword - 65 GP")
#Text(15,10,"Damage Master Sword - 45 GP")
#Text(15,9,"Normal Master Sword - 55 GP")
#Text(15,8,"Superior Long Sword - 50 GP")
#Text(15,7,"Damage Long Sword - 40 GP")
#Text(15,6,"Normal Long Sword - 45 GP")
#Text(15,5,"Superior Sword of Strength - 35 GP")
#Text(15,4,"Damage Sword of Strength - 25 GP")
#Text(15,3,"Normal Sword of Strength - 30 GP")
#Text(15,15,"Leave the Shop")
#color(55)
#Text(15,14,"Superior Sword of Power - 80 GP")
#Wait(a$)
#If (a$=="UP")
{
#shop!==11
#Branch(:shop11)
}
#If (a$=="DOWN")
{
#shop!==13
#Branch(:shop13)
}
#If (a$=="ENTER")
{
#If (s.swordofpower!>0)
{
#GiveGP(80)
#getgp(gold!)
#Takeitem("s.swordofpower.itm")
#fontsize(20)
#text(2,12,"You sold a sword.")
#text(2,13,"You gain 80 gold.")
#s.swordofpower!=s.swordofpower!-1
#fontsize(15)
#delay(2)
#Branch(:top)
}
#If (s.swordofpower!<1)
{
#fontsize(20)
#text(2,12,"You don't have")
#text(2,13,"that sword.")'
#fontsize(15)
#delay(2)
#Branch(:top)
}
}
}*********WEAPON 12 END**********************
***************************************************************OTHER OPTIONS************************************''
***************LEAVE*****************
:shop13
#While (shop!==13)
{
*******************************
#colorRGB(255,255,255)
#Text(15,3,"Normal Sword of Strength - 30 GP")
#Text(15,4,"Damage Sword of Strength - 25 GP")
#Text(15,5,"Superior Sword of Strength - 35 GP")
#Text(15,6,"Normal Long Sword - 45 GP")
#Text(15,7,"Damage Long Sword - 40 GP")
#Text(15,8,"Superior Long Sword - 50 GP")
#Text(15,9,"Normal Master Sword - 55 GP")
#Text(15,10,"Damage Master Sword - 45 GP")
#Text(15,11,"Superior Master Sword - 65 GP")
#Text(15,12,"Normal Sword of Power - 70 GP")
#Text(15,13,"Damaged Sword of Power - 60 GP")
#Text(15,14,"Superior Sword of Power - 80 GP")
#Text(15,16,"Buy Items")
#Text(15,17,"Information")
#color(55)
#Text(15,15,"Leave the Shop")
#Wait(a$)
*******************************
#If (a$=="UP")
{
#shop!==12
#Branch(:shop12)
}
*******************************
#If (a$=="DOWN")
{
#shop!==14
#Branch(:shop14)
}
#colorRGB(255,255,255)
*******************************
#If (a$=="ENTER")
{
#color(299)
#fontsize(20)
#text(2,12,"Come back anytime.")
#text(2,13,"We have a lot of")
#text(2,14,"items for you.")
#delay(2)
#Clearbuffer()
#shop!==99
#run("")
}
}
***************Buy*****************
:shop14
#While (shop!==14)
{
*******************************
#colorRGB(255,255,255)
#Text(15,3,"Normal Sword of Strength - 30 GP")
#Text(15,4,"Damage Sword of Strength - 25 GP")
#Text(15,5,"Superior Sword of Strength - 35 GP")
#Text(15,6,"Normal Long Sword - 45 GP")
#Text(15,7,"Damage Long Sword - 40 GP")
#Text(15,8,"Superior Long Sword - 50 GP")
#Text(15,9,"Normal Master Sword - 55 GP")
#Text(15,10,"Damage Master Sword - 45 GP")
#Text(15,11,"Superior Master Sword - 65 GP")
#Text(15,12,"Normal Sword of Power - 70 GP")
#Text(15,13,"Damaged Sword of Power - 60 GP")
#Text(15,14,"Superior Sword of Power - 80 GP")
#Text(15,15,"Leave the Shop")
#Text(15,17,"Information")
#color(55)
#Text(15,16,"Buy Items")
#colorRGB(255,255,255)
#Wait(a$)
*******************************
#If (a$=="UP")
{
#shop!==13
#Branch(:shop13)
}
*******************************
#If (a$=="DOWN")
{
#shop!==15
#Branch(:shop15)
}
#colorRGB(255,255,255)
*******************************
#If (a$=="ENTER")
{
#run("customshop-buy.prg")
}
}
***************INFORMATION*****************
:shop15
#While (shop!==15)
{
*******************************
#colorRGB(255,255,255)
#Text(15,3,"Normal Sword of Strength - 30 GP")
#Text(15,4,"Damage Sword of Strength - 25 GP")
#Text(15,5,"Superior Sword of Strength - 35 GP")
#Text(15,6,"Normal Long Sword - 45 GP")
#Text(15,7,"Damage Long Sword - 40 GP")
#Text(15,8,"Superior Long Sword - 50 GP")
#Text(15,9,"Normal Master Sword - 55 GP")
#Text(15,10,"Damage Master Sword - 45 GP")
#Text(15,11,"Superior Master Sword - 65 GP")
#Text(15,12,"Normal Sword of Power - 70 GP")
#Text(15,13,"Damaged Sword of Power - 60 GP")
#Text(15,14,"Superior Sword of Power - 80 GP")
#Text(15,15,"Leave the Shop")
#Text(15,16,"Buy Items")
#color(55)
#Text(15,17,"Information")
#colorRGB(255,255,255)
#Wait(a$)
*******************************
#If (a$=="UP")
{
#shop!==14
#Branch(:shop14)
}
*******************************
#If (a$=="DOWN")
{
#shop!==1
#Branch(:shop1)
}
#colorRGB(255,255,255)
*******************************
#If (a$=="ENTER")
{
:top
#bitmap("tit.BMP")
#getgp(gold!)
#color(0)
#fontsize(25)
#text(3.4,1.6,"Shop:")
#text(2,5,"What do you")
#text(2,6,"want to buy?")
#text(2,14,"GP: <gold!>")
#fontsize(20)
#Text(18,3,"Item Information:")
#Text(12,4,"You can see all the weapons here, that we can buy")
#Text(12,5,"from you. You don't have all the weapons, you do")
#Text(12,6,"just have them with this before the name - .")
#Text(12,7,"And if they have that symbol, then you can sell them.")
#Text(12,8,"/ Shop Owner!")
#wait()
#Branch(:top)
}
}
