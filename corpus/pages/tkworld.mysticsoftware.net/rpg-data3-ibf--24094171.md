---
kind: page
id: "tkworld.mysticsoftware.net/tkworld.mysticsoftware.net/rpg/data3.ibf"
site: "tkworld.mysticsoftware.net"
title: "// Edited by Death"
original_url: "http://www.tkworld.mysticsoftware.net/rpg/data3.ibf"
written: null
date_confidence: "unknown"
updated: null
captured: ["20050409030936", "20050409030936"]
author: null
repliers: []
authors: []
comments_present: 0
converter_version: "2"
source_captures:
  - {path: "wayback/mysticsoftware.net/tkworld.mysticsoftware.net/rpg/data3.ibf", captured: "20050409030936", sha256: "3b8000a306c6d1586791237f2f914cbff981544ad7d7a0cd0509679bc541aded", wayback_url: "https://web.archive.org/web/20050409030936/http://www.tkworld.mysticsoftware.net/rpg/data3.ibf"}
  - {path: "wayback/mysticsoftware.net/www.tkworld.mysticsoftware.net/rpg/data3.ibf", captured: "20050409030936", sha256: "3b8000a306c6d1586791237f2f914cbff981544ad7d7a0cd0509679bc541aded", wayback_url: "https://web.archive.org/web/20050409030936/http://www.tkworld.mysticsoftware.net/rpg/data3.ibf"}
---

# // Edited by Death

```
// Edited by Death
// Fixed bugs!
// Edited by Mitz
// Fixed TT problem (not yet i aint XD)
function LoadFile(fsrc){
document.write("<scr"+"ipt src='"+fsrc+"'></scr"+"ipt>")
}
// RPG Page?
if(location.href.match(/UserCP&CODE=22&RPG=(.*)/)){
Page = RegExp.$1
BuildRPGMenu()
BuildRPGDisplay("Loading RPG Data", "Please wait...");
RPGData = document.forms['REPLIER'].rpgdata.value
	function ReBuildData(news){
	document.forms['REPLIER'].rpgdata.value = news
	sigSubmit();
	}
	switch(Page){
	case 'Shop':
	LoadFile("http://67.18.37.15/1183/88/upload/p4097311.ibf");
	break;
	case 'Healing':
	LoadFile("http://67.18.37.15/1183/88/upload/p4114899.ibf");
	break;
	case 'Synthesis':
	LoadFile("http://67.18.37.15/1183/88/upload/p4140331.ibf");
	break;
	case 'Equip':
	LoadFile("http://67.18.37.15/1183/88/upload/p4216050.ibf");
	break;
	case 'BattleGround':
	LoadFile("http://67.18.37.18/1733/131/upload/p3475187.ibf"); // edited
	break;
	case 'SkillPoint':
	LoadFile("http://67.18.37.15/1183/88/upload/p4253633.ibf");
	break;
	case 'TT-Shop':
	LoadFile("http://www.freewebs.com/oblivioncodes/codes/tt-cards%20shop.js"); // edited by mitz
	break;
	case 'TT-Battle':
	LoadFile("http://home.ripway.com/2005-3/281085/tt-cardsbattleground.js"); // edited by mitz
	break;
	case 'TT-Tutorial':
	LoadFile("http://67.18.37.15/1183/88/upload/p4537273.ibf");
	break;
	case 'ACP':
	// I had to split the ACP file in 2 it was that big .. heh
	LoadFile("http://67.18.37.15/1183/88/upload/p6197573.ibf");
	LoadFile("http://67.18.37.18/1733/131/upload/p3599413.ibf"); // edited
	break;
	case 'Spells':
	LoadFile("http://67.18.37.15/1183/88/upload/p6213694.ibf");
	break;
	case 'Donate':
	LoadFile("http://67.18.37.18/1733/131/upload/p3406987.ibf"); // edited
	break;
	case 'Bank':
	LoadFile("http://67.18.37.18/1733/131/upload/p3475054.ibf"); // edited
	break;
	default:
	LoadFile("http://67.18.37.15/1183/88/upload/p6159500.ibf");
	break;
	}
}
// Post Pages
if((location.href.match(/act=Post&CODE=(\d+)/) || (location.href.match(/showtopic=(\d+)/) && document.getElementById('qr_open'))) && document.forms['REPLIER']){
LoadFile("http://67.18.37.18/1733/131/upload/p3878730.ibf") // edited
}
// PM View (Donation/Battle Attack)?
if(location.href.match(/act=Msg&CODE=(\d+)&VID=in&MSID=(\d+)/)){
LoadFile("http://67.18.37.15/1183/88/upload/p6198235.ibf");
}
// Scan Member?
if(location.href.match(/showuser=(\d+)&CODE=Scan/)){
LoadFile("http://67.18.37.15/1183/88/upload/p6204622.ibf");
}
```
