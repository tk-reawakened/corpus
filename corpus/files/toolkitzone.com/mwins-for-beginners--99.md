---
kind: file
id: "toolkitzone.com/99"
site: "toolkitzone.com"
title: "MWins for Beginners"
original_url: "http://www.toolkitzone.com/fileman.php?id=10&file=99"
written: "2003-12-23"
date_confidence: "day"
updated: "2003-12-23"
captured: ["20040710212359", "20040710212359", "20040710212359", "20041116023856", "20051112093917", "20051219000403"]
author: "guy"
repliers: []
authors: ["guy"]
comments_present: 0
f_name: "MWins for Beginners"
f_submitted_by: "guy"
converter_version: "2"
source_captures:
  - {path: "wayback/toolkitzone.com/fileman.php__id_3_file_99", captured: "20040710212359", sha256: "af58cdf012b083df673f33f9ac097a8684ecc3094eed03a17ad305b3f708412a", wayback_url: "https://web.archive.org/web/20040710212359/http://toolkitzone.com/fileman.php?id=3&file=99"}
  - {path: "wayback/toolkitzone.com/fileman.php__id_3_file_99-73412b", captured: "20040710212359", sha256: "af58cdf012b083df673f33f9ac097a8684ecc3094eed03a17ad305b3f708412a", wayback_url: "https://web.archive.org/web/20040710212359/http://www.toolkitzone.com/fileman.php?id=3&file=99"}
  - {path: "wayback/toolkitzone.com/fileman.php__id_3_file_99-bd159a", captured: "20040710212359", sha256: "af58cdf012b083df673f33f9ac097a8684ecc3094eed03a17ad305b3f708412a", wayback_url: "https://web.archive.org/web/20040710212359/http://toolkitzone.com/fileman.php?id=3&file=99"}
  - {path: "wayback/toolkitzone.com/fileman.php__id_7_file_99", captured: "20041116023856", sha256: "ecc3785cdcbc47100c8f563062191a712a5f542ca12a0530d46cbaf23e840b58", wayback_url: "https://web.archive.org/web/20041116023856/http://www.toolkitzone.com/fileman.php?id=7&file=99"}
  - {path: "wayback/toolkitzone.com/fileman.php__id_5_file_99", captured: "20051112093917", sha256: "ce4874eb5be8d20df827b878753b1fc9bf59f3050736a3d1f784e7f358ae1b99", wayback_url: "https://web.archive.org/web/20051112093917/http://www.toolkitzone.com/fileman.php?id=5&file=99"}
  - {path: "wayback/toolkitzone.com/fileman.php__id_10_file_99", captured: "20051219000403", sha256: "6c313ba9a1dc4b11a329b9dca2e5f9f372f88a303b49ac196f6ac43731a0bfdd", wayback_url: "https://web.archive.org/web/20051219000403/http://www.toolkitzone.com/fileman.php?id=10&file=99"}
---

# MWins for Beginners

A potentially good tutorial for beginners who wish to create their own custom message window. Although it will be useful to some, it is a little too short and lacking structure to get a higher rating.
So you are probly thinking, hey it's too much trouble to make a custom message window, i'll just stick to the default. Sure you can. But you can do LOADS of extra stuff with a custom mwin. You can move them where ever you want, you can add profile images easily, you can make them any size, you could even change the mwin box at anytime.
Well it sounds okay but its too hard to learn how to do. This isn't true. You need very VERY little rpgcode experince. And even if you don't have any idea about something, don't worry. I will be explaining each command along the way. Sure your first couple might not be so great, take mine for example. Every line moved further to the right. So enough with this idle chit chat. ON WITH THE TUTORIAL!
Ok, So the first thing you do is create a method and call it whatever you want. It should look like.
#method yourmwin(varibles go here)
Don't Worry about the part that says "Varibles go here" We won't use that until later. Now between the { } put #savescreen(). Now the next line should be #setimage(mwingph.w/e, x!, y!, Yourwidth, yourhight}.
Obviously where i put yourwidth and yourhiegh youput the width and hieght of you mwin image.
Now for the tricky part. Now remember where i put varibles go here? well delete that and type line1$, line2$, line3$, x!, y!, and mwingph.w/e$
Your Mwin code should look like this
#method yourmwin(line1$, line2$, line3$, x!, y!, mwingph.w/e$)
#savescreen()
#setimage(mwingph.w/e$, x!, y!)
Now we will want to move the writing over alittle so you can ready it so type y!=y!+2. Y is the posistion of the mwin on the screen. X also works the same way, but don't type x!=X!+1, trust me on this one. Now I won't go over the next part because you can understand it yourself. So your code will look like this:
#method TFTmwin(y!, line1$, line2$, line3$,)
#savescreen()
#setimage(y!, blobmwin.gif)
#y!=y!+2
#text(2, y!, line1$)
#y!=y!+2
#text(2, y!, line2$)
#y!=y!+2
#text(2, y!, line3$)
Now we will do a while loop to prevent the player from closing the window with any button:
#method TFTmwin(y!, line1$, line2$, line3$,)
#savescreen()
#setimage(y!, blobmwin.gif)
#y!=y!+2
#text(2, y!, line1$)
#y!=y!+2
#text(2, y!, line2$)
#y!=y!+2
#text(2, y!, line3$)
#while(enter_press!=0)
#wait(enter$)
#if(enter$="ENTER")
#restorescreen()
#Enter_press!=1
And there you have it, a custom mwin. Remember that this mwin has no special features or anything and is ment to give you a firm grasp on creating your own.
P.S. I haven't touched this code in a year or so, if it doesn't work(which is unlikely) tell me and i'll fix it
