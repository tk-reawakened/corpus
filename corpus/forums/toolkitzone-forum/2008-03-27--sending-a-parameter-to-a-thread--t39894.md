---
kind: forum-thread
id: "toolkitzone-forum/39894"
site: "toolkitzone.com"
board: "toolkitzone.com forum (tkzone skin)"
forum: null
skin: "tkzone"
thread_id: "39894"
title: "Sending a parameter to a thread"
original_url: "http://toolkitzone.com/forum/viewtopic.php?t=39894"
written: "2008-03-27T06:33:00"
last_post: "2008-03-27T08:11:00"
date_confidence: "exact"
captured: ["20080402103939"]
author: "Johnstein"
repliers: []
authors: ["Johnstein"]
posts_present: 4
pages_present: []
pages_total: null
posts_per_page: null
complete: null
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.net/forum/viewtopic.php__p_435152", captured: "20080402103939", sha256: "d73dcc1dfc6f56f302213b1794263a69e7217656b5d56545897963d886d669ec", wayback_url: "https://web.archive.org/web/20080402103939/http://www.toolkitzone.net/forum/viewtopic.php?p=435152"}
links: []
---

# Sending a parameter to a thread

### Johnstein · 2008-03-27 06:33 · #K435127

What I want to do is call multiple instances of the same thread, but pass different parameters to each of them.
A simple example would be if I had a program, MyThread.prg

**Code:**

```

//MyThread.prg

local(cnvBS) = createCanvas(cnvBSWidth, cnvBSHeight)

rendernow("on")

while (loop == true)

{

   setImage(graphic, 0, 0, xSize, ySize, cnvBS)

   drawCanvas(cnvBS, xloc, yloc, cnvBSWidth, cnvBSHeight, cnvRenderNow)

}

```

How would I go about sending this thread the variables for:
graphic
xSize
ySize
cnvBSWidth
cnvBSHeight
xloc
yloc
I don't really know how to go about setting these variables so I could have two of these threads going at once.
I can do it easily if I just create MyThread1.prg, and MyThread2.prg and just set the values:

**Code:**

```

//MyThread1.prg

local(xSize) = 32

local(ySize) = 64

local(cnvBSWidth) = 100

...
```

**Code:**

```

//MyThread2.prg

local(xSize) = 132

local(ySize) = 164

local(cnvBSWidth) = 300

...
```

But this is grossly inefficient.
Anyone got any suggestions?
Thanks

### Johnstein · 2008-03-27 07:07 · #K435132

Yea, I'm familiar with tellthread. But it only runs a function inside the thread I want to run.
That means, I have to write dozens of stupid little functions to set each variable case... That just feels rather inefficient.
But, I suppose it's a potential workaround. Thanks
EDIT:
A side note. I can't seem to find the answer in the search...
If I start a thread from another program, i.e.

**Code:**

```

tid = thread("MyThread.prg",0)
```

It appears the thread doesn't start to run until the program that called it quits...
I am trying to run 1 program that would create several threads in the background during the program's execution, then at the end, kill the threads.
But the threads don't appear to run until the main program ends... which is totally defeating the purpose...

### Johnstein · 2008-03-27 07:40 · #K435137

I suppose I *wasn't* familiar enough with tellthread... Thanks again.

### Johnstein · 2008-03-27 08:11 · #K435140

Wait, so I can't have a thread executing at the same time as another program? I suppose that's probably why things aren't working as I want them to.
I worry the master thread concept will be too slow. Oh well...
Btw,
I added a few debugger lines in the thread

**Code:**

```

debug(true)

until (init) {}

local(cnvBs) = createCanvas(cnvBSWidth, cnvBSHeight);

debugger("StatsLoaded")
```

But the debugger doesn't appear and no graphics appear either (I added a line to set the graphic variable)
This is probably why I keep giving up on threads every time I start looking at them again.
Thanks though.
