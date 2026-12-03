---
kind: forum-thread
id: "toolkitzone-forums/30271"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "Newbie Haven"
skin: "phpbb2"
thread_id: "30271"
title: "Help! Need help with toolkit!"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=30271"
written: "2006-06-05T15:58:00"
last_post: "2006-06-06T02:05:00"
date_confidence: "exact"
captured: ["20060612042901"]
author: "Malegnis"
repliers: ["DarkMoon"]
authors: ["Malegnis", "DarkMoon"]
posts_present: 2
pages_present: [1]
pages_total: 1
posts_per_page: 15
complete: true
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_30253_view_next", captured: "20060612042901", sha256: "050724c3c0431c5345a60162cdf6203a37beca4343ce93743215ede9f3beb5b8", wayback_url: "https://web.archive.org/web/20060612042901/http://www.toolkitzone.com/forums/viewtopic.php?t=30253&view=next"}
links: []
---

# Help! Need help with toolkit!

### Malegnis · 2006-06-05 15:58 · #B325102

ambiant effects are the only kind build in. its in board lighting

### DarkMoon · 2006-06-06 02:05 · #B325234

You could also make some methods or something and thread them into the boards.
Here's an example for rain:

**Code:**

```
method drawRain()

{

   saveScreen

   for(i!=0;i!<10;i!=i!+1)

   {

      random(608,rx[i!]!)

      random(440,ry[i!]!)

      ry2[i!]!=ry[i!]!+100

      drawLine(rx[i!]!,ry[i!]!,rx[i!]!,ry2[i!]!)

   }

   restoreScreen

   for(i!=0;i!<10;i!=i!+1)

   {

      rx[i!]!=rx[i!]!+157

      ry[i!]!=ry[i!]!+150

      ry2[i!]!=ry2[i!]!+150

      drawLine(rx[i!]!,ry[i!]!,rx[i!]!,ry2[i!]!)

   }

   restoreScreen

}
```
