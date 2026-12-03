---
kind: page
id: "mrgoldsoft.mysticsoftware.net/mrgoldsoft.mysticsoftware.net/shack/uploads/specialbattle.prg"
site: "mrgoldsoft.mysticsoftware.net"
title: "HERE ARE THE INSTRUCTIONS"
original_url: "http://mrgoldsoft.mysticsoftware.net/shack/uploads/specialbattle.prg"
written: null
date_confidence: "unknown"
updated: null
captured: ["20030905043056"]
author: null
repliers: []
authors: []
comments_present: 0
converter_version: "2"
source_captures:
  - {path: "wayback/mysticsoftware.net/mrgoldsoft.mysticsoftware.net/shack/uploads/specialbattle.prg", captured: "20030905043056", sha256: "295a9aa5b746d05d112748ad87bb6bdf5bfa8b271d4ccd4cf14e2dbc7686cc8b", wayback_url: "https://web.archive.org/web/20030905043056/http://mrgoldsoft.mysticsoftware.net/shack/uploads/specialbattle.prg"}
---

# HERE ARE THE INSTRUCTIONS

```
*****************************************
*****HERE ARE THE INSTRUCTIONS***********
*****************************************
*Each board that you want to use this for
*must have a different value of board
*constant 1, if you want the whole
*board to be the same skill level just
*leave constant 1 = to 0, to declare an
*area, just use the command:
*#Area(x1!,y1!,x2!,y2!,bkg$,skilllevel!)
*at the end of checking for areas you can
*include a #Fight command to choose a fight
*if the player isn't in an area, exclude this
*line if you want the rest of the board to
*be "no encounters". Questions or Comments?
*Leave a thread on our forum at http://tk.icqs.com
*or e-mail me (KSNiloc) at (redacted: email)
*****************************************
*****HERE IS THE MAIN PROGRAM************
*****************************************
*put all board specifcations here:
#If(Constant[1]!==1)
{
#Area(1,1,19,5,"mybkg.bkg",1) *declare areas
#Area(1,6,19,11,"myotherbkg.bkg",2)
#Fight(0,"normalbkg.bkg") *fight specifications
*to start if the player isn't in a declared area,
*don't include this line if you want "no encounters"
*in the other areas.
}
*Board doesn't have split skill levels,
*just start a normal fight:
#Fight(boardskill!,boardbackground$)
*****************************************
*****HERE IS THE AREA METHOD*************
*****************************************
#Method Area(x1!,y!,x2!,y2!,bkg$,skill!)
{
	#if(playerX[0]!>=x1!)
	{
		#if(playerY[0]!>=y1!)
		{
			#if(playerX[0]!<=x2!)
			{
				#if(playerY[0]!<=y2!)
				{
					#Fight(skill!,bkg$)
				}
			}
		}
	}
}
```
