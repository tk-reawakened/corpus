---
kind: doc
id: "toolkitzone.com/282"
site: "toolkitzone.com"
title: "Progress Update - February, 2007"
original_url: "http://www.toolkitzone.com/library.php?doc=282"
written: "2007-03-30"
date_confidence: "day"
updated: "2007-03-30"
captured: ["20100101201331"]
author: "Delano"
repliers: ["7LegionArmy", "legomaster88", "munkeeboi", "Auron", "Colin", "Gamerdude", "Caliber Mengsk", "Sir Baka Jones", "drcrazy4", "Emerson", "Dude Man", "wackedoutbiker", "Nullmech", "Radioactive_Pickle", "corim123productions", "machsprinter", "spicydeath82"]
authors: ["Delano", "7LegionArmy", "legomaster88", "munkeeboi", "Auron", "Colin", "Gamerdude", "Caliber Mengsk", "Sir Baka Jones", "drcrazy4", "Emerson", "Dude Man", "wackedoutbiker", "Nullmech", "Radioactive_Pickle", "corim123productions", "machsprinter", "spicydeath82"]
comments_present: 26
f_author: "Delano"
converter_version: "2"
source_captures:
  - {path: "wayback/toolkitzone.com/library.php__doc_282", captured: "20100101201331", sha256: "88d8634f84b70ab008f145edbcb914782aaaa36ef73a3c66751dd5d1f275ca09", wayback_url: "https://web.archive.org/web/20100101201331/http://www.toolkitzone.com/library.php?doc=282"}
---

# Progress Update - February, 2007

**Progress Update - February**
Development over the last two months has focussed on bug-fixing and documentation writing. Limited support for animated gifs has been implemented, and a change of the Toolkit's licence has been made.
**Animated Gifs**
Animated gifs can now be used in place of Toolkit animations (.anm) wherever they may be used. Primarily this is for sprite graphics, but also applies to the animation RPGCode functions. One thing to note is that such gifs must be placed within the Misc folder (or subfolders therein) with the other animations, **not** in the Bitmap folder. Additionally, animated gifs used in regular image functions (such as setImage()) will **not** animate; only the first frame will be displayed.
![](http://toolkitzone.com/vault/documents/1139.png)
**Licence Change**
When the Toolkit became open source in 2004 it was released under a particular licence (the Awesome Computing Open Licence, "ACOL") that defined the conditions under which the Toolkit could be redistributed. During the course of the latest version's development it became apparent that certain additional terms were required to ensure the security and integrity of the Toolkit as truly open-source software. To this end, an consensus was reached among both present and past developers and contributors to upgrade the licence under which the next version will be released.
The Toolkit will henceforth be licenced under the [GNU General Public License](http://www.gnu.org/copyleft/gpl.html); this licence applies to the editor (toolkit3.exe, actkrt3.dll) and the engine (trans3.exe) and the default menu and battle systems (tk3menu.dll, tk3fight.dll). Previous releases (3.0.2-3.0.6) will remain under the original licence. Versions of the next release made under the old licence will not be offered.
The consequence for users is that they must comply with the licence when redistributing the software (e.g., when a game is released); users altering the source are required to release the source along with the binary files they release. The 3.0.4+ plugin SDKs, written by Colin, will be upgraded and rereleased under the GPL with the inclusion of an exception allowing users who do not release plugins made with the SDKs for public not to have to include the sources if including them would impractical--for example, if nobody would be interested in using them. We recommend including sources if it is practical. If a plugin is released for public use in other games, the source must be included.
> I know i have already asked, but i am going to ask again... will the new Toolkit work on windows vista? I'm just saying because if other programs work why can't yours??? (I don't mean that in a rude way)
Though I personally don't know, I would say there shouldn't be any issues, but you may have to turn on compatability mode...
Also, sounds like you guys are actually almost done... as in development wise... O-o I guess my estimation of right around April isn't too far off for the TK3 release....
> So when I sell a game, I have to include the toolkit for my customers to screw around with my game?
Basically, yeah, unless they actually have the brains to make a new game.
February 27th, 2007

### 7LegionArmy · 2007-02-27 20:44 · #c1

SWEET MOTHER OF GOD THANK YOU!!!!!!

### legomaster88 · 2007-02-27 21:57 · #c2

GIF animation. That should make things better for people using gif images off the internet etc.
Awesome work team!!!

### munkeeboi · 2007-02-27 22:14 · #c3

YAY!!!! i hated making those animations tile by tile..

### Auron · 2007-02-27 23:49 · #c4

Under the GNU license will we still be able to sell the
games we make, or we will have to release all our RPGCode source to sell it.

### Colin · 2007-02-28 00:09 · #c5

One of the freedoms of software as defined by the GPL is to be able to sell it. Of course you can still sell your games, including the engine. We cannot legally compel you to do anything with scripts that are merely interpreted by the engine, but it's not like you can hide them anyway. If you could, I would strongly advise that you release the source, because, after all, you want to help the community, don't you?
If you modify trans3, you must release your sources, even if you are not selling.
Nothing changes in the GPL when you are selling, except that you must include the sources in the download, rather than merely linking to them.

### Gamerdude · 2007-02-28 01:18 · #c6

I know i have already asked, but i am going to ask again... will the new Toolkit work on windows vista? I'm just saying because if other programs work why can't yours??? (I don't mean that in a rude way)

### Caliber Mengsk · 2007-02-28 18:24 · #c7

Gamerdude wrote:

### Auron · 2007-02-28 23:43 · #c8

OK so I can sell a game, but I have to include all the files I used in order to sell it. I guess its reasonable.

### Colin · 2007-03-01 00:45 · #c9

Stop missing the point, ????. It doesn't matter whether you are selling the game; your obligations are the same. And your obligation is to make available the source of the Toolkit. That can be done via a link to the TKZ for noncommerical distribution, or by including the Toolkit sources in the download for commerical distribution.
Refer to section three of the licence, which gives you three options when distributing the engine. You **must** do one of them for **any** distribution of the GPL-licensed code, regardless of whether you are selling it. I imagine most Toolkit uses will be using option (c), which is linking to TKZ and explaining that sources are available there (unless they have modified trans3, in which case they will want (a)). However, (c) is not available for commerical distribution, so you will have to do with (a) or (b).
Read the GPL. You do not need to accept it in order to use the Toolkit, but when it comes time to distribute your game, you will want to understand your obligations.

### Sir Baka Jones · 2007-03-01 01:20 · #c10

[quote="Colin"]Stop missing the point, ????. It doesn't matter whether you are selling the game; your obligations are the same. And your obligation is to make available the source of the Toolkit. That can be done via a link to the TKZ for noncommerical distribution, or by including the Toolkit sources in the download for commerical distribution.
Refer to section three of the licence, which gives you three options when distributing the engine. You **must** do one of them for **any** distribution of the GPL-licensed code, regardless of whether you are selling it. I imagine most Toolkit uses will be using option (c), which is linking to TKZ and explaining that sources are available there (unless they have modified trans3, in which case they will want (a)). However, (c) is not available for commerical distribution, so you will have to do with (a) or (b).
Read the GPL. You do not need to accept it in order to use the Toolkit, but when it comes time to distribute your game, you will want to understand your obligations.[/quote]
I just want to make sure I'm clear on this... As long as the source code for the Toolkit is included, plus anything modified for our own game, then it's pretty much the same? I know under the previous licence we needed written permission for copyrighted trademarks if we wanted to use them in a game we plan to sell for profit. Well, can you explain what we'd need under the following scenarios with the GNU License?
1) Using standard engine with all original ideas.
2) Using a modified engine with all original ideas.
3) Using the standard engine with copywritten trademarks.
4) Using a modified engine with copywritten trademarks.
This will really help more than just me if you can answer here.

### Colin · 2007-03-01 01:36 · #c11

There is no such thing as a "copyrighted trademark" and ideas cannot be copyrighted.
The licence change only affects the Toolkit programs, not other files. If you have questions about modifying and redistributing *the Toolkit* then please pose them without mixing in unrelated issues. The GPL is also very easy to understand. Reading it will probably answer all of your questions.
All other files in your game distribution are still under their original licences (or no licence), and legally require permission from their authors for **any** kind of redistribution (again, not just commerical). (This system of copyright is stupid, but I am just telling you my interpretation of the law here, not saying it is good. I am also not a lawyer.)

### Auron · 2007-03-01 03:37 · #c12

OK I can sell my game as long as it adheres the license, I'll go over it when it is time to distribute my game. I just wanted to make sure I could sell my game even after the toolkit went under the GNU public license.

### drcrazy4 · 2007-03-01 11:23 · #c13

I know one thing that would be good and that would be the hideous notice when you close the game. Perhaps you could build it in to the engine window.

### Colin · 2007-03-01 19:20 · #c14

That message would be *good*, you say?
I can't remember if we came to a definitive conclusion on it, but there is currently no message. However, you will be expected to note that the Toolkit was used, and to link to its sources, in some method.

### Emerson · 2007-03-07 01:05 · #c15

So, from 3.0.6, you've removed the window which pops up after closing the game?

### Dude Man · 2007-03-11 16:10 · #c16

Wow! Now I'm literately dieing for the next TK release!

### wackedoutbiker · 2007-04-07 21:13 · #c17

I hope the new 3.0.7 also optimizes the RPGCode functions, as even without a Real-Time Battle System my PC runs my TK games slowly. Even Warhammer 40,000: Dawn of War runs faster, and there's a hell of a lot of 3d guys fighting onscreen at once!
Just a suggestion...by the way I'm glad we have PlayerDirection and a few other new functions...nice. ;)

### Nullmech · 2007-04-22 18:34 · #c18

Hmm... you said you don't need to accept the GPL to use the toolkit? But isn't there that part about no warranty? Shouldn't that be accepted before use?

### Colin · 2007-04-28 19:35 · #c19

Not according to the FSF (see [this faq](http://www.gnu.org/licenses/gpl-faq.html#ClickThrough)).
A warranty is something that is offered by the distributor. The notice simply informs you that there is no warranty. You don't have to "agree" because it is just an informative statement, not something you have a choice on. We do need to show you the notice, though. In fact, one of the requirements of the GPL is that you make the fact that there is no warranty obvious (unless you offer a warranty). (The reason warranty disclaimers are always in CAPITALS apparently has something to do with making them obvious.) I don't know the subtlties, but the licence itself says you don't need to agree to it (section 5).

### Auron · 2007-05-05 00:37 · #c20

I read over the GNU and its says you can sell copies of your programs for any fee you wish as long as you provide the source code. So now I get it. Also when will we get a new update on the progress, this is old news.

### Radioactive_Pickle · 2007-06-07 22:57 · #c21

How long will this take? I'm fed up with waiting!!

### corim123productions · 2007-06-15 18:04 · #c22

So when I sell a game, I have to include the toolkit for my customers to screw around with my game?

### Radioactive_Pickle · 2007-06-28 16:41 · #c23

corim123productions wrote:

### machsprinter · 2007-07-20 19:03 · #c24

I noticed we were getting updated often, at least once every two months, for about half of a year, but now haven't been updated for roughly the same time period. Is there any more updated information that can be released since February? Patience is a virtue, but is there anything (possibly a release date?) that we can be informed about?
BTW, from what has been said, it sounds like a rediculously awesome upgrade to the current toolkit. Excellent work!

### spicydeath82 · 2007-07-26 22:25 · #c25

hey mach,
i've been told that all the focus is now on testing and bug fixing, so there is nothing to give an update on.
as far as a release date it has always been octember.
no not between October and September, but it will be out when it's ready.
although i've heard it will be real soon!
my guess is some time in middle to late august.
but that's just a guess.

### Radioactive_Pickle · 2007-08-27 14:07 · #c26

@spicydeath82:
That kind of stuff happens in life. I thought Super Smash Bros. Brawl was coming out late '08, but it's getting released in... august, I believe.
@myself:
we don't need to include the toolkit, just the source*.
(*i.e. toolkitzone.com)
