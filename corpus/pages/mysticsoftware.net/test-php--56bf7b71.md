---
kind: page
id: "mysticsoftware.net/mysticsoftware.net/test.php?file=files/dosmenu.prg&mode=6"
site: "mysticsoftware.net"
title: "PLAYERS"
original_url: "http://www.mysticsoftware.net/test.php?mode=6&file=files/dosmenu.prg"
written: null
date_confidence: "unknown"
updated: null
captured: ["20040910092904"]
author: null
repliers: []
authors: []
comments_present: 0
converter_version: "2"
source_captures:
  - {path: "wayback/mysticsoftware.net/test.php__mode_6_file_files_2Fdosmenu.prg", captured: "20040910092904", sha256: "9029c3e2303fa0904c2f2e575ef75b57a3d6d15be0d88ff6a2a95a1376b10c12", wayback_url: "https://web.archive.org/web/20040910092904/http://www.mysticsoftware.net/test.php?mode=6&file=files%2Fdosmenu.prg"}
---

# PLAYERS

*dos menu v1.0 by matt72186
*Methods--
*#DosMenu(maxlines!) starts the dos menu
* be sure to set the max lines so that
* the screen refreshes properly
*#Output(text$) used in methods to
* print lines of text to the dos screen
*write commands here, and when typed they
*will run a method with a name identical
*to the command, so if you make a command
*"BOB" then when BOB is typed it will run
*the method #BOB() also be sure to make
*the command in uppercase
*The player files use the variables
*playerHandle[1]$ to playerHandle[4]$ to
*see if a player is active, be sure that
*these have value otherwise the abilities
*items and details methods of the menu
*will not work, also be sure to use the
*default variables for the player stats
*and make the player handle the players
****************PLAYERS*****************
#players!=0
#addHero("start.tem","FRAP")
*in your other programs when you add
*characters use
*#matt72186sdosmenu.addHero("frap.tem","Frap")
****************************************
*I included a few default commands, to use
*the custom item system you\'ll need to list
*all of the items the player can have in
*this array...
***************ITEM ARRAY****************
#items!=0
#addItem("shield1.itm")
#addItem("shield2.itm")
#addItem("sword1.itm")
*Instead of #giveItem use the method
*#matt72186sdosmenu.addItem("item.itm")
*instead
*****************************************
****************COMMANDS*****************
#commands!=0
#addCommand("HELP")
#addCommand("ABILITIES")
#addCommand("ITEMS")
#addCommand("DETAILS")
#addCommand("SAVEGAME")
#addCommand("LOADGAME")
#addCommand("QUIT")
#addCommand("EXIT")
#DosMenu(44)
#Method help()
#Output("ABILITIES - CHECK A PLAYERS ABILITIES")
#Output("ITEMS - USE AN ITEM")
#Output("DETAILS - CHECK PLAYERS STATUS")
#Output("SAVEGAME - SAVE YOUR GAME TO A SLOT")
#Output("LOADGAME - LOAD YOUR GAME FROM A SLOT")
#Output("QUIT - EXIT THE WHOLE GAME")
#Output("EXIT - RETURN TO THE GAME")
#Output("")
#Output("HELP - SEE A LIST OF COMMANDS")
#Method abilities()
#for(player!=1;player!<=1;player!=player!+1)
#Output("<player!>) <playerHandle[player!]$>")
#Output("WHICH PLAYER")
**************NOT YET DONE***************
#Method items(){
#for(item!=1;item!<=items!;item!=item!+1)
#item$=item[item!]$
#LitLen(item$,title!)
#title!=title!-4
#title$=""
#for(character!=1;character!<=title!;character!=character!+1)
#CharAt(item$,character!,letter$)
#title$=title$+letter$
#Output("<item!>) <title$>")
#Method details()
#for(player!=1;player!<=1;player!=player!+1)
#Output("<player!>) <playerHandle[player!]$>")
#Output("WHICH PLAYER?")
#wait(a$)
#CastNum(a$,a!)
#if(a!>0)
#if(a!<=players!)
#player$=playerHandle[a!]$
#comm$="#player[experience]!="+player$+"[experience]!"
#RPGCode(comm$)
#comm$="#player[health]!="+player$+"[health]!"
#RPGCode(comm$)
#comm$="#player[maxhealth]!="+player$+"[maxhealth]!"
#RPGCode(comm$)
#comm$="#player[defence]!="+player$+"[defence]!"
#RPGCode(comm$)
#comm$="#player[fight]!="+player$+"[fight]!"
#RPGCode(comm$)
#comm$="#player[smpower]!="+player$+"[smpower]!"
#RPGCode(comm$)
#comm$="#player[maxsm]!="+player$+"[maxsm]!"
#RPGCode(comm$)
#comm$="#player[level]!="+player$+"[level]!"
#RPGCode(comm$)
#Output("Name:<player$>")
#Output("Level:<player[level]!>")
#Output("Experience:<player[experience]!>")
#Output("Health:<player[health]!>/<player[maxhealth]!>")
#Output("SM Power:<player[smpower]!>/<player[maxsm]!>")
#Output("Attack:<player[fight]!>")
#Output("Defence:<player[defence]!>")
#Method savegame(){
#Output("ENTER A SAVE SLOT")
#Output("(1-10)")
#wait(a$)
#CastNum(a$,a!)
#if(a!>0)
#if(a!<11)
#a$="saveslot"+a$+".sav"
#Save(a$)
#Output("GAME SAVED UNDER SLOT <a!>")
#kill(a!)
#Method loadgame(){
#Output("LOAD WHICH SAVE SLOT")
#Output("(1-10)")
#wait(a$)
#CastNum(a$,a!)
#if(a!>0)
#if(a!<11)
#a$="saveslot"+a$+".sav"
#Load(a$)
#kill(a!)
#Method quit(){
#Output("ARE YOU SURE YOU WANT TO QUIT?")
#wait(a$)
#if(a$=="Y")
#dos()
#if(a$~="N")
#Output("ERROR ANSWER MUST BE Y/N")
*****************************************
#Method DosMenu(maxlines!)
*Init settings
#comm[0]$="EXIT"
#Font("base.fnt")
#ColorRGB(0,0,0)
#Fade(1)
#ColorRGB(255,255,255)
#letter!=4
#line!=1
#command$=""
#Output("TYPE HELP FOR A LIST OF COMMANDS")
#Text(1,line!,"C:>")
*Dos loop
#inmenu!=1
#while(inmenu!==1)
#ColorRGB(255,255,255)
#wait(a$)
#if(a$=="LEFT")
#if(letter!>=5)
#lastletter$=letter[letter!]$
#letter!=letter!-1
#ColorRGB(0,0,0)
#Text(letter!,line!,lastletter$)
#command$=letter[4]$
#for(i!=5;i!<=letter!;i!=i!+1)
#command$=command$+letter[i!]$
#if(a$~="LEFT")
#if(a$~="RIGHT")
#if(a$~="UP")
#if(a$~="DOWN")
#if(a$~="ENTER")
#Text(letter!,line!,a$)
#command$=command$+a$
#letter!=letter!+1
#letter[letter!]$=a$
#if(a$=="ENTER")
#line!=line!+1
#letter!=4
#CheckCommand()
#command$=""
#Text(1,line!,"C:>")
#if(line!>maxlines!)
#fade(1)
#line!=1
#Text(1,line!,"C:>")
#Method CheckCommand()
#command!=0
#for(i!=0;i!<=commands!;i!=i!+1)
#comm$=comm[i!]$
#if(command$==comm$)
#i!=commands!+1
#comm$="#"+comm$+"()"
#RPGCode(comm$)
#Method Output(text$)
#Text(4,line!,text$)
#line!=line!+1
#if(line!>maxlines!)
#fade(1)
#line!=1
#Method exit(){
#inmenu!=0
#Method addCommand(comm$)
#commands!=commands!+1
#comm[commands!]$=comm$
#Method addItem(item$)
#items!=items!+1
#Item[items!]$=item$
#GiveItem(item$)
#method litlen(text$,dest!)
#i!=2
#CharAt(text$,1,lit$)
#while(lit$~="")
#CharAt(text$,i!,lit$)
#i!=i!+1
#i!=i!-2
#dest!=i!
#ReturnMethod(dest!)
#Method addHero(file$,handle$)
#players!=players!+1
#playerHandle[players!]$=handle$
#AddPlayer(file$)
