---
kind: page
id: "mrgoldsoft.mysticsoftware.net/mrgoldsoft.mysticsoftware.net/shack/uploads/zolc-com.prg"
site: "mrgoldsoft.mysticsoftware.net"
title: "Descriptions:"
original_url: "http://mrgoldsoft.mysticsoftware.net/shack/uploads/zolc-com.prg"
written: null
date_confidence: "unknown"
updated: null
captured: ["20030905043500"]
author: null
repliers: []
authors: []
comments_present: 0
converter_version: "2"
source_captures:
  - {path: "wayback/mysticsoftware.net/mrgoldsoft.mysticsoftware.net/shack/uploads/zolc-com.prg", captured: "20030905043500", sha256: "7705e934bb78ca373f46392ab356dd692a66634ae3757fad38811f374d68fb7d", wayback_url: "https://web.archive.org/web/20030905043500/http://mrgoldsoft.mysticsoftware.net/shack/uploads/zolc-com.prg"}
---

# Descriptions:

```
*****The Zolcos Software Methods Version 2 (More versions to come!)
*****     Requires...
***** Programmer plugin
***** VIP Plugin Pak 2
***** The MiscWinPlugin     (all these are available at the Shack)
*****The word "var" means variable
*1. Animated Cursor -wOOt!
*2. Multitasking Programs
*3. Global #Include!!!
*4. Wait for a certain button
*5. Setup command (You don't need this, w/the global include, but hey...)
************Descriptions:**************
**#zcursor(anm$,pic$,x!,y!,sizex!,sizey!,howmany!,move!,whichone!,leave!)
*-ANIMATED cursor. Animation filename in anm$, x! & y! are initial
*position, sizex! and sizey! are size to stretch animation to,howmany! is
*how many options, move! is how far to move cursor to each option, and
*whichone! is the return var that says which option the user picked. (top
*option is "1".) and the selection key is SPACE. The pic$ is a still
*picture that goes behind the animation. If I didn't have this, the cursor
*would 'wink' after every run of the animation. Edit the code to change
*the transparent color of the pic. (default White.) (leave! set to 1 will
*leave the still cursor image behind after an option is picked. Dosen't do
*it otherwise.)
**#GoMulti(progs$)
*Use like, #GoMulti("prog1.prg,program2.prg,myprog.prg") - Runs multiple
*programs at a time. Put in as many as you want, but in 1 set of quotes.
*Note that the programs can't have program-flow controls such as #branch
*or #For. Also, they can't have the #end command. #If only works if the
*whole thing is on one line. Example:
*#If(x!=1) {#Mwin("You win!")}  <--- Will work.
*-- -- -- -- -- -- -- -- -- --
*#If(x!=1)                      <--- Will NOT work.
*{
*#Mwin("You win!")
*}
*One more thing: execution of the program you put this method in is halted
*until all the progs you type into it are done.
**#GlobalInclude(progname$) - Exactly what it sounds like. Works the same
*way as #Include, except it now applies to ALL programs in the game. This
*way, you don't have to screw around with all those silly #Redirect 's.
*Note: A method w/no parameters must still have () after it in the prog.
*to be included. Else, an infinite loop will be generated! (I think...)
**#WaitFor(key$) - Waits until key$ is found in the keyboard buffer. This
*way you can make it so they have to press a certain button. Note: If you
*put "" it will do nothing, and if you put a character which cannot be used
*with only a single keypress (eg. a two-character string) it will freeze
*the game.
**#SetUpZolcos() - Like I said, you really don't need this since I put in
*the global Include. However, if you are having trouble with the Read/Write
*plugins, you could use this instead.
----------and heeeeeeeere they are.
#Method zcursor(anm$,pic$,x!,y!,sizex!,sizey!,howmany!,move!,whichone!,leave!)
{
#savescreen()
#done!=0
#whichone!=1
#while(done!=0)
{
#setimagetransparent(pic$,x!,y!,sizex!,sizey!,255,255,255)
:while
#sizedanimation(anm$,x!,y!,sizex!,sizey!)
#get(kb$)
#if(kb$="") {#branch(:while)}
#And(mu!,kb$="UP",whichone!>1)
#And(md!,kb$="DOWN",whichone!<howmany!)
#spc$=" "
#if(kb$=spc$) {#done!=1}
#if(mu!=1)
{
#y!=y!-move!
#whichone!=whichone!-1
#restorescreen()
#setimagetransparent(pic$,x!,y!,sizex!,sizey!,255,255,255)
}
#if(md!=1)
{
#y!=y!+move!
#whichone!=whichone!+1
#restorescreen()
#setimagetransparent(pic$,x!,y!,sizex!,sizey!,255,255,255)
}
}
#if(leave!~=1) {#restorescreen()}
#kill(anm$)
#kill(pic$)
#kill(x!)
#kill(y!)
#kill(sizex!)
#kill(sizey!)
#kill(howmany!)
#kill(move!)
#kill(done!)
#kill(kb$)
#kill(mu!)
#kill(md!)
#kill(sel!)
#kill(leave!)
#ReturnMethod(whichone!)
}
#Method GoMulti(progs$)
{
#pos!=1
#prognum!=1
#While(chr$~="")
{
#name$=""
#done!=0
#While(done!=0)
{
#CharAt(progs$,pos!,chr$)
#name$=name$+chr$
#Or(done!,chr$=",",chr$="")
#pos!=pos!+1
}
#names[prognum!]$=name$
#prognum!=prognum!+1
}
#howmany!=prognum!-1
#line!=1
#done!=0
#While(done!=0)
{
#done!=1
#For(prognum!=1;prognum!<=howmany!;prognum!=prognum!+1)
{
#ReadFile("Prg",names[prognum!]$,line!,com$)
#RPGCode(com$)
#If(com$=~"") {#done!=0}
}
#line!=line!+1
}
#kill(progs$)
#kill(pos!)
#kill(prognum!)
#kill(chr$)
#kill(name$)
#kill(done!)
#kill(howmany!)
#kill(line!)
#kill(com$)
#kill(names$)
}
#Method GlobalInclude(progname$)
{
#Include(progname$)
#ReadFileArray("prg",progname$,prog$,lines!)
#line!=-1
:nextcommand
#com$=""
#While(com$~="#Method ")
{
#line!=line!+1
#com$=""
#for(pos!=1;pos!<=8;pos!=pos!+1)
{
#Charat(prog[line!]$,pos!,chr$)
#com$=com$+chr$
#if(line!>lines!+1) {#Branch(:done)}
}
}
#com$="#"
#for(pos!=9;chr$~="(";pos!=pos!+1)
{
#com$=com$+chr$
#charat(prog[line!]$,pos!,chr$)
#if(chr$="") {#Branch(:out)}
}
:out
#Redirect(com$,"#"+progname$+"."+com$)
#Branch(:nextcommand)
:done
#kill(line!)
#kill(lines!)
#kill(com$)
#kill(progname$)
#kill(prog$)
#kill(pos!)
#kill(chr$)
}
#Method WaitFor(key$)
{
#user$=""
#While(user$~=key$)
{
#Wait(user$)
}
#kill(user$)
#kill(key$)
}
#Method SetUpZolcos()
{
#Redirect("#Levelup","#zolc-com.Levelup")
#Redirect("#Name","#zolc-com.Name")
#Redirect("#zcursor","#zolc-com.zcursor")
#Redirect("#GoMulti","#zolc-com.GoMulti")
#Redirect("#GlobalInclude","#zolc-com.GlobalInclude")
#Redirect("#WaitFor","#zolc-com.WaitFor")
}
```
