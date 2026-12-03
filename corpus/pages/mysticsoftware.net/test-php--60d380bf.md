---
kind: page
id: "mysticsoftware.net/mysticsoftware.net/test.php?file=files/modulus.prg&mode=6"
site: "mysticsoftware.net"
title: "#Method Modulus(mod_1!,mod_2!,mod_dest!)"
original_url: "http://www.mysticsoftware.net/test.php?mode=6&file=files/modulus.prg"
written: null
date_confidence: "unknown"
updated: null
captured: ["20040818023549"]
author: null
repliers: []
authors: []
comments_present: 0
converter_version: "2"
source_captures:
  - {path: "wayback/mysticsoftware.net/test.php__mode_6_file_files_2Fmodulus.prg", captured: "20040818023549", sha256: "432fba954250988681779bfce5ae9bcd9a238b24b2513d137308c62e9fa5f039", wayback_url: "https://web.archive.org/web/20040818023549/http://www.mysticsoftware.net/test.php?mode=6&file=files%2Fmodulus.prg"}
---

# #Method Modulus(mod_1!,mod_2!,mod_dest!)

#mod_dest!=mod_1!/mod_2!
#CastInt(mod_dest!,mod_dest!)
#mod_dest!=mod_dest!*mod_2!
#mod_dest!=mod_1!-mod_dest!
#ReturnMethod(mod_dest!)
#Kill(mod_dest!)
#Kill(mod_1!)
#Kill(mod_2!)
