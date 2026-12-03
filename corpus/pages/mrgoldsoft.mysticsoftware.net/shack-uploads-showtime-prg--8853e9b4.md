---
kind: page
id: "mrgoldsoft.mysticsoftware.net/mrgoldsoft.mysticsoftware.net/shack/uploads/Showtime.prg"
site: "mrgoldsoft.mysticsoftware.net"
title: "Copy-Paste this program in your system.prg"
original_url: "http://mrgoldsoft.mysticsoftware.net/shack/uploads/Showtime.prg"
written: null
date_confidence: "unknown"
updated: null
captured: ["20030902192057"]
author: null
repliers: []
authors: []
comments_present: 0
converter_version: "2"
source_captures:
  - {path: "wayback/mysticsoftware.net/mrgoldsoft.mysticsoftware.net/shack/uploads/Showtime.prg", captured: "20030902192057", sha256: "4b13fdb18b73463f2f6039be75e8a934fc19c03d0eebf53d3a0b008fd9fe9688", wayback_url: "https://web.archive.org/web/20030902192057/http://mrgoldsoft.mysticsoftware.net/shack/uploads/Showtime.prg"}
---

# Copy-Paste this program in your system.prg

```
***Copy-Paste this program in your system.prg
***Add the line #Include("system.prg") on other programs that will
***use this method
#Method ModDiv(dividend!,divisor!,remainder!)
{
 #a!=dividend!/divisor!
 #CastInt(a!,a!)
 #b!=a!*divisor!
 #remainder!=dividend!-b!
 #ReturnMethod(remainder!)
}
#Method ShowTime(x!,y!)
{
#hours!=GameTime!/3600
#CastInt(hours!,hours!)
#ModDiv(GameTime!,3600,newtime!)
#minutes!=newtime!/60
#CastInt(minutes!,minutes!)
#ModDiv(newtime!,60,seconds!)
#CastInt(seconds!,seconds!)
#Text(x!,y!,"<hours!>:<minutes!>:<seconds!>")
#Kill(newtime!)
#Kill(hours!)
#Kill(minutes!)
#Kill(seconds!)
}
#Showtime(2,2)
```
