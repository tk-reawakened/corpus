---
kind: page
id: "mysticsoftware.net/mysticsoftware.net/files/timedhits.prg"
site: "mysticsoftware.net"
title: "\"Timed Hits\" example"
original_url: "http://www.mysticsoftware.net/files/timedhits.prg"
written: null
date_confidence: "unknown"
updated: null
captured: ["20040930002832"]
author: null
repliers: []
authors: []
comments_present: 0
converter_version: "2"
source_captures:
  - {path: "wayback/mysticsoftware.net/files/timedhits.prg", captured: "20040930002832", sha256: "0c8341caf85dd43aaf637bb4930656446aa367f550acaa7f3ebf2b1f6321af83", wayback_url: "https://web.archive.org/web/20040930002832/http://www.mysticsoftware.net/files/timedhits.prg"}
---

# "Timed Hits" example

```
* "Timed Hits" example
* by Xorlak
* 2-15-2004
#font("Arial")
#fontsize(24)
#damage!=100
#for(count!=0;count!<100;count!=count!+1)
{
  #delay(0.05)
  #clear
  #hit!=0
  #get(a$)
  * Define the time intervals where you should
  * press the button.
  #if(count!>10)
  {
    #if(count!<25)
    {
      #hit!=1
    }
  }
  #if(count!>40)
  {
    #if(count!<50)
    {
      #hit!=1
    }
  }
  #if(count!>60)
  {
    #if(count!<65)
    {
      #hit!=1
    }
  }
  #if(count!>85)
  {
    #if(count!<92)
    {
      #hit!=1
    }
  }
  * What to display when it's time to hit the key.
  #if(hit!=1)
  {
    #text(3,3,"Hit ENTER!")
  }
  #if(a$="ENTER")
  {
    * If you hit the key at the right time...
    #if(hit!=1)
    {
      #text(3,5,"Got it!")
      #damage!=damage!*2
    }
    * If you hit the key at the wrong time...
    #if(hit!=0)
    {
      #text(3,5,"Miss!")
      #damage!=damage!/2
      * Or you could break out of the loop by
      * setting count!=100
    }
  }
  #a$=""
}
#clear
#text(3,5,"Damage:<damage!>")
#delay(1)
#wait
```
