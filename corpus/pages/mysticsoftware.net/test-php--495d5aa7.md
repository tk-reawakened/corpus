---
kind: page
id: "mysticsoftware.net/mysticsoftware.net/test.php?file=files/gametime.prg&mode-6="
site: "mysticsoftware.net"
title: "www.mysticsoftware.net"
original_url: "http://www.mysticsoftware.net/test.php?mode-6=&file=files/gametime.prg"
written: null
date_confidence: "unknown"
updated: null
captured: ["20040818023744"]
author: null
repliers: []
authors: []
comments_present: 0
converter_version: "2"
source_captures:
  - {path: "wayback/mysticsoftware.net/test.php__mode-6__file_files_2Fgametime.prg", captured: "20040818023744", sha256: "b3a569a6f18f1ceeae887ce8666ebf6da7d383d2e46979d6e2d49ea4885450ef", wayback_url: "https://web.archive.org/web/20040818023744/http://www.mysticsoftware.net/test.php?mode-6=&file=files%2Fgametime.prg"}
---

# www.mysticsoftware.net

*********************************
******www.mysticsoftware.net*****
*********************************
**#FadeRect designed by Triuken**
*********************************
****The above portion of this****
**program must remain intact or**
****you will be violating the****
*********************************
*Example Program using #GameTime!
*********************************
*#GameTime()
*#GetGP(doppel!)
*#Text(32,42.8,"Gold:<doppel!>")
*#Text(46,42.8,"Days:<day!> Time:<hour!>:<min!>")
*********************************
#Method GameTime()
#ttime!=GameTime!
#CastInt(ttime!,ttime2!)
#hour2!=ttime2!/3600
#min2!=ttime2!/60
#day2!=ttime2!/86400
#CastInt(hour2!,hour!)
#CastInt(min2!,min!)
#CastInt(day2!,day!)
:time
#IF(hour!>23)
#hour!=hour!-24
#Fbranch(:time)
#If(min!>59)
#min!=min!-60
#Fbranch(:time)
**********NOTE**********
*To do FF type time (ie hours:minutes, without days)
*just comment out the entire #IF(hour!)etc command and don\'t put in the
*day! variable in the #Text command that displays time, example:
*comment it out like this...
*#IF(hour!>23)
*{
*#hour!=hour!-24
*#Fbranch(:time)
*}
************************
*and the Text command should look like this...
*#Text(46,42.8,"Time:<hour!>:<min!>")
