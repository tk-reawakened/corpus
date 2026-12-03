---
kind: forum-thread
id: "mysticsoftware-phpbb/1112"
site: "mysticsoftware.net"
board: "forums.mysticsoftware.net (phpBB3)"
forum: null
skin: "phpbb"
thread_id: "1112"
title: "Need Explanation"
original_url: "http://forums.mysticsoftware.net/viewtopic.php?t=1112"
written: "2003-01-17T10:46:00"
last_post: "2003-01-23T11:49:00"
date_confidence: "exact"
captured: ["20030524141740"]
author: "BlackDragon"
repliers: ["Rueben", "forsakenMarz"]
authors: ["BlackDragon", "Rueben", "forsakenMarz"]
posts_present: 6
pages_present: []
pages_total: null
posts_per_page: null
complete: null
encoding: "utf-8"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/mysticsoftware.net/forums.mysticsoftware.net/viewtopic.php__t_1112_amp_", captured: "20030524141740", sha256: "f912ef65497e27b280017a8884c6f6d00af9b8e29faa7327b8b3f306a0f212af", wayback_url: "https://web.archive.org/web/20030524141740/http://forums.mysticsoftware.net:80/viewtopic.php?t=1112&amp"}
links: []
---

# Need Explanation

### BlackDragon · 2003-01-17 10:46 · #P10736

In order to create '2 handed' weapons, i have done the following....
The item that is '2 handed' has this program run when it is equipted....
#GiveItem("other_2Handed.itm")
#Equip("Target",3,"other_2Handed.itm")
#X!=1
If the player tries to remove the "other_2Handed.itm" from the left hand slot, this program runs........
#If(X!=1)
{
#Equip("Target",3,"other_2Handed.itm")
}
#If(X!=0)
{
#Remove("Target",3)
#TakeItem("Other_2Handed.itm")
}
Finally, when the player removes the weapon that is '2 handed' from teh right hand, this program runs..
#X!=0
#Remove("Target",3)
The item named "other_2Handed.itm" does NOT become removed when the player removes the 2 handed weapon.... why is this?

### Rueben · 2003-01-17 13:44 · #P10744

Without seriously analysing the code ... because the commands are slightly buggy. Hmmm, maybe later I'll have a closer look, sorry, I'm whacked right now.

### forsakenMarz · 2003-01-17 18:06 · #P10753

Like Rueben, I haven't read the code. However, there's a method pack (I Think it's Martin's old one) at G's shack with two handed weapons, check that one out.

### BlackDragon · 2003-01-18 00:29 · #P10779

Actually that code was just rough, I was in a hurry. But thanks anyway, I'll check out that method.........

### BlackDragon · 2003-01-18 01:32 · #P10781

I't would be a lot easier just for someone to analyze the code closely, if anyone has time.....

### BlackDragon · 2003-01-23 11:49 · #P10913

Ok - I have it working now..
This program runs when the 2 handed weapon is equipted;
'Creates a blocking item and puts it on the left hand
#GiveItem("other_2Handed.itm")
#Equip("Target",3,"other_2Handed.itm")
This program runs when any shield is equipted;
'Removes the sword (and the blocking item), and takes the blocking item
#Remove("Target",4)
#ItemCount("other_2Handed.itm",Here!)
#If(Here!>0)
{
#For(Counter!=1;Counter!=<Here!;Counter!=Counter 1)
{
#TakeItem("other_2Handed.itm")
}
}
And finally, this program runs when the playr tries to remove the blocking item on the left hand;
' Removes the sword
#Remove("Target",4)
#TakeItem("other_2Handed.itm")
