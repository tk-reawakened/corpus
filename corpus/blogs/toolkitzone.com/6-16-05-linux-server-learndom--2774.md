---
kind: blog
id: "toolkitzone.com/2774"
site: "toolkitzone.com"
title: "6/16/05 Linux Server Learndom"
original_url: "http://toolkitzone.com/community.php?blog=2774"
written: "2005-06-17T03:47:00"
date_confidence: "exact"
updated: null
captured: ["20060618040521", "20060621045017", "20070321214718"]
author: "John@aljo"
repliers: ["Colin", "Lawck"]
authors: ["John@aljo", "Colin", "Lawck"]
comments_present: 2
blog_author: "John@aljo"
f_author: "John@aljo"
f_date: "Friday 3.47am, June 17th 2005"
f_interests: "puters"
f_joined: "January 28th, 2004"
f_location: "(redacted: location)"
f_username: "John@aljo"
converter_version: "2"
source_captures:
  - {path: "wayback/toolkitzone.com/blog.php__mode_view_entry_2774", captured: "20060618040521", sha256: "361a1ce04c7800855fc626ed1a00f35157f371c545375ee788177bb8967354d0", wayback_url: "https://web.archive.org/web/20060618040521/http://toolkitzone.com:80/blog.php?mode=view&entry=2774&PHPSESSID=44bc58a5568eb5ae2253d29aa35da30b"}
  - {path: "wayback/toolkitzone.com/blog.php__mode_view_view_comment_entry_2774", captured: "20060621045017", sha256: "f25398f919d15bf6cf49b9f095f5dd3708578e83b309ae338466b6847c5cc1c2", wayback_url: "https://web.archive.org/web/20060621045017/http://toolkitzone.com:80/blog.php?mode=view&view=comment&entry=2774&PHPSESSID=44bc58a5568eb5ae2253d29aa35da30b"}
  - {path: "wayback/toolkitzone.com/community.php__blog_2774", captured: "20070321214718", sha256: "7b2d2cfb4585d5ad4308bf0ed76478f8269a9f4ddcf82e70760f385dfe4ab05b", wayback_url: "https://web.archive.org/web/20070321214718/http://toolkitzone.com/community.php?blog=2774"}
---

# 6/16/05 Linux Server Learndom

Friday 3.47am, June 17th 2005
Yep. Thats what I have been doing in my free time lately. Trying to find some good tutorials on setting up a nice running Linux server computer. Though now days most Linux Distrobutions come with the wonderful Desktop managers, Server programs are usually command line which give us Desktop Dummies a headache. A nice gui can make any program simple. Command Line and text file configuration can be just the oppisite. I am in luck though! Learn by example is my style of learning and have been able to find a book that is much to that style. I managed to get my hands on a [sample chapter](http://www.informit.com/articles/article.asp?p=378136&rl=1) out of this book [Linux(R) Quick Fix Notebook](http://www.amazon.com/exec/obidos/tg/detail/-/0131861506/102-9698951-3162515?%5Fencoding=UTF8&v=glance).
I must say I was impressed on how easy it was to understand so I figured I would get the full book as it covers more of what I need to learn how to do. My other books and documentation for Linux command line programs usually do not explain the situation as easily as that sample chapter did.
I now have 3 of the services for my current server machine figured out in this alternate OS. I am hoping that this move will negate any problems I am having sharing files across the internet. Besides what I have ran on this computer as the sample server has shown me that much less resources are used on Linux than that on Windows 2000 Server and I am using Mandriva! I admit it is a memory hog as far as linux distros go but it waumps all over ths Win2000 system of mine. Not only that but I can keep it on command line and be able to view logs without the brightness of a desktop at night. I mean I have changed my windows on the server to all black and white but still all the lines and buttons and stuff get rather noisey with light at night, but I leave the monitor on so when I get up to lets say, get a glass of water I can look over at it and see what is happening. Also plus of just command line is the vga text font is so much easier to read at night. on windows, they do not have a font installed that is near as clear to read as the vga font.
We will just see how this goes. so far I can use linux for my every day computer needs, now to use it for what it was ment for, Server applications.
If anyone has any tips on why websites cannot access my webpages via php please share your ideas here. I can not seem to find the problem,
I am running a Windows 2000 Server Machine
Apache 2.0
McAfee Desktop Firewall 7.5.1
That should be all that can be related to the problem.
need more info PM me or comment here.
I might also try running Xitami again to see if that helps any,
Xitami was great and ran right out of the box with minimal configuration. Apache was just a tad harder to set up so it may have been a configuration error on my part. I am not sure. The only reason I stopped using Xitami is because at times it could be unstable and crash once in a blue moon while Apache has yet to crash once.
About John@aljo
[![John@aljo](forum/images/avatars/854920603444e76d660439.png)](community.php?user=76)
August 25th, 2005
August 18th, 2005
June 16th, 2005
May 27th, 2005
April 25th, 2005
Who's Online: [Avalon](community.php?user=349), [Bagel](community.php?user=4798), [Burton Productions](community.php?user=13238), [Chicken_Of_Doom](community.php?user=16072), [Devastation](community.php?user=4234), [drcrazy4](community.php?user=6764), [Gamerdude](community.php?user=13174), [Juice](community.php?user=7931), [Marz](community.php?user=33), [Moonews](community.php?user=19), [Night_Elf](community.php?user=69), [Occasionally_Correct](community.php?user=94), [Seafroggys](community.php?user=141), [slipknot42388](community.php?user=9204), [Spyder](community.php?user=148), [valermos5](community.php?user=10533), [zyrshnikashnu](community.php?user=254)

### Colin · 2005-06-17 04:19 · #c1

Use Xitami.
It has a config file option to make it restart if it crashes that is not enabled by default. Enable it and you're good to go.

### Lawck · 2005-06-17 10:53 · #c2

John, I had a similar problem... And I have McAfee internet security.
On the manager, firewall section (really?) one of the options, you manage the ports... like 80, etc.. just try finding it. And you surely will be able to unblock that port.
Sorry I can't give you any more info.. my windows simply... doesn't work anymore.
