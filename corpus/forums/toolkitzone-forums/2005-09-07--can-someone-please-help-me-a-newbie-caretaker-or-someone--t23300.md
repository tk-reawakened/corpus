---
kind: forum-thread
id: "toolkitzone-forums/23300"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "Newbie Haven"
skin: "phpbb2"
thread_id: "23300"
title: "Can Someone Please Help Me? A Newbie Caretaker Or Someone?!"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=23300"
written: "2005-09-07T21:21:00"
last_post: "2005-09-25T01:29:00"
date_confidence: "exact"
captured: ["20060112140908", "20060112161706"]
author: "Yammy"
repliers: ["Tetsuo", "Symphonia", "ddl2829"]
authors: ["Yammy", "Tetsuo", "Symphonia", "ddl2829"]
posts_present: 19
pages_present: [1, 2]
pages_total: 2
posts_per_page: 15
complete: true
encoding: "utf-8"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__p_260052_amp_3Bsid_44c3971f221152c0fd4b3b8b39ccf396", captured: "20060112140908", sha256: "8d905499218548a1e3e1ff4494f6a7481aea20599d4c69f80ddb8e4c7c47d1af", wayback_url: "https://web.archive.org/web/20060112140908/http://www.toolkitzone.com/forums/viewtopic.php?p=260052&amp%3Bsid=44c3971f221152c0fd4b3b8b39ccf396"}
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_23300_amp_3Bstart_15_amp_3Bsid_44c3971f221152c0fd4b3b8b39ccf396", captured: "20060112161706", sha256: "2690f4c31460112822f90b773ec0021a14d23a3f7084de4ec685b89a99e74588", wayback_url: "https://web.archive.org/web/20060112161706/http://www.toolkitzone.com/forums/viewtopic.php?t=23300&amp%3Bstart=15&amp%3Bsid=44c3971f221152c0fd4b3b8b39ccf396"}
links: []
---

# Can Someone Please Help Me? A Newbie Caretaker Or Someone?!

### Yammy · 2005-09-07 21:21 · #B255062

I really really really need someone to help advise me on this game I'm making. If you wouldn't mind helping me out, I'd be quite greatful! Here are a few things I need help on.
For my title screen, I don't know how to put a different picture here besides a bitmap.
I don't know how to create quests. Do I use variables or something? I have absolutely no idea whatsoever.
Please help me if you have the time! Thanks!!!! Very Happy

### Tetsuo · 2005-09-07 22:00 · #B255073

Please be more specific....depending on what kind of quests depends on what kind of codes you'll use.....
And NEVER use bitmaps....use Jpgs or Gif or PNG...use ANYTHING but a bmp......
And No one will help advertise unless you show what your game has......
Show some screenshots, explain a little plot, y'know...get people intrested in your project.....

### Yammy · 2005-09-07 22:31 · #B255090

I know, I tried using a .jpeg but it gave me an error message saying method not found. Also, for my quests, most of them will be retrieving something for someone. Can you help me there please? IF so thank you very much, I'd be highly honored!!!! Very Happy

### Tetsuo · 2005-09-07 22:42 · #B255099

**Yammy wrote:**

> I know, I tried using a .jpeg but it gave me an error message saying method not found. Also, for my quests, most of them will be retrieving something for someone. Can you help me there please? IF so thank you very much, I'd be highly honored!!!! Very Happy
>

Okay, how about this example......
Let's say that an oldman want's you to save his daugter named selina, this is what you'd do....

**Code:**

```

#If(Selina!=0)

{

#Mwin("Old man: Help me! My daughter is stuck in mount asgaud! Please help her!!!")

#System.pause()

#Mwincls()

#Mwin("Gran: Sure I'll help you!")

}

#If (Selina!=1)

{

#Mwin("Oldman: Thank you!")

}
```

However, when you meet Selina, you make her an item that activates only once, then, in her code you:

**Code:**

```

#Mwin("Selina: Thank you! Can you take me back!")

#System.pause()

#Mwincls()

#Selina!=1
```

See...?

### Yammy · 2005-09-07 22:45 · #B255101

Thank you! Just two more questions. You've been a very large help, I think I can finish my game now!
1. How would I make the old man say something different when Selinia returned?
2.Where would I insert this? Would I make its own .prg and add it to runtime, edit the system.prg, and if so, where would I put it in the system.prg?
Thank you very much!!!! Very Happy

### Tetsuo · 2005-09-07 22:50 · #B255104

**Yammy wrote:**

> Thank you! Just two more questions. You've been a very large help, I think I can finish my game now!
> 1. How would I make the old man say something different when Selinia returned?
> 2.Where would I insert this? Would I make its own .prg and add it to runtime, edit the system.prg, and if so, where would I put it in the system.prg?
> Thank you very much!!!! Very Happy
>

1: Just change the #Mwin commands to what you wan't him to say, just change the thank you to whatever....
2: Insert the Oldman's words into an item that has the oldman in it, and Add an item that is selina to have Selina's words in it, however, you must make selina's item activate only ONCE so you don't end up having 50 selinas....
3: Sorry, you can replace the System.pause with the Wait() command....

### Yammy · 2005-09-07 22:58 · #B255109

Okay, thank you very much. I'll begin working on my game!!!! Very Happy

### Tetsuo · 2005-09-07 22:59 · #B255110

No problem...PM me if you need more help.....

### Yammy · 2005-09-07 23:00 · #B255112

Okay, should I credit you for the game since you helped me out?

### Tetsuo · 2005-09-07 23:02 · #B255113

Bah, naaaah.....
It's not really needed.....
The things you credit people for are things like graphics, HEAVY CODE, and media.....

### Yammy · 2005-09-07 23:12 · #B255120

I'm sorry, but I have something else I need your help on. Whenever I try to use a .gif, .jpg, or .jpeg, it won't work and gives me an odd error message saying," soandso.jpeg method not found"! Can you please find out what's going on please?! Thank you!!!! Very Happy

### Symphonia · 2005-09-07 23:29 · #B255133

This is what heavy code should look like but times it by 20...
Menu1
#FontSize(20)
#BorderColor(0,0,0)
#clear()
#BorderColor(0,0,0)
#TextSpeed(1)
#ColorRGB(255, 255, 255)
#Text(1, 1, "Menu")
#FontSize(12)
#Text(45, 28, "Gold: <Gold!>")
#Text(1, 4, "Meowy")
#Text(1, 5, "Health <MHP!>/<MMHP!>")
#Text(1, 6, "Mana <MMP!>/<MSMP!>")
#Text(1, 7, "Stength <MFP!>")
#Text(1, 8, "Shielding <MDP!>")
#Text(1, 9, "Exp <MExp!>/<MNExp!>")
#Text(1, 10, "Level <MLvl!>")
#Text(1, 13, "Lucais")
#Text(1, 14, "Health <Lucais[health]!>/<Lucais[maxhealth]!>")
#Text(1, 15, "Mana <Lucais[smpower]!>/<Lucais[maxsm]!>")
#Text(1, 16, "Stength <Lucais[fight]!>")
#Text(1, 17, "Shielding <Lucais[defence]!>")
#Text(1, 18, "Exp <Lucais[experience]!>/<LNExp!>")
#Text(1, 19, "Level <Lucais[level]!>")
#Text(1, 22, "Jeff")
#Text(1, 23, "Health <JHP!>/<JMHP!>")
#Text(1, 24, "Mana <JMP!>/<JSMP!>")
#Text(1, 25, "Stength <JFP!>")
#Text(1, 26, "Shielding <JDP!>")
#Text(1, 27, "Exp <JExp!>/<JNExp!>")
#Text(1, 28, "Level <JLvl!>")
#If (Indy!=="1")
{
#Text(20, 4, "Indy")
#Text(20, 5, "Health <IHP!>/<IMHP!>")
#Text(20, 6, "Mana <IMP!>/<ISMP!>")
#Text(20, 7, "Stength <IFP!>")
#Text(20, 8, "Shielding <IDP!>")
#Text(20, 9, "Exp <IExp!>/<INExp!>")
#Text(20, 10, "Level <ILvl!>")
}
#If (Jared!=="1")
{
#Text(20, 13, "Jared")
#Text(20, 14, "Health <FHP!>/<FMHP!>")
#Text(20, 15, "Mana <FMP!>/<FSMP!>")
#Text(20, 16, "Stength <FFP!>")
#Text(20, 17, "Shielding <FDP!>")
#Text(20, 18, "Exp <FExp!>/<FNExp!>")
#Text(20, 19, "Level <FLvl!>")
}
#If (Monkey!=="1")
{
#Text(16, 22, "Monkey")
#Text(16, 23, "Health <OHP!>/<OMHP!>")
#Text(16, 24, "Mana <OMP!>/<OSMP!>")
#Text(16, 25, "Stength <OFP!>")
#Text(16, 26, "Shielding <ODP!>")
#Text(16, 27, "Exp <OExp!>/<ONExp!>")
#Text(16, 28, "Level <OLvl!>")
}
#FontSize(20)
#ColorRGB(100, 100, 100)
#ColorRGB(255, 0, 0)
#Text(27, 2, "Equip")
#ColorRGB(100, 100, 100)
#Text(27, 3, "Item")
#Text(27, 4, "Save&Load")
#Text(27, 5, "Return")
#Text(27, 6, "Quit")
#ColorRGB(255, 255, 255)
#Wait(a$)
#If (a$=="UP")
{
#Branch(:Menu1)
}
#If (a$=="DOWN")
{
#Branch(:Menu2)
}
And don't give up..
What tk are you using?
For tk 2
#SetImage("green.Jpg", 0, 0, 1280, 1024)
#SetImage("green.Jpg", Location < to >, Location ^ to v, Size < to >, Size ^ to v)

### Yammy · 2005-09-07 23:37 · #B255138

I'm using TK3, and I don't really see how that helps my title screen problem... Confused

### Symphonia · 2005-09-07 23:41 · #B255141

Try SetImage("green.Jpg", 0, 0, 640, 480)

### Yammy · 2005-09-07 23:47 · #B255146

Okay, I'll see how that works. One reason I might be having trouble with that is because I accidentally left my brain in the freezer, and it froze...then Hurricane Katrina cut the power off, so my brain began to rot and gain bacteria, so my brain looks quite a bit like brown tapioca now...how sad... Crying or Very sad

### Symphonia · 2005-09-08 00:15 · #B255173

oh self burn...

### Tetsuo · 2005-09-08 22:05 · #B255403

....You should have saved some Ice, put your brain in the cooler along with the ice, keep putting ICE COLD WATER when the old water got to warm...and smelly.....
And for cheap effects for a title screen, use the #Wipe command.....
Pwnage....

### Yammy · 2005-09-08 22:51 · #B255419

Don't worry, I don't need a brain to code. I'll work on some of the advise I was given and see how it helps out! Thank you!!!! Very Happy

### ddl2829 · 2005-09-25 01:29 · #B260052

if u are using a jpeg, use the bitmap() command but instead of naming it .jpeg, just do .jpg. that should work. so it should look like this:
bitmap("mytitle.jpg")
