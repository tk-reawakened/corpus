---
kind: forum-thread
id: "toolkitzone-forums/11868"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "toolkit 2.x support"
skin: "phpbb2"
thread_id: "11868"
title: "What have I missed?!"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=11868"
written: "2004-11-28T16:55:00"
last_post: "2004-11-28T22:10:00"
date_confidence: "exact"
captured: ["20050124025353"]
author: "Talyn"
repliers: ["Dont_Think_So"]
authors: ["Talyn", "Dont_Think_So"]
posts_present: 3
pages_present: [1]
pages_total: 1
posts_per_page: 15
complete: true
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_11868_amp_", captured: "20050124025353", sha256: "9a4fa3492f534b67f573831bb095bd7f18c9516786b4ec1b0a79886822dfa838", wayback_url: "https://web.archive.org/web/20050124025353/http://www.toolkitzone.com/forums/viewtopic.php?t=11868&amp="}
links: []
---

# What have I missed?!

### Talyn · 2004-11-28 16:55 · #B131180

RRR, this is really bugging me now! In my custom Menu System, I'm using this for loop as a kinda inventory scan. But every single time it locks out the computer! I know it's this loop cos the last thing it does before it freezes is display some text directly above this method call.
So here's the question, what gaping problem have I missed? A quick response would be helpful!

**Code:**

```

#method inventory(type!)

{

#for(count!=1;count!=11;count!=count!+1)

{

   #slot!=1

   #if(item[count!]! > 0)

   {

      #if(type!=1)

      {

      #itemname[slot!]$ = item[count!]name$

      #itemtotal[slot!]! = item[count!]!

      #itemID[slot!]! = count!

      #slot! = slot! + 1

      }

      #if(type!=2)

      {

         #if(item[count!]key!=1)

         {

            #itemname[slot!]$ = item[count!]name$

            #itemtotal[slot!]! = item[count!]!

            #itemID[slot!]! = count!

            #slot! = slot! + 1

         }

      }

   }

   #if(item[count!]! = 0)

   {

      #useless! = useless! + 1

   }

}

}
```

### Dont_Think_So · 2004-11-28 21:41 · #B131262

Replace:
#for(count!=1;count!=11;count!=count!+1)
With:
#for(count!=1;count!<=11;count!=count!+1)

### Talyn · 2004-11-28 22:10 · #B131276

Okay, thanks a lot Dont_Think_So! For loops bug me cos they're picky about what operators you can use to make them work.
