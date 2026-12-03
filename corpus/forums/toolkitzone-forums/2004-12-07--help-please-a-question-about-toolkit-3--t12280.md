---
kind: forum-thread
id: "toolkitzone-forums/12280"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "rpg code"
skin: "phpbb2"
thread_id: "12280"
title: "Help please, a question about toolkit 3....."
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=12280"
written: "2004-12-07T17:21:00"
last_post: "2004-12-07T19:56:00"
date_confidence: "exact"
captured: ["20050106135357"]
author: "Ivan"
repliers: ["Levi", "TheCPPFreak220"]
authors: ["Ivan", "Levi", "TheCPPFreak220"]
posts_present: 3
pages_present: [1]
pages_total: 1
posts_per_page: 15
complete: true
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_12280_amp_", captured: "20050106135357", sha256: "00723b1ecfa810cc5909b0e03f54a40462b9beb8fda9ecdcd3daf198cd523cff", wayback_url: "https://web.archive.org/web/20050106135357/http://www.toolkitzone.com/forums/viewtopic.php?t=12280&amp="}
links: []
---

# Help please, a question about toolkit 3.....

### Ivan · 2004-12-07 17:21 · #B136034

Ok reason why i'm posting here is beccause there are no coding or help forums on this site and i went to the customise tool and clicked show for everything still no help forums.
Anyway my real questing is, and i believe this is possible maybe i asked before but i forgot already. ANyway can I make an encounter like this- Enemys spawn on the board randomely and you actually see them and maybe when you are like 5-6 tiles away they see you and run towards you and then you get into a battle the old ff style way. So this would be kind of advanced AI since when they see you from 6-7 tiles away they would go towards you. If this is not possible it would be cool to make some advancements in toolkit so you could.... but i am not a coder yet and i know its hard on the tk developer team. Anyway thanks ahead of time.

### Levi · 2004-12-07 17:45 · #B136048

I belive it is possible. Turn off the random encounters from the main file so that simply stepping on a tile at the wrong time doesn' t send you into battle. Then for each board use the same board driven program. You determin if the program is board driven or what.
From there it will be a multitasking program, speaking from TK2 I'm not sure but in TK3 you could use threading as well. This program randomly decides how long to wait between a designated number of seconds to pop up random monsters. Each monster, an item, is run by a program that also multitasks and purposly looks for the user. I'm not sure about the exact coding but that is the general idea of how to go about it.

### TheCPPFreak220 · 2004-12-07 19:56 · #B136095

**Code:**

```

ItemLocation(<item_num>!, itemx!, itemy!, layer!) // get current item location

PathFind(itemx!, itemy!, playerX[0]!, playerY[0]!, dest$) // find the path to the player from the item

len! = Length(dest$) // get the length of the string

len! -= len! / 2 - 1 // subtract the comma count from the string length

if(len! == 7) // if the legth of the string is 7, the player is 7 tiles away, so go to him

{

  PushItem(<item_num>!, dest%) // moves item

}
```

That would work for the item multitasking for each monster.
