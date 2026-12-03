---
kind: page
id: "mysticsoftware.net/mysticsoftware.net/test.php?file=uploads/BattleMap2.1.prg&mode=6"
site: "mysticsoftware.net"
title: "World Battle Mapper 2.1"
original_url: "http://www.mysticsoftware.net/test.php?mode=6&file=uploads/BattleMap2.1.prg"
written: null
date_confidence: "unknown"
updated: null
captured: ["20040912145446"]
author: null
repliers: []
authors: []
comments_present: 0
converter_version: "2"
source_captures:
  - {path: "wayback/mysticsoftware.net/test.php__mode_6_file_uploads_2FBattleMap2.1.prg", captured: "20040912145446", sha256: "ae262fa8575f6718fc99b36ff9a0d6213e460a0e0add06430cf3c3564aa86d93", wayback_url: "https://web.archive.org/web/20040912145446/http://www.mysticsoftware.net/test.php?mode=6&file=uploads%2FBattleMap2.1.prg"}
---

# World Battle Mapper 2.1

* This is a Final Fantasy style BS
* based on World Battle Mapper 2.0 (hence the name)
* but works on all boards where fighting is allowed.
* Also works on all layers.
* Modified to work with my game,
* so change whatever you like.
* Does not require any plugins or methods.
* And is spelled correctly!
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
