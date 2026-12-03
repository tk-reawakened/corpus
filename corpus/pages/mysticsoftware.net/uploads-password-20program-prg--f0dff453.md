---
kind: page
id: "mysticsoftware.net/mysticsoftware.net/uploads/Password%20program.prg"
site: "mysticsoftware.net"
title: "PasswordProgram"
original_url: "http://mysticsoftware.net/uploads/Password%20program.prg"
written: null
date_confidence: "unknown"
updated: null
captured: ["20040506134544"]
author: null
repliers: []
authors: []
comments_present: 0
duplicate_of: "mysticsoftware.net/mysticsoftware.net/resources/Password%20program.prg"
converter_version: "2"
source_captures:
  - {path: "wayback/mysticsoftware.net/uploads/Password%20program.prg", captured: "20040506134544", sha256: "3f7a9f8dbe237707487819c729e599469209f751719d03642e8a67b720441a3c", wayback_url: "https://web.archive.org/web/20040506134544/http://mysticsoftware.net/uploads/Password%20program.prg"}
---

# PasswordProgram

```
************************Password*Program********************
#Fontsize(16)
#Mwin("Please enter password")
#Prompt (“Enter Password”, dest$)*Question asks you to enter password
#if (dest$=="Hello")*if the password is hello print access granted
                {
			#mwincls()
			#mwin("Acces Granted")
			#system.pause()
		}
#if (dest$~="Hello")*If the password is not hello print access denied
                {
			#mwincls()
			#mwin("Acces denied")
			#system.pause()
		}
*You can change the password to anything you whant
this is a great little program to put into
your games
*This program was created by
James Allsopp
*Contact Me
(redacted: email)
```
