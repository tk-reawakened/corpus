---
kind: file
id: "toolkitzone.com/1244"
site: "toolkitzone.com"
title: "FMod Audio Plugin"
original_url: "http://www.toolkitzone.com/files.php?file=1244"
written: null
date_confidence: "unknown"
updated: null
captured: ["20060311055232", "20060312100259", "20060502173541", "20070302170014"]
author: "Oyerth"
repliers: ["brandan34", "Seafroggys", "Aphromann", "Exail"]
authors: ["Oyerth", "brandan34", "Seafroggys", "Aphromann", "Exail"]
comments_present: 9
uploader: "Oyerth"
f_category: "All Categories Audio | -- Background | -- Effects | -- Other Graphics | -- Animations | -- Battle Backgrounds | -- Other | -- Tilesets | -- | -- Buildings (Exterior) | -- | -- Buildings (Interior) | -- | -- Characters | -- | -- Collections | -- | -- Items | -- | -- Monsters | -- | -- Other | -- | -- Terrain RPG Code | -- Custom Systems | -- Methods | -- Other | -- Plugins"
converter_version: "2"
source_captures:
  - {path: "wayback/toolkitzone.com/fileman.php__id_5_file_1244", captured: "20060311055232", sha256: "43c80eae24b301b800b0f87022f59e1a44c31737515b0dae6341ff8797c647c4", wayback_url: "https://web.archive.org/web/20060311055232/http://www.toolkitzone.com:80/fileman.php?id=5&file=1244&PHPSESSID=56960325ea1b48eb3bf121ef4207b37f"}
  - {path: "wayback/toolkitzone.com/fileman.php__id_7_file_1244", captured: "20060312100259", sha256: "4c0703f0b2fee2796be2b433cd253768b607152981e7ccfad2a0eb358fd025b2", wayback_url: "https://web.archive.org/web/20060312100259/http://www.toolkitzone.com:80/fileman.php?id=7&file=1244&PHPSESSID=cb3153b33c7869d042691fd436146ec8"}
  - {path: "wayback/toolkitzone.com/fileman.php__id_3_file_1244", captured: "20060502173541", sha256: "0c2acd785b2f1514a5a1ffb98cc40d1979561a85a877df0295eb7ce61dbf0d95", wayback_url: "https://web.archive.org/web/20060502173541/http://toolkitzone.com/fileman.php?id=3&file=1244"}
  - {path: "wayback/toolkitzone.com/files.php__file_1244", captured: "20070302170014", sha256: "607ab22eeffef1416fcf3938b442dbff9308fa2ec0f7167c79fa15e08c013727", wayback_url: "https://web.archive.org/web/20070302170014/http://www.toolkitzone.com/files.php?file=1244"}
---

# FMod Audio Plugin

1.0.1
Friday 9.50am, February 10th 2006
Wednesday 6.20am, February 15th, 2006
Plugin from Oyerth that introduces a whole array of fantastic new audio capabilities for the Toolkit. Supporting a total of 22 file types, this plugin provides 24 audio related commands allowing you to, in short, play multiple sounds at the same time, group sounds, apply audio effects, fade outs, individual volumes and pausing. It also comes complete with documentation providing summaries of all commands to get you started.
However melodramatic I may sound, this really does revolutionise the audio prowess of the Toolkit.
Update - 15th Feb 2006: Two new commands for pitch and tempo, fixed bug with fading a channel and reduced plugin size.
*4 votes cast.*
[DMenu [Vortex plugin]](files.php?file=478)
Who's Online: [Juice](community.php?user=7931), [Moo Of Doom](community.php?user=334), [Ryukenshen](community.php?user=5726), [Seafroggys](community.php?user=141), [slipknot42388](community.php?user=9204), [SuperIsoRPG](community.php?user=9987), [TKFanBoy](community.php?user=6800), [x_. <3 ._x](community.php?user=15804)

### Oyerth · 2006-02-10 10:06 · #c1

Somethings I forgot to mention in the readme: You can play up to 50 channels at once and have 25 channel groups at once.
EDIT:
Updated. Check the readme.

### brandan34 · 2006-02-10 18:15 · #c2

This is a must download. TK sound has always been bad, now with this you can do anything you can think of with sound.
I have not used it a lot yet, but I have tested it and it does work without any problems, so far.

### Oyerth · 2006-02-17 03:34 · #c3

I've begun to code an extension to the library so that one may use the Fmod plugin within another plugin. For instance, a menu system plugin or a battle system plugin. This is slated to be released in the next version. (1.0.2).

### Seafroggys · 2006-03-25 16:44 · #c4

nice, though there are some issues
There is a blip everytime a midi is looped
Also, the game instantly crashes when I do mediachannel! = fmodPlayMedia("intro.mid", 1). It went fine when I did just fmodplaymedia("intro.mid",1), but adding the variable in there just causes an instant shutdown!

### Oyerth · 2006-03-25 17:04 · #c5

First of all, leaving out the variable is just plain stupid. Doing so will cost you a channel (unless you know, specifically, what channel the media is playing on). This is the first I've heard of an 'automatic shutdown' as well. Try reinstalling both TK3 and the plugin.
Secondly, midi's loop fine. I've just tested a few out and the loop perfectly; as do *.wav and *.mp3 files. (*.ogg files seem to loop great too, but, I've not tested it out myself). The only thing I can suggest is to make sure that it isn't your midi.

### Aphromann · 2006-04-18 18:59 · #c6

It would really help to see some example codes the creator got working, or the oploader. Because I can't convert mp3s and I need to play mp3s.

### brandan34 · 2006-07-31 03:55 · #c7

A few months ago people were talking about a newer version that was gonna come out, any ideas when we can expect it?

### Oyerth · 2006-10-11 14:50 · #c8

Sometime in the future. :P

### Exail · 2007-02-27 04:20 · #c9

Your my hero, I thought my game was going to forever have no sound...
