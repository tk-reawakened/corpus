---
kind: page
id: "mysticsoftware.net/mysticsoftware.net/test.php?file=files/colorchange.prg&mode=6"
site: "mysticsoftware.net"
title: "#Method Textcolor(R!, G!, B!, endR!, endG!, endB!, textX!, textY!, text$)"
original_url: "http://www.mysticsoftware.net/test.php?mode=6&file=files/colorchange.prg"
written: null
date_confidence: "unknown"
updated: null
captured: ["20040818023818"]
author: null
repliers: []
authors: []
comments_present: 0
converter_version: "2"
source_captures:
  - {path: "wayback/mysticsoftware.net/test.php__mode_6_file_files_2Fcolorchange.prg", captured: "20040818023818", sha256: "ecb0798f83b5decccfd20683e6d7b9c15d567d9e6e81de84899dcf2cca8fe05b", wayback_url: "https://web.archive.org/web/20040818023818/http://www.mysticsoftware.net/test.php?mode=6&file=files%2Fcolorchange.prg"}
---

# #Method Textcolor(R!, G!, B!, endR!, endG!, endB!, textX!, textY!, text$)

#done!=1
:top
#ColorRGB(R!,G!,B!)
#Text(textX!, textY!, text$)
#If (R!>endR!)
R!=R!-1
#If (R!<endR!)
R!=R!+1
#If (G!>endG!)
G!=G!-1
#If (G!<endG!)
G!=G!+1
#If (B!>endB!)
B!=B!-1
#If (G!<endB!)
B!=B!+1
#If (R!=endR!)
#If (G!=endG!)
#If (B!=endB!)
#Branch(:end)
#Branch(:top)
:end
#Kill(R!)
#Kill(G!)
#Kill(B!)
#Kill(endR!)
#Kill(endG!)
#Kill(endB!)
#Kill(done!)
#Kill(text$)
#Kill(textX!)
#Kill(textY!)
