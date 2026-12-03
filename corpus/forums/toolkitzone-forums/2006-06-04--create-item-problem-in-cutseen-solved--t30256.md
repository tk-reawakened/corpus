---
kind: forum-thread
id: "toolkitzone-forums/30256"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "Newbie Haven"
skin: "phpbb2"
thread_id: "30256"
title: "Create Item problem in cutseen (solved)"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=30256"
written: "2006-06-04T19:04:00"
last_post: "2006-06-06T23:38:00"
date_confidence: "exact"
captured: ["20060612042452", "20060612043436"]
author: "darkangel"
repliers: ["Scott92002000", "DrakeLord", "Malegnis", "EnvoyRising"]
authors: ["darkangel", "Scott92002000", "DrakeLord", "Malegnis", "EnvoyRising"]
posts_present: 18
pages_present: [1, 2]
pages_total: 2
posts_per_page: 15
complete: true
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_30256", captured: "20060612043436", sha256: "7f40155e1168e1a789b4a7317004052f003e730fe8c325258129000c93c84c2c", wayback_url: "https://web.archive.org/web/20060612043436/http://www.toolkitzone.com/forums/viewtopic.php?t=30256"}
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_30256_start_15", captured: "20060612042452", sha256: "58e0689d8faa6b60df4ccd18147fd98c49f42674aac7765a9447f6a63f46b259", wayback_url: "https://web.archive.org/web/20060612042452/http://www.toolkitzone.com/forums/viewtopic.php?t=30256&start=15"}
links: []
---

# Create Item problem in cutseen (solved)

### darkangel · 2006-06-04 19:04 · #B324964

holy heck, THIS IS PISSIN ME OFF!!! i cant figure out whats wrong with this cutseen:

**Code:**

```

if (!talkedtomom!)

{

mwin("MOM: Hello honey, how is your day?")

wait()

mwin("1-good")

mwin("2-not so good")

wait(answer$)

mwincls()

if (answer$ == "1")

{

mwin("YOU: I'm doin' great mom!")

wait()

mwincls

mwin("MOM: Good for you!")

wait()

mwincls

kill(!talkedtomom!)

talkedtomom! += 1

end()

}

elseif (answer$ == "2")

{

mwin("YOU: Not so good...")

wait()

mwincls()

mwin("MOM: Oh, thats to bad.")

wait()

mwincls()

kill(!talkedtomom!)

talkedtomom! += 1

end()

}

}

if(talkedtomom! == 1)

{

mwin("MOM: Honey, can you get some groceries")

mwin("for me at the store in the town to the east?")

wait()

mwin("1-sure")

mwin("2-no"

wait(answertwo$)

mwincls()

if (answertwo$ == "1")

{

mwin("YOU: Sure thing, mom!")

wait()

mwincls()

mwin("MOM: Thanks, honey.")

wait()

run("spasticmacey.prg")

mwincls

kill(talkedtomom! == 1)

talkedtomom! += 1

}

elseif (answertwo$ == "2")

{

mwin("YOU: No way!")

wait()

mwincls()

mwin("MOM: You do what I asked!")

wait()

run("spasticmacey.prg")

mwincls()

kill(talkedtomom! == 1)

talkedtomom! += 1

}

}

if (talkedtomom! == 2)

{

mwin("MOM: Have you got the groceries yet?")

wait()

mwincls()

mwin("YOU: No.")

wait()

mwincls()

mwin("MOM: Then go get them!")

mwin("And make sure to take")

mwin("macey along with you.")

wait()

mwincls()

}
```

Here is "spasticmacey.prg"

**Code:**

```

mediaplay("bustling-city.mid")

mwin("WAIT!!")

wait()

mwincls()

createitem("macey.itm",macey!)

putitem(macey!, 9, 4, 1)

pushitem(macey!, "S,S,S")

mwin("Can i go too?")

wait()

mwincls()

mwin("YOU: No! Macey, your just a nag!")

wait()

mwincls()

mwin("MACEY: Mom, pleasepleasepleasepleasePLEASE?")

mwin("Can I go to the store whith Carter??")

wait()

mwincls

mwin("MOM: Yes, honey.")

wait()

mwincls()

mwin("YOU: Oh my freaking heck.")

wait()

mwincls()

mwin("MACEY:Yaaaaaaaay!!!!!!!!")

wait()

mwincls()

pushitem(macey!, "N,N,N")

eraseitem(macey!)

destroyitem(macey!)

mediastop("bustling-city.mid")

end()
```

when macey appears, the mom dissappeers! i think its the create item function. if so, can anyone tell me another way to create an item???
thnx

### Scott92002000 · 2006-06-04 20:14 · #B324971

You made an error in the createItem code.
Heres the way you did it:

**Code:**

```
createitem("macey.itm",macey!)
```

Heres the way its supposed to be done:

**Code:**

```
createitem("macey.itm", 2) //Simply replace macey! with the number of an open Item Slot.
```

### darkangel · 2006-06-04 20:50 · #B324974

oh yeah! now the cutseen works but when macey is done talking, mom doesnt ask if i have the groceries, she asks if i can go to the store again! heres the code:

**Code:**

```

if (!talkedtomom!)

{

mwin("MOM: Hello honey, how is your day?")

wait()

mwin("1-good")

mwin("2-not so good")

wait(answer$)

mwincls()

if(answer$ == "1")

{

mwin("YOU: I'm doin' great mom!")

wait()

mwincls

mwin("MOM: Good for you!")

wait()

mwincls

kill(!talkedtomom!)

talkedtomom! += 1

end()

}

elseif (answer$ == "2")

{

mwin("YOU: Not so good...")

wait()

mwincls()

mwin("MOM: Oh, thats to bad.")

wait()

mwincls()

kill(!talkedtomom!)

talkedtomom! += 1

end()

}

}

if(talkedtomom! == 1)// Repeats this

{

mwin("MOM: Honey, can you get some groceries")

mwin("for me at the store in the town to the east?")

wait()

mwin("1-sure")

mwin("2-no"

wait(answertwo$)

mwincls()

if (answertwo$ == "1")

{

mwin("YOU: Sure thing, mom!")

wait()

mwincls()

mwin("MOM: Thanks, honey.")

wait()

mwincls

run("spasticmacey.prg")

kill(talkedtomom! == 1)

talkedtomom! += 1

end()

}

elseif (answertwo$ == "2")

{

mwin("YOU: No way!")

wait()

mwincls()

mwin("MOM: You do what I asked!")

wait()

mwincls()

run("spasticmacey.prg")

kill(talkedtomom! == 1)

talkedtomom! += 1

end()

}

}

if(talkedtomom! == 2)//HERES WHERE THE ERROR PROBABLY BEGINS

{

mwin("MOM: Have you got the groceries yet?")

wait()

mwincls()

mwin("YOU: No.")

wait()

mwincls()

mwin("MOM: Then go get them!")

mwin("And make sure to take")

mwin("macey along with you.")

wait()

mwincls()

}
```

### DrakeLord · 2006-06-04 21:36 · #B324990

**darkangel wrote:**

> oh yeah! now the cutseen works but when macey is done talking, mom doesnt ask if i have the groceries, she asks if i can go to the store again! heres the code:
>
> **Code:**
>
> ```
>
>
>
> if (!talkedtomom!)
>
>
> {
>
>
> mwin("MOM: Hello honey, how is your day?")
>
>
> wait()
>
>
> mwin("1-good")
>
>
> mwin("2-not so good")
>
>
> wait(answer$)
>
>
> mwincls()
>
>
>
>
>
> if(answer$ == "1")
>
>
> {
>
>
> mwin("YOU: I'm doin' great mom!")
>
>
> wait()
>
>
> mwincls
>
>
> mwin("MOM: Good for you!")
>
>
> wait()
>
>
> mwincls
>
>
> kill(!talkedtomom!)
>
>
> talkedtomom! += 1
>
>
> end()
>
>
> }
>
>
> elseif (answer$ == "2")
>
>
> {
>
>
> mwin("YOU: Not so good...")
>
>
> wait()
>
>
> mwincls()
>
>
> mwin("MOM: Oh, thats to bad.")
>
>
> wait()
>
>
> mwincls()
>
>
> kill(!talkedtomom!)
>
>
> talkedtomom! += 1
>
>
> end()
>
>
> }
>
>
> }
>
>
>
>
>
> if(talkedtomom! == 1)// Repeats this
>
>
> {
>
>
> mwin("MOM: Honey, can you get some groceries")
>
>
> mwin("for me at the store in the town to the east?")
>
>
> wait()
>
>
> mwin("1-sure")
>
>
> mwin("2-no"
>
>
> wait(answertwo$)
>
>
> mwincls()
>
>
>
>
>
> if (answertwo$ == "1")
>
>
> {
>
>
> mwin("YOU: Sure thing, mom!")
>
>
> wait()
>
>
> mwincls()
>
>
> mwin("MOM: Thanks, honey.")
>
>
> wait()
>
>
> mwincls
>
>
> run("spasticmacey.prg")
>
>
> kill(talkedtomom! == 1)
>
>
> talkedtomom! += 1
>
>
> end()
>
>
> }
>
>
> elseif (answertwo$ == "2")
>
>
> {
>
>
> mwin("YOU: No way!")
>
>
> wait()
>
>
> mwincls()
>
>
> mwin("MOM: You do what I asked!")
>
>
> wait()
>
>
> mwincls()
>
>
> run("spasticmacey.prg")
>
>
> kill(talkedtomom! == 1)
>
>
> talkedtomom! += 1
>
>
> end()
>
>
> }
>
>
> }
>
>
>
>
>
> if(talkedtomom! == 2)//HERES WHERE THE ERROR PROBABLY BEGINS
>
>
> {
>
>
> mwin("MOM: Have you got the groceries yet?")
>
>
> wait()
>
>
> mwincls()
>
>
> mwin("YOU: No.")
>
>
> wait()
>
>
> mwincls()
>
>
> mwin("MOM: Then go get them!")
>
>
> mwin("And make sure to take")
>
>
> mwin("macey along with you.")
>
>
> wait()
>
>
> mwincls()
>
>
> }
> ```
>

It's because you killed talkedtomom!. You killed it incorrectly, but you killed it nonetheless.
Here:

**Code:**

```
if (!talkedtomom!)

{

mwin("MOM: Hello honey, how is your day?")

wait()

mwin("1-good")

mwin("2-not so good")

wait(answer$)

mwincls()

if(answer$ == "1")

{

mwin("YOU: I'm doin' great mom!")

wait()

mwincls

mwin("MOM: Good for you!")

wait()

mwincls

talkedtomom! += 1

end()

}

elseif (answer$ == "2")

{

mwin("YOU: Not so good...")

wait()

mwincls()

mwin("MOM: Oh, thats to bad.")

wait()

mwincls()

talkedtomom! += 1

end()

}

}

if(talkedtomom! == 1)// Repeats this

{

mwin("MOM: Honey, can you get some groceries")

mwin("for me at the store in the town to the east?")

wait()

mwin("1-sure")

mwin("2-no"

wait(answertwo$)

mwincls()

if (answertwo$ == "1")

{

mwin("YOU: Sure thing, mom!")

wait()

mwincls()

mwin("MOM: Thanks, honey.")

wait()

mwincls

run("spasticmacey.prg")

talkedtomom! += 1

end()

}

elseif (answertwo$ == "2")

{

mwin("YOU: No way!")

wait()

mwincls()

mwin("MOM: You do what I asked!")

wait()

mwincls()

run("spasticmacey.prg")

talkedtomom! += 1

end()

}

}

if(talkedtomom! == 2)//HERES WHERE THE ERROR PROBABLY BEGINS

{

mwin("MOM: Have you got the groceries yet?")

wait()

mwincls()

mwin("YOU: No.")

wait()

mwincls()

mwin("MOM: Then go get them!")

mwin("And make sure to take")

mwin("macey along with you.")

wait()

mwincls()

}
```

I fixed it uup. What you were doing, is you were killing talkedtomom!, which set it back to 0. You then added 1, making talkedtomom equal 1, which made it run that part over and over.

### darkangel · 2006-06-05 00:12 · #B325013

i fixed it. it didnt work!!

**Code:**

```

if (!talkedtomom!)

{

mwin("MOM: Hello honey, how is your day?")

wait()

mwin("1-good")

mwin("2-not so good")

wait(answer$)

mwincls()

if(answer$ == "1")

{

mwin("YOU: I'm doin' great mom!")

wait()

mwincls

mwin("MOM: Good for you!")

wait()

mwincls

talkedtomom! += 1

end()

}

elseif (answer$ == "2")

{

mwin("YOU: Not so good...")

wait()

mwincls()

mwin("MOM: Oh, thats to bad.")

wait()

mwincls()

talkedtomom! += 1

end()

}

}

if(talkedtomom! == 1)

{

mwin("MOM: Honey, can you get some groceries")

mwin("for me at the store in the town to the east?")

wait()

mwin("1-sure")

mwin("2-no"

wait(answertwo$)

mwincls()

if (answertwo$ == "1")

{

mwin("YOU: Sure thing, mom!")

wait()

mwincls()

mwin("MOM: Thanks, honey.")

wait()

mwincls

run("spasticmacey.prg")

talkedtomom! += 1

end()

}

elseif (answertwo$ == "2")

{

mwin("YOU: No way!")

wait()

mwincls()

mwin("MOM: You do what I asked!")

wait()

mwincls()

run("spasticmacey.prg")

talkedtomom! += 1

end()

}

}

if(talkedtomom! == 2)

{

mwin("MOM: Have you got the groceries yet?")

wait()

mwincls()

mwin("YOU: No.")

wait()

mwincls()

mwin("MOM: Then go get them!")

mwin("And make sure to take")

mwin("macey along with you.")

wait()

mwincls()

}
```

Help me plz!

### DrakeLord · 2006-06-05 13:07 · #B325066

**Code:**

```
if(talkedtomom! == 0)

{

   mwin("MOM: Hello honey, how is your day?")

   wait()

   mwin("1-good")

   mwin("2-not so good")

   wait(answer!)

   mwincls()

   if(answer! == 1)

   {

      mwin("YOU: I'm doin' great mom!")

      wait()

      mwincls()

      mwin("MOM: Good for you!")

      wait()

      mwincls()

      talkedtomom! += 1

      end()

   }

   elseif(answer! == 2)

   {

      mwin("YOU: Not so good...")

      wait()

      mwincls()

      mwin("MOM: Oh, thats to bad.")

      wait()

      mwincls()

      talkedtomom! += 1

      end()

   }

}

if(talkedtomom! == 1)// Repeats this

{

   mwin("MOM: Honey, can you get some groceries")

   mwin("for me at the store in the town to the east?")

   wait()

   mwin("1-sure")

   mwin("2-no")

   wait(answertwo!)

   mwincls()

   if(answertwo! == 1)

   {

      mwin("YOU: Sure thing, mom!")

      wait()

      mwincls()

      mwin("MOM: Thanks, honey.")

      wait()

      mwincls()

      run("spasticmacey.prg")

      talkedtomom! += 1

      end()

   }

   elseif(answertwo! == 2)

   {

      mwin("YOU: No way!")

      wait()

      mwincls()

      mwin("MOM: You do what I asked!")

      wait()

      mwincls()

      run("spasticmacey.prg")

      talkedtomom! += 1

      end()

   }

}

if(talkedtomom! == 2)//HERES WHERE THE ERROR PROBABLY BEGINS

{

   mwin("MOM: Have you got the groceries yet?")

   wait()

   mwincls()

   mwin("YOU: No.")

   wait()

   mwincls()

   mwin("MOM: Then go get them!")

   mwin("And make sure to take")

   mwin("macey along with you.")

   wait()

   mwincls()

}
```

Try that. I fixed some things. Some of the mwincls() didn't have their parenthesis. Plus you were using literal statements when the answers were numerical.
And you don't need quotes around numbers in if()'s.
Also, could you post spasticmacey.prg? The problem might be in there.

### darkangel · 2006-06-05 15:25 · #B325091

okay, i fixed it. but then the problem must be in spastic macey, because it still doesnt work!

**Code:**

```

mediaplay("bustling-city.mid")

mwin("WAIT!!")

wait()

mwincls()

itemstance(0, "cutseenfacenorth")

playerstance(0, "cutseenfacenorth")

createitem("macey.itm",1)

putitem(1, 9, 4, 1)

pushitem(1, "S,S,S")

mwin("Can i go too?")

wait()

mwincls()

mwin("YOU: No! Macey, your just a nag!")

wait()

mwincls()

mwin("MACEY: Mom, pleasepleasepleasepleasePLEASE?")

mwin("Can I go to the store whith Carter??")

wait()

mwincls

mwin("MOM: Yes, honey.")

wait()

mwincls()

mwin("YOU: Oh my freaking heck.")

wait()

mwincls()

mwin("MACEY:Yaaaaaaaay!!!!!!!!")

wait()

mwincls()

pushitem(1, "N,N,N")

eraseitem(1)

destroyitem(1)

mediastop("bustling-city.mid")

itemstance(0, "cutseenfacesouth")

end()
```

there is spastic macey.
here is the fixed version of mother question.

**Code:**

```

if(talkedtomom! == 0)

{

mwin("MOM: Hello honey, how is your day?")

wait()

mwin("1-good")

mwin("2-not so good")

wait(answer!)

mwincls()

if(answer! == "1")

{

mwin("YOU: I'm doin' great mom!")

wait()

mwincls()

mwin("MOM: Good for you!")

wait()

mwincls()

talkedtomom! += 1

end()

}

elseif(answer! == "2")

{

mwin("YOU: Not so good...")

wait()

mwincls()

mwin("MOM: Oh, thats to bad.")

wait()

mwincls()

talkedtomom! += 1

end()

}

}

if(talkedtomom! == 1)

{

mwin("MOM: Honey, can you get some groceries")

mwin("for me at the store in the town to the east?")

wait()

mwin("1-sure")

mwin("2-no")

wait(answertwo!)

mwincls()

if(answertwo! == "1")

{

mwin("YOU: Sure thing, mom!")

wait()

mwincls()

mwin("MOM: Thanks, honey.")

wait()

mwincls()

run("spasticmacey.prg")

talkedtomom! += 1

end()

}

elseif(answertwo! == "2")

{

mwin("YOU: No way!")

wait()

mwincls()

mwin("MOM: You do what I asked!")

wait()

mwincls()

run("spasticmacey.prg")

talkedtomom! += 1

end()

}

}

if(talkedtomom! == 2)

{

mwin("MOM: Have you got the groceries yet?")

wait()

mwincls()

mwin("YOU: No.")

wait()

mwincls()

mwin("MOM: Then go get them!")

mwin("And make sure to take")

mwin("macey along with you.")

wait()

mwincls()

}
```

there you go. im totally at a loss of what to do..

### Malegnis · 2006-06-05 15:42 · #B325093

[quote="darkangel"]okay, i fixed it. but then the problem must be in spastic macey, because it still doesnt work!

**Code:**

```

mediaplay("bustling-city.mid")

mwin("WAIT!!")

wait()

mwincls()

itemstance(0, "cutseenfacenorth")   [b]<--what item?[/b]

playerstance(0, "cutseenfacenorth")

createitem("macey.itm",1)

putitem(1, 9, 4, 1)

pushitem(1, "S,S,S")

mwin("Can i go too?")

wait()

mwincls()

mwin("YOU: No! Macey, your just a nag!")

wait()

mwincls()

mwin("MACEY: Mom, pleasepleasepleasepleasePLEASE?")

mwin("Can I go to the store whith Carter??")

wait()

mwincls    [b]<-----oops[/b]

mwin("MOM: Yes, honey.")

wait()

mwincls()

mwin("YOU: Oh my freaking heck.")

wait()

mwincls()

mwin("MACEY:Yaaaaaaaay!!!!!!!!")

wait()

mwincls()

pushitem(1, "N,N,N")

eraseitem(1)

destroyitem(1)

mediastop("bustling-city.mid")

itemstance(0, "cutseenfacesouth")  [b]<--what item?[/b]

end()
```

[quote]
me = tired + lazy

### darkangel · 2006-06-05 15:51 · #B325097

**Code:**

```

mediaplay("bustling-city.mid")

mwin("WAIT!!")

wait()

mwincls()

itemstance(0, "cutseenfacenorth")   <--- THE MOM, AND IT WORKS FINE

playerstance(0, "cutseenfacenorth")

createitem("macey.itm",1)

putitem(1, 9, 4, 1)

pushitem(1, "S,S,S")

mwin("Can i go too?")

wait()

mwincls()

mwin("YOU: No! Macey, your just a nag!")

wait()

mwincls()

mwin("MACEY: Mom, pleasepleasepleasepleasePLEASE?")

mwin("Can I go to the store whith Carter??")

wait()

mwincls()   <--ok, i fixed this

mwin("MOM: Yes, honey.")

wait()

mwincls()

mwin("YOU: Oh my freaking heck.")

wait()

mwincls()

mwin("MACEY:Yaaaaaaaay!!!!!!!!")

wait()

mwincls()

pushitem(1, "N,N,N")

eraseitem(1)

destroyitem(1)

mediastop("bustling-city.mid")

itemstance(0, "cutseenfacesouth") <--- THE MOM, AND IT WORKS FINE

end()
```

fine, but it still doesnt work.

### Malegnis · 2006-06-05 15:56 · #B325100

whats the problem

### darkangel · 2006-06-05 16:24 · #B325108

same old same old. the mom repeats the whole "asking to go to the grocery store thing" and doesnt ask if ive got the groceries yet.

### EnvoyRising · 2006-06-05 18:45 · #B325128

In regards to the assigning literals to a numerical variable:
To my understanding, rpg Code reads the words "TRUE" and "FALSE", as 1 and 0, and not actually literals, which, if true, would make assigning the number 2 to a variable that was "TRUE" or "FALSE" previously woudn't have a negative effect. Granted poor coding, but still functional. If such isn't true, then I apologize. I'll try it when I get home.

### darkangel · 2006-06-05 20:09 · #B325141

nope, still didnt work...

### EnvoyRising · 2006-06-05 22:23 · #B325169

Where is talkedtomom! declared? Could I see the code that declares it?

### darkangel · 2006-06-05 23:01 · #B325176

hmmm, what do you mean by declared?

### EnvoyRising · 2006-06-06 00:40 · #B325198

I simply mean, where in your program(s) did you put this line:

**Code:**

```
 talkedtomom!
```

?

### darkangel · 2006-06-06 03:10 · #B325248

you mean i just have to say:

**Code:**

```

talkedtomom!
```

somewhere in my code?
but didnt i already do that at the top in

**Code:**

```

if(!talkedtomom!)
```

?
EDIT-I finally got the stupid freaking program to work! it must have been a bug in run("spasticmacey.prg"). omfg this was annoying! heres my new code:

**Code:**

```

if(!talkedtomom!)

{

mwin("MOM: Hello honey, how is your day?")

wait()

mwin("1-good")

mwin("2-not so good")

wait(answer!)

mwincls()

if(answer! == "1")

{

mwin("YOU: I'm doin' great mom!")

wait()

mwincls()

mwin("MOM: Good for you!")

wait()

mwincls()

talkedtomom! += 1

end()

}

elseif(answer! == "2")

{

mwin("YOU: Not so good...")

wait()

mwincls()

mwin("MOM: Oh, thats to bad.")

wait()

mwincls()

talkedtomom! += 1

end()

}

}

if(talkedtomom! == 1)

{

mwin("MOM: Honey, can you get some groceries")

mwin("for me at the store in the town to the east?")

wait()

mwin("1-sure")

mwin("2-no")

wait(answertwo!)

mwincls()

if(answertwo! == "1")

{

mwin("YOU: Sure thing, mom!")

wait()

mwincls()

mwin("MOM: Thanks, honey.")

wait()

mwincls()

mediaplay("bustling-city.mid")

mwin("WAIT!!")

wait()

mwincls()

itemstance(3, "cutseenfacenorth") //<--- this is the mom. it works fine

playerstance(0, "cutseenfacenorth")

createitem("macey.itm",1)

putitem(1, 9, 4, 1)

pushitem(1, "S,S,S")

mwin("Can i go too?")

wait()

mwincls()

mwin("YOU: No! Macey, your just a nag!")

wait()

mwincls()

mwin("MACEY: Mom, pleasepleasepleasepleasePLEASE?")

mwin("Can I go to the store whith Carter??")

wait()

mwincls()//I fixed this

mwin("MOM: Yes, honey.")

wait()

mwincls()

mwin("YOU: Oh my freaking heck.")

wait()

mwincls()

mwin("MACEY:Yaaaaaaaay!!!!!!!!")

wait()

mwincls()

pushitem(1, "N,N,N")

eraseitem(1)

destroyitem(1)

mediastop("bustling-city.mid")

itemstance(3, "cutseenfacesouth")//<--- this is the mom. it works fine

talkedtomom! += 1

end()

}

elseif(answertwo! == "2")

{

mwin("YOU: No way!")

wait()

mwincls()

mwin("MOM: You do what I asked!")

wait()

mwincls()

mediaplay("bustling-city.mid")

mwin("WAIT!!")

wait()

mwincls()

itemstance(3, "cutseenfacenorth") //<--- this is the mom. it works fine

playerstance(0, "cutseenfacenorth")

createitem("macey.itm",1)

putitem(1, 9, 4, 1)

pushitem(1, "S,S,S")

mwin("Can i go too?")

wait()

mwincls()

mwin("YOU: No! Macey, your just a nag!")

wait()

mwincls()

mwin("MACEY: Mom, pleasepleasepleasepleasePLEASE?")

mwin("Can I go to the store whith Carter??")

wait()

mwincls()//I fixed this

mwin("MOM: Yes, honey.")

wait()

mwincls()

mwin("YOU: Oh my freaking heck.")

wait()

mwincls()

mwin("MACEY:Yaaaaaaaay!!!!!!!!")

wait()

mwincls()

pushitem(1, "N,N,N")

eraseitem(1)

destroyitem(1)

mediastop("bustling-city.mid")

itemstance(3, "cutseenfacesouth")//<--- this is the mom. it works fine

talkedtomom! += 1

end()

}

}

if(talkedtomom! == 2)

{

mwin("MOM: Have you got the groceries yet?")

wait()

mwincls()

mwin("YOU: No.")

wait()

mwincls()

mwin("MOM: Then go get them!")

mwin("And make sure to take")

mwin("macey along with you.")

wait()

mwincls()

}
```

THANK YOU, GUYS. Very Happy

### Malegnis · 2006-06-06 23:38 · #B325415

he means like when it was set to a number.like...
num!=7
i declared the num! varible to be 7
::not to darkangel::
i know thats not what declared is but seeing as how in RPG code we dont have to declare varibles, im sure thats not what envoy was talking about.
