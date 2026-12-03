---
kind: page
id: "mysticsoftware.net/mysticsoftware.net/resources/Fishing.prg"
site: "mysticsoftware.net"
title: "Fishing Program"
original_url: "http://mysticsoftware.net/resources/Fishing.prg"
written: null
date_confidence: "unknown"
updated: null
captured: ["20221201100217"]
author: null
repliers: []
authors: []
comments_present: 0
converter_version: "2"
source_captures:
  - {path: "wayback/mysticsoftware.net/resources/Fishing.prg", captured: "20221201100217", sha256: "3a93961cb9eaa8557df1a4c76fdfd25f4393ab7ee4ced55394eae8db9323c318", wayback_url: "https://web.archive.org/web/20221201100217/http://mysticsoftware.net/resources/Fishing.prg"}
---

# Fishing Program

```
*********************Fishing Program*********************
*******************Made by Dark Elite********************
*********************************************************
#Fontsize(10!)
#Random(10,fishing!)
*************DONT WIN************
#If (fishing!~=3)
{
************you can customize the words here**********
#MWin("Oh well.")
#MWinCls()
}
*****************WIN!************************
#If (fishing!==3)
{
***********you might wanna change what happens*********
#MWin("You got a Cheap Shield!")
#GiveItem("Cheap Shield.itm")
***u should change ur chars posture when he gets the item***
#Posture(7,"Kain")
#MWinCls()
#Delay(.5)
#MWin("Wow! youre realy lucky!")
#MWinCls()
```
