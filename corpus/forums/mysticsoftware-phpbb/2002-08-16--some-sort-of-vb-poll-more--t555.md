---
kind: forum-thread
id: "mysticsoftware-phpbb/555"
site: "mysticsoftware.net"
board: "forums.mysticsoftware.net (phpBB3)"
forum: null
skin: "phpbb"
thread_id: "555"
title: "Some sort of VB poll...(more)"
original_url: "http://forums.mysticsoftware.net/viewtopic.php?t=555"
written: "2002-08-16T21:26:00"
last_post: "2002-08-27T07:04:00"
date_confidence: "exact"
captured: ["20030104133429"]
author: "Ersuis"
repliers: ["Dont_Think_So", "MrG", "(redacted: name)", "The end"]
authors: ["Ersuis", "Dont_Think_So", "MrG", "(redacted: name)", "The end"]
posts_present: 7
pages_present: []
pages_total: null
posts_per_page: null
complete: null
encoding: "utf-8"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/mysticsoftware.net/forums.mysticsoftware.net/viewtopic.php__t_555_amp_", captured: "20030104133429", sha256: "77871261c3e52539ad5bea08ebcf389f210600511fef0499b1f9aebeebb8bc24", wayback_url: "https://web.archive.org/web/20030104133429/http://forums.mysticsoftware.net:80/viewtopic.php?t=555&amp"}
links:
  - {url: "http://rookscape.com/vbgaming/", status: "external", local: null}
---

# Some sort of VB poll...(more)

### Ersuis · 2002-08-16 21:26 · #P4889

I pretty much needed somewhere to bitch about some features VB should have, and what better place than the programming forum? icon_smile.gif
This isn't a poll for the obvious reason that nobody would have the exact same wishlist, so a poll at the top would be rather useless. Now that I've said a few words, let's starting whining...
My biggest wish would be for VB to have something akin to pointers. I get the concept in C++ now, and I've found them immensely useful. I think that they could help out in VB a lot.
My second biggest wish is for public functions or subs in class modules to accept user defined types as parameters. I've been wanting to pass in a RECT for my DirectDraw surface class in a program I've been writing, but it's just not possible from the angle I'm looking at. I just thought of a way to maybe have it accept one (pass in a rectangle class instead [dunno if it works yet] ), but just allowing UDTs to be passed in would be much easier, I think...
</bitch>

### Dont_Think_So · 2002-08-17 00:05 · #P4894

I thought you werent supposed to use vulgar language on these forums icon_razz.gif.

### Ersuis · 2002-08-17 11:29 · #P4912

News to me. icon_razz.gif
Plus, I don't consider it vulgar language. It's more of a 'descriptive' term. icon_wink.gif

### MrG · 2002-08-19 02:12 · #P4978

**Well...(more)**

I wish VB had better OOP support because I'm an amazingly lazy bastard. On the other hand I wish computers would respond to voice commands like "draw me an Irish soldier you gray monkey," and they would draw an Irish soldier with the proper inflection of art style based on the whole monkey bit.
Until then, I have my art monkey called Sophia. And she has her programming monkey called MrG. And it goes round and round like a pretty ball.
Mike

### (redacted: name) · 2002-08-19 05:59 · #P4987

Essy, I have the same problem as my game relies on UDTs a helluva lot thanks to the whole database system I employ. I to needed to pass UDT for my class module which would revolutionised the process of updating the database in my game...but alas, as you mentioned, VB doesn't have any of it. Instead I am employing a system of having multiple class module represent the UDT to pass the values through. When coding, it works just as a normal UDT (with sub-UDT too) and then can also, of course, validate values, trigger off routines when certain values are changed. This is amazingly handy for when I add, for example, a new stat to a players record, it automatically updates related fields such as average and strike %.
Btw, guys, a VB related question;
Is there a method I could use to compress text files (which are my games databases) while saved (and decompressed when in use). Because my player database has 600 records, nearing 35mb! When zipped, it's only 100kb...I was wondering if there is some way I can replicate the WinZip function to a degree to help save the user's space.

### Ersuis · 2002-08-19 10:59 · #P5008

Hmm... well, something you might want to do is try using a zip library or something (like zlib). You could use that to zip your database up when it's not needed (during matches or something I presume? icon_smile.gif ), and then unzip it when it is needed (during management time?). Check out <http://rookscape.com/vbgaming/> for an interesting tutorial on it (zlib).

### The end · 2002-08-27 07:04 · #P5335

well, i want it to be mind cotrolled!!!... *looks nervously to the sides*...
