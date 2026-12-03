---
kind: forum-thread
id: "toolkitzone-forums/23177"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "Advanced Coding"
skin: "phpbb2"
thread_id: "23177"
title: "Creating Text Documents Via Toolkit Code"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=23177"
written: "2005-09-04T02:16:00"
last_post: "2005-09-04T05:02:00"
date_confidence: "exact"
captured: ["20051031070921"]
author: "Shapechanger"
repliers: ["Noob From The Grave", "p90m16mp5a4"]
authors: ["Shapechanger", "Noob From The Grave", "p90m16mp5a4"]
posts_present: 9
pages_present: [1]
pages_total: 1
posts_per_page: 15
complete: true
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_23177_amp_3Bsid_7cde889a94523dc3911efb6795047320", captured: "20051031070921", sha256: "d5ee064e7ac51b48d123aa787b7b433ab771bf03d62919f9a0dba8967c9020c7", wayback_url: "https://web.archive.org/web/20051031070921/http://www.toolkitzone.com/forums/viewtopic.php?t=23177&amp%3Bsid=7cde889a94523dc3911efb6795047320"}
links:
  - {url: "http://www.toolkitzone.com/forums/profile.php?mode=viewprofile&u=226", status: "captured", local: "wayback/toolkitzone.com/forums/profile.php__mode_viewprofile_u_226"}
---

# Creating Text Documents Via Toolkit Code

### Shapechanger · 2005-09-04 02:16 · #B253623

I know Toolkit probably isn't the right thing to be making an application in, but it's all I know how to use.
Okay, what I need to do is have the program create a .txt file in the save folder, yet the program makes intense use of random variables. Therefore, what the .txt file reads each time the program runs ought to be different.
Nothing comes to mind on how to do this, and I'm betting a C++ plugin is in order.
EDIT: Or, though it's not quite as user friendly, would it be possible to but Copy-Pastable text on the screen? You know what I mean, highlight, Crlt+C....

### Noob From The Grave · 2005-09-04 02:19 · #B253626

When you say save folder would you be referring to the program folder, or the game save folder?Programs as you should know can be read in wordpad without problems.

### Shapechanger · 2005-09-04 03:03 · #B253651

Yes, I know programs can be read with wordpad, but I need select text out of the program to be stored in an independent file, readable through word/notepad.

### Noob From The Grave · 2005-09-04 03:06 · #B253655

Well you could make an application that finds allwords followed by ! or $(variables) and saves them to say variable.txt however im sure theres an easier way to do it, and manually it isnt hard, can i ask what it is you need it for?

### Shapechanger · 2005-09-04 03:10 · #B253660

I am programming what I call a Combat Generator for an RP site. Basically, they give me everything about their characters and the enviroment the fight takes place, then my program cranks out the results. Ungoldy complex crap, I swear. It's taking me forever, I have to take into account every variable and factor that could possible occur in a dual between characters, all the way up to random storms brewing and lightning randomly striking characters. Blah blah, you get the picture.
EDIT: Me, or one of the Moderators, who run the program need the ability to Copy-Paste the results onto the forum.

### Noob From The Grave · 2005-09-04 03:17 · #B253664

Well in that case the tk is out of the question, however you can use a 3rd party macro application which scans the whole document(the results in this case) and places all the variables into a document, i can't recommend a macro program however C++ can be used.

### Shapechanger · 2005-09-04 03:22 · #B253669

So I'm going to have to learn C++ after all?
Bleh
Thanks for your help in any case.

### Noob From The Grave · 2005-09-04 03:24 · #B253672

Well not neccessarily i said you could create a macro i'm sure theres an editor than simplifies making one, give it a search trust me C++ isn't just mwin("hello").Good LuckIn Any Case be sure to pmme the link to whatever site this is going on Wink

### p90m16mp5a4 · 2005-09-04 05:02 · #B253713

This is out of your scope of knowledge, why c++ plugin? C++ would be the way to do it lolz.. I haven't dabbled much in the file I\O of the toolkit much, I don't believe any of the RPGcommands allow you to create a new file, much less a .txt. That would make it simple for some people to open .exe, save to .txt, then run the #open command and use a switching method to swap the extensions. That sounds rather odd, but you should ask "Colin" if that is possible Smile
Colins profile:
<http://www.toolkitzone.com/forums/profile.php?mode=viewprofile&u=226>
