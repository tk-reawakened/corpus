---
kind: page
id: "mrgoldsoft.mysticsoftware.net/mrgoldsoft.mysticsoftware.net/fallingrain.prg"
site: "mrgoldsoft.mysticsoftware.net"
title: "#If(empty!=0)"
original_url: "http://mrgoldsoft.mysticsoftware.net/fallingrain.prg"
written: null
date_confidence: "unknown"
updated: null
captured: ["20021220131225"]
author: null
repliers: []
authors: []
comments_present: 0
converter_version: "2"
source_captures:
  - {path: "wayback/mysticsoftware.net/mrgoldsoft.mysticsoftware.net/fallingrain.prg", captured: "20021220131225", sha256: "30b3281ba02ae3f8ea64d3943d1b69cdb4575175bf9cee92af37859792ae9bee", wayback_url: "https://web.archive.org/web/20021220131225/http://mrgoldsoft.mysticsoftware.net/fallingrain.prg"}
---

# #If(empty!=0)

```
#If(empty!=0)
{
 #SaveScreen()
 #ColorRGB(140,160,185)
 #for(makerain!=0;makerain!<=50;makerain!=makerain!+1)
 {
  #Random(608,raindropx[makerain!]!)
  #Random(480,raindropy1[makerain!]!)
  #raindropy2[makerain!]!=raindropy1[makerain!]!+8
  #drawline(raindropx[makerain!]!,raindropy1[makerain!]!,raindropx[makerain!]!,raindropy2[makerain!]!)
 }
 #GetCorner(cornerx!,cornery!)
}
:top
#If(empty!=0)
{
 #r2!=r1!+5
 #If(r2!>50){#r2!=50}
 #ColorRGB(140,160,185)
 #for(makerain!=r1!;makerain!<=r2!;makerain!=makerain!+1)
 {
  #x1!=raindropx[makerain!]!-2
  #x2!=raindropx[makerain!]!+2
  #restorescreen(x1!,raindropy1[makerain!]!,x2!,raindropy2[makerain!]!,x1!,raindropy1[makerain!]!)
  #raindropy1[makerain!]!=raindropy2[makerain!]!
  #raindropy2[makerain!]!=raindropy2[makerain!]!+8
  #If(raindropy2[makerain!]!>350)
  {
   #Random(608,raindropx[makerain!]!)
   #Random(100,raindropy1[makerain!]!)
   #raindropy2[makerain!]!=raindropy1[makerain!]!+8
  }
  #drawline(raindropx[makerain!]!,raindropy1[makerain!]!,raindropx[makerain!]!,raindropy2[makerain!]!)
 }
 #r1!=r2!
 #If(r1!=50){#r1!=0}
}
#If(empty!=0)
{
 #GetCorner(cx!,cy!)
 #If(cx!~=cornerx!)
 {
  #ForceRedraw()
  #SaveScreen()
  #cornerx!=cx!
 }
 #If(cy!~=cornery!)
 {
  #ForceRedraw()
  #SaveScreen()
  #cornery!=cy!
 }
}
#branch(:top)
```
