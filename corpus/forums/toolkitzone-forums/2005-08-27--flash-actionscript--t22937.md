---
kind: forum-thread
id: "toolkitzone-forums/22937"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "Programming"
skin: "phpbb2"
thread_id: "22937"
title: "Flash actionscript"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=22937"
written: "2005-08-27T16:57:00"
last_post: "2005-08-27T16:57:00"
date_confidence: "exact"
captured: ["20051112090601"]
author: "Dragen"
repliers: []
authors: ["Dragen"]
posts_present: 1
pages_present: [1]
pages_total: 1
posts_per_page: 15
complete: true
encoding: "utf-8"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_22937_amp_3Bsid_9cb115aff7d3b8ba5814f106b2283f26", captured: "20051112090601", sha256: "db8e9a8cad14f686b5872e1f30c26ac62a50f16144e3636021e992416954170d", wayback_url: "https://web.archive.org/web/20051112090601/http://www.toolkitzone.com/forums/viewtopic.php?t=22937&amp%3Bsid=9cb115aff7d3b8ba5814f106b2283f26"}
links: []
---

# Flash actionscript

### Dragen · 2005-08-27 16:57 · #B250946

I know I've got another post right at the top so please don't flame me Crying or Very sad
This is on a completely different topic...
I'm trying to do something with Macromedia Flash.
What I want to do is set a loop or something to check if the user presses Enter and if so, it carries out a function.
What I've got at the moment is this

**Code:**

```
if (FSCommand(a$ = "ENTER")) {

   FSCommand("#MovieEnd! = 1")

}
```

This does NOT work.
I've also tried this

**Code:**

```
this.onEnterFrame = function() {

   set(Playvid, 1);

};

while (Playvid, 1) {

   if (fscommand(a$="ENTER", "")) {

      fscommand("#MovieEnd! = 1", "");

   }

}
```

Which doesn't work either.
What am I doing wrong???
