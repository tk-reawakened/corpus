---
kind: forum-thread
id: "toolkitzone-forums/11345"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "suggestions, bugs and general questions"
skin: "phpbb2"
thread_id: "11345"
title: "New #Push/#PushItem functionality"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=11345"
written: "2004-11-14T12:04:00"
last_post: "2004-11-14T17:18:00"
date_confidence: "exact"
captured: ["20050122222851"]
author: "Delano"
repliers: ["Akura_TheDragonBlader", "Rueben", "Colin"]
authors: ["Delano", "Akura_TheDragonBlader", "Rueben", "Colin"]
posts_present: 4
pages_present: [1]
pages_total: 1
posts_per_page: 15
complete: true
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_11345", captured: "20050122222851", sha256: "53867ec15e4b74dfcff2115b68e351d659b146a3eb430b35d62826305117aa4d", wayback_url: "https://web.archive.org/web/20050122222851/http://www.toolkitzone.com/forums/viewtopic.php?t=11345"}
links: []
---

# New #Push/#PushItem functionality

### Delano · 2004-11-14 12:04 · #B125074

Currently, it's quite difficult to get npc's walking simultaneously - at the moment the only way is via threads (for instance, wandering npcs), and even then commands with multiple moves (e.g. #Push("n,e,s,w")) cause other moving objects to freeze. Combinations of #ItemStep/#ItemLocation etc. work to a better degree, but are not ideal.
With the introduction of individual character speeds, it became necessary to rewrite the movement routines, which has created the opportunity to better handle multiple moving characters.
As a result, the following are now possible:
1) #MultiRun can now be used to make multiple items and players move at the same time.
Movement begins after the closing bracket of #MultiRun.
e.g.

**rpgcode:**

```
MultiRun()

{

     Push("n,n,ne,e,e,se,sw,w")

     PushItem(0, "w,w,w,sw,nw,n")

     PushItem(1, "s")

}
```

With this code used in a standard program, all movement begins at the same time and the program waits until the last item/player finishes moving to run the next line of the program after #MultiRun.
Note that any other commands placed inside #MultiRun would execute before any movement started.
This use of #MultiRun is in addition to its current use for drawing to the RenderNow! canvas.
2) #Push/#PushItem in a thread no longer prevents other items/players moving.
For instance, you can program an npc to continuously walk a set path without interrupting player movement:

**rpgcode:**

```
Until(forever!)

{

     PushItem(0, "n,ne,e,se,s,sw,w,nw")

}
```

Such a program ran as a thread or as the "program to run whilst item is on board" will push item 0 round in circles, as if it were a wandering item. You could use this to program a complex path for an npc to walk along instead of using #Wander, or use it in conjunction with the return string of #PathFind, for instance.
This will be implemented in the next release, 3.0.5. Any comments or suggestions for player and item movement would be great!

### Akura_TheDragonBlader · 2004-11-14 13:30 · #B125090

I take it the #Wander command isn't used in such a program? If not, it wouldn't be hard to write method for random moving anyway. Hell, I'll do it right now:

**rpgcode:**

```
Autolocal()

Until(forever!)

{

     Multirun()

     {

          Getdir(1)

          Pushitem(0, dir[0]!) //Put more lines for more items

          Pushitem(1, dir[1]!)

     }

}

Method Getdir(numberofitems!)

{

     For(x=0; x&gt;numberofitems!; x++)

     {

          dir[x]! = Random(4) + 1

     }

}
```

Ok, so that's not the best way to go about (ab)using it, but still a nice feature.

### Rueben · 2004-11-14 17:02 · #B125141

Hmmm, I thought KSNiloc had already done this for 3.04, but I might be wrong ... either it was delayed or got removed in the compiling/bug-testing process. Still, very useful!

### Colin · 2004-11-14 17:18 · #B125149

For clarification, I just worked some things: Delano has overhauled all movement stuff.
