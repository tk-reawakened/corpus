---
kind: forum-thread
id: "toolkitzone-forums/23923"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "Programming"
skin: "phpbb2"
thread_id: "23923"
title: "VB Transparency Help Needed"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=23923"
written: "2005-09-29T19:59:00"
last_post: "2005-09-30T14:51:00"
date_confidence: "exact"
captured: ["20060111105015"]
author: "Caliber Mengsk"
repliers: ["lavarock09", "Zap!"]
authors: ["Caliber Mengsk", "lavarock09", "Zap!"]
posts_present: 4
pages_present: [1]
pages_total: 1
posts_per_page: 15
complete: true
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_23923_amp_3Bsid_66f7a85c64583cbb779004febec1e1c5", captured: "20060111105015", sha256: "927db5c092956bff156eb7977383669b86797ee0826c8ce871982911eb9e963d", wayback_url: "https://web.archive.org/web/20060111105015/http://www.toolkitzone.com/forums/viewtopic.php?t=23923&amp%3Bsid=66f7a85c64583cbb779004febec1e1c5"}
links: []
---

# VB Transparency Help Needed

### Caliber Mengsk · 2005-09-29 19:59 · #B261185

I am working on a helper bar thing (Kinda like what the ex bar for Windows Vista, but different) Where it has shortcuts that you can add, and also search your PC and the Web through it (PC shows up inside of the program and the other opens inside of IE.)
Is there any way to make the green outline (lime green to be exact.) I have it working on my PC, and I know that it won't work on computers without an Nvidia if it has over 16bit colors.
I know there is a way to do it, and I would appreciate it a lot.
Oh, also, do you know how to open url's in the default web browser... cause that would be much better.
Thanks if you can help.

### lavarock09 · 2005-09-29 20:07 · #B261186

**Caliber Mengsk wrote:**

> Is there any way to make the green outline (lime green to be exact.)
>

Make the green outline what...
or do you mean 'is there any way to make a green outline?'
If so, what for?

### Zap! · 2005-09-30 02:35 · #B261307

I don't know what language you are using to do this, however, if you are using C try this command:

**Code:**

```
ShellExecute(NULL, "open", "http://www.tookitzone.com", NULL, NULL, SW_SHOWNORMAL);
```

^^

### Caliber Mengsk · 2005-09-30 14:51 · #B261383

I am using VB
The green thing is, In the image I have set as the background for the form, It is supposed to be transparent (the lime green is) but on most pc's it isn't.
