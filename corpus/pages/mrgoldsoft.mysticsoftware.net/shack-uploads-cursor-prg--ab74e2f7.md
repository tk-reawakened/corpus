---
kind: page
id: "mrgoldsoft.mysticsoftware.net/mrgoldsoft.mysticsoftware.net/shack/uploads/cursor.prg"
site: "mrgoldsoft.mysticsoftware.net"
title: "YUKI'S CURSOR METHOD"
original_url: "http://mrgoldsoft.mysticsoftware.net/shack/uploads/cursor.prg"
written: null
date_confidence: "unknown"
updated: null
captured: ["20030902192628"]
author: null
repliers: []
authors: []
comments_present: 0
converter_version: "2"
source_captures:
  - {path: "wayback/mysticsoftware.net/mrgoldsoft.mysticsoftware.net/shack/uploads/cursor.prg", captured: "20030902192628", sha256: "77a11cc3101abe3f4e7279b9d8a4810ac16f541620b893aae2cba83cd92318de", wayback_url: "https://web.archive.org/web/20030902192628/http://mrgoldsoft.mysticsoftware.net/shack/uploads/cursor.prg"}
---

# YUKI'S CURSOR METHOD

```
*******************************************************************
***************YUKI'S CURSOR METHOD********************************
*cursorpic$: the name of the picture you want to use,**************
*	     include the .bmp or waht everformat it is in**********
*selection!: the amount of selections you want the user to*********
*	     be able to make***************************************
*xspace:     the X( or horizontal) space between cursor moves******
*yspace:     the Y( or vertical) space between cursor moves********
*x! and y!:  coordinates you want the cursor to start**************
*cursorspot!: the spot the user hit enter at(note: starts at one)**
*             use this with if statments to determine what happens*
******************************NOTE*********************************
* The transparent color for the cursor must be max red (255)
* The cursor must be 32X32. if u wish to change this then to to****
* each area that has a setimagetransparent and change the size var*
* The cursor can only go vertical, or horizontal at one time...****
* to make it only go horizontal set yspace! to 0*******************
* to make it only go vertical set xpace! to 0**********************
* if you dont do this then the cursor wont do anything*************
*REPORT ANY BUGS TO I_YUKI_I@HOTMAIL>.COM***************************
*******************************************************************
#method cursor(cursorpic$,selection!,xspace!,yspace!,x!,y!,cursorspot!)
{
#savescreen()
#cursorspot!=1
#xplace!=x!
#yplace!=y!
#xplacesize!=xplace!+32
#yplacesize!=yplace!+32
#setimagetransparent(cursorpic$,x!,y!,32,32,255,0,0)
:cursorwrong
#Wait(c$)
#If(c$~="UP")
{
#If(c$~="DOWN")
{
#If(c$~="ENTER")
{
#If(c$~="LEFT")
{
#If(c$~="RIGHT")
{
#branch(:cursorwrong)
}
}
}
}
}
************************
*******up/down**********
************************
#If(c$=="UP")
{
#if(xspace!~=0)
{
#Branch(:cursorwrong)
}
#if(xspace!=0)
{
#if(cursorspot!<=1)
{
#Branch(:cursorwrong)
}
#if(cursorspot!>1)
{
#restorescreen(xplace!,yplace!,xplacesize!,yplacesize!,xplace!,yplace!)
#xplace!=xplace!-xspace!
#yplace!=yplace!-yspace!
#xplacesize!=xplace!+32
#yplacesize!=yplace!+32
#setimagetransparent(cursorpic$,xplace!,yplace!,32,32,255,0,0)
#cursorspot!=cursorspot!-1
#branch(:cursorwrong)
}
}
}
#If(c$=="DOWN")
{
#if(xspace!~=0)
{
#Branch(:cursorwrong)
}
#if(xspace!=0)
{
#if(cursorspot!=>selection!)
{
#Branch(:cursorwrong)
}
#if(cursorspot!<selection!)
{
#restorescreen(xplace!,yplace!,xplacesize!,yplacesize!,xplace!,yplace!)
#xplace!=xplace!+xspace!
#yplace!=yplace!+yspace!
#xplacesize!=xplace!+32
#yplacesize!=yplace!+32
#setimagetransparent(cursorpic$,xplace!,yplace!,32,32,255,0,0)
#cursorspot!=cursorspot!+1
#branch(:cursorwrong)
}
}
}
***************************
*******left/right**********
***************************
#If(c$=="LEFT")
{
#if(yspace!~=0)
{
#Branch(:cursorwrong)
}
#if(yspace!=0)
{
#if(cursorspot!<=1)
{
#Branch(:cursorwrong)
}
#if(cursorspot!>1)
{
#restorescreen(xplace!,yplace!,xplacesize!,yplacesize!,xplace!,yplace!)
#xplace!=xplace!-xspace!
#yplace!=yplace!-yspace!
#xplacesize!=xplace!+32
#yplacesize!=yplace!+32
#setimagetransparent(cursorpic$,xplace!,yplace!,32,32,255,0,0)
#cursorspot!=cursorspot!-1
#branch(:cursorwrong)
}
}
}
#If(c$=="RIGHT")
{
#if(yspace!~=0)
{
#Branch(:cursorwrong)
}
#if(yspace!=0)
{
#if(cursorspot!=>selection!)
{
#Branch(:cursorwrong)
}
#if(cursorspot!<selection!)
{
#restorescreen(xplace!,yplace!,xplacesize!,yplacesize!,xplace!,yplace!)
#xplace!=xplace!+xspace!
#yplace!=yplace!+yspace!
#xplacesize!=xplace!+32
#yplacesize!=yplace!+32
#setimagetransparent(cursorpic$,xplace!,yplace!,32,32,255,0,0)
#cursorspot!=cursorspot!+1
#branch(:cursorwrong)
}
}
}
*******
*enter*
*******
#if(c$=="ENTER")
{
#returnmethod(cursorspot!)
}
}
```
