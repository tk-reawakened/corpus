---
kind: page
id: "mysticsoftware.net/mysticsoftware.net/test.php?file=files/noadicursor.prg&mode=6"
site: "mysticsoftware.net"
title: "#Cursor(cursor.bmp,24,24,0,0,96,96,24)"
original_url: "http://www.mysticsoftware.net/test.php?mode=6&file=files/noadicursor.prg"
written: null
date_confidence: "unknown"
updated: null
captured: ["20040818023644"]
author: null
repliers: []
authors: []
comments_present: 0
converter_version: "2"
source_captures:
  - {path: "wayback/mysticsoftware.net/test.php__mode_6_file_files_2Fnoadicursor.prg", captured: "20040818023644", sha256: "7189bfb5492db8e1b5c726557e6e4d47827388cc736a6f36d1ef5a5edd60e26c", wayback_url: "https://web.archive.org/web/20040818023644/http://www.mysticsoftware.net/test.php?mode=6&file=files%2Fnoadicursor.prg"}
---

# #Cursor(cursor.bmp,24,24,0,0,96,96,24)

#method cursor(pic$,width!,height!,x!,y!,endx!,endy!,move!)
#savescreen()
#s!=1
#sy!=y!
#setimagetransparent(pic$,x!,y!,width!,height!,0,128,128)
#while(s!=1)
:choose
#wait(i$)
#if(i$~="UP")
#if(i$~="DOWN")
#if(i$~="RIGHT")
#if(i$~="LEFT")
#if(i$~="ENTER")
#branch(:choose)
#ry!=y!+height!
#rx!=x!+width!
#restorescreen(x!,y!,rx!,ry!,x!,y!)
#if(i$="DOWN")
#ty!=y!+move!
#if(y!<endy!)
#y!=y!+move!
#if(ty!=endy!)
#y!=sy!
#if(i$="UP")
#if(y!=sy!)
#y!=endy!
#if(y!~=sy!)
#y!=y!-move!
#if(i$="RIGHT")
#tx!=x!+move!
#if(x!<endx!)
#x!=x!+move!
#if(tx!=endx!)
#x!=sx!
#if(i$="LEFT")
#if(x!=sx!)
#x!=endx!
#if(x!~=sx!)
#x!=x!-move!
#setimagetransparent(pic$,x!,y!,width!,height!,0,128,128)
#if(i$="ENTER")
*Column A
#fx!=x!
#if(fx!=sx!)
#fy!=y!
#if(fy!=sy!)
*1A option commands
#fy!=sy!+move!
#if(y!=fy!)
*2A option commands
#fy!=sy!+move!*2
#if(y!=fy!)
*3A option commands
*Column B
#fx!=sx!+move!
#if(x!=fx!)
#fy!=y!
#if(fy!=sy!)
*1B option commands
#fy!=sy!+move!
#if(y!=fy!)
*2B option commands
#fy!=sy!+move!*2
#if(y!=fy!)
*3B option commands
*Column C
#fx!=sx!+move!*2
#if(x!=fx!)
#fy!=y!
#if(fy!=sy!)
*1C option commands
#fy!=sy!+move!
#if(y!=fy!)
*2C option commands
#fy!=sy!+move!*2
#if(y!=fy!)
*3C option commands
