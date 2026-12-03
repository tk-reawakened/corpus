---
kind: forum-thread
id: "toolkitzone-forums/30428"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "RPG Code"
skin: "phpbb2"
thread_id: "30428"
title: "Restore Screen ~solved~ ... i think"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=30428"
written: "2006-06-10T20:47:00"
last_post: "2006-06-11T22:05:00"
date_confidence: "exact"
captured: ["20060612065359"]
author: "BanOle"
repliers: ["THeanimeguy", "ddl2829", "UltimaWizard", "EnvoyRising"]
authors: ["BanOle", "THeanimeguy", "ddl2829", "UltimaWizard", "EnvoyRising"]
posts_present: 9
pages_present: [1]
pages_total: 1
posts_per_page: 15
complete: true
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_30439_view_next", captured: "20060612065359", sha256: "0ef987cc2ccb7c777a46a732d15cf903c62aa00a7fcc956dcfac4015af4aac54", wayback_url: "https://web.archive.org/web/20060612065359/http://www.toolkitzone.com/forums/viewtopic.php?t=30439&view=next"}
links:
  - {url: "http://z7.invisionfree.com/rpgcode_school/index.php?showtopic=20", status: "external", local: null}
---

# Restore Screen ~solved~ ... i think

### BanOle · 2006-06-10 20:47 · #B326367

Any text placed in a message window, be it NPC chit-chat or even the default "your story goes here..." message, never seems to go away. It just layers itself on top of one another creating an unreadable jumble. I have experimented with the mwinCls() command, but it does not seem to help. I am sure I am missing something very basic, any suggestions? Thank you

### THeanimeguy · 2006-06-10 20:59 · #B326372

clear()

### ddl2829 · 2006-06-10 21:04 · #B326374

that clears the whole screen. i dont know how your typing the code but it should look like this:

**Code:**

```

mwin("hello, this is one line of text")

mwin("this is on the next line")

wait()

mwincls() //clear the mwin

mwin("this made a new mwin and this is at the top")
```

### BanOle · 2006-06-10 22:18 · #B326385

I am very thankful for such quick assistance. I cut and pasted your suggestions into a new program and tested it (as something for my lone NPC to say). Unfortunatly it only added to the jumble. I have found the only thing that clears my message windows is to restart my computer. Unfortunately as soon as the tool kit is up and running, text immediately begins to pile up.

### ddl2829 · 2006-06-10 22:20 · #B326386

something is corrupted then, re install the tk

### UltimaWizard · 2006-06-11 01:18 · #B326435

There's also ForceRedraw(), which is much better than Clear(). Of course, you'd also benefit from learning to custom-code your own Mwin system...it gives you far greater freedom than just having to rely on the premade Mwins and you'll become more familiar with RPGCode.

### ddl2829 · 2006-06-11 03:34 · #B326468

**UltimaWizard wrote:**

> There's also ForceRedraw(), which is much better than Clear(). Of course, you'd also benefit from learning to custom-code your own Mwin system...it gives you far greater freedom than just having to rely on the premade Mwins and you'll become more familiar with RPGCode.
>

in fact, make your own non crappy mwin from this tutorial!
<http://z7.invisionfree.com/rpgcode_school/index.php?showtopic=20>

### BanOle · 2006-06-11 17:22 · #B326580

I would like to thank everyone for their help. It looks like I now have quite a few avenues from which I can approach this problem, as well as knowledge of where I can find the resources to solve future problems. I probably should have started there first, but was carried away with blind enthusiasm.
Thank you.

### EnvoyRising · 2006-06-11 22:05 · #B326658

nothings corrupt. Instead of intire code, what should have been said is "anyt time you want to clear a message box, add "mwincls()" as the NEXT line of code, ie, UNDER your mwin() statement.
The fact that you c/p leads me to assume you didn't read the comments IN the code, otherwise, you might have known why it only ADDED to the problem.
Lastly, there is NO REASON ON EARTH you should ever have to restart your computer just to get toolkit to stop running. IF nothing else works, you should merely be able to ctrl+alt+delete. If it's not in the programs tab, it'll be under processes under trans2/trans3...least I think so.
