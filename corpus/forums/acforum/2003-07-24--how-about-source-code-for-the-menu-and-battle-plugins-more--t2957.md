---
kind: forum-thread
id: "acforum/2957"
site: "rpgtoolkit.com"
board: "rpgtoolkit.com acforum"
forum: null
skin: "acforum"
thread_id: "2957"
title: "How about source code for the Menu and Battle plugins? (more)"
original_url: "http://rpgtoolkit.com/cgi-bin/acforum.cgi?forum=990&mode=1&msg=2957"
written: "2003-07-24T18:56:00"
last_post: "2003-07-25T11:41:00"
date_confidence: "exact"
captured: ["20030901124634", "20030901175210"]
author: "mystinar"
repliers: ["ersuis"]
authors: ["mystinar", "ersuis"]
posts_present: 2
pages_present: []
pages_total: null
posts_per_page: null
complete: false
encoding: "utf-8"
converter_version: "2"
gaps:
  - {page: null, start: null, end: null, url: "http://rpgtoolkit.com/cgi-bin/acforum.cgi?forum=990&mode=1&msg=2861", reason: "capture-failed", note: "earlier post in this thread (msg 2861)"}
source_captures:
  - {path: "wayback/rpgtoolkit.com/cgi-bin/acforum.cgi__forum_990_mode_1_msg_2957", captured: "20030901124634", sha256: "e32ea67b2f43e951e3f97214d73d92f30d09d007804263feac4ed7f592b9cb55", wayback_url: "https://web.archive.org/web/20030901124634/http://rpgtoolkit.com/cgi-bin/acforum.cgi?forum=990&mode=1&msg=2957"}
  - {path: "wayback/rpgtoolkit.com/cgi-bin/acforum.cgi__forum_990_mode_1_msg_2961", captured: "20030901175210", sha256: "c783d5ca1becb92f04c8ad333dfef309dcd0edab0a97958fb3e1435b7fe633e7", wayback_url: "https://web.archive.org/web/20030901175210/http://rpgtoolkit.com/cgi-bin/acforum.cgi?forum=990&mode=1&msg=2961"}
links:
  - {url: "http://www.mozilla.org/products/firebird/", status: "external", local: null}
  - {url: "http://www.sourceforge.net", status: "external", local: null}
---

# How about source code for the Menu and Battle plugins? (more)

> [!missing] gap:earlier · http://rpgtoolkit.com/cgi-bin/acforum.cgi?forum=990&mode=1&msg=2861 · capture-failed
> earlier post in this thread (msg 2861) was not recovered.

### mystinar · 2003-07-24 18:56 · #A990-2957

That would be so we could customize them, without having to remake them. I would redesign the battle system's combat algorythms. Something like this:
Damage = Logorythmic_Root * FP, - Avg_(DP + (DP X Logorythmic_Root))
Other things could be done, like adding support for various statistics, such as Magic FP and DP, Speed, Accuracy and Evade, and other things.
Oh, and I think the next release should be an alpha, because I can't get anything done tile-wise with this version, and TST-tool is a piece of crap. You can't select a transparent color, and you have to flip each image vertically before converting it. It needs to be updated.
Mystinar, the watery world of arcane secrets...

### ersuis · 2003-07-25 11:41 · #A990-2961

**In addition to the...(more)**

Source for menu and battle plugins, just release the whole plugin SDK. :p

---

-Curt

[Ditch Internet Explorer. Get Mozilla Firebird.](http://www.mozilla.org/products/firebird/)
[SourceForge.net - Need free software? Check the projects here.](http://www.sourceforge.net)
