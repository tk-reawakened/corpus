---
kind: forum-thread
id: "toolkitzone-forums/10474"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "programming"
skin: "phpbb2"
thread_id: "10474"
title: "Eh....TerminateProcess() and FindWindow()..."
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=10474"
written: "2004-10-21T22:20:00"
last_post: "2004-10-22T02:26:00"
date_confidence: "exact"
captured: ["20041228174759"]
author: "Zap!"
repliers: ["Colin"]
authors: ["Zap!", "Colin"]
posts_present: 5
pages_present: [1]
pages_total: 1
posts_per_page: 15
complete: true
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_10474_amp_", captured: "20041228174759", sha256: "5ba355654c8ba648b9a941a4adaefb91d24dbbca31e286d3bd6659917fd96ca7", wayback_url: "https://web.archive.org/web/20041228174759/http://www.toolkitzone.com/forums/viewtopic.php?t=10474&amp="}
links: []
---

# Eh....TerminateProcess() and FindWindow()...

### Zap! · 2004-10-21 22:20 · #B114760

**Code:**

```
TerminateProcess((FindWindow(NULL, "Warcraft III")),0);

TerminateProcess((FindWindow(NULL, "Warcraft III")),-1);

TerminateProcess((FindWindow(NULL, "Warcraft III")),1);
```

Mmm...this no works..compiles fine, but for closing the window..nothing happens with any of them. I was under the impression that I should be able to do this...?

### Colin · 2004-10-21 22:23 · #B114763

It's hard to close a window unless you opened it. If you started War Craft III from within your program, you have its pid, tid, et all. Else you've got a rough time ahead of you.

### Zap! · 2004-10-22 02:12 · #B115007

Im not trying to close a window here -- Im trying to end a process, becuase I wrote a program that is annoying that will open and close cd drive a bunch with message boxes, and the only way I know to end it is by ending the process, if your not on XP to my knowledge then you cant access the processes as they run... (or can you..? I dont know, only got XP) But in any case I dont need to figure this out, but I would like to, I can think up of a few ways it could work to my advantage with some other programs...

### Colin · 2004-10-22 02:22 · #B115018

I know what you mean, obviously you don't.
PID == Process ID
TID == Thread ID

### Zap! · 2004-10-22 02:26 · #B115028

Ohhh...
Well see I really dont know much about this area...heh
Anyhow....good information prehaps MSDN will be kind now that I have this new found info at my hands....
