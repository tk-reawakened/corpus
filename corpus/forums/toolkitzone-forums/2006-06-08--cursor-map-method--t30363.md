---
kind: forum-thread
id: "toolkitzone-forums/30363"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "RPG Code"
skin: "phpbb2"
thread_id: "30363"
title: "Cursor Map Method"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=30363"
written: "2006-06-08T05:57:00"
last_post: "2006-06-09T05:04:00"
date_confidence: "exact"
captured: ["20060612050015"]
author: "Malegnis"
repliers: ["legomaster88"]
authors: ["Malegnis", "legomaster88"]
posts_present: 3
pages_present: [1]
pages_total: 1
posts_per_page: 15
complete: true
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_30373_view_next", captured: "20060612050015", sha256: "55bc611c42695ed396e72739520d6e8c426e377a17b4e00e35588f8d492baee0", wayback_url: "https://web.archive.org/web/20060612050015/http://www.toolkitzone.com/forums/viewtopic.php?t=30373&view=next"}
links: []
---

# Cursor Map Method

### Malegnis · 2006-06-08 05:57 · #B325750

ok so in my CBS i have items as enemies, like a ghost, he has graphics and what not, so i wanna use .itm instead on .ene so when i run my battle sys all i want is to get the enemies loaded on the page. but they wont go, my players do but my others wont.
hers the for loop:

**Code:**

```

Method Battle(enemy[10]$,enemy[11]$,enemy[12]$,battle_theme$,run!)

{

//players stat ATB gages blah blah blah

        For(i!=10; i!~=13; i!++)

   {

      If(enemy[i!]$~="")

      {

         LoadEnemy(enemy[i!]$,i!)

         item$=name[i!]$+".itm"

         createitem(item$, pos[i!]!)

         putitem(pos[i!]!, xpos[i!]!, ypos[i!]!, 8)

         itemstance(pos[i!]!, "Rest")

      }

   }
```

and here is my load enemy method.

**Code:**

```
Method LoadEnemy(name$,x!)

{

   If(name$=="Ghost")

   {

      name[x!]$="Ghost"

      ypos[x!]!=(((x!-9) * 15) + 75)/15

      xpos[x!]!=(((x!-9) * 75) + 50)/25

      mhp[x!]!=40

      mmp[x!]!=10

      fp[x!]!=10

      dp[x!]!=5

      hp[x!]!=mhp[x!]!

      mp[x!]!=mmp[x!]!

   }

}
```

ok theres that and here is code that initates battle:

**Code:**

```
Battle("Ghost","Ghost","Ghost","VIP - Action.mid",1)
```

so everytthing is cool until i start to load enemies then it gets gay.

### legomaster88 · 2006-06-08 14:10 · #B325815

Just taking a slight glance at it, I see for LoadEnemy(), the parameter is x!. When you used it in Battle(), it became whatever i! was:
LoadEnemy("Ghost", i!)
Which means Your arrays will all contain 10, 11, and 12....
That's not the problem...
In Battle(), you used putItem, with the i!, I beleive that you can't really have an item's number be that high,without ghaving the lower numbers.... You may be interested in seeing Caliber Mengsk's new Trans3 thing....It fixed the Broken CreateItem and PutItem.... At least I think so.. haven't used it myself yet.... check it out, or ask him if that will fix it...
But in conclusion... createItem and putItem etc, are broken... sorry for now...

### Malegnis · 2006-06-09 05:04 · #B325993

Evil or Very Mad this code is so buggy!!!!!!!
