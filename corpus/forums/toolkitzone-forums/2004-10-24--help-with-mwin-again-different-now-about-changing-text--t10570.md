---
kind: forum-thread
id: "toolkitzone-forums/10570"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "advanced"
skin: "phpbb2"
thread_id: "10570"
title: "Help With Mwin Again, different now.. About changing text"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=10570"
written: "2004-10-24T02:12:00"
last_post: "2004-10-29T11:53:00"
date_confidence: "exact"
captured: ["20050109194139", "20050121203630"]
author: "spitfire"
repliers: ["Dont_Think_So", "Akura_TheDragonBlader", "sivart", "Nick", "Asimir", "catwhowalksbyhimself", "Colin", "matt72186"]
authors: ["spitfire", "Dont_Think_So", "Akura_TheDragonBlader", "sivart", "Nick", "Asimir", "catwhowalksbyhimself", "Colin", "matt72186"]
posts_present: 16
pages_present: [1, 2]
pages_total: 2
posts_per_page: 15
complete: true
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__p_118700_amp_", captured: "20050109194139", sha256: "8ea9f20af358ae0be3b03b9c3fc594ac09251ea48e2f92c489d7284d1aa34cb0", wayback_url: "https://web.archive.org/web/20050109194139/http://www.toolkitzone.com/forums/viewtopic.php?p=118700&amp="}
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_10570_amp_", captured: "20050121203630", sha256: "7ebf71d5bf2d11493f79caedb41b72b5a86cf97a2685d363c3028da3f2050bcf", wayback_url: "https://web.archive.org/web/20050121203630/http://www.toolkitzone.com/forums/viewtopic.php?t=10570&amp="}
links:
  - {url: "http://asimir.rpgtk.com/asitext.zip", status: "external", local: null}
---

# Help With Mwin Again, different now.. About changing text

### spitfire · 2004-10-24 02:12 · #B116023

How would I change the color of a word mid sentance.. I want key locations to be a different color. Please help.

### Dont_Think_So · 2004-10-24 21:04 · #B116335

You'd have to make a custom mwin. It wouldn't be hard, not with new TK3 commands...
*gets idea for submission*

### Akura_TheDragonBlader · 2004-10-24 22:31 · #B116396

I believe KSNiloc did let slip something about tags for font changes in MWin and Text commands.

### sivart · 2004-10-25 11:00 · #B116681

I think that Spitfire is making his own custom Mwin and that's why he needs the color change .. Sorry i'm not sure either..

### Nick · 2004-10-26 05:33 · #B117191

HTML style tags within text and mwin commands would be beyond elite.

### Asimir · 2004-10-26 19:46 · #B117351

Spitfire wrote: "How would I change the color of a word mid sentance.. I want key locations to be a different color. Please help."
I did that thing I told you I would.
<http://asimir.rpgtk.com/asitext.zip>
You have to use TK3, but I assume you are as this is a TK3 support forum.
AsiText(x!, y!, width!, height!, text$)
x! and y! are the coordinates of the top left corner of the text, in pixels.
width! and height! are the largest width and height the text can take up. The text will automatically go onto new lines and erase itself and stuff to fit inside this area.
text$ is the text you're displaying. It can accept some bbcode.
I'm still working on it, and I'll submit it to TKZ when I'm completely done, but so far it accepts [b], [u], [i], [color] and [br] (I know [br] isn't a real bbcode. It does the same as <br> in html)
[b], [u] and [i] unfortunately don't work, as the bold(), italics() and underline() commands don't work in TK3, but they'll hopefully work when that bit of TK3 is fixed.
[color] has to have no quotation marks, and you have to use hex codes for it.
eg. [color=ff0000] for red
If you find any bugs (Other than [b], [i] and [u] not working), tell me.

### catwhowalksbyhimself · 2004-10-26 22:07 · #B117429

Hey, great innovation, there! I was going to ask if they wanted to add something similar to RPGcode, but it sounds like you have already filled the need.

### Dont_Think_So · 2004-10-26 22:52 · #B117461

It also needs the ability to write to a canvas, change font midsentence (and size), and alighnment commands.
These would all be easy to implement, I'll do it for you if you send me the code.
<Edit> Ermm... it appears I read over your post without noticing the fact that you gave a link... On the same note, I'll still implement it if you want me to.
<Edit 2> You would also increase speed by using the built-in Split command. Smile

### Asimir · 2004-10-26 23:03 · #B117463

If you want to make additions to it, I'm more than happy for you to. I purposely set it up in such a way that it would be easy to add extra 'tags' to. I was gonna write a quick bit of documentation on how to add them before I submitted it to TKZ. I doubt you need documentation to see how to do it though.
And if you'd like to make it use the split command, I'd be very happy. I haven't looked over the new commands yet (Using the UCase command was venturing into the unknown for me Razz)
Making it change fontsize mid-sentence was one of the things I had planned. As were delays, waits and sounds.
Changing fonts is a big no-no though. The whole thing gets completely messed up when any other font is used.

### Colin · 2004-10-28 14:59 · #B118234

"Changing fonts is a big no-no though. The whole thing gets completely messed up when any other font is used."
Use PixelText()

### Asimir · 2004-10-28 17:24 · #B118316

.......and?
Changing fonts will still mess it up. It needs to be Lucida Console for the spacing to be right.

### Dont_Think_So · 2004-10-28 21:24 · #B118425

Yeah, otherwise letters will overlap...

### Colin · 2004-10-28 21:27 · #B118426

Oh, heh, heh.
A better idea would be to draw it all onto a canvas then draw the canavs so it doesn't look like the text is "crawling" out.

### Dont_Think_So · 2004-10-28 21:29 · #B118430

Yeah, I was thinking about making that adjustment.
Of course, there would be a tag that temporarily turned this off.
Bah, I'm too lazy to work on it now... maybe later...

### matt72186 · 2004-10-29 01:12 · #B118554

The text is now TTF so I suggest we get a command that calculates the pixel length of a string, for better placement of text in custom MWins.

### Asimir · 2004-10-29 11:53 · #B118700

**KSNiloc wrote:**

> Oh, heh, heh.
> A better idea would be to draw it all onto a canvas then draw the canavs so it doesn't look like the text is "crawling" out.
>

I like that effect Razz
