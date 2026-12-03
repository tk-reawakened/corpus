---
kind: forum-thread
id: "toolkitzone-forums/11514"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "advanced"
skin: "phpbb2"
thread_id: "11514"
title: "level up program"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=11514"
written: "2004-11-19T00:42:00"
last_post: "2004-11-19T03:40:00"
date_confidence: "exact"
captured: ["20050122223123"]
author: "forsaken"
repliers: ["oblivious_casualty", "RDemusX", "Colin"]
authors: ["forsaken", "oblivious_casualty", "RDemusX", "Colin"]
posts_present: 5
pages_present: [1]
pages_total: 1
posts_per_page: 15
complete: true
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_11514_amp_", captured: "20050122223123", sha256: "5b0c98b95b99265dba38304debfefe82fa9336b869b5e0f378cd6604b3785537", wayback_url: "https://web.archive.org/web/20050122223123/http://www.toolkitzone.com/forums/viewtopic.php?t=11514&amp="}
links: []
---

# level up program

### forsaken · 2004-11-19 00:42 · #B126929

i am trying to make a simple level up program but i it dosent work for some reason this is what i have...

**rpgcode:**

```
Method Damien_LevelUp()

{

     playerLevel[0]! = playerLevel[0]!+1

     NeededEXP[0]! = NeededEXP[0]!*1.5

     playerMaxHP[0]! = playerMaxHP[0]!+6

     playerMaxSP[0]! = playerMaxSP[0]!+3

     playerDef[0]! = playerDef[0]!+2

     playerAtt[0]! = playerAtt[0]!+2

     Damien_SpecialMoveLevelUp()

}

Method Damien_SpecialMoveLevelUp()

{

     If(TotalEXP[0]! == &gt;damien_SpecialMoveEXP[0]!){ #Damien_SpecialMove[0]! = 1 }

     If(TotalEXP[0]! == &gt;Damien_SpecialMoveEXP[1]!){ #Damien_SpecialMove[1]! = 1 }

}
```

i dont know what i do with it i have applied it to my character but when i hit 50 xp he dosent level up.[/i]

### oblivious_casualty · 2004-11-19 01:18 · #B126939

maybe he does, but you dont have anything that tells you that you leveled. add a #mwin in the method to make sure it's running the method.

### forsaken · 2004-11-19 01:58 · #B126955

actually i have his level in menu but still bah...

### RDemusX · 2004-11-19 02:20 · #B126970

When working with custom stats you need to put the base stats as a seperate method in the start program for each character. That way it would be ...

**Code:**

```

#method initialstats1()

{

#hp[0]! = 100

#mhp[0]! = 100

#smp[0]! = 25

#msmp[0]! = 25

#speed[0]! = 2

#att[0]! = 6

#def[0]! = 8

}
```

Not saying you have to use the ones I mentioned. You change them to what suits you. Then in your menu system you would make another method to display the characters stats ...

**Code:**

```

#method statdisplay1()

{

#text(x!,y!,"<hp[0]!> / <mhp[0]!>")

#text(x!,y!,"<smp[0]!> / <msmp[0]!>")

#text(x!,y!,speed[0]!)

***and so on***

}
```

You can also accomplish this in your battle system the same way you did it in your menu system. What I did for my battle system ... I made a canvas that shows the basic battle system menu graphics. Then in the program I place the text. It works perfectly.
RDX

### Colin · 2004-11-19 03:40 · #B127012

What he had wrong was that the file doesn't call the method.
Put a call to the method at the top and it will work.
