---
kind: page
id: "mrgoldsoft.mysticsoftware.net/mrgoldsoft.mysticsoftware.net/nextlevelexp.prg"
site: "mrgoldsoft.mysticsoftware.net"
title: "#GetPlayerNum(handle$,7,0,initlevel!)"
original_url: "http://mrgoldsoft.mysticsoftware.net/nextlevelexp.prg"
written: null
date_confidence: "unknown"
updated: null
captured: ["20021220131005"]
author: null
repliers: []
authors: []
comments_present: 0
converter_version: "2"
source_captures:
  - {path: "wayback/mysticsoftware.net/mrgoldsoft.mysticsoftware.net/nextlevelexp.prg", captured: "20021220131005", sha256: "003a205f898dde58fc1b44bef6487dc785948ba777c64de50c1db4bf9360ea35", wayback_url: "https://web.archive.org/web/20021220131005/http://mrgoldsoft.mysticsoftware.net/nextlevelexp.prg"}
---

# #GetPlayerNum(handle$,7,0,initlevel!)

```
#GetPlayerNum(handle$,7,0,initlevel!)
#GetPlayerNum(handle$,12,0,initexpneeded!)
#GetPlayerNum(handle$,13,0,exp_increase!)
#GetPlayerNum(handle$,14,0,max_level!)
#GetPlayerNum(handle$,19,0,level_up_type!)
#GetLevel(handle$,level!)
#If(level!=initlevel!){#expneeded!=initexpneeded!)}
#If(level!>initlevel!)
{
 #expneeded!=initexpneeded!
 #For(a!=initlevel!;a!<=level!;a!=a!+1)
 {
  #If(level_up_type!=0)
  {
   #exppercent!=exp_increase!/100
   #incr!=initexpneeded!*exppercent!
   #expneeded!=expneeded!+incr!
  }
  #If(level_up_type!=1)
  {
   #expneeded!=expneeded!+exp_increase!
  }
 }
}
#MWin("You need <expneeded!> to level up.")
#wait(a$)
```
