---
kind: page
id: "mysticsoftware.net/mysticsoftware.net/test.php?file=files/danmethods.prg&mode=6"
site: "mysticsoftware.net"
title: "DBANK - Bank Methods by Dan"
original_url: "http://www.mysticsoftware.net/test.php?mode=6&file=files/danmethods.prg"
written: null
date_confidence: "unknown"
updated: null
captured: ["20040818023757"]
author: null
repliers: []
authors: []
comments_present: 0
converter_version: "2"
source_captures:
  - {path: "wayback/mysticsoftware.net/test.php__mode_6_file_files_2Fdanmethods.prg", captured: "20040818023757", sha256: "25730358b839a7ecb3ac784ab56492fea24c8b317f5e0a2b59a1d6604d56d000", wayback_url: "https://web.archive.org/web/20040818023757/http://www.mysticsoftware.net/test.php?mode=6&file=files%2Fdanmethods.prg"}
---

# DBANK - Bank Methods by Dan

****************************************************************************
**DBANK - Bank Methods by Dan *****************************
**Available to copy/paste at www.tk-x.com *****************************
**by emailing me ((redacted: email)) *****************************
**or from the rpg code shack *****************************
************************************************************************ ****
**I would appreciate it if you left the above block but anything below can be edited/deleted.
**Provides several banking features which run through the #mwin command.
**Commands include:
*#bankwithdraw(withdrawamount!)
*#bankdeposit(depositamount!)
*#getapin()
*#bankpin()
#method bankwithdraw(withdrawamount!)
#if(withdrawamount!<=bankbalance!)
#givegp(withdrawamount!)
#bankbalance!=bankbalance!-withdrawamount!
#GetGP(currgp!)
#Mwin("You successfully withdrew <withdrawamount!>,")
#Mwin("Your bank balance is now <bankbalance!> and you are carrying <currgp!>")
#wait
#if(withdrawamount!>bankbalance!)
#Mwin("Sorry, your bank balance is only <bankbalance!> you can\'t withdraw that much")
#wait
#method bankdeposit(amount!)
#GetGP(currgp!)
#If(amount!<=currgp!)
#takegp(amount!)
#bankbalance!=bankbalance!+amount!
#getgp(newgp!)
#Mwin("You successfully deposited <amount!>,")
#Mwin("your balance is now <bankbalance!> and you are carrying <newgp!>")
#wait
#If(amount!>currgp!)
#Mwin("Sorry, you are only carrying <currgp!>,")
#Mwin("You can deposit up to <currgp!> if you wish.")
#wait
#method bankpin()
#while(right!==0)
#prompt("Enter the first number of your pin",num1!)
#prompt("Enter the second number of your pin",num2!)
#prompt("Enter the third number of your pin",num3!)
#prompt("Enter the fourth number of your pin",num4!)
#if(num1!==pin1!)
#if(num2!==pin2!)
#if(num3!==pin3!)
#if(num4!==pin4!)
#Mwin("Your pin is correct")
#right!=1
#if(num1!~=pin1!)
#if(num2!~=pin2!)
#if(num3!~=pin3!)
#if(num4!~=pin4!)
#Mwin("Your pin was completely wrong, please try again.")
#wait
#Mwin("Your pin was completely wrong, please try again.")
#wait
#Mwin("Your pin was completely wrong, please try again.")
#wait
#Mwin("Your pin was completely wrong, please try again.")
#wait
#method getapin()
#random(9,pin1!)
#random(9,pin2!)
#random(9,pin3!)
#random(9,pin4!)
#Mwin("Your pin number is <pin1!><pin2!><pin3!><pin4!>. You may wish to write that down")
*possible usage:
#getapin()
#wait
#bankpin()
#wait()
#Mwin("OK, logged in. Do you want to withdraw -1- or deposit -2-")
#wait(option!)
#If(option!==1)
#prompt("How much would you like to withdraw?",withdraw!)
#bankwithdraw(withdraw!)
#wait
#If(option!==2)
#prompt("How much would you like to deposit?",deposit!)
#bankdeposit(deposit!)
#wait
****************************************************************************
**DCON - Conversation Method by Dan *****************************
**Available to copy/paste at www.tk-x.com *****************************
**by emailing me ((redacted: email)) *****************************
**or from the rpg code shack *****************************
************************************************************************ ****
**I would appreciate it if you left the above block but anything below can be edited/deleted.
**Provides quicker usage for the #text command in a format more like the #mwin command
**Commands include:
*#dcon(text$)
*#dconend()
*#dconinit(r!,g!,b!,initx!,inity!)
*#dconcolor(r!,g!,b!)
*#dconx(x!)
*#dcony(y!)
#method dcon(text$)
#while(initx!==0)
#initx!=1
#if(usedalready!==1)
#y!=y!+1
#text(initx!,y!,"<text$>")
#if(usedalready!==0)
#if(inity!==0)
#inity!=1
#text(initx!,inity!,"<text$>")
#usedalready!=1
#y!=inity!
#if(inity!~=0)
#text(initx!,inity!,"<text$>")
#usedalready!=1
#y!=inity!
#method dconend()
#clear()
#usedalready!=0
#method dconinit(r!,g!,b!,initx!,inity!)
#colorRGB(r!,g!,b!)
#method dconx(dconx!)
#initx!=dconx!
#method dcony(dcony!)
#y!=dcony!
#method dconcolor(r!,g!,b!)
#colorrgb(r!,g!,b!)
*possible usage:
#dconend()
#dconinit(0,0,255,1,10)
#dcon("test")
#dconcolor(255,0,0)
#dcon("test")
#wait
#dconend()
#dconx(5)
#dcon("test")
#dcony(2)
#dcon("text")
#wait
#dconend()
