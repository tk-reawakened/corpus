---
kind: page
id: "mrgoldsoft.mysticsoftware.net/mrgoldsoft.mysticsoftware.net/shack/uploads/zolccom.prg"
site: "mrgoldsoft.mysticsoftware.net"
title: "Descriptions:"
original_url: "http://mrgoldsoft.mysticsoftware.net/shack/uploads/zolccom.prg"
written: null
date_confidence: "unknown"
updated: null
captured: ["20030905043537"]
author: null
repliers: []
authors: []
comments_present: 0
converter_version: "2"
source_captures:
  - {path: "wayback/mysticsoftware.net/mrgoldsoft.mysticsoftware.net/shack/uploads/zolccom.prg", captured: "20030905043537", sha256: "e398fb5a3f038aced7f49ec149df16d1e8eec9cbb7022e7920c6cc205b216cff", wayback_url: "https://web.archive.org/web/20030905043537/http://mrgoldsoft.mysticsoftware.net/shack/uploads/zolccom.prg"}
---

# Descriptions:

```
*****The Zolcos Software Methods Version 1 (More versions to come!)
*****     Requires...
***** Programmer plugin
***** VIP Plugin Pak 2
***** "matt72186smethods"
***** The MiscWinPlugin     (all these are available at the Shack)
*****The word "var" means variable
*1. Levelup/Stat System
*2. Rename Character interface
*3. Animated Cursor -wOOt!
*4. Multitasking Programs
*5. Global #Include!!!
************Descriptions:**************
**#Levelup(Who$) - Levelup prog. use character name in "Who"
*Uses vars like "FrapMaxHP!"
*Vars that have "mod" are the "final usable version", after stat modifying
*equipment (add equip modifiers in vars like "FrapHPInc!") the final is
*"FrapModMaxHP!"
*Look and dig through the code to see all the stats. There are over 20
*stats, using like, about 50 variables.
**#Name(Who$)  - Simple character renaming interface. The new name is
*stored in something like- Frapname$="Crap" -where "Crap" is the new name.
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
----------and heeeeeeeere they are.
#Method calc(stat$,rate!)
{
#stat$=stat$+"!"
#comm$="#"+Who$+Stat$+"="+Who$+Stat$+"*"+rate!+"+"+Who$+stat$
#rpgcode(comm$)
}
#Method Levelup(Who$)
{
#calc("Str",.03)  *these are the only stats directly affected by the
#calc("Int",.02)  *levelup. The rest are simply recalculated from other
#calc("Def",.03)  *stats.
#calc("Spd",.03)
#calc("Vit",.02)
#calc("Dex",.02)
#calc("Luc",.005)
#calc("Stm",.02)
#calc("Gut",.01)
#calc("Con",.03)
#comm$="#"+Who$+"ModSpd!="+Who$+"Spd!+"+Who$+"SpdInc!"
#rpgcode(comm$)
#comm$="#"+Who$+"Atk!="+Who$+"Str!*20"
#rpgcode(comm$)
#comm$="#"+Who$+"ModAtk!="+Who$+"Atk!+"+Who$+"AtkInc!"
#rpgcode(comm$)
#comm$="#"+Who$+"MaxHP!="+Who$+"Vit!*20"
#rpgcode(comm$)
#comm$="#"+Who$+"ModMaxHP!="+Who$+"MaxHP!+"+Who$+"HPInc!"
#rpgcode(comm$)
#comm$="#"+Who$+"MaxMP!="+Who$+"Int!*1.2+"+Who$+"Wis!*1.7+"+Who$+"Con!*0.1"
#rpgcode(comm$)
#comm$="#"+Who$+"ModMaxMP!="+Who$+"MaxMP!+"+Who$+"MPInc!"
#rpgcode(comm$)
#comm$="#"+Who$+"Mag!="+Who$+"Int!*9.9+"+Who$+"Wis!*9.9+"+Who$+"Str!*0.1+"+Who$+"Vit!*0.1"
#rpgcode(comm$)
#comm$="#"+Who$+"ModMag!="+Who$+"Mag!+"+Who$+"MagInc!"
#rpgcode(comm$)
#comm$="#"+Who$+"AC!="+Who$+"Def!*9.5+"+Who$+"Gut!/2"
#rpgcode(comm$)
#comm$="#"+Who$+"ModAC!="+Who$+"AC!+"+Who$+"ACInc!"
#rpgcode(comm$)
#comm$="#"+Who$+"MagDef!="+Who$+"Int!*3.5+"+Who$+"Wis!*2.5+"+Who$+"Con!*4"
#rpgcode(comm$)
#comm$="#"+Who$+"MagEva!="+Who$+"Int!*2.5+"+Who$+"Wis!*3.5+"+Who$+"Con!*4"
#rpgcode(comm$)
#comm$="#"+Who$+"ModMagDef!="+Who$+"MagDef!+"+Who$+"MagDefInc!"
#rpgcode(comm$)
#comm$="#"+Who$+"ModMagEva!="+Who$+"MagEva!+"+Who$+"MagEvaInc!"
#rpgcode(comm$)
#comm$="#"+Who$+"Eva!="+Who$+"ModSpd!*8+"+Who$+"Dex!+"+Who$+"Luc!"
#rpgcode(comm$)
#comm$="#"+Who$+"ModEva!="+Who$+"Eva!+"+Who$+"EvaInc!"
#rpgcode(comm$)
#comm$="#"+Who$+"Acc!="+Who$+"Dex!*9+"+Who$+"Luc!+"+Who$+"Gut!+"+Who$+"Int!-"+Who$+"ModSpd!"
#rpgcode(comm$)
#comm$="#"+Who$+"ModAcc!="+Who$+"Acc!+"+Who$+"AccInc!"
#rpgcode(comm$)
#comm$="#"+Who$+"Cri!="+Who$+"Gut!*7+"+Who$+"Dex!+"+Who$+"Spd!*2"
#rpgcode(comm$)
#comm$="#"+Who$+"ModCri!="+Who$+"Cri!+"+Who$+"CriInc!"
#rpgcode(comm$)
#comm$="#"+Who$+"ModStm!="+Who$+"Stm!+"+Who$+"StmInc!"
#rpgcode(comm$)
#killmore("Who$,stat$,rate!,comm$")
}
#Method Name(Who$)
{
:start
#clear
#bitmap("editing.bmp")
#Midiplay("namechar.mid")
#com$="#setimage("+Who$+"profile.bmp,5,5,150,150)"
#rpgcode(com$)
#com$="What's "+Who$+"'s name going to be?"
#Prompt(com$,Name$)
#com$="Change "+Who$+"'s name to "+Name$+"? (Cancel accepts default instead.)"
#MessageBox(com$,"Name Change",5,user!)
#if(user!=7)
{
#com$="#"+Who$+"name$=Name$"
#rpgcode(com$)
}
#if(user!=4) {#branch(:start)}
#if(user!=2)
{
#com$="#"+Who$+"name$="+Who$
#rpgcode(com$)
}
#killmore("com$,user!,Who$,Name$")
#fade(4)
#midirest()
}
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
#if(kb$="Q") {#done!=1}
#if(mu!=1)
{
#y!=y!-move!
#whichone!=whichone!-1
#if(leave!~=1) {#restorescreen()}
#setimagetransparent(pic$,x!,y!,sizex!,sizey!,255,255,255)
}
#if(md!=1)
{
#y!=y!+move!
#whichone!=whichone!+1
#if(leave!~=1) {#restorescreen()}
#setimagetransparent(pic$,x!,y!,sizex!,sizey!,255,255,255)
}
}
#killmore("anm$,pic$,x!,y!,sizex!,sizey!,howmany!,move!,done!,kb$,mu!,md!,sel!,leave!")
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
#killmore("progs$,pos!,prognum!,chr$,name$,done!,howmany!,line!,com$,names$")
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
#killmore("line!,lines!,com$,progname$,prog$,pos!,chr$")
}
```
