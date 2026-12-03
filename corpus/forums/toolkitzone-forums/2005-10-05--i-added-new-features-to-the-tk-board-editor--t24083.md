---
kind: forum-thread
id: "toolkitzone-forums/24083"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "Toolkit Discussion"
skin: "phpbb2"
thread_id: "24083"
title: "I added new features to the TK Board Editor"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=24083"
written: "2005-10-05T03:35:00"
last_post: "2005-10-06T10:06:00"
date_confidence: "exact"
captured: ["20060112015819", "20060112035453", "20060112053342", "20060112060326"]
author: "Chris Reeves"
repliers: ["Bad Kids", "Montai", "Gnarf", "Colin", "Delano", "Xavier", "William", "Hamster", "Doc_Wellsy"]
authors: ["Chris Reeves", "Bad Kids", "Montai", "Gnarf", "Colin", "Delano", "Xavier", "William", "Hamster", "Doc_Wellsy"]
posts_present: 20
pages_present: [1, 2]
pages_total: 2
posts_per_page: 15
complete: true
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__p_262827_amp_3Bsid_676513d1a6980aeb9bf37b2b4364333e", captured: "20060112035453", sha256: "11d01f7e9c45d432cefe29944565a195200052c97cbdc79f065ee3a225959cbb", wayback_url: "https://web.archive.org/web/20060112035453/http://www.toolkitzone.com/forums/viewtopic.php?p=262827&amp%3Bsid=676513d1a6980aeb9bf37b2b4364333e"}
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_24083_amp_3Bsid_676513d1a6980aeb9bf37b2b4364333e", captured: "20060112015819", sha256: "613daa2ce371bca1fa68a3193d672b9c9d7400321c94e3c30967f473356e8ce1", wayback_url: "https://web.archive.org/web/20060112015819/http://www.toolkitzone.com/forums/viewtopic.php?t=24083&amp%3Bsid=676513d1a6980aeb9bf37b2b4364333e"}
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_24083_amp_3Bstart_0_amp_3Bsid_676513d1a6980aeb9bf37b2b4364333e", captured: "20060112053342", sha256: "697587934cffca8240b3927ae17f361dcd6e1d67b112c8c05b4e420f38875741", wayback_url: "https://web.archive.org/web/20060112053342/http://www.toolkitzone.com/forums/viewtopic.php?t=24083&amp%3Bstart=0&amp%3Bsid=676513d1a6980aeb9bf37b2b4364333e"}
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_24083_amp_3Bstart_15_amp_3Bsid_676513d1a6980aeb9bf37b2b4364333e", captured: "20060112060326", sha256: "591a1ee6185bf7dd48ad8eca81ac5b55f0f2cf056cd7013f5b837a57f41b23f7", wayback_url: "https://web.archive.org/web/20060112060326/http://www.toolkitzone.com/forums/viewtopic.php?t=24083&amp%3Bstart=15&amp%3Bsid=676513d1a6980aeb9bf37b2b4364333e"}
links:
  - {url: "http://tk3.toolkitzone.com/dev", status: "never-captured", local: null}
---

# I added new features to the TK Board Editor

### Chris Reeves · 2005-10-05 03:35 · #B262572

I'll have to firm up myself on the guidlines of releasing software derived from the TK, but here are some things I've added to the board editor.
-Single level Undo
-**Select and draw with more than one tile at a time
-**Multi Select tool that allows you to cut, copy, paste, and delete groups of tiles.
-**Visual warp creation tool. Simply point and click.
-Simple "item sprite" convertor. Since the use of items for board decorations are getting so popular now, this tool allows you to simply select a group of tiles, such as a rooftop or tree, and with the click of a button, it converts it to an item and places it on your board right where you put it.
** No isometric support yet
I won't release this until I know the guidlines on releasing stuff derived from TK. See ya.

### Bad Kids · 2005-10-05 04:29 · #B262577

**Chris Reeves wrote:**

> I'll have to firm up myself on the guidlines of releasing software derived from the TK, but here are some things I've added to the board editor.
> -Single level Undo
> -**Select and draw with more than one tile at a time
> -**Multi Select tool that allows you to cut, copy, paste, and delete groups of tiles.
> -**Visual warp creation tool. Simply point and click.
> -Simple "item sprite" convertor. Since the use of items for board decorations are getting so popular now, this tool allows you to simply select a group of tiles, such as a rooftop or tree, and with the click of a button, it converts it to an item and places it on your board right where you put it.
> ** No isometric support yet
> I won't release this until I know the guidlines on releasing stuff derived from TK. See ya.
>

Yes, I agree. Those features are needed for tk members everywhere. Developers, I'll beg you. Wink

### Montai · 2005-10-05 05:08 · #B262581

Great! Finally an undo feature!

### Gnarf · 2005-10-05 05:11 · #B262583

Nice work, man. Although I don't use the TK (or anything for that matter), it's still pretty cool to see something like this.

**Montai wrote:**

> Great! Finally an undo feature!
>

Agreed.
Awesome. Wink

### Colin · 2005-10-05 05:47 · #B262585

<http://tk3.toolkitzone.com/dev>
You can submit a patch, so long as it meets the two vital criteria listed on the submit patch page: it must be based off the cvs source, not the downloaded source package; and it must follow the coding guidelines which you can also find at the above address.
In this case, however, you have largely wasted your time. The board editor is due for a complete makeover in 3.0.7. And your feature for settings items as groups of tiles is silly. We already have tile bitmaps and indeed code to lay them as tiles; there's just no button to use that code.

### Delano · 2005-10-05 09:15 · #B262595

Whilst we are planning a board editor rewrite, we never made it public.
Some of your new features are planned, but the need to use items for trees etc. to simulate partial transparency has been removed with the coding of "proper" partial transparency for board tiles.

### Chris Reeves · 2005-10-05 11:00 · #B262610

Well okay Colin I'm sorry I wasn't psycic enough to know about the invisible code or your plans about 3.07's board editor. I mean I know about the engine going from VB to C++ but nothing about the details of the board editor. Colin something told me you would show negativity towards me, you seem to always do that whenever I plan to release anything software related. How come you can't at least just say something like "good effort" or something?
Follow Delano's example and be a little more professional okay Colin?
For instance, I hope you don't use the phrase "it's silly" to evaluate all of the things in your life in which you don't hold approval. For this statement is highly ambiguous, vague, and makes it sound like you don't know what you're talking about. Why not be more constructive and tell me WHY it's "silly"?
I did the item thing because right now that's really the only way to have transparencies on the board. If you plan on having a better way to do it in 3.07, great, but 3.07 ain't here yet now isn't it? You know what? I should have known better than to even mention this project here at all. Rolling Eyes

### Colin · 2005-10-05 13:19 · #B262622

We didn't expect you to know about the board editor. You've been told now. I'm sorry I didn't employ some business language and "polite" euphemisms to obscure the truth in the name of being professional. Re silliness: I did say why it was silly. And it would be silly even if you knew nothing about our plans: it's making a workaround into a bona fide feature. It's not the 'only' way to do anything if you're modifying the source!
You accuse me of being negative towards you and other crap, but in fact I replied answering your question on development information and telling you about our plans saving you the trouble of getting a nice rejection PM when you submitted it later. That Colin: answering questions and saving time — how dare he!

### Xavier · 2005-10-05 13:33 · #B262624

In saying all that, Chris, feel welcome to submit your changes as a seperate, un-official patch/release to TKZ as a resource. Although future support for things in your patch is obviously questionable, I'm sure some users will be appreciative of it in the short-term.
And as for getting upset by Colin's general tone and style, best I can say is deal with it and try not to get provocated. Colin's still walking along that life-lesson road of learning to communicate with other human beings, he'll get there eventually Smile.

### William · 2005-10-05 13:38 · #B262627

Chris Reeves, I think its great you are trying to work with the source, and you making progress is even better. And I know Colin is kinda like an *** all the time, but I still respect him for creating the tk engine.

### Xavier · 2005-10-05 13:40 · #B262628

**William wrote:**

> but I still respect him for creating the tk engine.
>

And you were around back in the day, right? Rolling Eyes
Of course, unless you're speaking of .07 - to which Dizzy also has claim.

### William · 2005-10-05 14:09 · #B262631

Dont tell me Colin isnt programming in the team? Isnt he KSNiloc? Im like 100% sure he was coding in it.. my bad then

### Xavier · 2005-10-05 14:28 · #B262635

Not to worry Will, I was merely taking a silly shot at your English. He didn't "create" the engine at all, but he does work on it, as have others.
But from the next release the engine will be all his and Delano's work since it's being re-coded.

### William · 2005-10-05 15:20 · #B262644

Ohh, sorry for my english, its still in development. I know CBM made it (Christopher B Matthews or something Razz ).
So toolkit is really rewritten into C++. Is that really a good idea? Well I know it will run a lot faster and everything. But my coding skills will be weaker I guess or will the commands stay the same?

### Hamster · 2005-10-05 21:34 · #B262695

poor chris... i have a feeling he may be gone now....
Maybe it would be wise to put a sticky/edit the current one, to show exactly whats happening with the tookit's development. even if its on the sourceforge page, putting it on there would prevent stuff like this from happening.

### Doc_Wellsy · 2005-10-05 21:46 · #B262702

Nice one Chris, I think its great to see community members taking an active part in doing things for the TK. Sounds like some useful features, I'll be interested to try out your patch if you release it.

### Chris Reeves · 2005-10-05 21:56 · #B262709

Colin it's not about hiding the truth, it's just about being professional...You could have communicated what you wanted to say a lot better than you did, unless your command of the English language is weak, which I doubt. I thought you would know that considering you are the 'head of the household' here.
Instead of saying "your idea is silly", you could have said something like "the idea of using items to simulate partial transparency isn't an ideal approach to what you're trying to do. There's a better way." I know it's more typing, but I'm very sure you could pull it off. Since you're judging my feature (without even ever trying it) tell me a better way I could have gone about doing it without having to alter the engine. I didn't want to alter the engine because I KNEW that you all are changing it to C++.

### Colin · 2005-10-05 22:01 · #B262713

There probably isn't a way you could have done it better. But if your intention was for the feature to be incorporated into the official release, working for the short term is not a good idea. I had thought your idea was to do so, but if you just want to release this separately, it might be useful to some people.
I'm weary in general of forking the source and endorsing it by posting unofficial releases on this site. It creates confusion among users and makes upgrading more difficult. Perhaps in a latter version we can add some sort of a plugin system so that people can add all the features they want without modifying the core source and users can install plugins and keep their features when they upgrade the TK too.

### Chris Reeves · 2005-10-05 23:19 · #B262738

I understand what you're saying Colin, and I thought about the whole updating thing. That's why it really doesn't matter to me whether or not the features I added are incorporated in the official release. Perhaps I wasn't clear on my intent of this project. I originally did this for my own enrichment. I wanted a more user-friendly, more composer-friendly interface to work with when using the board editor until 3.07 comes out. After using the new tools for my game development I realized then that others could benefit from this as well, even if it's just for the short term. All I was intending on doing was releasing a patch for anyone who wants to update their 3.06. As soon as the update for 3.07 comes out users can always just uninstall the patch I made and then update it with the patch for 3.07.

### Delano · 2005-10-06 10:06 · #B262827

**Xavier wrote:**

>
> **William wrote:**
>
> > but I still respect him for creating the tk engine.
> >
>
> And you were around back in the day, right?
> Of course, unless you're speaking of .07 - to which Dizzy also has claim.
>

Nice to know when you're appreciated...!
Chris, submit it as an unofficial release. Yes, it might create some confusion, but 3.0.7 is a long way off and it will be useful in the short term. Maybe next time post about what you're doing before doing it - we may be able to help you out! Smile
