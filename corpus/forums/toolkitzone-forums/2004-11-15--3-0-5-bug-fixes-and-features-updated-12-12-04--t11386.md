---
kind: forum-thread
id: "toolkitzone-forums/11386"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "suggestions, bugs and general questions"
skin: "phpbb2"
thread_id: "11386"
title: "3.0.5 Bug Fixes and Features [Updated 12/12/04]"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=11386"
written: "2004-11-15T18:19:00"
last_post: "2004-11-16T22:24:00"
date_confidence: "exact"
captured: ["20041215093937"]
author: "Delano"
repliers: ["Compugeek"]
authors: ["Delano", "Compugeek"]
posts_present: 2
pages_present: [1]
pages_total: 1
posts_per_page: 15
complete: true
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_11386", captured: "20041215093937", sha256: "d3d13b092c2cbebe27a75f456425a1b00bfd0c5e0b5798346ccf246f115f35e1", wayback_url: "https://web.archive.org/web/20041215093937/http://www.toolkitzone.com/forums/viewtopic.php?t=11386"}
links:
  - {url: "http://www.toolkitzone.com/fileman.php?id=3&file=865", status: "captured", local: "wayback/toolkitzone.com/fileman.php__id_3_file_865"}
  - {url: "http://www.toolkitzone.com/forums/viewtopic.php?t=11345", status: "captured", local: "wayback/toolkitzone.com/forums/viewtopic.php__t_11345"}
  - {url: "http://www.toolkitzone.com/forums/viewtopic.php?t=9015", status: "never-captured", local: null}
---

# 3.0.5 Bug Fixes and Features [Updated 12/12/04]

### Delano · 2004-11-15 18:19 · #B125593

TK3 3.0.5
Release: Unconfirmed, estimated mid/late December
It's about time we started collecting together the bug fixes in 3.0.4, and the new additions and features completed, for 3.0.5.
If the developers could post their fixes and feature additions as and when they're completed, that would be great. Please don't post any bug reports here, this is purely a devers' topic! Razz
Trans3
Bug Fixes
+ #Push/#PushItem moved objects too fast with no control of speed.
+ #ItemLocation sometimes returned wrong co-ordinates.
+ Boards smaller than the screen began centred, but jumped to the top/left of the screen when scrolling started.
+ Black boxes sometimes appeared for players/items when entering a new board.
+ 'Under' tile transluscency problems in pixel movement fixed.
+ Walking against a solid tile, the player didn't change direction (if he was facing a different direction to the wall).
+ #Bold/#Italics/#Underline fixed.
New Additions
+ #MultiRun can now be used to make multiple items and players move at the same time.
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

All movement begins at the same time, and the program waits until the last item/player finishes moving to run the next line of the program after #MultiRun.
+ #Push/#PushItem in a thread no longer prevents other items/programs/players moving.
For instance, you can program an npc to continuously walk a set path without interrupting player movement:

**rpgcode:**

```
While(forever!)

{

     PushItem(0, "n,ne,e,se,s,sw,w,nw")

}
```

Such a program ran as a thread or as the "program to run whilst item is on board" will push item 0 round in circles, as if it were a wandering item.
-Link: <http://www.toolkitzone.com/forums/viewtopic.php?t=11345>
+ Individual character speeds
Each player and item can be assigned a separate speed in the editor and through rpgcode. The speed setting is given in fractions of seconds to normalise the speed on all machines; slow machines will attempt to get as close to these times as possible, although this may result in no apparent difference in speed (between objects of different speeds) in some cases.
PlayerSpeed(player!, speed!)
ItemSpeed(item!, speed!)
#GameSpeed has not been removed. It still allows you to control the overall speed of the game, for instance: if you want characters to move faster than they have been programmed to (since all characters are now synced).
#GameSpeed(1 to 4) increase the overall speed, whilst #Gamespeed(-1 to -4) decrease the speed (may change).
-Link: <http://www.toolkitzone.com/forums/viewtopic.php?t=9015>
+ Isometric pixel movement now works.
[12/12/04]
+ #GetTextWidth(text$), #GetTextHeight(text$) functions added. These return the pixel width or height, respectively, of the indicated string as rendered with the current font style. [by Shao]
Toolkit3
Bug Fixes
+ Open editors close when opening a new project.
+ File tree really lists alphabetically, new files appear in the tree.
+ Advanced tileset editor no longer crashes when trying to drag the last tile in a set around its' window.
+ "Select Color" dialog box in tile editor fixed.
New Additions
[12/12/04]
+ Autotiling, by Shao
aka terraforming, implemented in the board editor. Supports both 2d and iso boards, draw and eraser tools (no fill support.)
-Link: [Click here to get a head start creating autotilesets.](http://www.toolkitzone.com/fileman.php?id=3&file=865)

### Compugeek · 2004-11-16 22:24 · #B125959

OK, since no one has heard anything from me yet, I am reworking the sidebars that appear on the right side of the TK3 main window, mainly to make it easier to develop in the future. That part is almost done and I am smoothing out the last of the glitches with that. Also, I am adding a Help sidebar to make it easy to look up RPGCode commands and put the help files to good use. I hope that everything will go as planned, and if so these should be ready in plenty of time for Christmas Smile
