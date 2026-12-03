---
kind: page
id: "mysticsoftware.net/mysticsoftware.net/test.php?file=files/dtsmethods.prg&mode=6"
site: "mysticsoftware.net"
title: "Puts a pause message on the screen, and waits for the user to press ENTER."
original_url: "http://www.mysticsoftware.net/test.php?mode=6&file=files/dtsmethods.prg"
written: null
date_confidence: "unknown"
updated: null
captured: ["20040818023619"]
author: null
repliers: []
authors: []
comments_present: 0
converter_version: "2"
source_captures:
  - {path: "wayback/mysticsoftware.net/test.php__mode_6_file_files_2Fdtsmethods.prg", captured: "20040818023619", sha256: "9543a89274c3c10b4bd14c279bead5f9880d38e08edfd14c45fe123dabd0a57a", wayback_url: "https://web.archive.org/web/20040818023619/http://www.mysticsoftware.net/test.php?mode=6&file=files%2Fdtsmethods.prg"}
---

# Puts a pause message on the screen, and waits for the user to press ENTER.

#Method Pause()
#getcolor(pausered!,pausegreen!,pauseblue!)
#redshade(21,13,"Paused")
#redshade(15,15,"Press ENTER to unpause")
#pause_done!=0
#While(pause_done!==0)
#wait(pause_wait$)
#if(pause_wait$=="ENTER")
#pause_done!=1
#Kill(pause_done!)
#Kill(pause_wait$)
#colorrgb(pausered!,pausegreen!,pauseblue!)
*Lets you control an item instead of a character.
#Method controlitem(beitem$,translength!)
#currentl!=playerLayer[0]!
#currentx!=playerX[0]!
#currenty!=playerY[0]!
#createitem(beitem$,pos!)
#eraseplayer("You")
#PutItem(pos!,currentx!,currenty!,currentl!)
#run("become2.PRG")
#Method randomlit(dest$, random1$, random2$, random3$, random4$, random5$)
* You can change the amount of available variables by
* adding a new variable (in this case, random6$)and changing
* the random command (#random(6,dest!)).
#random(5,dest!)
#castlit(dest!,rand$)
#comm$="#dest$=random"+rand$+"$"
#RpgCode(comm$)
#returnmethod(dest$)
*Draws yes and no buttons, and waits for the user to click one.
#Method Yesno(yesno!)
#setbutton("yes.bmp",0,328,320,64,32)
#setbutton("no.bmp",1,390,320,64,32)
#yesnodone!=0
#while(yesnodone!==0)
#mouseclick(x!,y!)
#checkbutton(x!,y!,num!)
#if(num!==0)
#yesno!=1
#returnmethod(yesno!)
#yesnodone!=1
#if(num!==1)
#yesno!=0
#returnmethod(yesno!)
#yesnodone!=1
#clearbuttons()
#return
*My gameover method. You probably wont use it; my game has been
*customized to use it.
#method myover()
#midiplay(dm[1].mid)
#getcolor(overred!,overgreen!,overblue!)
#fontsize(16)
#rgbr!=0
#fade(3)
#for(a!=0;a!<255;a!=a!+10)
#rgbr!=rgbr!+10
#colorrgb(rgbr!,0,0)
#Text(13,3,"GAME OVER")
#delay(.005)
#for(a!=0;a!<255;a!=a!+10)
#rgbr!=rgbr!-10
#colorrgb(rgbr!,0,0)
#Text(13,3,"GAME OVER")
#delay(.005)
#for(a!=0;a!<255;a!=a!+10)
#rgbr!=rgbr!+10
#colorrgb(rgbr!,0,0)
#Text(13,3,"GAME OVER")
#delay(.005)
#for(a!=0;a!<255;a!=a!+10)
#rgbr!=rgbr!-10
#colorrgb(rgbr!,0,0)
#Text(13,3,"GAME OVER")
#delay(.005)
#for(a!=0;a!<255;a!=a!+10)
#rgbr!=rgbr!+10
#colorrgb(rgbr!,0,0)
#Text(13,3,"GAME OVER")
#delay(.005)
#for(a!=0;a!<255;a!=a!+10)
#rgbr!=rgbr!-10
#colorrgb(rgbr!,0,0)
#Text(13,3,"GAME OVER")
#delay(.005)
#send("blackness.brd",10,1)
#eraseplayer("You")
#posture(5,"You")
#CreateItem("fallfrap.itm",0)
#delay(1)
#itemwalkspeed(slow)
#PutItem(0,10,2,1)
#PushItem(0,"s")
#PushItem(0,"s")
#PushItem(0,"s")
#PushItem(0,"s")
#PushItem(0,"s")
#PushItem(0,"s")
#PushItem(0,"s")
#PushItem(0,"s")
#PushItem(0,"s")
#eraseitem(0)
#delay(2)
#send("start2.brd",1,1)
#scan(1,19,2)
#eraseplayer(charname$)
#putplayer(playerhandle[0]$,19,2)
#mem(19,2,1)
#stance(37)
*#wait(a$)
#HP("Target", 3)
#HP("<playerhandle[1]$>",0)
#HP("<playerhandle[2]$>",0)
#HP("<playerhandle[3]$>",0)
#HP("<playerhandle[4]$>",0)
#colorrgb(overred!,overgreen!,overblue!)
#filewrite("prg","gameover.txt","")
#fontsize(12)
#save("C:\Program Files\RPGToolkit\Saved\gameover~.saf")
*Types text on the screen, playing click.wav every letter.
#method slowtype(x!,y!,speed!,slowtext$)
#space$=" "
#xchange!=x!
#clearbuffer()
#charslow!=1
#done!=0
#while(done!==0)
#charat(slowtext$,charslow!,textslow$)
#charslow!=charslow!+1
#if(textslow$=="")
#done!=1
#if(textslow$~="")
#if(skip$=="")
#Get(skip$)
#text(xchange!,y!,textslow$)
#if(skip$=="")
#if(textslow$~=space$)
#wav(click.wav)
#delay(speed!)
#xchange!=xchange!+1
**makes a random number between lowrand! and highrand! and puts it in destirand$.
#method randomrange(lowrand!,highrand!,destirand!)
#if(lowrand!>highrand!)
#randtemp1!=lowrand!
#lowrand!=highrand!
#highrand!=randtemp1!
#kill(randtemp1!)
#diffrand!=highrand!-lowrand!
#random(diffrand!,destrand!)
#rangecal!=lowrand!+destrand!
#destirand!=rangecal!
#returnmethod(destirand!)
#kill(lowrand!)
#kill(highrand!)
#kill(diffrand!)
#kill(destrand!)
#kill(rangecal!)
*Despite its name, it doesnt make text glow. Rather, it outlines
*text. colorout! is the color on the outside, colorin! is inside.
#method glowtext(colorout!,colorin!,glowx!,glowy!,glowtext$)
#getcolor(glowred!,glowgreen!,glowblue!)
#color(colorout!)
#outglowx!=glowx!-.1
#outglowy!=glowy!+.1
#text(outglowx!,outglowy!,glowtext$)
#outglowx!=glowx!+.1
#outglowy!=glowy!-.1
#text(outglowx!,outglowy!,glowtext$)
#outglowx!=glowx!+.1
#outglowy!=glowy!+.1
#text(outglowx!,outglowy!,glowtext$)
#outglowx!=glowx!-.1
#outglowy!=glowy!-.1
#text(outglowx!,outglowy!,glowtext$)
#outglowx!=glowx!-.1
#text(outglowx!,glowy!,glowtext$)
#outglowx!=glowx!+.1
#text(outglowx!,glowy!,glowtext$)
#outglowy!=glowy!-.1
#text(glowx!,outglowy!,glowtext$)
#outglowy!=glowy!+.1
#text(glowx!,outglowy!,glowtext$)
#color(colorin!)
#text(glowx!,glowy!,glowtext$)
#kill(glowy!)
#kill(glowx!)
#kill(glowtext$)
#kill(outglowy!)
#kill(outglowx!)
#kill(colorout!)
#kill(colorin!)
#colorrgb(glowred!,glowgreen!,glowblue!)
*Creates text in shaded red. Try it out-its pretty cool.
#method redshade(redsx!,redsy!,redstxt$)
#getcolor(shadered!,shadegreen!,shadeblue!)
#if(redsr!==0)
#redsr!==150
#reds!=0
#while(reds!==0)
#if(colordown!==1)
#redsr!=redsr!-25
#if(colordown!==0)
#redsr!=redsr!+25
#if(redsr!>254)
#colordown!=1
#if(redsr!<150)
#colordown!=0
#colorrgb(redsr!,0,0)
#redschar!=redschar!+1
#charat(redstxt$,redschar!,textletter$)
#text(redsx!,redsy!,textletter$)
#redsx!=redsx!+1
#if(textletter$=="")
#reds!=1
#kill(redsx!)
#kill(redsy!)
#kill(redsbow!)
#kill(textletter$)
#kill(redstxt$)
#kill(redschar!)
#colorrgb(shadered!,shadegreen!,shadeblue!)
*Sees if there is a string within a larger string.
#method findstring(smallstring$,largestring$,deststring$)
#charcount(smallstring$,count!)
#check!=1
#charat(smallstring$,check!,findtemp$)
#stringcheck$=l
#while(stringcheck$~="")
#findcount!=findcount!+1
#charat(largestring$,findcount!,stringcheck$)
#if(stringcheck$~=findtemp$)
#check!=1
#charat(smallstring$,check!,findtemp$)
#kill(checking$)
#if(stringcheck$==findtemp$)
#check!=check!+1
#checking$=checking$+stringcheck$
#charat(smallstring$,check!,findtemp$)
#if(smallstring$==checking$)
#deststring$=yes
#returnmethod(deststring$)
#kill(smallstring$)
#kill(check!)
#kill(findtemp$)
#kill(findcount!)
#kill(stringcheck$)
#kill(largestring$)
#kill(count!)
#kill(checking$)
#end()
#if(deststring$~="yes")
#kill(deststring$)
#kill(smallstring$)
#kill(check!)
#kill(findtemp$)
#kill(findcount!)
#kill(stringcheck$)
#kill(largestring$)
#kill(count!)
#kill(checking$)
#deststring$=no
#returnmethod(deststring$)
*Counts how long a string is.
#method charcount(count$,countdest!)
#charat(count$,1,countcheck$)
#while(countcheck$~="")
#charcount!=charcount!+1
#charat(count$,charcount!,countcheck$)
#countdest!=charcount!-1
#returnmethod(countdest!)
#kill(countcheck$)
#kill(charcount!)
*Toggles toggle! between 1 and 0.
#method toggle(toggle!)
#if(toggle!==1)
#toggle!=0
#branch(:end)
#if(toggle!==0)
#toggle!=1
:end
#returnmethod(toggle!)
*Draws a bar as if it were a rectangle; from x1!,y1! to x2!,y2!.
*The bar is based lowbar! compared to highbar!. ie: 100 for
*lowbar! and 125 for highbar! creates a bar based on the percentage
*(80%, or 4/5). DB$ is a literal variable for the direction the
*bar is draw in. Acceptable parameters are right, up, down, and left.
#method drawbar(lowbar!,highbar!,x1!,y1!,x2!,y2!,DB$)
#if(DB$~="down")
#if(DB$~="up")
#if(DB$=="left")
#temp!=x1!
#x1!=x2!
#x2!=temp!
#dif!=x2!-x1!
#draw!=lowbar!/highbar!
#draw!=draw!*dif!
#draw!=draw!+x1!
#fillrect(x1!,y1!,draw!,y2!)
#if(DB$~="left")
#if(DB$~="right")
#if(DB$=="up")
#temp!=y1!
#y1!=y2!
#y2!=temp!
#dif!=y2!-y1!
#draw!=lowbar!/highbar!
#draw!=draw!*dif!
#draw!=draw!+y1!
#fillrect(x1!,y1!,x2!,draw!)
*I use this command for battling bosses. It puts 1 in bossbatt!, and
*you can use this variable to check if you are battling a boss or not.
*For example, lets say you had a paralyze spell that you dont want to
*work on bosses. Well, you could have the special move check if this
*variable is 1 or not. If 1, you could make it say you cant use it there,
*or something of the sort.
*NOTE: in the rewards section of the boss, be sure to make a program that
*sets this variable back to 0 so the game doesnt think that you are still
*battling a boss after he is dead.
#method bossbattle(bossname$,back$)
#slowzoom(25,100)
#fade(4)
#bossbatt!=1
#fightenemy(bossname$,back$)
#method time(hr!,min!,sec!)
#sec!=gametime!
#min!=sec!/60
#hr!=min!/60
#while(sec!>=60)
#sec!=sec!-60
#while(min!>=60)
#min!=min!-60
#castint(hr!,hr!)
#castint(min!,min!)
#castint(sec!,sec!)
#returnmethod(sec!)
#returnmethod(min!)
#returnmethod(hr!)
*Creates text in shaded green. Try it out-its pretty cool.
#method greenshade(greensx!,greensy!,greenstxt$)
#getcolor(shadered!,shadegreen!,shadeblue!)
#if(greensr!==0)
#greensr!==150
#greens!=0
#while(greens!==0)
#if(colordown!==1)
#greensr!=greensr!-25
#if(colordown!==0)
#greensr!=greensr!+25
#if(greensr!>254)
#colordown!=1
#if(greensr!<150)
#colordown!=0
#colorrgb(0, greensr!,0)
#greenschar!=greenschar!+1
#charat(greenstxt$,greenschar!,textletter$)
#text(greensx!,greensy!,textletter$)
#greensx!=greensx!+1
#if(textletter$=="")
#greens!=1
#kill(greensx!)
#kill(greensy!)
#kill(greensbow!)
#kill(textletter$)
#kill(greenstxt$)
#kill(greenschar!)
#colorrgb(shadered!,shadegreen!,shadeblue!)
*Creates text in shaded blue. Try it out-its pretty cool.
#method blueshade(bluesx!,bluesy!,bluestxt$)
#getcolor(shadered!,shadegreen!,shadeblue!)
#if(bluesr!==0)
#bluesr!==150
#blues!=0
#while(blues!==0)
#if(colordown!==1)
#bluesr!=bluesr!-25
#if(colordown!==0)
#bluesr!=bluesr!+25
#if(bluesr!>254)
#colordown!=1
#if(bluesr!<150)
#colordown!=0
#colorrgb(0,0,bluesr!)
#blueschar!=blueschar!+1
#charat(bluestxt$,blueschar!,textletter$)
#text(bluesx!,bluesy!,textletter$)
#bluesx!=bluesx!+1
#if(textletter$=="")
#blues!=1
#kill(bluesx!)
#kill(bluesy!)
#kill(bluesbow!)
#kill(textletter$)
#kill(bluestxt$)
#kill(blueschar!)
#colorrgb(shadered!,shadegreen!,shadeblue!)
*Zooms in at a speed, rather than all at once.
#method slowzoom(speed!,zoomto!)
#currentzoom!=0
#while(currentzoom!<zoomto!)
#currentzoom!=currentzoom!+speed!
#zoom(speed!)
*Randomizes dest! as 1 or 0, based on a percent. For example,
*a percent of 100 will make dest! always 1. Zero would make it always
*0. Fifty would make dest! be 1 1/2 the time.
#method %chance(percent!,dest!)
#chance!=100-percent!
#random(100,dest!)
#if(dest!>chance!)
#dest!=1
#returnmethod(dest!)
*The following two methods both work for #virtcheck, but
*#virtclear doesn\'t erase images from the screen.
*This allows you to create a button out of the background,
*without having a seperate image file. I used a literal
*instead of a number so you can have buttons named "Items",
*and not get confused with all of the numbers. It also
*allows you to use more than 99 buttons, which is the tk
*default. Just be sure not to modify the variable "buttonlist!",
*as it contains the key to all of your buttons.
#method virtbutton(name$,x!,y!,butwidth!,butheight!)
#imx!=x!+butwidth!
#imy!=y!+butheight!
#buttonlist!=buttonlist!+1
#mybutx[buttonlist!]!=x!
#mybuty[buttonlist!]!=y!
#mybutx2[buttonlist!]!=imx!
#mybuty2[buttonlist!]!=imy!
#mybut[buttonlist!]$=name$
*See above
#method probutton(image$,name$,x!,y!,butwidth!,butheight!)
#imx!=x!+butwidth!
#imy!=y!+butheight!
#setimage(image$,x!,y!,butheight!,butwidth!)
#buttonlist!=buttonlist!+1
#mybutx[buttonlist!]!=x!
#mybuty[buttonlist!]!=y!
#mybutx2[buttonlist!]!=imx!
#mybuty2[buttonlist!]!=imy!
#mybut[buttonlist!]$=name$
*See above
#method virtcheck(x!,y!,butdest$)
#for(checking!=1;checking!<=buttonlist!;checking!=checking!+1)
#curx!=mybutx[checking!]!
#cury!=mybuty[checking!]!
#curx2!=mybutx2[checking!]!
#cury2!=mybuty2[checking!]!
#curname$=mybut[checking!]$
#if(x!>=curx!)
#if(x!<=curx2!)
#if(y!>=cury!)
#if(y!<=cury2!)
#butdest$=curname$
#returnmethod(butdest$)
#end()
*clears virtual buttons. NOTE: doesnt clear PRObuttons from the screen.
*See above
#method virtclear()
#for(checking!=0;checking!<=buttonlist!;checking!=checking!+1)
#kill(mybutx[checking!]!)
#kill(mybuty[checking!]!)
#kill(mybutx2[checking!]!)
#kill(mybuty2[checking!]!)
#kill(mybut[checking!]$)
#kill(buttonlist!)
*zooms out at a speed, rather than all at once.
#method slowzoomout(speed!,end!)
#currentzoom!=0
#while(currentzoom!<end!)
#currentzoom!=currentzoom!+speed!
#zoom!=0-speed!
#zoom(zoom!)
*This is a modified moveGraphic from system.prg, but works
*if you have graphics other than a board on the screen.
#method moveGraphic(mgFilename$, mgx1!, mgy1!, mgx2!, mgy2!, mgspeed!)
*calculate delta y and delta x...
#mgDX! = mgx2! - mgx1!
#mgDY! = mgy2! - mgy1!
*calculate slope...
#mgm! = mgDY! / mgDX!
*calculate b...
#mgb! = mgm! * mgx1!
#mgb! = mgy1! - mgb!
*#mwin("<mgx1!>,<mgy1!> <mgx2!>,<mgy2!>")
*
*now we have y = mx + b
#if(mgx1!<=mgx2!)
#for (mgc! = mgx1!; mgc! <= mgx2!; mgc! = mgc!+mgspeed!)
#mgxx! = mgc!
#mgyy! = mgm! * mgxx! + mgb!
#savescreen
#put(mgxx!, mgyy!, mgFilename$)
*#delay(0.1)
#restorescreen
#if(mgx1!>mgx2!)
#for (mgc! = mgx1!; mgc! > mgx2!; mgc! = mgc!-mgspeed!)
#mgxx! = mgc!
#mgyy! = mgm! * mgxx! + mgb!
#savescreen
#put(mgxx!, mgyy!, mgFilename$)
*#delay(0.1)
#restorescreen
#kill(mgDX!)
#kill(mgDY!)
#kill(mgm!)
#kill(mgb!)
#kill(mgc!)
#kill(mgxx!)
#kill(mgyy!)
#kill(mgFilename$)
#kill(mgx1!)
#kill(mgy1!)
#kill(mgx2!)
#kill(mgy2!)
#kill(mgspeed!)
*The next two require the misc plugin to work.
#method fp(player$,amount!)
#getfp(player$,playfp!)
#give!=amount!-playfp!
#givefp(player$,give!)
#method dp(player$,amount!)
#getdp(player$,playdp!)
#give!=amount!-playdp!
#givedp(player$,give!)
*puts text above the player\'s head
#method thought(player!,mode!,thought$)
#getplayercoords(player!,playerx!,playery!)
#getcorner(x!,y!)
#playerx!=playerx!-x!-1
#playery!=playery!-y!-1
#if(mode!==0)
#playerx!=playerx!+.75*32/12
#playery!=playery!*32/12
#fontsize(12)
#glowtext(15,28,playerx!,playery!,thought$)
#if(mode!==1)
#playery!=playery!-1
#playerx!=playerx!+.75
#playery!=playery!*32
#playerx!=playerx!*32
#playery!=playery!/12
#playerx!=playerx!/12
#fontsize(12)
#glowtext(15,28,playerx!,playery!,thought$)
*Causes the player to move his graphic... I usually use 1
*for delay.
#method personanimation(person$,animstart!,animend!,delay!)
#delay!=delay!/10
#for(anim!=animstart!;anim!<=animend!;anim!=anim!+1)
#delay(delay!)
#Stance(anim!,person$)
#delay(delay!)
*This is my round method. It rounds a number... Number! is the
*number, and byhowmuch! is the decimal place (ie: 1000, 10 1).
*dest! is obviously the destination variable.
*NOTE: If you use a number like 102, it will round it to the
*nearest 102nd, so 340 would be 306. This means you could round
*it to the 50\'s, so 439 would be 450.
#method round(number!,byhowmuch!,dest!)
#round!=number!/byhowmuch!
#castint(round!,tempround!)
#rounddif!=round!-tempround!
#if(rounddif!>=.5)
#dest!=tempround!+1*byhowmuch!
#if(rounddif!<.5)
#dest!=tempround!*byhowmuch!
#returnmethod(dest!)
#kill(tempround!)
#kill(round!)
#kill(rounddif!)
*This command takes letters off of the end of a string.
#method subtractlit(literal$,amount!,dest$)
#charcount(literal$,countdest!)
#countdest!=countdest!-amount!
#for(replace!=1,replace!<=countdest!,replace!=replace!+1)
#charat(literal$,replace!,toadd$)
#dest$=dest$+toadd$
#returnmethod(dest$)
*This next method is under construction, but it will allow
*you to run other programs, then will continue where the
*program that was already running left off. If anyone knows
*how to fix some of the glitches, e-mail me! Currently, the
*only one I kow of is it wont put close brackets in...
*PS my email is (redacted: email)
#method superrun(prg$)
#filewrite("prg",superruntempfile.prg,"#method temprun()","{")
#fileread("prg",prg$,blahdontusethisvariable,0,numlines!)
*#mwin(numlines!)
#numlines!=numlines!-2
#for(running!=0,running!<=numlines!,running!=running!+1)
#curline$=blahdontusethisvariable[running!]$
#fileappend("prg",superruntempfile.prg,curline$)
#fileappend("prg",superruntempfile.prg,"}")
#superruntempfile.temprun
*This gives you more than one item at once. Great for prgs
*that, for example, gives 10 arrows.
#method giveitems(item$,amount!)
#for(itemstack!=1;itemstack!<=amount!,itemstack!=itemstack!+1)
#giveitem(item$)
*Run this in your start.prg so you can use the commands anywhere
*in your game.
#method setupmycommands()
#redirect(#glowtext,#mycommands.glowtext)
#redirect(#randomrange,#mycommands.randomrange)
#redirect(#pause,#mycommands.pause)
#redirect(#redshade,#mycommands.redshade)
#redirect(#greenshade,#mycommands.greenshade)
#redirect(#blueshade,#mycommands.blueshade)
#redirect(#yesno,#mycommands.yesno)
#redirect(#charcount,#mycommands.charcount)
#redirect(#findstring,#mycommands.findstring)
#redirect(#toggle,#mycommands.toggle)
#redirect(#drawbar,#mycommands.drawbar)
#redirect(#time,#mycommands.time)
#redirect(#slowzoom,#mycommands.slowzoom)
#redirect(#virtbutton,#mycommands.virtbutton)
#redirect(#virtcheck,#mycommands.virtcheck)
#redirect(#virtclear,#mycommands.virtclear)
#redirect(#fp,#mycommands.fp)
#redirect(#dp,#mycommands.dp)
#redirect(#personanim,#mycommands.personanimation)
#redirect(#round,#mycommands.round)
#redirect(#subtractlit,#mycommands.subtractlit)
#redirect(#giveitems,#mycommands.giveitems)
#redirect(#split,#mycommands.split)
#redirect(#pixeltext,#mycommands.pixeltext)
#redirect(#cntrtext,#mycommands.cntrtext)
#method split(splitstring$,sepchar$,array$,numbofitems!)
:split
#curchar!=curchar!+1
#charat(splitstring$,curchar!,destadd$)
#if(destadd$==sepchar$)
#curarray!=curarray!+1
#branch(:split)
#if(destadd$=="")
#branch(:split2)
#castlit(curarray!,curarray$)
#comm$="#"+array$+"[curarray$]$="+array$+"[curarray$]$+destadd$"
#rpgcode(comm$)
#branch(:split)
:split2
#numbofitems!=curarray!+1
#returnmethod(numbofitems!)
#method pixeltext(pxtextx!,pxtexty!,pxtext$)
#getfontsize(fontsize!)
#pxtextx!=pxtextx!/fontsize!+1
#pxtexty!=pxtexty!/fontsize!+1
#text(pxtextx!,pxtexty!,pxtext$)
#method cntrtext(cntrx!,cntry!,centertext$)
#charcount(centertext$,cntrsub!)
#cntrsub!=cntrsub!*.25
#cntrx!=cntrx!-cntrsub!
#text(cntrx!,cntry!,centertext$)
#method setanim(name_of_anim$,animframes!,x!,y!,width!,height!)
#animatenum!=animatenum!+1
#if(animatenum!==animframes!)
#animatenum!=1
#castlit(animatenum!,animatenum$)
#if(animatenum!<10)
#animatenum$="0"+animatenum$
#if(animatenum!<100)
#animatenum$="0"+animatenum$
#animatenum$="0"+animatenum$
#comm$="#amuspin$="+name_of_anim$+animatenum$+".jpg"
#rpgcode(comm$)
#setimage(amuspin$,x!,y!,width!,height!)
