---
kind: page
id: "rpgtoolkit.com/rpgtoolkit.com/dev_repo/methods.prg"
site: "rpgtoolkit.com"
title: "Methods Last Updated 9-5-2000"
original_url: "http://www.rpgtoolkit.com/dev_repo/methods.prg"
written: null
date_confidence: "unknown"
updated: null
captured: ["20010411074045"]
author: null
repliers: []
authors: []
comments_present: 0
converter_version: "2"
source_captures:
  - {path: "wayback/rpgtoolkit.com/dev_repo/methods.prg", captured: "20010411074045", sha256: "dc19dd57abda0ee6fd5b50e217c769fb340c830c3e9a57972af688fb81cfc283", wayback_url: "https://web.archive.org/web/20010411074045/http://www.rpgtoolkit.com/dev_repo/methods.prg"}
---

# Methods Last Updated 9-5-2000

```
**********************************************************************
*                               Methods         Last Updated 9-5-2000*
*                               -------                              *
*                            By: Matt Lucas                          *
*         Here are a few methods that I have created,                *
*         just some random effects, below is a list                  *
*         and description of them:                                   *
*         Payback(strength!,gold!)                                   *
*  It can be used as a special move that gives you cash for hitting  *
*  a target, in the parenthesis define the strength of the hit, and  *
*  the gold recieved                                                 *
*         BoxIn() BoxOut() UpFade() LeftFade() RightFade() CoolFade()*
*  Just Random fades, boxin fades the screen in with black, box out  *
*  fades the screen out from the center, left fade fades the screen  *
*  from right to left, right fades from right to left, and finally   *
*  cool fade fades from the corners every other pixel just look      *
*         To use the methods, just put:                              *
*         #Include (methods.prg)                                     *
*         In the top of your rpg code                                *
*                                                                    *
*         Oh, and feel free to use any of the Methods!...            *
**********************************************************************
#Method Payback(strength!,gold!)
     {
#GetGP(gold!)
#GiveGP(2)
#AttackAll(strength!)
#Kill(strength!)
     }
#Method BoxIn()
{
#ColorRGB(0,0,0)
#bu!=352
#rl!=600
#For(i!,i!<180,i!=i!+2)
{
#FillRect(0,0,i!,352)
#FillRect(0,0,680,i!)
#FillRect(0,352,680,bu!)
#FillRect(680,0,rl!,352)
#bu!=bu!-2
#rl!=rl!-2
}
}
#Method BoxOut()
{
#ColorRGB(0,0,0)
#For(i!,i!<128,i!=i!+1)
{
#ix!=i!*2.5
#iy!=i!*1.5
#cx!=304
#cy!=176
#l!=cx!+ix!
#r!=cx!-ix!
#t!=cy!+iy!
#b!=cy!-iy!
#FillRect(l!,t!,r!,b!)
}
}
#Method UpFade()
{
#i!=352
#For(i!,i!>0,i!=i!-1)
{
#ColorRGB(0,0,0)
#DrawLine(0,i!,608,i!)
#Delay(.09)
}
}
#Method CoolFade()
{
#ColorRGB(0,0,0)
#k!=607
#l!=351
#m!=0
#n!=607
#i!=0
#j!=0
#For(a!,a!<340,a!=a!+2)
{
#DrawLine(i!,0,i!,352)
#DrawLine(0,j!,608,j!)
#j!=j!+2
#i!=m!+2
#DrawLine(k!,0,k!,352)
#DrawLine(0,l!,608,l!)
#k!=n!--2
#l!=l!--2
#DrawLine(m!,0,m!,352)
#DrawLine(n!,0,n!,352)
#m!=i!+2
#n!=k!--2
}
}
#Method RightFade()
{
#For(i!,i!<608,i!=i!+1)
{
#ColorRGB(0,0,0)
#DrawLine(i!,0,i!,352)
}
}
#Method LeftFade()
{
#For(i!,i!<352,i!=i!+1)
{
#ColorRGB(0,0,0)
#DrawLine(0,i!,608,i!)
}
}
```
