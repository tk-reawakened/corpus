---
kind: game
id: "toolkitzone.com/194"
site: "toolkitzone.com"
title: "waste"
original_url: "http://www.toolkitzone.com/games.php?game=194"
written: "2006-07-04T14:00:00"
date_confidence: "day"
updated: "2006-07-04T14:00:00"
captured: ["20041112043719", "20041112104755", "20060714044640"]
author: "zyrshnikashnu"
repliers: []
authors: ["zyrshnikashnu"]
comments_present: 0
f_description: "Half of the world has been transformed into nearly uninhabitable desert wasteland by a severe climate change. The people of the desert regions have become warrior tribes, and now the fabled northerners are set to conquer the wasteland."
f_led_by: "zyrshnikashnu"
f_other_members: "jello"
f_rating: "6 votes cast"
f_status: "Demo"
f_website: "Invistudios"
converter_version: "2"
source_captures:
  - {path: "wayback/toolkitzone.com/games.php__view_file_game_194", captured: "20041112043719", sha256: "44404ac8d59c36c7c1026a44bad7ca4e816a6309ef3aa71b60c23d9f6517f9ee", wayback_url: "https://web.archive.org/web/20041112043719/http://www.toolkitzone.com/games.php?view=file&game=194"}
  - {path: "wayback/toolkitzone.com/games.php__view_news_game_194", captured: "20041112104755", sha256: "09b8b659051f0b85a6458b24e05334f6188347d2fa36c1886271f1630fc0c066", wayback_url: "https://web.archive.org/web/20041112104755/http://www.toolkitzone.com/games.php?view=news&game=194"}
  - {path: "wayback/toolkitzone.com/games.php__game_194", captured: "20060714044640", sha256: "d3f4401e0af3cc3ff0b8ba3a14ea838f2c0f0b37a9aeaa9e0083f905ba10446d", wayback_url: "https://web.archive.org/web/20060714044640/http://www.toolkitzone.com/games.php?game=194"}
---

# waste

Half of the world has been transformed into nearly uninhabitable desert wasteland by a severe climate change. The people of the desert regions have become warrior tribes, and now the fabled northerners are set to conquer the wasteland.
**Waste**
February 4 2006, 2:15 pm
With the failure of the TK 3.0.6 item system, I decided I can no longer use items as enemies. It's just not a wise thing to do. So, I've begun work on converting my enemies from items to class objects. This ought to be fun...
December 4 2004, 7:45 pm
The first version of Waste. It's fairly buggy, as TK2's item and multitasking systems, which my battle system relies on, are flawed. The next revision will be in TK3.... **[ [more](games.php?file=76)]**
[![Map Prototype 1](games/phpThumb.php?src=../mygames/images/194/3179.jpg&w=110)](games.php?image=3179)
[![Concept Map](games/phpThumb.php?src=../mygames/images/194/1516.jpg&w=110)](games.php?image=1516)
[![Sondiin in Daylight](games/phpThumb.php?src=../mygames/images/194/1708.jpg&w=110)](games.php?image=1708)
[![Inside the Deylun\'s Home](games/phpThumb.php?src=../mygames/images/194/1710.png&w=110)](games.php?image=1710)
June 3, 2005
May 1, 2005
February 24, 2005
December 5, 2004
January 14 2006, 5:06 pm
Learn about my ambitions to create a Zelda-style battle system.
July 5 2004, 4:44 pm
Waste? Huh? What are you talking about? Find out here.
July 5 2004, 4:43 pm
The Saigin, Deylun, and Notrac
[![Stats Modifier](games/phpThumb.php?src=../mygames/images/194/1506.png&w=175)](games.php?image=1506)

## News

battle system breakthrough!
posted on 13 October, 2004 by [zyrshnikashnu](http://www.toolkitzone.com/forums/profile.php?mode=viewprofile&u=254)
I'm finally making progress on my real-time board-based battle system.
You see, the attack is activated by pressing a key, which activates a run-time program. The trouble was, holding down that key continuously ran the program, leaving no opportunity for the enemy to attack.
At first, I used a timer that said if less than 2 seconds has passed, the program shoul;d end. Unfortunately, this just created a long string of ends that *still* left no room for an enemy attack.
Finally, I figured it out. #end was not the way to go. Instead, I #branched to the end of the program. It worked perfectly. Since #branch is so closely linked with multitasking (which is how my enemies function), this simple command allowed for a switch to the enemy's program. Hooray!
waste started
posted on 01 June, 2004 by [zyrshnikashnu](http://www.toolkitzone.com/forums/profile.php?mode=viewprofile&u=254)
Well, this game is more of an idea that I don't want to forget right now than in the design stage. Don't worry, Asha'man is still coming along and likely won't be postponed for this game. I just wanted to get the idea out.
