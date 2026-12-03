---
kind: forum-thread
id: "toolkitzone-forums/26048"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "Legacy Support"
skin: "phpbb2"
thread_id: "26048"
title: "About items on board"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=26048"
written: "2005-12-24T12:16:00"
last_post: "2005-12-28T19:35:00"
date_confidence: "exact"
captured: ["20060307205717", "20060319213338", "20060319222809", "20060320044945", "20060320060429", "20060320133933"]
author: "imprulz"
repliers: ["Hubert Cumberdale"]
authors: ["imprulz", "Hubert Cumberdale"]
posts_present: 2
pages_present: [1]
pages_total: 1
posts_per_page: 15
complete: true
encoding: "utf-8"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__p_282357_amp_3Bsid_cad13df95b73f649347301b933478a1e", captured: "20060319213338", sha256: "444d0b7271bce59c67d2ef1d98e98b6de2d3783e0b9e123be9d19b4b85ce26b2", wayback_url: "https://web.archive.org/web/20060319213338/http://toolkitzone.com/forums/viewtopic.php?p=282357&amp%3Bsid=cad13df95b73f649347301b933478a1e"}
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__p_283533", captured: "20060320044945", sha256: "594434d20f6d56710310096c2ea9b3fa50bf78d7001d6c7a5adc6368b2f9d0ef", wayback_url: "https://web.archive.org/web/20060320044945/http://toolkitzone.com/forums/viewtopic.php?p=283533"}
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__p_283533_amp_3Bsid_06e0f790333e23d2463ff11405c7f78a", captured: "20060320133933", sha256: "ee3c6e8f3c1a0ba29938a263e57df9a7eeb0223b7f264bc3453eceb326811e25", wayback_url: "https://web.archive.org/web/20060320133933/http://toolkitzone.com/forums/viewtopic.php?p=283533&amp%3Bsid=06e0f790333e23d2463ff11405c7f78a"}
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_26048_amp_3Bsid_06e0f790333e23d2463ff11405c7f78a", captured: "20060307205717", sha256: "b841138c147babac4d092eb16d8ff59a619dba31d1f5e6482392a8e7aee8750e", wayback_url: "https://web.archive.org/web/20060307205717/http://toolkitzone.com/forums/viewtopic.php?t=26048&amp%3Bsid=06e0f790333e23d2463ff11405c7f78a"}
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_26048_amp_3Bview_next_amp_3Bsid_cad13df95b73f649347301b933478a1e", captured: "20060319222809", sha256: "8a9c7ae82a20ff0ce6a016ce275c0c8ce2b607cf43d18c364e9604e73c4ea466", wayback_url: "https://web.archive.org/web/20060319222809/http://toolkitzone.com/forums/viewtopic.php?t=26048&amp%3Bview=next&amp%3Bsid=cad13df95b73f649347301b933478a1e"}
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_26048_amp_3Bview_previous_amp_3Bsid_50648166e5218b431f2f42837d3e3356", captured: "20060320060429", sha256: "cd34fa642ca7b04c01b46e4215f461827e419ff263ff18eb8689cfed6a6ded68", wayback_url: "https://web.archive.org/web/20060320060429/http://toolkitzone.com/forums/viewtopic.php?t=26048&amp%3Bview=previous&amp%3Bsid=50648166e5218b431f2f42837d3e3356"}
links: []
---

# About items on board

### imprulz · 2005-12-24 12:16 · #B282357

do you need an rpg code when you put items on board and you can pick them up and keep it? I tried putting an item on board, but whenever i walk on it in order to pick it up, i always get bumped into it and i cant pick it at all... pls help?
thnks in advance!!

### Hubert Cumberdale · 2005-12-28 19:35 · #B283533

**Code:**

```
#giveitem("Item Name")
```

You should also Read all the command available to you carefully. They're sorted by type I think so any more command like this should be easy to find. If you're having trouble figuring out how to use a command, look for the explanation and how to use it in the help manual.
