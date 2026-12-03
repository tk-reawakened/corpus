---
kind: forum-thread
id: "toolkitzone-forums/6698"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "toolkit 3.x"
skin: "phpbb2"
thread_id: "6698"
title: "NPC's walk to fast in the animations"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=6698"
written: "2004-08-04T13:06:00"
last_post: "2004-08-09T01:41:00"
date_confidence: "exact"
captured: ["20040906182135", "20040907231259"]
author: "Iamaguest"
repliers: ["TheSpinningBrain", "zeno"]
authors: ["Iamaguest", "TheSpinningBrain", "zeno"]
posts_present: 3
pages_present: [1]
pages_total: 1
posts_per_page: 15
complete: true
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__p_71909_amp_", captured: "20040906182135", sha256: "d37f688989a33879423a3badf001e51c6c21245c6127c4670ba2284eb3c9cea2", wayback_url: "https://web.archive.org/web/20040906182135/http://www.toolkitzone.com/forums/viewtopic.php?p=71909&amp="}
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_6698_amp_", captured: "20040907231259", sha256: "cd5d93b7760aa4576f7434ebf5b6457b733a4fe3545176eae8516eb20584cb79", wayback_url: "https://web.archive.org/web/20040907231259/http://www.toolkitzone.com:80/forums/viewtopic.php?t=6698&amp"}
links: []
---

# NPC's walk to fast in the animations

### Iamaguest · 2004-08-04 13:06 · #B69515

I have tk3.03c
whenever i create an npc that can walk and interact with my other characters,they like apppear where i tell them to walk...they walk way to fast...I ajusted the speed of them but is still does it...this never happened in tk2.
HELP WHY IS IT DOING THIS? Sad

### TheSpinningBrain · 2004-08-06 18:16 · #B70908

Hmm. I've had a similar problem. In my battle scenes, the animations would run much too fast. I fixed this by making each animation have five frames (0, 1, 2, 3, 4). They ran at the correct speed after I did that. I also found that if I had five frames in my walking animations, it animated more smoothly. I do not know why this happens, I suspect that it's a bug.

### zeno · 2004-08-09 01:41 · #B71909

thanks a lot...i will try that
_________________
I am the best thats all there is to it.
