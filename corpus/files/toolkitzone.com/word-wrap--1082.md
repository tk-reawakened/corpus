---
kind: file
id: "toolkitzone.com/1082"
site: "toolkitzone.com"
title: "Word Wrap"
original_url: "http://toolkitzone.com/files.php?file=1082"
written: null
date_confidence: "unknown"
updated: null
captured: ["20060213000027", "20060222174201", "20060222174239", "20070308003010"]
author: "John@aljo"
repliers: ["Duck", "Andruth2"]
authors: ["John@aljo", "Duck", "Andruth2"]
comments_present: 4
uploader: "John@aljo"
f_category: "All Categories Audio | -- Background | -- Effects | -- Other Graphics | -- Animations | -- Battle Backgrounds | -- Other | -- Tilesets | -- | -- Buildings (Exterior) | -- | -- Buildings (Interior) | -- | -- Characters | -- | -- Collections | -- | -- Items | -- | -- Monsters | -- | -- Other | -- | -- Terrain RPG Code | -- Custom Systems | -- Methods | -- Other | -- Plugins"
converter_version: "2"
source_captures:
  - {path: "wayback/toolkitzone.com/fileman.php__id_3_file_1082", captured: "20060213000027", sha256: "730c892a15367a2d11859cc3c6d67132ed0de135c2aa44c26d3e2be232eb977b", wayback_url: "https://web.archive.org/web/20060213000027/http://www.toolkitzone.com:80/fileman.php?id=3&file=1082&PHPSESSID=56960325ea1b48eb3bf121ef4207b37f"}
  - {path: "wayback/toolkitzone.com/fileman.php__id_5_file_1082", captured: "20060222174201", sha256: "c80b3c8904d52d9576c5de924c24be68be02690625cd379cfd8b74d19482d0fb", wayback_url: "https://web.archive.org/web/20060222174201/http://www.toolkitzone.com:80/fileman.php?id=5&file=1082&PHPSESSID=0d5549041761350f92186918a8442abd"}
  - {path: "wayback/toolkitzone.com/fileman.php__id_7_file_1082", captured: "20060222174239", sha256: "a7e0d6adb272aa5aa21d53fa2897730bdad83fcfe6d3129a513a4822f88916f2", wayback_url: "https://web.archive.org/web/20060222174239/http://www.toolkitzone.com:80/fileman.php?id=7&file=1082&PHPSESSID=0d5549041761350f92186918a8442abd"}
  - {path: "wayback/toolkitzone.com/files.php__file_1082", captured: "20070308003010", sha256: "3d1c1fb0c160d4fb173012f95875d6e0018557f04f4c7fe3e455eedcaa593bf1", wayback_url: "https://web.archive.org/web/20070308003010/http://toolkitzone.com/files.php?file=1082"}
---

# Word Wrap

1.30
Wednesday 12.02pm, April 27th 2005
Thursday 12.31am, April 28th, 2005
A word wrap program. ** Updated **
Who's Online: [7LegionArmy](community.php?user=7614), [????](community.php?user=5812), [Bad Kids](community.php?user=335), [Bagel](community.php?user=4798), [Cuzit](community.php?user=1936), [decker666](community.php?user=5071), [Diinn](community.php?user=15882), [Flowerssss](community.php?user=15946), [kahless](community.php?user=4200), [Montai](community.php?user=39), [Moo Of Doom](community.php?user=334), [Occasionally_Correct](community.php?user=94), [Reck](community.php?user=536), [riryoku](community.php?user=15092), [Zerzic](community.php?user=14)

### Duck · 2005-04-27 21:22 · #c1

And Word Wrap means...?

### John@aljo · 2005-04-27 22:12 · #c2

what else? it is used for custom Message windows to wrap text around lines so you don't have to make new #mwin commands every time you want a new line of text. Lets say you got a line of text of this nature: "My sources tell me that your are going to be a wonderful leader to the rebels in the future." Well on a message window this would go off the end and a certain font. so what this method lets you do is make the words wrap to the next line. lets say you have a limit of 20 characters on one line well then the output of that text would be like this
My sources tell me
that your are going
to be a wonderful
leader to the
rebels in the
future.

### John@aljo · 2005-04-28 00:36 · #c3

The updated version allows for text to be word wrapped by width specified in pixels. This was included because of a so called "bug" Colin reported. Though I am greatful for the suggestion it was not actually a bug yet the method worked as intended. Now the .prg can be considered a "Method Pack" as it contains 2 methods :P one that includes the old form of the word wrap method specified by length of the words used and now the new and improved method that allows for wrapping achieved by pixel size of the text.

### Andruth2 · 2005-05-30 17:16 · #c4

Where do you add it into your game? Like the start program, or every time you want a new thing to say something, or what?
