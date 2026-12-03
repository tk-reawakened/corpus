---
kind: page
id: "mrgoldsoft.mysticsoftware.net/mrgoldsoft.mysticsoftware.net/shack/uploads/level_up.prg"
site: "mrgoldsoft.mysticsoftware.net"
title: "Phantom's Level-Up Program"
original_url: "http://mrgoldsoft.mysticsoftware.net/shack/uploads/level_up.prg"
written: null
date_confidence: "unknown"
updated: null
captured: ["20030905043333"]
author: null
repliers: []
authors: []
comments_present: 0
converter_version: "2"
source_captures:
  - {path: "wayback/mysticsoftware.net/mrgoldsoft.mysticsoftware.net/shack/uploads/level_up.prg", captured: "20030905043333", sha256: "0dee1c3275144d286d864abe4c98b4f4fff437627fee759e47cdfbca0b651a93", wayback_url: "https://web.archive.org/web/20030905043333/http://mrgoldsoft.mysticsoftware.net/shack/uploads/level_up.prg"}
---

# Phantom's Level-Up Program

```
************************************************************
*****************Phantom's Level-Up Program******************
************************************************************
************************************************************
*2003 this program was inspired by Bjorn
************************************************************
************************************************************
*if you've decided to use this program, be sure to set
*everything at 0 under "skill increase at level-up" in your
*character's "levels..." settings
************************************************************
#if(Moko[level]!= 2)
************************************************************
*be sure to change the player name at the variable above,
*for instance if your player's name is Kyle, change the
*variable to Kyle[level]!
************************************************************
{
      {
:choosepoints
      }
      #random(10,levelpoints!)
************************************************************
*you can change the 10 to something greater or less
*depending on how much you want your player to grow
*or you can give the player a steady amount of level points
*by replacing that line with levelpoints!= 10
*once again, you can change the 10 to something else
************************************************************
      #mwin("Moko earned<levelpoints!> level up points!")
************************************************************
*you might wanna change the player name here and if you
*want to cahnge the name of the status-changing points, i'm
*quiet fond of level up points, but feel free to call them
*something else oh and leave whats inside the two greater
*and less-than signs alone
************************************************************
      #wait(a$)
      {
:givehp
      }
      #prompt("How many points shall you give to HP?",givehp!)
************************************************************
*look out for these if you want to change what the prompt
*window says, just be sure to only change whats inside the
*quotation marks
************************************************************
      #if(givehp! > levelpoints!)
      {
            #mwin("You do not have that many level up points!")
************************************************************
*look out for these too if you decided to change the name of
*the status-changing points
************************************************************
            #wait(a$)
            #mwincls()
            #Branch(:givehp)
      }
      #if(givehp! < 0)
      {
            #mwin("Please specify a number greater than -1!")
            #wait(a$)
            #mwincls()
            #branch(:givehp)
      }
      #levelpoints!= levelpoints!- givehp!
      #Moko[maxhealth]!= Moko[maxhealth]!+ givehp!
************************************************************
*be especially sure to change the player name at the
*variable above, for instance, if your player's name is
*Matt, change the variable to Matt[maxhealth]!, this is most
*important in the proper function of this program so be on
*the look out for variables like the one above
************************************************************
      #mwincls()
      #mwin("Moko gained<givehp!> health points!")
************************************************************
*this one's on me, make sure you change the name of the
*player at the top to match your player... or who ever is
*running on this level-up program, but like i was saying
*this one was on me, you have to spot these out for yourself
*now
************************************************************
      #mwin("You have<levelpoints!> level up points left")
      #wait(a$)
      #if(levelpoints! < 1)
      {
            #branch(:theend)
      }
      {
:givesmp
      }
      #prompt("How many points shall you give to SMP?",givesmp!)
      #if(givesmp! > levelpoints!)
      {
            #mwin("You do not have that many level up points!")
            #wait(a$)
            #mwincls()
            #branch(:givesmp)
      }
      #if(givesmp! < 0)
      {
            #mwin("Please specify a number greater than -1!")
            #wait(a$)
            #mwincls()
            #branch(:givesmp)
      }
      #levelpoints!= levelpoints!- givesmp!
      #Moko[maxsm]!= Moko[maxsm]!+ givesmp!
************************************************************
*okay, last one, see there where it says Moko[maxsm]!
*if you've changed that already then don't bother reading
*this, but if you haven't, you know what you have to do
************************************************************
      #mwincls()
      #mwin("Moko gained<givesmp!> special move power points!")
      #mwin("You have<levelpoints!> level up points left")
      #wait(a$)
      #if(levelpoints! < 1)
      {
            #branch(:theend)
      }
      {
:givedp
      }
      #prompt("How many points shall you give to DP?",givedp!)
      #if(givedp! > levelpoints!)
      {
            #mwin("You do not have that many level up points!")
            #wait(a$)
            #mwincls()
            #branch(:givedp)
      }
      #if(givedp! < 0)
      {
            #mwin("Please specify a number greater than -1!")
            #wait(a$)
            #mwincls()
            #branch(:givedp)
      }
      #levelpoints!= levelpoints!- givedp!
      #Moko[defence]!= Moko[defence]!+ givedp!
      #mwincls()
      #mwin("Moko gained<givedp!> defence points!")
      #mwin("You have<levelpoints!> level up points left")
      #wait(a$)
      #if(levelpoints! < 1)
      {
            #branch(:theend)
      }
      {
:givefp
      }
      #prompt("How many points shall you give to FP?",givefp!)
      #if(givefp! > levelpoints!)
      {
            #mwin("You do not have that many level up points!")
            #wait(a$)
            #mwincls()
            #branch(:givefp)
      }
      #if(givefp! < 0)
      {
            #mwin("Please specify a number greater than -1!")
            #wait(a$)
            #mwincls()
            #branch(:givefp)
      }
      #levelpoints!= levelpoints!- givefp!
      #Moko[fight]!= Moko[fight]!+ givefp!
      #mwincls()
      #mwin("Moko gained<givefp!> fight points!")
      #mwin("You have<levelpoints!> level up points left")
      #wait(a$)
      #if(levelpoints! < 1)
      {
            #branch(:theend)
      }
      #if(levelpoints! > 0)
      {
            #branch(:givehp)
      }
      {
:theend
      }
      #Moko[level]!= playerlevel!
      #end
}
#if(Moko[level]! > playerlevel!)
{
      #branch(:choosepoints)
}
************************************************************
*if you had any trouble with this program, e-mail
*(redacted: email)
************************************************************
```
