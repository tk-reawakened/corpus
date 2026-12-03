---
kind: page
id: "mysticsoftware.net/mysticsoftware.net/resources/FJwin.prg"
site: "mysticsoftware.net"
title: "#Method FJwin(FaceGraphic$,speed!,slowtext$)"
original_url: "http://mysticsoftware.net/resources/FJwin.prg"
written: null
date_confidence: "unknown"
updated: null
captured: ["20221201091010"]
author: null
repliers: []
authors: []
comments_present: 0
converter_version: "2"
source_captures:
  - {path: "wayback/mysticsoftware.net/resources/FJwin.prg", captured: "20221201091010", sha256: "1faeb77d0e0f4a9cbce9e5bd428a8ff7c15da317fff1634dd1381cf2baab5454", wayback_url: "https://web.archive.org/web/20221201091010/http://mysticsoftware.net/resources/FJwin.prg"}
---

# #Method FJwin(FaceGraphic$,speed!,slowtext$)

```
#Method FJwin(FaceGraphic$,speed!,slowtext$)
{
#If(SetMwin!=0)
{
#SaveScreen()
#Texty!=2
#SetImageTranslucent("fjwin.bmp",1,1,575,100)
#SetImage(FaceGraphic$,4,18,64,64)
}
#space$=""
#xchange!=11
#charslow!=1
#ClearBuffer()
#done!=0
#while(done!==0)
{
#charat(slowtext$,charslow!,textslow$)
#charslow!=charslow!+1
#if(textslow$=="")
{
#done!=1
}
#if(textslow$~="")
{
#if(skip$=="")
{
#Get(skip$)
}
#text(xchange!,texty!,textslow$)
#if(skip$=="")
{
#if(textslow$~=space$)
{
#wav(click.wav)
}
#delay(speed!)
}
#xchange!=xchange!+1
}
}
#SetMwin!=1
#Texty!=Texty!+1
#ClearBuffer()
#Method FJclr()
{
#RestoreScreen(0,0,607,101,0,0)
#SetMwin!=0
}
```
