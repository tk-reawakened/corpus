---
kind: page
id: "mrgoldsoft.mysticsoftware.net/mrgoldsoft.mysticsoftware.net/shack/uploads/BattleMap2.1.prg"
site: "mrgoldsoft.mysticsoftware.net"
title: "World Battle Mapper 2.1"
original_url: "http://mrgoldsoft.mysticsoftware.net/shack/uploads/BattleMap2.1.prg"
written: null
date_confidence: "unknown"
updated: null
captured: ["20030902191339"]
author: null
repliers: []
authors: []
comments_present: 0
converter_version: "2"
source_captures:
  - {path: "wayback/mysticsoftware.net/mrgoldsoft.mysticsoftware.net/shack/uploads/BattleMap2.1.prg", captured: "20030902191339", sha256: "11164a80e3ed981e38bed48a304dbd5ee27b9561d331befb675af198c7738e52", wayback_url: "https://web.archive.org/web/20030902191339/http://mrgoldsoft.mysticsoftware.net/shack/uploads/BattleMap2.1.prg"}
---

# World Battle Mapper 2.1

```
* World Battle Mapper 2.1
* This is a Final Fantasy style BS
* based on World Battle Mapper 2.0 (hence the name)
* but works on all boards where fighting is allowed.
* Also works on all layers.
* Modified to work with my game,
* so change whatever you like.
* Does not require any plugins or methods.
* And is spelled correctly!
* Copyright owned by Mazza201.
***********************************************************************
* To use, simply set it as the fighting program.
#NewPlyr("start.tem") * Set to change the player graphic back to normal
#GetBoardTile(playerx[0]!, playery[0]!, playerlayer[0]!, tile$)
* Change the tile and background filenames to suit yourself
      #If(Tile$=="finalfantasy2.tst54") {#Fight(BoardSkill!, "field.bkg")}
      #If(Tile$=="finalfantasy2.tst62") {#Fight(BoardSkill!, "grass.bkg")}
      #If(Tile$=="finalfantasy2.tst67") {#Fight(BoardSkill!, "castle.bkg")}
      #If(Tile$=="finalfantasy2.tst17") {#Fight(BoardSkill!, "ground.bkg")}
      #If(Tile$=="default2.tst10") {#Fight(BoardSkill!, "house.bkg")}
      #If(Tile$=="finalfantasy2.tst65") {#Fight(BoardSkill!, "temple.bkg")}
      #If(Tile$=="finalfantasy2.tst19") {#Fight(BoardSkill!, "room.bkg")}
```
