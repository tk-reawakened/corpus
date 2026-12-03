---
kind: forum-thread
id: "toolkitzone-forums/11384"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "web design"
skin: "phpbb2"
thread_id: "11384"
title: "How do you make an image that goes to an site."
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=11384"
written: "2004-11-15T17:25:00"
last_post: "2004-11-22T23:14:00"
date_confidence: "exact"
captured: ["20050111163143", "20050122222951"]
author: "meowy"
repliers: ["Richard Cypher", "Levi", "zzz", "Compugeek", "Colin", "matt72186", "nova11", "Ersuis", "casper323", "Colosseus", "Mike"]
authors: ["meowy", "Richard Cypher", "Levi", "zzz", "Compugeek", "Colin", "matt72186", "nova11", "Ersuis", "casper323", "Colosseus", "Mike"]
posts_present: 21
pages_present: [1, 2]
pages_total: 2
posts_per_page: 15
complete: true
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__p_128634_amp_", captured: "20050111163143", sha256: "fcb7f7f93c9fdebb8d52e03cd30e6ba544ea7594a4b34cd3ab0663b78d1e01da", wayback_url: "https://web.archive.org/web/20050111163143/http://www.toolkitzone.com/forums/viewtopic.php?p=128634&amp="}
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_11384_amp_", captured: "20050122222951", sha256: "d180804003023da1b722dfdc4b104824208ebc0f52878d074b06c43477312279", wayback_url: "https://web.archive.org/web/20050122222951/http://www.toolkitzone.com/forums/viewtopic.php?t=11384&amp="}
links:
  - {url: "http://validator.w3.org", status: "external", local: null}
---

# How do you make an image that goes to an site.

### meowy · 2004-11-15 17:25 · #B125578

First time i cared!

### Richard Cypher · 2004-11-15 18:13 · #B125589

Uh, what?

### Levi · 2004-11-15 18:47 · #B125608

<a href="Link to site"><img src="address of image"></a>
In HTML of course
If you mean on this site its the same idea just however they do it in, what is this BBC code?

### zzz · 2004-11-15 22:30 · #B125661

[url=webaddie][img]imgaddie[/img[/url]

### Compugeek · 2004-11-16 02:24 · #B125758

**zzz wrote:**

> [url=webaddie][img]imgaddie[/img][/url]
>

You missed a bracket Razz

### Colin · 2004-11-17 03:41 · #B126156

**Code:**

```
<a href="page"><img src="image"/></a>
```

Note the closing of the img tag, Levi.

### Levi · 2004-11-17 04:06 · #B126169

Ummm...Colin. No closing is necessary. Especially not on the image tag. I've gone through a class or two, tutorials, and I use professional designers. I think I know a little HTML especially the basics.
<hr><br><img> these are stand alone tags as I like to call them. they need no closing. they simply are.
<script></script><html></html><body></body><b></b><i></i>
these are nested tags. Which means you nest things between them by starting them then ending them. These need to be closed.
<p> doesn't but it is kind of a good thing to practice and get use to doing. It really sperates paragraphs in a coding sense.

### Colin · 2004-11-17 04:20 · #B126176

I think [W3C](http://validator.w3.org) has something different to say about that.
... and anyone that does serious HTMLing.

### matt72186 · 2004-11-17 04:41 · #B126192

Closing of tags like that are for XHTML 1.1 compliance, HTML 4.0 doesn't require that

### nova11 · 2004-11-17 12:54 · #B126292

It's just safer if you transfer data to XHTML, if you ever do. MAy as well make it universal, as he hadent stated his coding platform, has he?

### matt72186 · 2004-11-17 15:57 · #B126338

Well all browsers will continue to support HTML, although the reason I like using XHTML1.1 for webpages is for that little button on my page that says "XHTML 1.1" among the others "Made in PHP" "Apache Server" "CSS 2.0" "Made in Notepad" "Get Firefox" "Image made with the GIMP" etc... it's all for bragging rights, like "Oh yeah I may have yielded the exact same results as you, but I did it with style"

### Ersuis · 2004-11-17 17:16 · #B126350

For the time being, they'll continue to support HTML. It's rapidly moving towards deprecation, though, so I wouldn't use HTML for anything. XHTML is guaranteed to be standard for the future of the web; it's not going to change. If you're serious, it's best to just move to XHTML (it's easy enough to do). It's a cleaner markup language than HTML (why the hell would you close some tags and not others?), and it's a lot easier on the client to parse. And, three words, semantic web baby! Smile
Yeah, I'm one of those really weird and geeky web designers. Razz

### Levi · 2004-11-17 17:24 · #B126353

Indeed. I prefer HTML becasue despite the growing it'll be close to ten maybe even fifteen years before browsers stop supporting HTML at all. And nothing I make will last that long.
As for why you would close certain tags and not others, that's sort of a simple thing in my mind. It's like why you would close loops and if statements but not print statments in QBasic(The first language I learned). Sure you could keep consistancy by closing everything but if its not necessary why would you?
And nothing is for certain Eurisus. (I love saying that) it may change in the future with better technology.

### casper323 · 2004-11-20 00:06 · #B127338

hehe i'll still use HTML until the browsers don't support it anymore Cool

### Ersuis · 2004-11-20 04:47 · #B127507

BASIC is a command driven language, Levi; it's not meant to describe data, which is why statements don't have to explicitly ended. It'd be daft to have to end a Print (but you do end it anyways when you have your final quotation mark or new line character).
HTML and XHTML are data description languages, though. Tags are used to contain data and show relations between data (like how head and body are subparts of the greater html document, and style is a subpart of the head[er]). From a design point of view for the language, tags shouldn't be left open, as that's showing that what follows is a child of the image tag (or horizontal rule tag, or break tag, etc), when in reality it isn't. You have to think about the document as just this huge tree of relations, and when a tag isn't closed the relationship between information is rearranged. Yeah, you can not close your tags, but it's sloppy, harder on the parser, puts your browser into quirks mode (special mode for handling the sloppy HTML of stubborn designers so that it renders like-ish to IE), and calls Satan himself to kill a kitten.
Technology may change in the future, as you said, and that's another good reason to use XHTML. We can't know what we'll be using in the future, so it's best to write well formed documents that behave according to standard rules. Even now, there are lots of alternative user agents that work much better with well formed XHTML rather than the sloppy style of HTML. And, for practical purposes, it's easier for web spiders to spider an XHTML document rather than an HTML document. XML isn't used in spite of technology changes; rather, it's used because technology changes.

### Levi · 2004-11-22 05:37 · #B128278

You misunderstand my point Eurisius. I know that HTML and XHTML or just XML are descriptive langauges but that's how I designed a library in QBasic. I actually made it so that Qbasic became like a descriptive language. That's how I came to see things.
As for the parser I suppose I had also always seen it as, these tags are openers and need closers and those tags openers and closers in themselves. Where the image tag opens with "<" and ends the ">" insead of opening with a complete tag and ending with one. It just made a lot of sense to me.
My other point was technology is going to keep changing, you can't always change simply because technology does. One day you'll have to or be destroyed I understand. But many times technology changes too fast and I'm just an old foggy who likes things to remain the old way as long as possible. No point in always changing because technology does. If you change too quickly you'll one day destroy yourself anyway.

### Colosseus · 2004-11-22 12:42 · #B128346

When it's so easy to change HTML to XHTML, why not just make it XHTML in the first place? XHTML sounds cooler than HTML. That's why it's the best. Very Happy

### Levi · 2004-11-22 13:39 · #B128378

Easy yes, but I'll stick with what I know.
As for sounding cooler, I'm not so sure. It's just adding an X to the front, sort of takes away from it in my view.
And Erusius, forget everything I said. I'm tired and haven't been able to get my ideas straight for weeks now. I know what I said, even though I can't seem to type it Smile. Not like it really matters, later days.

### Colosseus · 2004-11-22 13:56 · #B128388

... It was sarcasm Laughing
And it's so similar to HTML that you DO know it.

### Mike · 2004-11-22 14:42 · #B128405

**Levi wrote:**

> You misunderstand my point Eurisius ...
>

Oh no, you misspelt Ersuis. Shocked
Run away, my friend, run far, far away! Wink

### Levi · 2004-11-22 23:14 · #B128634

I explained about my brain lapses. I'm sure he'll understand. If not, oh well.
