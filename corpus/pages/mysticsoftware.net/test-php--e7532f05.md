---
kind: page
id: "mysticsoftware.net/mysticsoftware.net/test.php?file=files/spydermenu.prg&mode=6"
site: "mysticsoftware.net"
title: "www.mysticsoftware.net"
original_url: "http://www.mysticsoftware.net/test.php?mode=6&file=files/spydermenu.prg"
written: null
date_confidence: "unknown"
updated: null
captured: ["20040910092848"]
author: null
repliers: []
authors: []
comments_present: 0
converter_version: "2"
source_captures:
  - {path: "wayback/mysticsoftware.net/test.php__mode_6_file_files_2Fspydermenu.prg", captured: "20040910092848", sha256: "7cb885f45fc8e836a79497c6210b93d0f0ef9ff4b4392374793e1d7ddbd91cc8", wayback_url: "https://web.archive.org/web/20040910092848/http://www.mysticsoftware.net/test.php?mode=6&file=files%2Fspydermenu.prg"}
---

# www.mysticsoftware.net

*********************************
******www.mysticsoftware.net*****
*********************************
**#FadeRect designed by Triuken**
*********************************
****The above portion of this****
**program must remain intact or**
****you will be violating the****
*********************************
*********!INSTRUCTIONS!**********
**PLEASE READ BEFORE CONTINUING**
*********************************
*To get the menu to work correctly in your game
*all that is required is that you use an image
*editor to make the background image, and buttons
*for your menu, and save them into your games
*BITMAP directory. Then type the filenames of each
*image in the appropriate section below.
*********************************
***********Profiles**************
*********************************
*For profiles to show up in the menu, they must
*be named in a certain format. The format is
*the characters name, followed by the extension
*stored in the variable JPG$, which is defaulted
*to ".jpg". An example of a character\'s profile
*image who is named George, would be George.jpg
*********************************
******Setting up your menu*******
*********************************
*After setting up your images, you can
*set your menu to work in your game by
*going into the Main File Editor, clicking
*on RPGCode, then on the Run Time Program
*box, and selecting this program. Then
*set your Run-Time activation key
*which is at the bottom of the same
*section in the Main File Editor.
*Dont forget to save your main file
*or the changes will not take effect.
*********************************
*********************************
*********************************
*If you have any other questions, please
*go to www.mysticsoftware.net
*********************************
#CustomMenu()
#Method CustomMenu()
**********************************
******Custom Menu Prefrences******
**********************************
*Make sure button sizes are only 30 pixels in height. They can be of any width however.
**********************************
#font$="archetect.fnt"
#font_size!=8
*Below is the value for each font color value "RGB"
#red!=255
#green!=66
#blue!=66
#button_width!=128
********************************************************************
*FOR THE BELOW VARIABLES, DO NOT REMOVE THE "", THEY ARE NECCESSARY*
********************************************************************
#main_image$="TYPE BACKGROUND IMAGE FILENAME HERE"
#button01$="TYPE ITEMS IMAGE FILENAME HERE"
#button02$="TYPE EQUIP IMAGE FILENAME HERE"
#button03$="TYPE DETAILS IMAGE FILENAME HERE"
#button04$="TYPE ABILITIES IMAGE FILENAME HERE"
#button05$="TYPE SAVE IMAGE FILENAME HERE"
#button06$="TYPE LOAD IMAGE FILENAME HERE"
#button07$="EXTRA IMAGE SLOT"
#button07switch!=0 *Type 1 to turn button 7 on
#button08$="EXTRA IMAGE SLOT"
#button08switch!=0 *Type 1 to turn button 8 on
#button09$="TYPE RESUME IMAGE FILENAME HERE"
#button10$="TYPE QUIT IMAGE FILENAME HERE"
#button11$="EXTRA IMAGE SLOT"
#button11switch!=0 *Type 1 to turn button 11 on
*The variable below deals with how far from the edge the character stats are
#stats_x_position!=12
*The variable below deals with how far from the edge the profile pictures are
#profile_x_position!=18.5
*The variable below deals with what format your profile images are saved in
#profile_image_format$=".jpg"
*The variables below deal with features you may want in your menu. The first one is
*game_time!, which shows the current hours and minutes the player has been playing the
*game. The second variable is show_gold!, which shows how much gold the player currently
*has. The third is show_location!, which shows the name of the 1st layer on the board.
*To turn any of these features off, just change the value from 1 to 0. To turn back on,
*change the value back to 1
#game_time!=1
#show_gold!=1
#show_location!=1
**********************************
**********************************
*NOTHING BELOW THESE LINES NEEDS**
*TO BE MODIFIED FOR THE MENU TO***
*OPERATE CORRECTLY. MODIFYING THE*
*LINES OF CODE BELOW CAN CAUSE****
*THE MENU TO STOP FUNCTIONING*****
*CORRECTLY.***********************
**********************************
**********************************
#Font(font$)
#BorderColor(0,0,0)
#faderect!=2
#BITMAP(main_image$)*displays background pic
*These variables are preset for all the buttons and text
#width!=button_width!
#topx!=608-width!
#If(width!~=128){#topx!=608-width!}
#height!=32
#Showchar()
#SetButton(button01$,1,topx!,10,width!,height!)
#SetButton(button02$,2,topx!,45,width!,height!)
#SetButton(button03$,3,topx!,80,width!,height!)
#SetButton(button04$,4,topx!,115,width!,height!)
#SetButton(button05$,5,topx!,150,width!,height!)
#SetButton(button06$,6,topx!,185,width!,height!)
#If(button07switch!=1){#SetButton(button07$,7,topx!,220,width!,height!)}
#If(button08switch!=1){#SetButton(button08$,8,topx!,255,width!,height!)}
#SetButton(button09$,9,topx!,350,width!,height!)
#SetButton(button10$,10,topx!,385,width!,height!)
#If(button11switch!=1){#SetButton(button11$,11,topx!,315,width!,height!)}
#done!=0}
#While(done!==0)
#MouseClick(x!,y!)*Checks to see if mouse was clicked
#CheckButton(x!,y!,num!)*Checks to see if the click was on a button and which one
#IF(num!<1){}
#IF(num!>11){}
#If (num!==1)
#newbutton$="gitems.gif"
#oldbutton$=button01$
#topy!=5
#FADINGRECT()
#InternalMenu(1)
#If (num!==2)
#newbutton$="gequip.gif"
#oldbutton$=button02$
#topy!=35
#FADINGRECT()
#InternalMenu(2)
#If (num!==3)
#newbutton$="gdetails.gif"
#oldbutton$=button03$
#topy!=65
#FADINGRECT()
#InternalMenu(3)
#If (num!==4)
#newbutton$="gabilities.gif"
#oldbutton$=button04$
#topy!=95
#FADINGRECT()
#InternalMenu(4)
#If (num!==5)
#newbutton$="gsave.gif"
#oldbutton$=button05$
#topy!=125
#FADINGRECT()
#DirSav(saveto$)
#If (saveto$~="")
#Save(saveto$)
#If (num!==6)
#newbutton$="gload.gif"
#oldbutton$=button06$
#topy!=155
#FADINGRECT()
#DirSav(Filename$)
#If (Filename$~="CANCEL")
#Load(Filename$)
#ForceRedraw()
#If (num!==7)
#newbutton$="gmusic.gif"
#oldbutton$=button07$
#topy!=185
#FADINGRECT()
********************************************
*****This button area can be modified*******
********************************************
#If (num!==8)
#newbutton$="gcustom.gif"
#oldbutton$=button08$
#topy!=215
#FADINGRECT()
********************************************
*****This button area can be modified*******
********************************************
#If (num!==9)
#newbutton$="gresume.gif"
#oldbutton$=button09$
#topy!=255
#FADINGRECT()
#ColorRGB(oldred!,oldgreen!,oldblue!)
#ClearButtons()
#done!=1
#If (num!==10)
#newbutton$="gquit.gif"
#oldbutton$=button10$
#topy!=285
#FADINGRECT()
#ClearButtons()
#Dos()
#done!=1
#If (num!==11)
#newbutton$="gnew.gif"
#oldbutton$=button11$
#topy!=315
#FADINGRECT()
********************************************
*****This button area can be modified*******
********************************************
*Method FadingRect was created by Triuken and modified by Spyder
#METHOD FADINGRECT()
#IF(faderect!=0)
#Setbutton(newbutton$,num!,topx!,topy!,width!,height!)
*#Delay(.2)
#Setbutton(oldbutton$,num!,topx!,topy!,width!,height!)
#IF(faderect!=1)
#rd!=255
#bl!=0
#gr!=123
:UP
#COLORRGB(rd!,gr!,bl!)
#y!=topy!-1
#x2!=topx!+width!
#y2!=topy!+height!
#DrawRect(topx!,y!,x2!,y2!)
#bl!=bl!+20
#rd!=rd!-15
#IF (rd!>=21)
#Fbranch(:UP)
#IF (rd!<=20)
#COLORRGB(0,0,0)
#DrawRect(topx!,y!,x2!,y2!)
#If(faderect!=2)
#SetImageAdditive(oldbutton$,topx!,topy!,width!,height!,50)
#SetImage(oldbutton$,topx!,topy!,width!,height!)
#Method Showchar()*gets stat variables for all players in party and profiles
#GetColor(oldred!,oldgreen!,oldblue!)
#ColorRGB(red!,green!,blue!)
#charx!=stats_x_position!
#FontSize(font_size!)
#JPG$=profile_image_format$
#buttonx!=profile_x_position!
#If(game_time!=1)
#GameTime()
#Text(46,42.8,"Time:<hour!>:<min!>")
#If(show_gold!=1)
#GetGP(doppel!)
#Text(32,42.8,"Gold:<doppel!>")
#If(show_location!=1)
#Text(32,41.5,"Location:<BoardTitle[1]$>")
#If (playerHandle[0]$ ~= "")
#playerpic0$=playerHandle[0]$+JPG$
#SetButton(playerpic0$,16,buttonx!,10.7,60,60)
#GetLevel(playerHandle[0]$,lev0!)
#GetMaxHP(playerHandle[0]$,mhp0!)
#GetHP(playerHandle[0]$,hp0!)
#GetMaxSMP(playerHandle[0]$,msp0!)
#GetSMP(playerHandle[0]$,sp0!)
#GetFP(playerHandle[0]$,fp0!)
#GetDP(playerHandle[0]$,dp0!)
#Text(charx!,3.5,"Name: <playerHandle[0]$>")
#Text(charx!,4.5,"Level: <lev0!>")
#Text(charx!,5.5,"HP:<hp0!>/<mhp0!>")
#Text(charx!,6.5,"SP:<sp0!>/<msp0!>")
#Text(charx!,7.5,"FP:<fp0!> DP:<dp0!>")
#If (playerHandle[1]$ ~= "")
#playerpic1$=playerHandle[1]$+JPG$
#SetButton(playerpic1$,17,buttonx!,78.7,60,60)
#GetLevel(playerHandle[1]$,lev1!)
#GetMaxHP(playerHandle[1]$,mhp1!)
#GetHP(playerHandle[1]$,hp1!)
#GetMaxSMP(playerHandle[1]$,msp1!)
#GetSMP(playerHandle[1]$,sp1!)
#GetFP(playerHandle[1]$,fp1!)
#GetDP(playerHandle[1]$,dp1!)
#Text(charx!,12,"Name: <playerHandle[1]$>")
#Text(charx!,13,"Level: <lev1!>")
#Text(charx!,14,"HP:<hp1!>/<mhp1!>")
#Text(charx!,15,"SP:<sp1!>/<msp1!>")
#Text(charx!,16,"FP:<fp1!> DP:<dp1!>")
#If (playerHandle[2]$ ~= "")
#playerpic2$=playerHandle[2]$+JPG$
#SetButton(playerpic2$,18,buttonx!,146.7,60,60)
#GetLevel(playerHandle[2]$,lev2!)
#GetMaxHP(playerHandle[2]$,mhp2!)
#GetHP(playerHandle[2]$,hp2!)
#GetMaxSMP(playerHandle[2]$,msp2!)
#GetSMP(playerHandle[2]$,sp2!)
#GetFP(playerHandle[2]$,fp2!)
#GetDP(playerHandle[2]$,dp2!)
#Text(charx!,20.5,"Name: <playerHandle[2]$>")
#Text(charx!,21.5,"Level: <lev2!>")
#Text(charx!,22.5,"HP:<hp2!>/<mhp2!>")
#Text(charx!,23.5,"SP:<sp2!>/<msp2!>")
#Text(charx!,24.5,"FP:<fp2!> DP:<dp2!>")
#If (playerHandle[3]$ ~= "")
#playerpic3$=playerHandle[3]$+JPG$
#SetButton(playerpic3$,19,buttonx!,214,60,60)
#GetLevel(playerHandle[3]$,lev3!)
#GetMaxHP(playerHandle[3]$,mhp3!)
#GetHP(playerHandle[3]$,hp3!)
#GetMaxSMP(playerHandle[3]$,msp3!)
#GetSMP(playerHandle[3]$,sp3!)
#GetFP(playerHandle[3]$,fp3!)
#GetDP(playerHandle[3]$,dp3!)
#Text(charx!,29,"Name: <playerHandle[3]$>")
#Text(charx!,30,"Level: <lev3!>")
#Text(charx!,31,"HP:<hp3!>/<mhp3!>")
#Text(charx!,32,"SP:<sp3!>/<msp3!>")
#Text(charx!,33,"FP:<fp3!> DP:<dp3!>")
#If (playerHandle[4]$ ~= "")
#playerpic4$=playerHandle[4]$+JPG$
#SetButton(playerpic4$,20,buttonx!,282.7,60,60)
#GetLevel(playerHandle[4]$,lev4!)
#GetMaxHP(playerHandle[4]$,mhp4!)
#GetHP(playerHandle[4]$,hp4!)
#GetMaxSMP(playerHandle[4]$,msp4!)
#GetSMP(playerHandle[4]$,sp4!)
#GetFP(playerHandle[4]$,fp4!)
#GetDP(playerHandle[4]$,dp4!)
#Text(charx!,37.5,"Name: <playerHandle[4]$>")
#Text(charx!,38.5,"Level: <lev4!>")
#Text(charx!,39.5,"HP:<hp4!>/<mhp0!>")
#Text(charx!,40.50,"SP:<sp4!>/<msp4!>")
#Text(charx!,41.5,"FP:<fp4!> DP:<dp4!>")
#FontSize(10)
#Method GameTime()
#ttime!=GameTime!
#CastInt(ttime!,ttime2!)
#hour2!=ttime2!/3600
#min2!=ttime2!/60
#day2!=ttime2!/86400
#CastInt(hour2!,hour!)
#CastInt(min2!,min!)
#CastInt(day2!,day!)
:time
*#IF(hour!>23)
*{
*#hour!=hour!-24
*#Fbranch(:time)
*}
#If(min!>59)
#min!=min!-60
#Fbranch(:time)
