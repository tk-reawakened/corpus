---
kind: doc
id: "toolkitzone.com/71"
site: "toolkitzone.com"
title: "Replacing the Systems: Part 1"
original_url: "http://toolkitzone.com/library.php?doc=71"
written: "2008-12-25"
date_confidence: "day"
updated: "2008-12-25"
captured: ["20041205000338", "20041205091831", "20100102000316"]
author: "Occasionally_Correct"
repliers: ["OBCT", "Colin", "khaldore", "Rueben", "brenthenry"]
authors: ["Occasionally_Correct", "OBCT", "Colin", "khaldore", "Rueben", "brenthenry"]
comments_present: 6
f_author: "Occasionally_Correct"
converter_version: "2"
source_captures:
  - {path: "wayback/toolkitzone.com/library.php__mode_read_doc_71", captured: "20041205000338", sha256: "8e3a4a9f9eabd51b0181983959807100186cf87b5f0982dd186c13053612bcd9", wayback_url: "https://web.archive.org/web/20041205000338/http://www.toolkitzone.com/library.php?mode=read&doc=71"}
  - {path: "wayback/toolkitzone.com/library.php__mode_read_view_cadd_doc_71", captured: "20041205091831", sha256: "b074d56b99a869ab6c6cd2907c84caa6d9e425634a05fd9d959059b67476d26f", wayback_url: "https://web.archive.org/web/20041205091831/http://www.toolkitzone.com/library.php?mode=read&view=cadd&doc=71"}
  - {path: "wayback/toolkitzone.com/library.php__doc_71", captured: "20100102000316", sha256: "68e18cb7ad8141930e722296871bbd928f366cd28e7865ae9a9b63aa1250de22", wayback_url: "https://web.archive.org/web/20100102000316/http://toolkitzone.com/library.php?doc=71"}
---

# Replacing the Systems: Part 1

**Replacing the internal Systems: The Message Window**
**Introduction**
Hi there. OC here, with my first article in this wonderful column. My goal for these articles is to show off some nifty tricks I've learned over the time I've been working with RPGCode - ranging from frequently asked questions, to more complex programming techniques.
Since this is my first article in this column, I would like to leave a good impression. And, at the same time, give the reader something to think about. So let me introduce this week's subject; replacing the internal systems of the RPGToolkit. This will be a continuing series (though, they won't be released in a linear fashion), explaining how to replace some of the TK's built-in systems (such as the menu system, save/load system, and message window).
Asimir, who filled in for me last week, did a fine job explaining custom message windows. As his time for writing was short, however, there are some concepts that should still be examined. So, this week's built-in system to be replaced is the Message Window (a continuation of last week. Partially because I couldn't think of anything else. I'm supposed to be full of ideas, but you get what you pay for. Hehe).
Please note that I am not trying to tell people exactly how to program a custom message window. This article is here merely for the purpose of learning a few different techniques for coding them.
**An example**
Since Asimir already covered the basics of constructing methods, I'll just take it where he left off. I'll add in one basic feature to the message window; the ability to return the users input. Here's the example method:
method Message(line$, line2$, line3$, line4$, line5$, line6$)
//Save the screen for later reference
saveScreen()
//Set the background image and text on the screen
setImage("mwin.jpg", 0, 0, 640, 150)
text(2, 1, line$)
text(2, 2, line2$)
text(2, 3, line3$)
text(2, 4, line4$)
text(2, 5, line5$)
text(2, 6, line6$)
//Return the keypress
returnMethod(wait())
//Return the screen to its original state
restoreScreen()
This custom message window is fairly simple. It takes six parameters (each one is for displaying a line of text). First, it saves the screen (I save the screen so I can clear the image and text from the screen later). Then, it runs through the process of setting the image and text on the screen.
If you don't know what the concept of in-line commands is, this next line of code might be slightly confusing. All it does, really, is run the wait() command and return whatever key the user pressed. It does this by substituting the wait() command for the value it returns. So really, it's the same as writing these two lines of code:
key$ = wait()
returnMethod(key$)
Finally, we restore the screen to its original state, and the method ends. When you want to call the method, you can return the user input just as you would with the wait() command. Here's an example:
key$ = Message("Hi there.", "I'm OC. Hurrah!", "", "", "", "")
If you run that method, you'll find that there are small pauses between setting the image on the screen, and the multiple lines of text (either that or I'm just seeing things). If we could make the image and text appear simultaneously, that would make the message window look a lot nicer (in my opinion, anyway. Perhaps you enjoy the small pauses). This can be accomplished by creating a canvas, and drawing the image and text to that.
A canvas, for those who aren't familiar with them, is a designated area on the screen that you can draw to. Canvases return a unique ID, which is stored in a numeric variable, and can be used as an extra parameter in all commands that have to do with drawing (i.e.: setImage, text, and drawLine).
method Message(line$, line2$, line3$, line4$, line5$, line6$)
//Save the screen for later reference
saveScreen()
//Create a new canvas for the message window
cnvMwin! = createCanvas(640, 150)
//Set the background image and text into the canvas
setImage("mwin.jpg", 0, 0, 640, 150, cnvMwin!)
text(2, 1, line$, cnvMwin!)
text(2, 2, line2$, cnvMwin!)
text(2, 3, line3$, cnvMwin!)
text(2, 4, line4$, cnvMwin!)
text(2, 5, line5$, cnvMwin!)
text(2, 6, line6$, cnvMwin!)
//Draw the canvas to the screen
drawCanvas(cnvMwin!, 0, 0)
//Return the keypress
returnMethod(wait())
//Kill the canvas and canvas ID
killCanvas(cnvMwin!)
kill(cnvMwin!)
//Return the screen to its original state
restoreScreen()
bleah$ = Message("Hi there.", "My name is OC, and this is a message window.", "", "", "", "")
First, we save the screen (same as the first method). Next, we create a canvas, and set a background image to it. It then draws the text to the canvas. Then it draws the canvas to the screen (please note: nothing being drawn to the canvas is displayed on the screen until we use the drawCanvas() command. Hence, there are no more pauses between setting the text, etc.).
All right. Now that everything is displayed on the screen, we'll wait for (and return) the user input. After returning the keypress, we kill the canvas, and the canvas ID variable, leaving us to restore the screen to what it was before the method was called. Once that happens, the method ends.
**Things to consider**
The above method serves three purposes; to display text on the screen, to return user input, and to clean up after itself. However, each method should serve it's own purpose. Just like we have the mwin(), wait(), and mwincls() commands to do what needs to be done, we should be able to split this method into different parts (namely, Message() and MessageClear()). We could do this by keeping the process of saving the screen, and setting the image and text in the first method, and add the rest to the second method.
This is all decided by your preference, though. Either way works fine. For the sake of presenting options, this is what the two methods would look like:
method Message(line$, line2$, line3$, line4$, line5$, line6$)
//Save the screen for later reference
saveScreen()
//Create a new canvas for the message window
cnvMwin! = createCanvas(640, 150)
//Set the background image and text into the canvas
setImage("mwin.jpg", 0, 0, 640, 150, cnvMwin!)
text(2, 1, line$, cnvMwin!)
text(2, 2, line2$, cnvMwin!)
text(2, 3, line3$, cnvMwin!)
text(2, 4, line4$, cnvMwin!)
text(2, 5, line5$, cnvMwin!)
text(2, 6, line6$, cnvMwin!)
//Draw the canvas to the screen
drawCanvas(cnvMwin!, 0, 0)
method MessageClear()
//Kill the canvas and canvas ID
killCanvas(cnvMwin!)
kill(cnvMwin!)
//Return the screen to its original state
restoreScreen()
message("Hi there.", "Press a key!", "", "", "", "")
a$ = wait()
messageClear()
message("You pressed " + a$, "", "", "", "", "")
wait()
messageClear()
This makes your custom message window a bit more like the built-in Mwin. The biggest separation from this and the internal message window is the parameter list. It is possible to make this custom message window much more like the built-in one. However, if you're using regular methods, this can get a bit messy (as it would involve global variables floating around in memory, for the current text position, one for specifying if the message window is showing or not, and possibly more).
The best way to code a custom message window that mimics the built-in one is by coding a class. Since the RPGToolkit 3.0.5 hasn't been released yet (the version which supports classes), you may want to stick with the examples given. Perhaps I'll revisit the subject if ever I do an article about classes. As for now, though, I encourage that you play around with your own custom message window methods.
**Conclusion**
Well, that's all for today. Keep in mind that there are many other things you could do with your own message window. For example, you could add each line character-by-character for a flashier look. Or, you could add support for profile images (which takes almost no work). I hope you enjoyed the article, and I hope you've learned something useful. As always, input is welcome, so if you have any questions, comments, or anything, feel free to express your thoughts.
![Click for more details.](forum/images/avatars/20303561264ab1310bc4b88.png)
December 3rd, 2004

### OBCT · 2004-12-04 01:20 · #c1

very thorough. i was wondering how to utilize canvasses in drawing commands, since it wasnt in the help files.

### Occasionally_Correct · 2004-12-04 01:26 · #c2

Ack. That's right. Perhaps I should add something about canvases to the help files. :P

### Colin · 2004-12-04 04:24 · #c3

If you're going to use interCaps, you define the method using it too. I enjoy reading your well-written column, OC!
Good job :)

### khaldore · 2004-12-04 05:31 · #c4

Niiice... never thought of using a canvas for my MWin. It would really spruce things up, that's for sure! Brilliant as always, OC. :)
Khal

### Rueben · 2004-12-19 20:00 · #c5

Have you considered that it is perhaps time-exhausting in general to constantly have to include the parameters for every line in the method? I do, that's why within the method I do a check for the first line (in which case draw the message window graphic, etc) or not (just put in the new line). That way, the method can operate on a similar level to the current TK's MWin () command.
But otherwise a well-written document that should be accessible by anyone of any TK-standard

### brenthenry · 2008-02-16 18:51 · #c6

:D:D:D
