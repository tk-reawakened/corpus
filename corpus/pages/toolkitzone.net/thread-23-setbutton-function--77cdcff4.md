---
kind: page
id: "toolkitzone.net/toolkitzone.net/thread/23/setbutton-function"
site: "toolkitzone.net"
title: "Lv. 3 (Soldier)"
original_url: "http://toolkitzone.net/thread/23/setbutton-function"
written: null
date_confidence: "unknown"
updated: null
captured: ["20170303134755"]
author: null
repliers: []
authors: []
comments_present: 0
converter_version: "2"
source_captures:
  - {path: "wayback/toolkitzone.net/thread/23/setbutton-function", captured: "20170303134755", sha256: "2dc1d2451d089b4acaaa9b24b9d16b704e3f1eb6e0407319634a85745b691f37", wayback_url: "https://web.archive.org/web/20170303134755/http://toolkitzone.net/thread/23/setbutton-function"}
---

# Lv. 3 (Soldier)

[![Toolkitzone](//storage.proboards.com/6485149/images/7gAH7AdAG8qWcbWHeVa5.png)](/)
Lv. 3 (Soldier)
![dfroggotten1 Avatar](//storage.proboards.com/6485149/avatar/dxiVz4eZrWkCTlLaUAJu.gif)
What lies beneath the sands of time?
Posts: 35
[setButton() function](/thread/23/setbutton-function) Apr 3, 2016 12:08:36 GMT -5
Post by dfroggotten1 on Apr 3, 2016 12:08:36 GMT -5
Does anyone have the info about getting setButton() to work? Someone posted it on the old forum some time back and I thought I had it as a text file. If someone could supply this info, I'll be most grateful.
What lies beneath the sands of time?
What sleeps deep in the sea of memories?
Where do you go in the forest of dreams?
Where is the key to the tower of wisdom?
When all things come together, will this world break apart, or when this world breaks apart, will all things come together?
Lv. 5 (RPGTK Developer)
![swordmaster Avatar](http://cdn.staticneo.com/w/naruto/thumb/c/c6/Kabutoyakushi.jpg/300px-Kabutoyakushi.jpg)
Posts: 52
[setButton() function](/thread/23/setbutton-function) Apr 3, 2016 14:25:57 GMT -5
Post by swordmaster on Apr 3, 2016 14:25:57 GMT -5
A working example I wrote a few years ago:
P.S.
I think setButton() bases it on index, like each call creates a new index 0, 1, 2, 3 etc.. so checkButton(clickX, clickY) will return the index or -1 if there is no button.
Last Edit: Apr 3, 2016 14:28:27 GMT -5 by [swordmaster](/user/4)
Lv. 3 (Soldier)
![dfroggotten1 Avatar](//storage.proboards.com/6485149/avatar/dxiVz4eZrWkCTlLaUAJu.gif)
What lies beneath the sands of time?
Posts: 35
[setButton() function](/thread/23/setbutton-function) Apr 3, 2016 18:09:56 GMT -5
Post by dfroggotten1 on Apr 3, 2016 18:09:56 GMT -5
That is what I was looking for! Thank you, swordmaster!
What lies beneath the sands of time?
What sleeps deep in the sea of memories?
Where do you go in the forest of dreams?
Where is the key to the tower of wisdom?
When all things come together, will this world break apart, or when this world breaks apart, will all things come together?
Website © 2016 Dillon Quidley. RPG Tookit © the RPG Toolkit development team. [Cast](https://www.proboards.com/library/themes/item/3403) ProBoards theme by [Elli](https://www.proboards.com/library/user/1779573), Material Design Icons by [Iconshock](http://www.iconshock.com), and Twemoji by Twitter, Inc.
