---
kind: page
id: "mysticsoftware.net/mysticsoftware.net/uploads/GetArbor.prg"
site: "mysticsoftware.net"
title: "#mwincls()"
original_url: "http://mysticsoftware.net/uploads/GetArbor.prg"
written: null
date_confidence: "unknown"
updated: null
captured: ["20040515185904"]
author: null
repliers: []
authors: []
comments_present: 0
duplicate_of: "mysticsoftware.net/mysticsoftware.net/resources/GetArbor.prg"
converter_version: "2"
source_captures:
  - {path: "wayback/mysticsoftware.net/uploads/GetArbor.prg", captured: "20040515185904", sha256: "4421749c2d4fea9dfda9599ca8e6615ffbe9195619e7a0f67847948221aacad7", wayback_url: "https://web.archive.org/web/20040515185904/http://mysticsoftware.net/uploads/GetArbor.prg"}
---

# #mwincls()

```
#mwincls()
#mwin("Arbor: [He finishs his ale][To bartender] I'dd like another")
#system.pause()
#mwin("Barkeep: No you got no GP left!")
#system.pause()
*#mwin("Arbor: (Looks at you sadly)Will you buy me an ale?")
#mwin("  1- Yes I will Mr.Tree.")
#mwin("  2- No! Go away you rotten stump! ")
#idone! = 0
#while(idone! == 0)
{
	#wait(q$)
	#if (q$=="1")
	{
		#getgp(gp!)
		#if (gp! < 10)
		{
			#mwincls()
			#mwin("Arbor: Ohh..you don't have GP too.")
			#system.pause()
		}
		#if (gp! >= 10)
		{
			#takegp(10)
			#mwincls()
			#mwin("Arbor: Yeee!!!")
			#system.pause()
                        #giveexp("arbor", 10)
			#mwin("Arbor: That's a mighty nice thing to  ")
#mwin("       for a tree! My name's Arbor, who are you?")
#system.pause()
#mwin("Mark: I'm Mark, what eles can I do for you? ")
			#system.pause()
#mwin("Arbor: May I...May I join you?")
#system.pause()
#mwin("Mark: Uhh...Okay.")
#system.pause()
#AddPlayer("arbor.tem")
#mwin("Arbor joined your team!")
#Posture(8, "Mark")
#arborjoined1!= 1
#system.pause()
		}
		#idone! = 1
	}
	#if (q$=="2")
	{
		#getgp(gp!)
		#if (gp! < 30)
		{
			#mwincls()
			#mwin("Arbor: Well your a GPless Bum!")
			#system.pause()
		}
		#if (gp! >= 30)
		{
			#mwincls()
			#mwin("Arbor: Your mean I don't like you piss off!")
			#system.pause()
			#mwin("Mark: That's nice I hate you too")
			#mwin("Arbor: GO HOME!")
			#system.pause()
			#mwin("Mark: No you go home!")
			#system.pause()
#mwin("Arbor: Pleese will you?!")
#system.pause()
#Run("GetArbor.prg")
		}
		#idone! = 1
	}
	#if (q$=="3")
	{
		#idone! = 1
	}
}
```
