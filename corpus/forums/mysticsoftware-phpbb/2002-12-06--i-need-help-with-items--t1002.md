---
kind: forum-thread
id: "mysticsoftware-phpbb/1002"
site: "mysticsoftware.net"
board: "forums.mysticsoftware.net (phpBB3)"
forum: null
skin: "phpbb"
thread_id: "1002"
title: "I need help with Items"
original_url: "http://forums.mysticsoftware.net/viewtopic.php?t=1002"
written: "2002-12-06T13:44:00"
last_post: "2002-12-08T11:41:00"
date_confidence: "exact"
captured: ["20021224130057"]
author: "New guy (J)"
repliers: ["Tosoto", "GameCharmer"]
authors: ["New guy (J)", "Tosoto", "GameCharmer"]
posts_present: 3
pages_present: []
pages_total: null
posts_per_page: null
complete: null
encoding: "utf-8"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/mysticsoftware.net/forums.mysticsoftware.net/viewtopic.php__t_1002_amp_", captured: "20021224130057", sha256: "99c825ff1f27c36b3f7b421d77b69f0b9cf4140f2630a1cd314bb93bd6127301", wayback_url: "https://web.archive.org/web/20021224130057/http://forums.mysticsoftware.net:80/viewtopic.php?t=1002&amp"}
links: []
---

# I need help with Items

### New guy (J) · 2002-12-06 13:44 · #P9375

Hello, I am having a little trouble with Items when I use the toolkit. I can create an Item (a sword etc.) and can pick it up and after I pick it up it disapears from the screen. However, once I leave the board and come back to it, the items picture or tile is still there even though the player can't pick it up. In the program I wrote for the item I included the #eraseItem and the #DestroyItem and it does do that, it's just that after the player leaves the board and comes back to it the tile is still there. What can I do?
Thanks

### Tosoto · 2002-12-07 02:43 · #P9390

Try using the #If commands and put the items in a chest
#if (beentochest1! = 0)
{
#giveitem("Sword.itm")
#wav("chest.wav")
#mwin("You found a Sword!");
#wait(a$)
#beentochest1!= 1
#end
}
#mwin("Empty")
#wait(a$)

### GameCharmer · 2002-12-08 11:41 · #P9438

if it's not an item in a chest though there is a very different approach.
first make your code like this
#getitem("item.tem")
#wav("whateversound.wav")
#mwin("Yay, you got an item!")
ok, now you should adjust your advanced properties for the tile. the vert last thing on the advanced list is an activation thing. Set it to once and where it says boardname, enter in your board's name, but you have to leave the numbers there. also for the graphic of the item being there, just set it on the advanced menu also.
