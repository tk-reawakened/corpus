---
kind: page
id: "mysticsoftware.net/mysticsoftware.net/test.php?file=files/stalfospkmethods.prg&mode=6"
site: "mysticsoftware.net"
title: "STALFOSPK\\'S METHOD PACK"
original_url: "http://www.mysticsoftware.net/test.php?mode=6&file=files/stalfospkmethods.prg"
written: null
date_confidence: "unknown"
updated: null
captured: ["20040818023257"]
author: null
repliers: []
authors: []
comments_present: 0
converter_version: "2"
source_captures:
  - {path: "wayback/mysticsoftware.net/test.php__mode_6_file_files_2Fstalfospkmethods.prg", captured: "20040818023257", sha256: "db3864c0183383431a391260c256dde9b2e7d9d314cfcf6a4e8fb5169723798e", wayback_url: "https://web.archive.org/web/20040818023257/http://www.mysticsoftware.net/test.php?mode=6&file=files%2Fstalfospkmethods.prg"}
---

# STALFOSPK\'S METHOD PACK

*************VERSION 1.0************************************
************************************************************
*TOTAL METHODS: 4
*If you have any questions,
*comments, or requests for methods, plese e-mail me at
*(redacted: email)
*************************************************************
*this is my personality quiz method similiar to the one in***
*DW3. Depending on how they answer is the item they get*****
*there are only 4 outcomes, but you can modify to make more**
*example:if you were a nervous mage, you\'d get the nervous***
*item and the mage item.Fill in the item\'s file name at******
*the top, not the item\'s handle******************************
*************************************************************
#Method personalityquiz(mageitem$,warrioritem$,nervousitem$,couragousitem$)
#attack!=0
#magic!=0
#nervous!=0
#couragous!=0
#Mwin("I will ask you questions; answer them honestly...")
#wait
#prompt("Do you like swords or staves better?",weaponchoice$)
#if(weaponchoice$=swords)
#attack!=attack!+1
#magic!=magic!
#if(weaponchoice$=staves)
#attack!=attack!
#magic!=magic!+1
#prompt("Do you trust your own abilities?",yesorno$)
#if(yesorno$=no)
#nervous!=nervous!+1
#couragous!=couragous!
#if(yesorno$=yes)
#nervous!=nervous!
#couragous!=couragous!+1
#if(attack!>magic!)
#personality$=Warrior
#if(attack!<magic!)
#personality$=Mage
#if(nervous!>couragous!)
#personality2$=nervous
#if(nervous!<couragous!)
#personality2$=couragous
#if(personality$=Mage)
#giveitem(mageitem$)
#if(personality$=Warrior)
#giveitem(warrioritem$)
#if(personality2$=nervous)
#giveitem(nervousitem$)
#if(personality2$=couragous)
#giveitem(couragousitem$)
#Mwin("you appear to be a <personality2$> <personality$>")
#wait
***********************************************************
*this is my revive method. It\'ll only give the player hp**
*if they\'re dead. playerhandle$ is the player\'s name and**
*hptogive$ is how much hp they get when they\'re revived****
***********************************************************
#method revive("playerhandle$","hptogive!")
#gethp(playerhandle$,hpofperson!)
#if(hpofperson!=0)
#givehp(playerhandle$,hptogive!)
#if(hpofperson!>0)
#Mwin("You don\'t need revived!")
#wait
#mwincls
#end
***********************************************************
*this next method is a bank method. It lets people either*
*withdraw or deposit. I\'m going to make an interest ******
*version too if people ask for it, but I\'d have to use MrG*
*misc. plugin to do it.************************************
***********************************************************
#method bank
#Mwin("hello, welcome to the bank.")
:loop
#mwin("do you wish to withdraw or deopsit?")
#mwin("1- withdraw")
#mwin("2- deposit")
#mwin("3- leave")
#mwin("4- see balance")
#done!==0
#while(done!=0)
#wait(result!)
#if(result!==1)
#prompt("How much do you want to withdraw?",amount!)
#if(amount!>bankmoney!)
#Mwin("you haven\'t deposited that much yet!")
#wait
#mwincls
#done!==1
#branch(:loop)
#if(amount!<=bankmoney!)
#Mwin("Okay, here you go!")
#wait
#Mwincls
#givegp(amount!)
#bankmoney!=bankmoney!-amount!
#done!==1
#branch(:loop)
#if(result!==2)
#prompt("How much do you want to deposit?",deposit!)
#getgp(gpamount!)
#if(deposit!>gpamount!)
#mwin("You don\'t have that much!")
#wait
#Mwincls
#done!==1
#branch(:loop)
#if(deposit!<=gpamount!)
#Mwin("Okay, thank you!")
#wait
#mwincls
#takegp(deposit!)
#bankmoney!=bankmoney!+deposit!
#done!==1
#branch(:loop)
#if(result!==3)
#Mwin("Ok, thanks for coming! Bye")
#wait
#Mwincls
#end
#if(result!==4)
#Mwin("your balance is <bankmoney!>")
#wait
#Mwincls
#done!==1
#branch(:loop)
#done!==1
**************************************************************
*Here is a game over method. It\'ll load the background*******
*filename you choose, and will do the effect on that b.ground*
**************************************************************
#method gameover(backgroundimagefilename$)
:begin
#bitmap(backgroundimagefilename$)
#text(10,10,"Game Over")
#text(20,20,"Game Over")
#text(30,30,"Game Over")
#earthquake(5)
#text(10,20,"Game Over")
#text(20,10,"Game Over")
#text(5,5,"Game Over")
#earthquake(5)
#text(10,10,"Game Over")
#text(20,20,"Game Over")
#text(30,30,"Game Over")
#text(100,100,"Game Over")
#text(200,200,"Game Over")
#text(1,1,"Game Over")
#text(40,90,"Game Over")
#text(80,60,"Game Over")
#text(300,300,"Game Over")
#clear
#wait(over$)
#if(over$=enter)
#dos()
#branch(:begin)
