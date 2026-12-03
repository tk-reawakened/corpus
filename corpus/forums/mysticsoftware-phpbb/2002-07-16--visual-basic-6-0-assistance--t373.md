---
kind: forum-thread
id: "mysticsoftware-phpbb/373"
site: "mysticsoftware.net"
board: "forums.mysticsoftware.net (phpBB3)"
forum: null
skin: "phpbb"
thread_id: "373"
title: "Visual Basic 6.0 assistance..."
original_url: "http://forums.mysticsoftware.net/viewtopic.php?t=373"
written: "2002-07-16T23:27:00"
last_post: "2002-08-19T12:27:00"
date_confidence: "exact"
captured: ["20021230084631"]
author: "KSNiloc"
repliers: ["Mysta X", "Michael J. Hill", "Jason D."]
authors: ["KSNiloc", "Mysta X", "Michael J. Hill", "Jason D."]
posts_present: 6
pages_present: []
pages_total: null
posts_per_page: null
complete: null
encoding: "utf-8"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/mysticsoftware.net/forums.mysticsoftware.net/viewtopic.php__t_373_amp_", captured: "20021230084631", sha256: "c9d3c9d1f3ea1f8aa38a720d5ad900f6c545689b0e558f6b59bede8071350368", wayback_url: "https://web.archive.org/web/20021230084631/http://forums.mysticsoftware.net:80/viewtopic.php?t=373&amp"}
links: []
---

# Visual Basic 6.0 assistance...

### KSNiloc · 2002-07-16 23:27 · #P3937

How do you create a control on-the-run (so-to-speak)?
I mean if you have a form with a picture / image box. And say you want to make more as the user selects pictures... How would you do it?
I've already tried CreateObject, if this is how you do it could you tell me hoe to use it?

### Mysta X · 2002-07-20 12:31 · #P4075

VB is not a true OOP language. VC, VJ, and VS are not languages, they're programs.
C++ and Java are OOP on the otherhand...

### KSNiloc · 2002-07-20 13:44 · #P4082

**I suppose...**

I suppose you're correct... basic is the language and it isn't isn't object-oriented. But the new Visual Basic .NET is though... correct?
Also, could someone plesae respond to my initial question... see above.

### Michael J. Hill · 2002-07-20 22:23 · #P4108

Visual Basic itself is a language, Basic just happens to be a small base of which VB is based off of. And most of us here can't say anything for VB.Net because we've never used it.

### Jason D. · 2002-08-19 09:53 · #P5004

**I find the easiest thing to do is...**

Let's say you want to dynamically create a bunch of picture boxes. Make one, and give it an index of 0 (ie. make a control array). Then in your code, you can say:
Load Picture1(1)
or as many as you want into the array. Each index acts like a new picture box, with it's own properties, methods, etc. For events, remember to evaluate the Index property that gets passed.
- Jason D.

### KSNiloc · 2002-08-19 12:27 · #P5012

Thank you! I didn't know control arrays could be used like that, but by looking in the application wizard I found another way using the keyword **new**...
