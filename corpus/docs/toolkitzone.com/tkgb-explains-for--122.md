---
kind: doc
id: "toolkitzone.com/122"
site: "toolkitzone.com"
title: "TKGB Explains #For"
original_url: "http://www.toolkitzone.com/library.php?mode=read&doc=122"
written: "2005-01-01T13:53:00"
date_confidence: "exact"
updated: null
captured: ["20060423041147", "20060423041147", "20060501225637", "20100102000337"]
author: "TK Game Boy"
repliers: ["nOObified"]
authors: ["TK Game Boy", "nOObified"]
comments_present: 1
f_author: "TK Game Boy"
f_date: "January 1, 2005, 1:53 pm"
f_description: "TKGB's first article for the site details the use of the For loop in programming and rpg code. Very useful for those new to such coding concepts and the language itself."
f_section: "RPG Code"
f_title: "tkgb explains - for"
converter_version: "2"
source_captures:
  - {path: "wayback/toolkitzone.com/library.php__mode_read_doc_122", captured: "20060423041147", sha256: "e689d08246a912d81b8ccf0266836dcaaa3e8f4e5ebfa763eebad7642378574e", wayback_url: "https://web.archive.org/web/20060423041147/http://toolkitzone.com/library.php?mode=read&doc=122"}
  - {path: "wayback/toolkitzone.com/library.php__mode_read_doc_122-02d990", captured: "20060423041147", sha256: "e689d08246a912d81b8ccf0266836dcaaa3e8f4e5ebfa763eebad7642378574e", wayback_url: "https://web.archive.org/web/20060423041147/http://www.toolkitzone.com/library.php?mode=read&doc=122"}
  - {path: "wayback/toolkitzone.com/library.php__mode_read_view_cadd_doc_122", captured: "20060501225637", sha256: "25fd932178ea0405ee674081dd91e77a02bf7b5cbfa5303c8740a282d3422863", wayback_url: "https://web.archive.org/web/20060501225637/http://www.toolkitzone.com:80/library.php?mode=read&view=cadd&doc=122&PHPSESSID=41f26e06b8b6a891a15d685e59e58c0d"}
  - {path: "wayback/toolkitzone.com/library.php__doc_122", captured: "20100102000337", sha256: "42eb36bee3efe7696c976c42ce714a65f1da32ef5f1567f81e0041d13ed8826a", wayback_url: "https://web.archive.org/web/20100102000337/http://toolkitzone.com/library.php?doc=122"}
---

# TKGB Explains #For

******************************************************************
#For may look like a strange command because it looks weird. This is of course pointing towards newbies. Yes it does look weird but it is a very good command to loop commands instead of writting it over and over and over. It will save you alot of space in your game which is always good.
by TKGB
>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>What is #For?
So what is #For() for? Well it is to loop a block of programs.
Here is what cbm wrote in the reference:
******************************************************************
The For command allows you to initiate a For-loop. For-loops in RPGCode work very similar to those in C or C++.
A For-loop is a number of commands that are executed over and over again for a set number of cycles. This is much more convenient than writing 100 repetitive commands when you can use one For-loop.
Within the parameters of the For-loop are 3 statements that are separated by semicolons(;). initial is the command that sets the counter variable. For example, let’s say we were making a For-loop that ran 5 times. A logical way to do this is have it count from 1 to 5. So the initial statement may set some varibale equal to 1- the starting value (ie. count!=1).
The next statement- condition is a condition that the For-loop tests before each loop to see if it should keep running (this is very similar to an If statement). For example, if our loop was going to run for 5 cycles, and count! was the variable we were using to count, then a good condidion would be: count!<=5. In other words, the For-loop will keep running until count! is greater than the number 5.
The last statement- increment allows you to increment the counter variable between each cycle. Since we’re going from 1 to 5 in our example, we can use: count!=count!+1, which just adds 1 to the counter variable each cycle. The following example will show a For loop alongside a #Branch loop to show you how much better the For loop is.
Following the For-Loop, you must enclose the statements you wish to run between { and } brackets. They must appear on lines by themselves.
As a final note, you should not run For loops inside multitask programs (items). It takes up too much computing time and might get caught in an infinite loop.
******************************************************************
It is simply stating that it will run a block of commands over until a condition is met.
>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>How does an #For command work?
Here is what it looks like:
***** *
#For (initial; condition; increment) {}
****
What is all this? Well it is the desing of #For. Within the brackets we see initial, condition, and increment. What is this for? Well if you didn't understand what cbm wrote then let me put it in simpler terms.
Initial - The variable to set. You set a variable to mark a begining of a loop. What this means is the loop will start at this spot. Just think of it like a dogtrack. The dogs are set on their positions in the begining of the race. This is their initial.
Condition - The superego of the loop. This checks to see if it should stop the loop or keep going. In the example of the dogtrack, this would be that stuffed rabbit that is running the track. If it reaches the end of the track, it will stop but it will continue to go if it's in the middle of the race.
Increment - The gear of the loop. This is where the variable increases or decreases. The variable will gain one more value or more depending on how much the value gets. In the dogtrack this would be the dogs running around trying to get the rabbit.
So how this follows is this:
Initial is set, the increment goes, and the condition makes sure it stops or continues.
I.E: The dogs are set on the track, the rabbit then goes, and the race continues until one dog crosses the finish line.
>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>Making it do your dirty work
Okay so you may now know how it works but if you don't know how it looks, then the knowledge is useless. Here is an example:
***** *
#For (say_hi!=1; say_hi!<=10; say_hi!=say_hi!+1)
#Random(9,say!)
#If (say!=1) {#Mwin("Hello.")}
#If (say!=2) {#Mwin("Why aren't you good looking")}
#If (say!=3) {#Mwin("How about some chips little buddy?")}
#If (say!=4) {#Mwin("Let's go for a ride on my new car.")}
#If (say!=5) {#Mwin("Let's go someplace fun.")}
#If (say!=6) {#Mwin("I feel sick.")}
#If (say!=7) {#Mwin("Lalala!")}
#If (say!=8) {#Mwin("Yadiyadiyadi.")}
#If (say!=9) {#Mwin("Whatcha doing?")}
#Wait()
#MwinCls()
*****
So did I confuse you know? Maybe but let's get this on your head:
Initial (say_hi!=1): Here is the initial value. The initial is set at one because that is where it starts the loop. It can be any number but one is good to start.
Condition (say_hi!<=10): The condition is the one who decides whether or not the program should stop. In this case, the condition decides that the block should loop in between 1 and 10. So if the value is 3 or 6, it will keep going but if it reaches 10 or reads 11, then it will stop.
Increment (say_hi!=say_hi!+1): The increment does the grunt work here. This is the motor behind the machine. As long as condition tells it to keep going, increment shall continue to add or subtract (depends on what you put) the value of the variable.
>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>Big deal
Well wether or not you understand, you may not know how to use it. Well consider this.
*****
* #say_hi!=1
:top
#If (say_hi!=10) {#Branch (:bottom)}
#Random(9,say!)
#If (say!=1) {#Mwin("Hello.")}
#If (say!=2) {#Mwin("Why aren't you good looking")}
#If (say!=3) {#Mwin("How about some chips little buddy?")}
#If (say!=4) {#Mwin("Let's go for a ride on my new car.")}
#If (say!=5) {#Mwin("Let's go someplace fun.")}
#If (say!=6) {#Mwin("I feel sick.")}
#If (say!=7) {#Mwin("Lalala!")}
#If (say!=8) {#Mwin("Yadiyadiyadi.")}
#If (say!=9) {#Mwin("Whatcha doing?")}
#Wait()
#MwinCls()
#say_hi!=say_hi!+1
#Branch (:top)
:bottom
#End()
*****
Same program using another method. I don't know about you but this looks kind complex to me. Compare this to the other program. Doesn't the other look much nicer and organize? So it is to your advantage to understand #For() >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>What else?
Well what else can #For be used for? Well it can draw stuff for you. Run this program:
***** *
#For (rect_x!=345; rect_x!<=500; rect_x!=rect_x!+20)
#For (rect_y!=20; rect_y!<=50; rect_y!=rect_y!+5)
#For (rect_g!=100; rect_g!<=255; rect_g!=rect_g!+10)
#ColorRGB(rect_r!,rect_g!,0)
#DrawRect (rect_x!,345,400,rect_y!)
*****
This is just a random program that draws squares. If you notice all the #For()'s work together to give a different color and a certain coordinate to the rectangles on the screen thanks to all the variables that are given. If you notice some rectangles are thicker than others. That's because all #For commands run and don't stop running until the condition tells it to do. In this case the first #For goes and then waits for the next #For to finish who happens to be waiting for the third #For to finish and everything loops until the first #For is finish and then the next #For followed by the third (try doing that with the second method I gave you).
So if you want something nicer than a table of sorts try looking at this:
*****
* #For (circ!=1; circ!<=500; circ!=circ!+10)
#Random (3,colour!)
#If (colour!=1) {#ColorRGB(255,0,0)}
#If (colour!=2) {#ColorRGB(0,255,0)}
#If (colour!=3) {#ColorRGB(0,0,255)}
#FillCircle (320,400,circ!)
#For (circ!=500; circ!>=1; circ!=circ!-10)
#Random (3,colour!)
#If (colour!=1) {#ColorRGB(255,0,0)}
#If (colour!=2) {#ColorRGB(0,255,0)}
#If (colour!=3) {#ColorRGB(0,0,255)}
#FillCircle (320,400,circ!)
*****
Well just work with the shape commands like #DrawRect and #FillCircle and try doing something amazing with #Pixel.
>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>Apply Knowldege
* #For (rect_x!=345; rect_x!<=500; rect_x!=rect_x!+20)
#For (rect_y!=20; rect_y!<=50; rect_y!=rect_y!+5)
#For (rect_g!=100; rect_g!<=255; rect_g!=rect_g!+10)
#ColorRGB(rect_r!,rect_g!,0)
#DrawRect (rect_x!,345,400,rect_y!)
The value sets the loop's start. The increment then starts adding or subtracting to that. The condition makes sure everything loops until a certain condition is met.
In the above example, rect_x! increases the X position of the top left corner. rect_y! increases the y position of the bottom right corner. rect_g! changes the green hue. The all increase to make it from small to big and each turn the green color gets brighter.
>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>I still don't understand!
Well if you don't understand I suggest you just play around with #For and study the circle and rectangle example I gave you. Also follow these guidelines:
- Use ";" to seperate them. There is now way to work around this so if it doesn't loop, make sure there is a ";" to seperate them.
- Use numeral variables only. Since it adds and subtracts, there is no way a letter can be used.
- Careful not to get it stuck in a infinate loop by setting the variable to start over in within the bracket.
- Try to understand the symbols to use for the condition. Such as if you want it to loop but it stops at the first, then its probably because you wrote "=" instead of "<=".
- Read the reference and primer to have another understanding of it from cbm.
TKGB (the great toolkiter)
TKGB's first article for the site details the use of the For loop in programming and rpg code. Very useful for those new to such coding concepts and the language itself.
Feb 4, '06
May 7, '05
Apr 7, '05
Nov 30, '04
Oct 6, '05
Aug 1, '05
Jul 19, '05
May 6, '05
Apr 18, '05

### nOObified · 2005-01-05 23:18 · #c1

What is the significance of using the semi-colon ";" instead of the comma ","?
My FOR loops that use comma's - For(count! = 0, count! = 0, count!++) work the same as FOR loops with semi-colons - For(count! = 0; count! = 0; count!++)
Also, I've not yet fully read the article, this was something that caught my eye as I glanced through it. I'm in the process of saving many articles to files and then will read through them.
