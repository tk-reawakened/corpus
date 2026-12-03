---
kind: page
id: "rpgtoolkit.com/rpgtoolkit.com/dev_repo/cgi-bin/stylesheet.cgi"
site: "rpgtoolkit.com"
title: "Current Release: 3.0 beta"
original_url: "http://rpgtoolkit.com/dev_repo/cgi-bin/stylesheet.cgi"
written: null
date_confidence: "unknown"
updated: null
captured: ["20031205144140"]
author: null
repliers: []
authors: []
comments_present: 0
converter_version: "2"
source_captures:
  - {path: "wayback/rpgtoolkit.com/dev_repo/cgi-bin/stylesheet.cgi", captured: "20031205144140", sha256: "36a1e0acf879764e96206208fb4664ac16c83b014ced9c76ad349d0b9e466880", wayback_url: "https://web.archive.org/web/20031205144140/http://rpgtoolkit.com/dev_repo/cgi-bin/stylesheet.cgi"}
---

# Current Release: 3.0 beta

Home of the Free RPG Toolkit Development System for the Creation and Play of your own RPG Games
Theme: v2 blueberry classic
November 11, 2003 - New server
Well, if you can read this, then the transition of the rpgtoolkit.com domain worked.
I've moved the site onto my own server, because of the fiasco with the server company I was dealing with. I'm now using forms graciously hosted by Cy. You can get to the [old host](http://orion.lunarpages.com/%7Erpgtoo2/), but it will only be up for about one more month...
The bug forum has been replaced with a Bugzilla database. This will make tracking bugs much easier.
Now for some Toolkit news:
Throughout the summer, I was exteremely busy with moving and my new job. That's why things were moving so slowly with the Toolkit. But things are stating to settle a bit and I've recently been able to get a lot of work done.
This mostly includes bugfixes, but I've also been working at making the graphics engine more efficient. In the first couple of TK3 releases, I was still depending upon GDI to some extent for the graphics system. This has now been (mostly) resolved. Almost all calls now go directly through DirectX, meaning that the real bottleneck in the system (tile rendering) is now a lot faster.
I have also replaced the multimedia subsystem. I no longer use ModPlug or the old mp3 OCX control. The new system uses [Audiere](http://audiere.sourceforge.net/) (the same audio system developed for Sphere). This means that TK3 now supports OGG files, and surround sound.
I'm going to continue to work away at the bugs and hopefully I'll have something for you all shortly.
October 19, 2003 - Forced onto new forums
Hi, everyone.
We're permanently moving onto the new forums. You'll find their links to the left. This is the result of a disagreement I have been having with my webhost. You can read all about it in the General Forum [here](http://rpgtoolkit.com/forum/viewtopic.php?t=25).
For those of you who loved the old forums, I'm sorry. For those of you who love the new forums, celebrate :)
In any event, I'm sure things will carry on as normal.
![](http://fastcounter.linkexchange.com/fastcounter?913381+1826769)
What is the RPG Toolkit?
The RPG Toolkit is an extremely flexible development system for creating Role Playing Games.
The Standard Edition is absolutely free, and thousands of people worldwide are developing games with it. [Download](downloads.html) your own copy and start developing your dream game today!
The Toolkit has a grass-roots community of RPG enthusiasts who are both helpful and extremely creative. Join the [discussion](discussion.html) now!
- *Available in English*
- *Vorhanden auf Deutsch*
- *Disponible en français*
- *Disponible en español*
- *Disponibile in italiano*
Who created the RPG Toolkit?
My name is Christopher Matthews. I am a recent graduate of [Dalhousie University](http://www.dal.ca) in Halifax, Nova Scotia, Canada (majoring in [computer science](http://www.cs.dal.ca)).
I have been developing the Toolkit for almost [five years](background.html) now. I am constantly working to improve the system and bring a better RPG experience to everyone who uses it.
Since I have started offering the [registration](register.html) option for the Toolkit, I have been able to purchase new tools to speed the development of newer and better versions.
