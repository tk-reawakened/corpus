---
kind: page
id: "mysticsoftware.net/mysticsoftware.net/askxorlak.php?mode=1&question=11"
site: "mysticsoftware.net"
title: "How do I tag characters in battle like in Final Fantasy X?"
original_url: "http://mysticsoftware.net/askxorlak.php?mode=1&question=11"
written: null
date_confidence: "unknown"
updated: null
captured: ["20040505104021"]
author: null
repliers: []
authors: []
comments_present: 0
converter_version: "2"
source_captures:
  - {path: "wayback/mysticsoftware.net/askxorlak.php__mode_1_question_11", captured: "20040505104021", sha256: "bb89ce5959cea1f6cf838bc0aa8b4ddf0b843394967ac30270aa749aca8c0318", wayback_url: "https://web.archive.org/web/20040505104021/http://mysticsoftware.net/askxorlak.php?mode=1&question=11"}
---

# How do I tag characters in battle like in Final Fantasy X?

This really depends on how you're doing your battle system. If you load temp variables for each character in battle, it will just be a matter of replacing the swaped character's values with the new character's values and redrawing the new player to the screen.
Hmmm... with the default battle system I don't think this will work. You could try making a special move with #removeplayer and #restoreplayer to make the swap, but that might cause strange things to happen (might be fun to give it a try though, heh...).
