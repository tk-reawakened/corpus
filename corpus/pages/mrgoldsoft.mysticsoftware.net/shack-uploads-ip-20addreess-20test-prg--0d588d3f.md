---
kind: page
id: "mrgoldsoft.mysticsoftware.net/mrgoldsoft.mysticsoftware.net/shack/uploads/ip%20addreess%20test.prg"
site: "mrgoldsoft.mysticsoftware.net"
title: "#FontSize(13)"
original_url: "http://mrgoldsoft.mysticsoftware.net/shack/uploads/ip%20addreess%20test.prg"
written: null
date_confidence: "unknown"
updated: null
captured: ["20031103094648"]
author: null
repliers: []
authors: []
comments_present: 0
converter_version: "2"
source_captures:
  - {path: "wayback/mysticsoftware.net/mrgoldsoft.mysticsoftware.net/shack/uploads/ip%20addreess%20test.prg", captured: "20031103094648", sha256: "bfc255ee1fefd75e0010322fc15e1cf99e684053a73e682334398868ca0e473e", wayback_url: "https://web.archive.org/web/20031103094648/http://mrgoldsoft.mysticsoftware.net/shack/uploads/ip%20addreess%20test.prg"}
---

# #FontSize(13)

```
#FontSize(13)
#Wait(a$)
#mwin("ip Address 23.788.89.666.")
#wait(a$)
#mwin("scaning.............................")
#wait(a$)
#mwin("open port on 45")
#wait(a$)
#mwin("connecting.............................")
#wait(a$)
#mwincls
#mwin("***********welcome to the international bank********")
#mwin("  1- Account")
#mwin("  2- Admin")
#mwin("  3- exit")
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
			#mwin("You have insificent funds")
			#system.pause()
		}
		#if (gp! >= 10)
		{
			#takegp(10)
			#mwincls()
			#mwin("Welcome to your account!")
			#system.pause()
			#mwin("*********Balance********")
                        #mwin("£100")
			#system.pause()
		}
		#idone! = 1
	}
	                #if (q$=="2")
			#mwin("*************Bank*Administration********")
			#system.pause()
			#mwin("Enter password")
                        #Prompt (“Enter password”, dest$)
#if (dest$=="james")
	{
			#mwincls()
			#mwin("Access granted")
                        #mwin("Encryption cypher")
                        #mwin("1111101010101111111110101010101")
                        #mwin("1101010010101010101001010001010")
                        #mwin("1010000010000100100010010010111")
                        #mwin("1101101100000001110101001001011")
			#mwin("1111101010101111111110101010101")
                        #mwin("1101010010101010101001010001010")
			#system.pause()
		}
	#if (dest$~="James")
		{
			#mwincls()
			#mwin("Access denied")
			#system.pause()
		}
			#system.pause()
		}
		#idone! = 1
	}
	#if (q$=="3")
	{
		#idone! = 1
	}
}
```
