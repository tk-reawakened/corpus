---
kind: forum-thread
id: "toolkitzone-forums/6441"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "toolkit 3.x"
skin: "phpbb2"
thread_id: "6441"
title: "Image suggestions"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=6441"
written: "2004-07-28T18:26:00"
last_post: "2004-07-29T04:37:00"
date_confidence: "exact"
captured: ["20040906182204", "20040907231302"]
author: "G_Dragon"
repliers: ["seveneternal", "Asimir", "KSNiloc", "matt72186"]
authors: ["G_Dragon", "seveneternal", "Asimir", "KSNiloc", "matt72186"]
posts_present: 9
pages_present: [1]
pages_total: 1
posts_per_page: 15
complete: true
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__p_66763_amp_", captured: "20040906182204", sha256: "41d956e47d1f44524969d36262f762c408e9b4cca589f75bd41b5b01e3d77999", wayback_url: "https://web.archive.org/web/20040906182204/http://www.toolkitzone.com/forums/viewtopic.php?p=66763&amp="}
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_6441_amp_", captured: "20040907231302", sha256: "2675ca1d45289ee21a6e096f4c7760cc7235602a763711312fdb34b838f0ea0b", wayback_url: "https://web.archive.org/web/20040907231302/http://www.toolkitzone.com/forums/viewtopic.php?t=6441&amp="}
links:
  - {url: "http://img76.exs.cx/img76/8333/AntiAnti-AntiBanners.jpg", status: "external", local: null}
  - {url: "http://mars.walagata.com/w/asimir/monkeys.gif", status: "external", local: null}
  - {url: "http://mars.walagata.com/w/asimir/oyerth.JPG", status: "external", local: null}
  - {url: "http://mars.walagata.com/w/asimir/r043482.GIF", status: "external", local: null}
  - {url: "http://www.cywh.com/ot/", status: "external", local: null}
  - {url: "http://www.mg.geahost.com/small_theproject.gif", status: "external", local: null}
  - {url: "http://www.mg.geahost.com/tkgforum/index.php?c=5", status: "external", local: null}
  - {url: "http://www.mysticsoftware.net", status: "captured", local: "wayback/mysticsoftware.net/index-572c95"}
  - {url: "http://www.mysticsoftware.net/images/banner_tkarmy.png", status: "captured", local: "wayback/mysticsoftware.net/images/banner_tkarmy.png"}
  - {url: "http://www.mysticsoftware.net/images/mscomm_02.png", status: "captured", local: "wayback/mysticsoftware.net/images/mscomm_02.png"}
  - {url: "http://www.toolkitzone.com/forums/viewtopic.php?t=7888", status: "never-captured", local: null}
  - {url: "http://www.toolkitzone.com/mygames/images/121/1225.jpg", status: "never-captured", local: null}
---

# Image suggestions

### G_Dragon · 2004-07-28 18:26 · #B66446

One thing that we could use in an installment in the next tk is better alpha transparency support. Now, there are a few ways we can go about this.
1) Screw the idea. Gonna be impossible to code.
2) Make use of the alpha transparency in png files (and other files like that)
3) Have rpg code that takes an alpha layer (gray scale image), and another image and pastes it together.
Also, a command to take an image and make it translucent would be useful also.
Speaking about translucencies, fix the friggin' under tile mode! I know there is a way around it, but having proper under modes really do fix a few problems.
And while we're talking about translucencies and sprites, having a command to make tiles translucent would be great. Same with being able to pixel in translucent pixels.
Thanks.

### seveneternal · 2004-07-28 20:06 · #B66523

**G_Dragon wrote:**

> One thing that we could use in an installment in the next tk is better alpha transparency support. Now, there are a few ways we can go about this.
> 1) Screw the idea. Gonna be impossible to code.
> 2) Make use of the alpha transparency in png files (and other files like that)
> 3) Have rpg code that takes an alpha layer (gray scale image), and another image and pastes it together.
> Also, a command to take an image and make it translucent would be useful also.
> Speaking about translucencies, fix the friggin' under tile mode! I know there is a way around it, but having proper under modes really do fix a few problems.
> And while we're talking about translucencies and sprites, having a command to make tiles translucent would be great. Same with being able to pixel in translucent pixels.
> Thanks.
>

PNG.
_________________
p h 3 4 r.
![](http://www.toolkitzone.com/mygames/images/121/1225.jpg)
![](http://img76.exs.cx/img76/8333/AntiAnti-AntiBanners.jpg)

### Asimir · 2004-07-28 20:26 · #B66542

While we're talking about translucency, an optional translucency parameter in the colorrgb command. It'd be nice to draw translucently without using images.
_________________
[![](http://www.mysticsoftware.net/images/banner_tkarmy.png)](http://www.cywh.com/ot/)
[![](http://www.mg.geahost.com/small_theproject.gif)](http://www.mg.geahost.com/tkgforum/index.php?c=5)
![](http://mars.walagata.com/w/asimir/monkeys.gif)
Red lolly. Lellororry
(redacted: email)
![](http://mars.walagata.com/w/asimir/oyerth.JPG)
![](http://mars.walagata.com/w/asimir/r043482.GIF)

### KSNiloc · 2004-07-28 20:34 · #B66545

But the translucency is handled on a per-canvas basis- it's not in the color at all. But once I juice up the rpgcode canvas interface, it will be possible.
_________________
[Perfection](http://www.toolkitzone.com/forums/viewtopic.php?t=7888)

### Asimir · 2004-07-28 21:01 · #B66555

**KSNiloc wrote:**

> But the translucency is handled on a per-canvas basis- it's not in the color at all. But once I juice up the rpgcode canvas interface, it will be possible.
>

Yeah, but it can still be done. Hell, I could even do it in rpgcode, it would just be very very slow.
_________________
[![](http://www.mysticsoftware.net/images/banner_tkarmy.png)](http://www.cywh.com/ot/)
[![](http://www.mg.geahost.com/small_theproject.gif)](http://www.mg.geahost.com/tkgforum/index.php?c=5)
![](http://mars.walagata.com/w/asimir/monkeys.gif)
Red lolly. Lellororry
(redacted: email)
![](http://mars.walagata.com/w/asimir/oyerth.JPG)
![](http://mars.walagata.com/w/asimir/r043482.GIF)

### KSNiloc · 2004-07-28 21:04 · #B66556

ANYONE could do it in RPGCode.
But 'artificial' translucency IS SLOW. There will be better transluceny commands in 3.05, rest assured.
_________________
[Perfection](http://www.toolkitzone.com/forums/viewtopic.php?t=7888)

### G_Dragon · 2004-07-28 23:11 · #B66617

And while we're at it, image rotation. 'Nuff said Smile

### matt72186 · 2004-07-29 01:50 · #B66685

Image rotation, how about horizontal and vertical skewing as well, also being able to mix translucency and transparency, flipping horizontal, flipping vertical, lastly for gif images the ability to load pal files to change the palette
_________________
[![](http://www.mysticsoftware.net/images/mscomm_02.png)](http://www.mysticsoftware.net)

### G_Dragon · 2004-07-29 04:37 · #B66763

The pal files could be used for any image (excluding jpgs for sure). But pallete swapping would probably be THE best thing that the tk has in it.
