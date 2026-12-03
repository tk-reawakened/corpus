---
kind: forum-thread
id: "toolkitzone-forums/11590"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "programming"
skin: "phpbb2"
thread_id: "11590"
title: "help with direct x"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=11590"
written: "2004-11-20T23:58:00"
last_post: "2004-11-23T02:43:00"
date_confidence: "exact"
captured: ["20041226222914", "20050102201016"]
author: "triLex"
repliers: ["Colin", "Colosseus", "Levi", "Mike", "Gnarf", "TheCPPFreak220"]
authors: ["triLex", "Colin", "Colosseus", "Levi", "Mike", "Gnarf", "TheCPPFreak220"]
posts_present: 19
pages_present: [1, 2]
pages_total: 2
posts_per_page: 15
complete: true
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__p_128790_amp_", captured: "20041226222914", sha256: "d6dc05340b1a94864a9c8a5d7059541eaa9d257e4b896cd9718de18950ab787a", wayback_url: "https://web.archive.org/web/20041226222914/http://www.toolkitzone.com/forums/viewtopic.php?p=128790&amp="}
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_11590_amp_", captured: "20050102201016", sha256: "59990f40fea27e3fdc0270f0d6a9e2a1a05164308b804ead5c72453548638417", wayback_url: "https://web.archive.org/web/20050102201016/http://www.toolkitzone.com/forums/viewtopic.php?t=11590&amp="}
links:
  - {url: "http://www.download.com", status: "external", local: null}
  - {url: "http://www.talula.demon.co.uk/allegro/", status: "external", local: null}
  - {url: "http://www.voodoofiles.com/3121", status: "external", local: null}
  - {url: "http://www2.tw.freebsd.org/Windows/MsDownload/directx/8.1/sdk/?C=M;O=A", status: "external", local: null}
---

# help with direct x

### triLex · 2004-11-20 23:58 · #B127790

I need help with direct x..... i know 9 is the new version, but I WANT the version 8 sdk and they took it off the microsoft site, i think. But does anyone know where i can get 8.0, or should i just go with 9????

### Colin · 2004-11-21 00:18 · #B127797

Every version has all past versions too. Just send their IID when you ->QueryInterfaces

### triLex · 2004-11-21 00:35 · #B127801

uhhhhh...hmmmmm can someone else tell me where to get it????

### Colosseus · 2004-11-22 13:26 · #B128368

What is it? What Colin said IS the answer... Don't be fastidious. Do a Google to find out what Colin means.

### Levi · 2004-11-22 13:42 · #B128379

So he wants the actual 8.0 SDK itself, not an upgraded version that he can use like the old version by typing something new in. If that's what he wants, that's what he wants. Doesn't mean he'll get it, but that's what he wants.

### Colosseus · 2004-11-22 13:52 · #B128385

<http://www2.tw.freebsd.org/Windows/MsDownload/directx/8.1/sdk/?C=M;O=A>
That's the DirectX 8.1 SDK. Or do you absolutely HAVE to have the 8.0? Then this is a present for you:
<http://www.voodoofiles.com/3121>

### Colin · 2004-11-22 14:47 · #B128407

You have to ->QueryInterfaces no matter which version you have, Levi. You can specify IID_* where * is the version, though. What I said wasn't a solution, but it certainly would have done the trick.

### Mike · 2004-11-22 17:29 · #B128442

er...that makes no sense...
If it does the "trick", it must be a solution...

### Gnarf · 2004-11-22 20:06 · #B128508

Doesn't [www.download.com](http://www.download.com) have it? They usually have anything you're looking for.

### Colosseus · 2004-11-22 20:34 · #B128528

Usually. Not always.

### triLex · 2004-11-22 22:14 · #B128589

thanks for version 8.1 Colsseus and everyone else thanks too...ummm cept for colin lol , no thanks to you lol, but do you guys think i should go with version 9 or not

### Levi · 2004-11-22 23:10 · #B128627

Indeed Colin. I must admit I once again got my words wrong but I didn't mean to imply that he wouldn't have to type it anyway. I just meant he didn't want to go with version 9.
And trilex what do you mean no thanks to Colin? Giving you the exact DX 8.0 or giving you a piece of code you'd need and could use is very useful. Don't be so mean.

### triLex · 2004-11-22 23:45 · #B128662

alright fine.... Very Happy THANKS EVERYBODY Very Happy but is there a way to download that file any faster....its seriously slow (like 15kbs) and should i even waste my time with this or should i just get version 9

### Colin · 2004-11-23 00:27 · #B128708

Version 9 is larger and all you'll be using is v7 anyway -- DirectDraw is obsolete after that.

### TheCPPFreak220 · 2004-11-23 01:18 · #B128740

**Colin wrote:**

> Version 9 is larger and all you'll be using is v7 anyway -- DirectDraw is obsolete after that.
>

if direct draw is all you want... Allegro is a free C++ DirectDraw based game engine. It is also multiplatform.
<http://www.talula.demon.co.uk/allegro/>

### triLex · 2004-11-23 02:06 · #B128766

how do you know all i need is directdraw????? well actually im going to try my hand at 3d programming....nope im not gonna get far huh....well all of you just watch....or not

### Mike · 2004-11-23 02:33 · #B128780

I HIGHLY suggest you start out small. Using directdraw is not a bad idea if you have no prior DirectX experience.
If you have no prior programming experience, you should start out even smaller. Razz

### triLex · 2004-11-23 02:37 · #B128784

Well since i DO have programming experience but almost no direct x programming experince i tihnk ill just jump right in.....with 3d....im gonna make something eye opening watch....

### Mike · 2004-11-23 02:43 · #B128790

Ok, if you say so.
But copy and pasting code is no way to learn, without actually reading and understanding how each algorithm performs its set task.
