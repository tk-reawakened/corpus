---
kind: forum-thread
id: "toolkitzone-forums/29200"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "Project Discussion"
skin: "phpbb2"
thread_id: "29200"
title: "Items in your game"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=29200"
written: "2006-04-17T18:09:00"
last_post: "2006-05-02T01:09:00"
date_confidence: "exact"
captured: ["20060513213657"]
author: "Sander"
repliers: ["Moo Of Doom", "Bagel", "Occasionally_Correct", "TK Game Boy", "Bad Kids", "sk7e", "Seafroggys", "greybara", "HCLollo", "THeanimeguy", "Colin"]
authors: ["Sander", "Moo Of Doom", "Bagel", "Occasionally_Correct", "TK Game Boy", "Bad Kids", "sk7e", "Seafroggys", "greybara", "HCLollo", "THeanimeguy", "Colin"]
posts_present: 15
pages_present: [1]
pages_total: 1
posts_per_page: 15
complete: true
encoding: "utf-8"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_29200", captured: "20060513213657", sha256: "8f987adb02b4cde4a80e4490d2fbaf8a4bac30ca256e74d939def84f9b5b7f4f", wayback_url: "https://web.archive.org/web/20060513213657/http://www.toolkitzone.com/forums/viewtopic.php?t=29200"}
links:
  - {url: "http://indreams-studios.com/temp/screen.png", status: "external", local: null}
---

# Items in your game

### Sander · 2006-04-17 18:09 · #B314280

I was wondering, have you written a custom item system for your game or are you simply using the items made with the Tk?
Seeing as you can't get any info about the items in Rpg Code, it's not very flexibel. If you want to make a custom menu, you can't use the default item system since there is no way to tell which item is equipable, if it is a key item, etc. Currently there are only 4 functions for so such things: getItemName, getItemDesc, getItemBuy, getItemSellPrice. There is a lot of more info about the items that you can never find, though.
I'm thinking about writing a plugin to make this more flexible, so I'd gladly here some opinions Smile

### Moo Of Doom · 2006-04-17 18:22 · #B314282

For The Eudima, I'm making a completely custom OOP based item system, but I haven't coded a lick of it.
For Dungeon Crawl, we're also coding a custom item system (as long as I have a say in it!).

### Bagel · 2006-04-17 18:26 · #B314284

**Sander wrote:**

> There is a lot of more info about the items that you can never find, though.
>

That's why you create your own variables and methods.

### Occasionally_Correct · 2006-04-17 18:57 · #B314293

I don't think a plugin for item related information would hurt at all - it'd certainly make life a lot easier for people. I've wanted to avoid making a custom item system for my game if I could since I don't really need one, and this would definitely help. I say go for it. Smile

### TK Game Boy · 2006-04-17 21:04 · #B314328

**Bagel wrote:**

>
> **Sander wrote:**
>
> > There is a lot of more info about the items that you can never find, though.
> >
>
> That's why you create your own variables and methods.
>

I second that.

### Sander · 2006-04-17 21:32 · #B314341

Well, what if you could get the info? You wouldn't have to make a whole system yourself; saves you a lot of hassle. Seeing as you wouldn't have all those variables and you won't have to do the calculating yourself, the game would be faster as well.
A question: would anyone be interested into being able to change the item's properties? I might be able to add in functions like setBuyPrice(30), although I'm not sure if this is really needed.

### Bad Kids · 2006-04-17 21:41 · #B314345

Please make the pluggin! In my opinion it's a waste of time to create a whole system just for your items. For my system I have a whole program per item >.<. So don't make me beg!

**Quote:**

> A question: would anyone be interested into being able to change the item's properties? I might be able to add in functions like setBuyPrice(30), although I'm not sure if this is really needed.
>

I would be interested. Even if it's not needed it can be useful for those who can't code. Wink

### sk7e · 2006-04-18 00:07 · #B314393

**Sander wrote:**

> Well, what if you could get the info? You wouldn't have to make a whole system yourself; saves you a lot of hassle. Seeing as you wouldn't have all those variables and you won't have to do the calculating yourself, the game would be faster as well.
> A question: would anyone be interested into being able to change the item's properties? I might be able to add in functions like setBuyPrice(30), although I'm not sure if this is really needed.
>

Is it based on the default item system? Making a custom system makes it easier to make work together with custom stats, skills, and etc. Since you don't need to call the values every time. Especially if you need your items to have other values that the default item doesn't support. It could prove to be difficult with half the item properties hanging outside the default system. I've never really used the Item editor for anything other than sprites.
Call me strange, but personally, I like all the calculation involved with creating custom systems. But I'm all for speed. Go for it.
(Now we just need an visual equivalent of the Fmod plugin coughcough)
Razz
.......

### Seafroggys · 2006-04-18 01:02 · #B314423

**Moo Of Doom wrote:**

> For The Eudima, I'm making a completely custom OOP based item system, but I haven't coded a lick of it.
>

ditto for Colony

**Moo Of Doom wrote:**

> For Dungeon Crawl, we're also coding a custom item system (as long as I have a say in it!).
>

we have similar coding tastes Cool

### Sander · 2006-04-22 14:15 · #B315559

The plugin is basically done. All I need to do is fix a minor bug and get the documentation done. Here's a little something I put together:
[screen.png](http://indreams-studios.com/temp/screen.png)

### Bad Kids · 2006-04-22 17:48 · #B315583

**Sander wrote:**

> The plugin is basically done. All I need to do is fix a minor bug and get the documentation done. Here's a little something I put together:
> [screen.png](http://indreams-studios.com/temp/screen.png)
>

Wow! That's prety cool. I can't wait.

### greybara · 2006-04-25 23:27 · #B316255

it would be even better though if it worked with a custom stats program, for example what if i want an item to decrease dexterity when its picked up, what if i have more than one type of "SMP"?

### HCLollo · 2006-04-26 10:43 · #B316348

**greybara wrote:**

> ... what if i want an item to decrease dexterity when its picked up, what if i have more than one type of "SMP"?
>

Mmm..."Program to use when picked up" maybe? Just guessing
tough... Smile

### THeanimeguy · 2006-05-01 23:57 · #B317842

This was done on a midnight rant. I was tired and confused, please forgive me. What I was sudgesting is set values in the actual name of items. Like: 00401Sword Use GetItemName() and set the variable to something like Weapon$. Now have a program run something similar to:

**Code:**

```

Strength! = Left(3, Weapon$)

Weapon$ =- "Strength!"

LevelRequirement! = Left(2, Weapon$)

Weapon$ =- "LevelRequirement!"
```

Now you're left with 3 seperate values. Strength, which is 004, or simplified 4. Level Requirement, which is 01, or simplified 1. And Weapon, which is Sword. Make sure the 0's are in the name, because although it's easier just to right 4, when it comes time make a weapon with 45 strength, your code will be long and clumsy. Just add a zero for every digit you'll have in your max stats. (Level 99 max, 999 strength max, ect.)
Make sure every aspect is taken care of in the pre-code of the name. For example you may use DEX and STR for bows, but a sword only uses STR. You may feel tempted to just right out 0100501Bow for the bow, (1 Dexterity, 5 strength, level 1, bow.) and just 00501Sword for the sword. (5 strength, level 1, sword.) DO NOT DO THIS. When it comes time for the program to check out the item's code it will read everything in the order given. So your program will check out dexterity, then strength, then level for your bow. Everything for this will work out fine. But when it comes time to read the sword the program will read the stats as. 00 dexterity, 501 strength, level Sw, and name ord. It checked everything correctly for the bow, but it read the first too digits in the sword as DEX, when you wanted it to read as Strength. The proper way to write it out is: 00(Dex)005(strength)01(level)Sword(name) omit my words and it reads: 00000501Sword. Now the program comes to read it. It gets it right this time. It reads Dex as 00, Str as 005, Lvl as 01, and it knows the name is Sword.
You might want to specify your items into sub catagories, by adding a two or three letter code to the start of every item name. Such as WEP, ITM, SPC, ARM, EQP, ect. This way you can specify certain pre-determined stats to certain items. You would go about it like this:

**Code:**

```

Item$ = Left(3, Item$)

If(Item$ = "WEP")

{

Run("wep.prg")

}

If(Item$ = "ITEM")

{

Run("itm.prg")

}

//ect.
```

If you don't follow method and decide to not add the three letter code to the start you'll have a hell of a lot of letters/numbers in front of your item names, because for every aspect you'll have code. You may want Dexterity & Strength & Magic for weapons. Defense for armor. Health, Speed, Magic, ect. for items (usually meant for healing/buffing). But everytime you write out a code you'll have to add numbers for every aspect. Opposed to sub-catagories where you have to write out much less.
Well, I hope this is ALOT less confusing to people. If not I'll just remove this. Not worth the hassle.

### Colin · 2006-05-02 01:09 · #B317860

**Quote:**

> What I am about to write is confusing and hard to understand for novice programers
>

What you wrote is actually confusing to everybody. :p
