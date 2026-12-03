---
kind: forum-thread
id: "toolkitzone-forums/22801"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "Programming"
skin: "phpbb2"
thread_id: "22801"
title: "Using Python Extensions"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=22801"
written: "2005-08-23T22:47:00"
last_post: "2005-08-29T14:23:00"
date_confidence: "exact"
captured: ["20051112100027"]
author: "TheCPPFreak220"
repliers: ["Ersuis"]
authors: ["TheCPPFreak220", "Ersuis"]
posts_present: 7
pages_present: [1]
pages_total: 1
posts_per_page: 15
complete: true
encoding: "utf-8"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_22801_amp_3Bsid_9cb115aff7d3b8ba5814f106b2283f26", captured: "20051112100027", sha256: "329bb041ce7116e6716f5ee60a7db2ab0b8e4e245032c8d06c76b916344f3a87", wayback_url: "https://web.archive.org/web/20051112100027/http://www.toolkitzone.com/forums/viewtopic.php?t=22801&amp%3Bsid=9cb115aff7d3b8ba5814f106b2283f26"}
links:
  - {url: "http://users.bignet.net/~snoopy37/files/advpy.pdf", status: "external", local: null}
---

# Using Python Extensions

### TheCPPFreak220 · 2005-08-23 22:47 · #B249518

I've seen lots of example on how to create a python extension, but none on how to use them.
Can anyone lend a hand in this?

### Ersuis · 2005-08-24 02:18 · #B249570

There's really two ways to do it; you can either write the module in Python, or write it in C.
Writing it in Python is easy. Have one file with some classes and functions in it, and then import the filename (sans the extension). Use those functions like you would any member of a class. Like so:
foo.py

**Code:**

```

def add(a, b):

  return a + b
```

bar.py

**Code:**

```

import foo

print foo.add(3, 4)
```

Doing it using C is more complicated, and not something I've really experimented with much. The how and whys are in the Python manual, though. I've heard that it's pretty simple if you use something like SWIG or Boost::Python to take care of the details. I really don't have much information, though.

### TheCPPFreak220 · 2005-08-24 04:52 · #B249610

ah, sorry. I should have been more specific, but i still thank you for your help.
I'm not shure how to use a C module in Python, Python modules i understand.
The python manual said how to make the module in C, but not how to import it into Python for use.

### Ersuis · 2005-08-24 21:59 · #B249785

Well, after the dll has been created, you can just import it using the name of the dll just like you would any other module.
I have a quick reference guide in PDF to quite a few neat Python things, including creating modules in C; I'll post a link once I upload it.
EDIT: <http://users.bignet.net/~snoopy37/files/advpy.pdf>

### TheCPPFreak220 · 2005-08-28 19:06 · #B251386

Thanks.
Where wouldi put the dll?
Would i put it in teh same sirectory as python.exe?

### Ersuis · 2005-08-29 02:28 · #B251557

You'd put it in the same directory the Python script you're running is. That's high in the priority list of where Python looks for a module.

### TheCPPFreak220 · 2005-08-29 14:23 · #B251683

So i just treat it like a .py file, and Oython will do the rest.
Thanks.
