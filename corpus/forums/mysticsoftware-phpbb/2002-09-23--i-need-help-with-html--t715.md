---
kind: forum-thread
id: "mysticsoftware-phpbb/715"
site: "mysticsoftware.net"
board: "forums.mysticsoftware.net (phpBB3)"
forum: null
skin: "phpbb"
thread_id: "715"
title: "I NEED HELP WITH HTML!!!"
original_url: "http://forums.mysticsoftware.net/viewtopic.php?t=715"
written: "2002-09-23T04:12:00"
last_post: "2002-10-31T09:02:00"
date_confidence: "exact"
captured: ["20030112220119"]
author: "Xzar"
repliers: ["Mysta X", "forsakenMarz", "Guest", "Jason D.", "Ersuis", "EFX"]
authors: ["Xzar", "Mysta X", "forsakenMarz", "Guest", "Jason D.", "Ersuis", "EFX"]
posts_present: 14
pages_present: []
pages_total: null
posts_per_page: null
complete: null
encoding: "utf-8"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/mysticsoftware.net/forums.mysticsoftware.net/viewtopic.php__t_715_amp_", captured: "20030112220119", sha256: "2fb51768a278a2f9c100bc6e3ab813d101b48e3a72eb0d91d30701db556c21f8", wayback_url: "https://web.archive.org/web/20030112220119/http://forums.mysticsoftware.net:80/viewtopic.php?t=715&amp"}
links:
  - {url: "http://xzar.mysticsoftware.net", status: "captured", local: "wayback/mysticsoftware.net/xzar.mysticsoftware.net/index-31de1d"}
---

# I NEED HELP WITH HTML!!!

### Xzar · 2002-09-23 04:12 · #P6557

When you put a table up for a menu:
<html>
<head><title>???</title><head>
<body>
<table border="9" bgcolor="#00000">
<tr>
<td>Menu</td>
</tr>
<td> [My Site](http://xzar.mysticsoftware.net)
</table>
</body>
</html>
How do you make the text beside it? Because it always goes on the top or bottom when I try. I know it isnt a table but that is how you do it. But how do I make the text to the side of it?
Please help!!!!

### Xzar · 2002-09-26 04:32 · #P6683

What I mean is:
Say you have a table down the side of your site for a menu, how do you make text beside it because it always goes to the top or the bottom when i try to make it to the side.
Could someone please help???

### Mysta X · 2002-09-26 13:42 · #P6691

I'm not an expert on HTML, but I think you have to make 1 big table, then put your side table to the left, and your text on the right, all that while in the first one...
err... maybe someone else can explain it better. icon_confused.gif

### Xzar · 2002-09-27 04:56 · #P6719

UMMM, I tried that and it didnt work.
Oh and by the way I like your site. Very interactive!!!!!!!!

### Xzar · 2002-09-27 05:14 · #P6720

Oh and do you use Java or Flash for your site?

### Mysta X · 2002-09-27 11:41 · #P6729

Um, I don't have a site.
The one that's in my post is fake ( or least I thought it was!! icon_lol.gif ).

### forsakenMarz · 2002-09-27 17:41 · #P6733

Well, the only way you'd be able to display any text beside the table is to create another column and put your text in there.
If that's not what you want to accomplish, then I reccomend you read up on cells. that should be able to help you

### Guest · 2002-09-30 14:14 · #P6823

<html>
<head><title>XzarSoftware</title></head>
<body bgcolor="#000000" text="#ffffff">
<p align="center"><img src="title.png"></p>
<table border="1">
<tr><td valign="top">
Menu<br>
Progress<br>
Story<br>
Download<br>
Screenshots
</td></tr>
<tr><td valign="top">
My site:<br>
Don't put more table rows/cells here.
</td></tr>
</table>
</body></html>

### Xzar · 2002-10-02 07:24 · #P6894

Yeah Thanks.

### Xzar · 2002-10-26 08:51 · #P7950

This foum sure is quite quiet.

### Jason D. · 2002-10-28 17:50 · #P8068

**Heh, I noticed that.**

Guess nothing new is going on.

### Ersuis · 2002-10-29 18:50 · #P8094

I dunno, I was just thinking about maybe sponsoring some sort of challenge, or puzzle, or contest or something. Maybe something like the 48 hour game competitions they have ads for at gamedev.net or something.

### EFX · 2002-10-30 15:29 · #P8126

What the guest posted still isn't going to work for ya, I think this is what you wanted...
<table>
<tr>
<td>
Links and the such
</td>
<td>
Newz andor content
</td>
</tr>
</table>
Just don't make a new table row element, and the content should end up on the same level as the links.

### Xzar · 2002-10-31 09:02 · #P8168

Yeah thanks.
