---
kind: file
id: "toolkitzone.com/433"
site: "toolkitzone.com"
title: "If Command"
original_url: "http://www.toolkitzone.com/fileman.php?id=10&file=433"
written: null
date_confidence: "unknown"
updated: null
captured: ["20041114094803", "20041115190928", "20060304191315", "20060312130211"]
author: "William ((redacted: email))"
repliers: []
authors: ["William ((redacted: email))"]
comments_present: 0
converter_version: "2"
source_captures:
  - {path: "wayback/toolkitzone.com/fileman.php__id_5_file_433", captured: "20041114094803", sha256: "45d54e0b98bb062007cd4d9fd367036a5fdacaf587f8e1bc5ac766141cc99d37", wayback_url: "https://web.archive.org/web/20041114094803/http://www.toolkitzone.com/fileman.php?id=5&file=433"}
  - {path: "wayback/toolkitzone.com/fileman.php__id_7_file_433", captured: "20041115190928", sha256: "ecc3785cdcbc47100c8f563062191a712a5f542ca12a0530d46cbaf23e840b58", wayback_url: "https://web.archive.org/web/20041115190928/http://www.toolkitzone.com/fileman.php?id=7&file=433"}
  - {path: "wayback/toolkitzone.com/fileman.php__id_3_file_433", captured: "20060304191315", sha256: "9eff1d95544cfb46f8cb8bfad8f46842161788a32775c5b9f4787a18ba463589", wayback_url: "https://web.archive.org/web/20060304191315/http://www.toolkitzone.com:80/fileman.php?id=3&file=433&PHPSESSID=9e94a0bfd739af13980670d1e820a329"}
  - {path: "wayback/toolkitzone.com/fileman.php__id_10_file_433", captured: "20060312130211", sha256: "9bfbd9e7306e36a3a94c4533037722cf64de3cd8af94501a7568ee3fdec01bab", wayback_url: "https://web.archive.org/web/20060312130211/http://www.toolkitzone.com/fileman.php?id=10&file=433"}
---

# If Command

By William ((redacted: email))
There is a lot of different if commands. That you can change, and create as you like to. The most popular is #if (sword!=1). Not the sword, but that kind of If command. There are also some commands like this:
#if (sword!=1)
*The program to run if you found a sword.
#GetGP(gold!)
#if (gold! > 10)
*The program to run if you have more then 10 GP.
As you see, you can do this on many different ways. But I will explain more about this later.
Step 1, how to open a chest:
All RPG games shall have secret chest or chest and boxes in castle or in houses. And there is different ways to do this. The default idea to do this is to. Right click on the board, “RPG Code program”, then you press Edit. Then brows the program, so you can find a sword. That program can be like this:
#GiveItem(“sword.itm”)
Now, it’s funny to have a chest that you can open. So put a opened chest on the screen. And after that, press on “Advanced” in the same window as you was in before. And then press on “Brows” on the “Display Program As”. And then put the closed chest there. And you shall now press on “Conditional Activation”. If you do that, then you can just open your chest once, and that’s good. That was one way to do this. But I suggest you use one of these. They are much better, and funnier.
Write, or copy this command:
#if (sword!=1)
#Mwin(“This chest is empty.”)
#wait()
#MwinCls()
#if (sword!=0)
#Mwin(“You found a sword.”)
#wait()
#MwinCls()
#GiveItem(“sword.itm”)
#sword!=1
This is a good way to create a chest program. And the program isn’t hard to understand. The #if (sword!=1) checks if the character found a sword. Not a item, it check after this command: #sword!=1. And if it can’t find that command, then it skip it. But if it see a program like this: #if (sword!=0), then it run it because 0 is the same as, “not found”. You can also create a funnier program, like this:
#if (sword!=1)
#random(2,result!)
#if(result!=1)
#Mwin(“This chest is empty.”)
#wait()
#MwinCls()
#if(result!=2)
#Mwin(“So bad luck, it was empty.”)
#wait()
#MwinCls()
#if (sword!=0)
#Mwin(“You found a sword.”)
#wait()
#MwinCls()
#GiveItem(“sword.itm”)
#sword!=1
That is a way to make the game more realistic. So that the text is different.
You can also do it this way:
#Mwin(“You found a sword.”)
#Wait()
#MwinCls()
#GiveItem(“sword.itm”)
#change(“empty.prg”)
And the empty.prg shall have this information:
#Mwin(“This is empty.”)
#Wait()
#MwinCls()
You can also use the #Random command here.
Step 2, more or less then a number!:
Maybe you want to find three keys to open a door. Then it’s hard to use #if commands and a lot easier with < and >. So lets start.
#If (key!>2) *checks if the character have more then 2 keys (not 2).
#Mwin(“You found all the three keys, you can enter!”)
#Wait()
#MwinCls()
#If (key!<3) *checks if the character have less then 2 keys.
#Mwin(“You need to find all keys!”)
#Wait()
#MwinCls()
That’s a good way to do it. And you can use them to many other things to, you can check if you have enough GP or HP. Like this:
#GetGP(gp!)
#If (gp!>99) *checks if the character have more then 100 GP.
#Mwin(“You have enough GP.”)
#Wait()
#MwinCls()
#If (gp!<100) *checks if the character have less 100 GP.
#Mwin(“You need more gold.”)
#Wait()
#MwinCls()
That wasn’t that hard to understand. You can do a lot with this kind of #if commands. And you can also make your own. This is just a simple example:
#profile$=”profile.bmp”
#SetImage(profile$, 10, 10, 100, 75)
#potions!=0
#Mwin(“You have .”)
#Wait()
#MwinCls()
#potions!=potions!+1
#Mwin(“You have .”)
#Wait()
#MwinCls()
#potions!=potions!+1
#Mwin(“You have .”)
#Wait()
#MwinCls()
You have two potions after this program. And you can change this as you like to. This was just a very simple beginning for all the newbie’s and for they who want to learn some basic skills with #if.
Thanks for reading this tutorial. MSN and Email: (redacted: email)
