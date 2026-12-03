---
kind: page
id: "mysticsoftware.net/mysticsoftware.net/resources/C_Lib1.prg"
site: "mysticsoftware.net"
title: "FLASH SCREEN METHOD BY ULTIMATE_COCKATEIL"
original_url: "http://www.mysticsoftware.net/resources/C_Lib1.prg"
written: null
date_confidence: "unknown"
updated: null
captured: ["20211129113103"]
author: null
repliers: []
authors: []
comments_present: 0
converter_version: "2"
source_captures:
  - {path: "wayback/mysticsoftware.net/resources/C_Lib1.prg", captured: "20211129113103", sha256: "6ad2999f9abdf23b7528794f5b32bf820471d8245a7dc38d4f74193ebd57db0d", wayback_url: "https://web.archive.org/web/20211129113103/http://www.mysticsoftware.net/resources/C_Lib1.prg"}
---

# FLASH SCREEN METHOD BY ULTIMATE_COCKATEIL

```
*************************************************************
*    ----------------------------------------------------   *
*             FLASH SCREEN METHOD BY ULTIMATE_COCKATEIL     *
*						            *
*      INCLUDE THIS FILE IN YOUR PROGRAMS AND TYPE IN       *
*                                                           *
*  #flashscreen(ar!, ag!, ab!, br!, bg!, bb!, cr!, cg!, cb!)*
*                                                           *
*   AS A COMMAND. ar!, ac!, and ab! are the red, green, and *
*blue of the first color. br, bg, bb are the second color   *
*      RGBs, and cr, cg, cb are the third color RGBs        *
*************************************************************
#Method flashscreen(ar!, ag!, ab!, br!, bg!, bb!, cr!, cg!, cb!)
{
#SaveScreen()
#For (x!=1;x!<=4;x!=x!+1)
{
  #Colorrgb(ar!, ag!, ab!)
  #fillrect(0,0,1008,1352)
  #Delay(0.1)
  #Colorrgb(br!, bg!, bb!)
  #fillrect(0,0,11008,1352)
  #Delay(0.1)
  #Colorrgb(cr!, cg!, cb!)
  #fillrect(0,0,11008,1352)
  #Delay(0.1)
}
#RestoreScreen()
#ColorRGB (255, 255, 255)
}
*************************************************************
*    ----------------------------------------------------   *
*             SUPER INN METHOD BY ULTIMATE_COCKATEIL        *
*						            *
*      INCLUDE THIS FILE IN YOUR PROGRAMS AND TYPE IN       *
*                                                           *
*                 #SuperInn (moneyneeded!)                  *
*                                                           *
*   AS A COMMAND. MONEYNEEDED! IS THE AMOUNT OF GP IT COSTS *
*                    TO SLEEP IN THE INN                    *
*************************************************************
#Method SuperInn(moneyneeded!)
{
  {
    #Include "system.prg"
    #MWin ("Welcome! It will be <moneyneeded!> GP to spend the night.")
    #Pause()
    #MWinCls
    #MWin ("Would you like to?")
    #MWin ("1-Yes")
    #MWin ("2-no")
    #Wait (a$)
    #MWinCls
    #If (a$=="1")
    {
      #GetGP ("money!")
      #If (money!<moneyneeded!)
      {
         #MWin ("I'm sorry, but you don't have enough GP.")
         #Pause()
         #End()
      }
      #MWin ("Ok, sleep well.")
      #Pause()
      #TakeGP (200)
      #SaveScreen()
      #Fade (4)
      #Clear()
      #Inn
      #Delay(1.8)
      #RestoreScreen()
    }
    #If (a$=="2")
    {
      #MWin ("Ok, come again")
      #Pause()
    }
  }
}
```
