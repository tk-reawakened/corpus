---
kind: forum-thread
id: "toolkitzone-forums/11477"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "rpg code"
skin: "phpbb2"
thread_id: "11477"
title: "Character Select?"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=11477"
written: "2004-11-18T02:20:00"
last_post: "2004-11-23T03:20:00"
date_confidence: "exact"
captured: ["20050122223055"]
author: "forsaken"
repliers: ["Nick", "reignofmagic", "Dont_Think_So", "Koh Wei Zane", "casper323", "Dark_sage"]
authors: ["forsaken", "Nick", "reignofmagic", "Dont_Think_So", "Koh Wei Zane", "casper323", "Dark_sage"]
posts_present: 14
pages_present: [1]
pages_total: 1
posts_per_page: 15
complete: true
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_11477_amp_", captured: "20050122223055", sha256: "073e3c0f94c7880274e33ae79210ed9e155ad9cfbdf1e8af7f9e6b20f850fc5e", wayback_url: "https://web.archive.org/web/20050122223055/http://www.toolkitzone.com/forums/viewtopic.php?t=11477&amp="}
links: []
---

# Character Select?

### forsaken · 2004-11-18 02:20 · #B126593

How would you make it so that at the start you can do a character select?

### Nick · 2004-11-18 02:54 · #B126603

Call me pessimistic, but this isn't advanced RPG Code.

### reignofmagic · 2004-11-18 04:46 · #B126658

Very, VeRy, VERY simple one:

**rpgcode:**

```
RemovePlayer("Main Char Name")

Mwin("Pick your character:")

Mwin("K - Knight")

Mwin("M - Mage")

Wait(a$)

If(a$ == "K")

{

     AddPlayer("knight.tem")

     End()

}

If(a$ == "M")

{

     AddPlayer("mage.tem")

     End()

}
```

### forsaken · 2004-11-18 04:49 · #B126660

ahh nice thanks !!

### forsaken · 2004-11-18 05:13 · #B126666

well it works but how would you make it so if they press spacebar it dosent do anything

### Dont_Think_So · 2004-11-18 05:22 · #B126668

Mwin("Select your class!")
Mwin("K == Knight")
Mwin("M == Mage")
Waitletter$ = ""
While(Waitletter$ ~= "K" && Waitletter$ ~= "M")
{
Waitletter$ = Wait()
}
If(Waitletter$ == "K")
{
Addplayer("knight.tem")
}
If(Waitletter$ == "M")
{
Addplayer("mage.tem")
}

### Koh Wei Zane · 2004-11-18 07:20 · #B126691

There's one in EB's Program Pack.

### forsaken · 2004-11-18 23:26 · #B126914

ya i made my own thanks for help

### casper323 · 2004-11-20 00:28 · #B127351

sounds easy for me too Cool hehe

### Dark_sage · 2004-11-23 00:51 · #B128719

would i put that in the start up program?

### Dont_Think_So · 2004-11-23 00:52 · #B128720

If you wanted to select your character in the start program, yes.

### Dark_sage · 2004-11-23 00:58 · #B128726

So i put the code at the bottem of the story

### Dont_Think_So · 2004-11-23 02:31 · #B128777

yup, before the }.

### Dark_sage · 2004-11-23 03:20 · #B128811

thx
