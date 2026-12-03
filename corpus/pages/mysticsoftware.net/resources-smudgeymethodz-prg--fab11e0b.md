---
kind: page
id: "mysticsoftware.net/mysticsoftware.net/resources/smudgeymethodz.prg"
site: "mysticsoftware.net"
title: "Here's a good method that lockes a door"
original_url: "http://www.mysticsoftware.net/resources/smudgeymethodz.prg"
written: null
date_confidence: "unknown"
updated: null
captured: ["20211129124108"]
author: null
repliers: []
authors: []
comments_present: 0
converter_version: "2"
source_captures:
  - {path: "wayback/mysticsoftware.net/resources/smudgeymethodz.prg", captured: "20211129124108", sha256: "94ed873d34b29993b43aff48099bdff1ec6370fdcc843698a78e1fe98f52098a", wayback_url: "https://web.archive.org/web/20211129124108/http://www.mysticsoftware.net/resources/smudgeymethodz.prg"}
---

# Here's a good method that lockes a door

```
************************************************
*** Here's a good method that lockes a door ****
*** and the player will not be able to get  ****
*** in unless he has a key item.            ****
************************************************
#Method LockedDoor()
{
#If(key1.itm!=0)
 {
  #Mwin("Dan: Damn its locked cant get in!")
  #Wait(a$)
  #Mwin("Dan: I probably need a")
  #ColorRGB(0,0,255)
  #Mwin("Dan: Key")
  #ColorRGB(255,255,255)
  #Push("s", "Daniel")
 }
#If(key1.itm!=1)
 {
  #Mwin("I'll just use my key")
  #wait(a$)
  #Send (itemshop.brd,10,9,1)
 }
#end
}
```
