---
kind: forum-thread
id: "toolkitzone-forums/12539"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "editor help"
skin: "phpbb2"
thread_id: "12539"
title: "Can someone help me with the code to a Pokemon battlesystem"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=12539"
written: "2004-12-13T01:41:00"
last_post: "2004-12-18T00:56:00"
date_confidence: "exact"
captured: ["20050128065217"]
author: "Windwaker101"
repliers: ["Kasai_Ryane", "RDemusX"]
authors: ["Windwaker101", "Kasai_Ryane", "RDemusX"]
posts_present: 3
pages_present: [1]
pages_total: 1
posts_per_page: 15
complete: true
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_12539_amp_", captured: "20050128065217", sha256: "e3e3296d78878fb57791d8f8d5452f5693676b74976acb75eaf17de3470e02a5", wayback_url: "https://web.archive.org/web/20050128065217/http://www.toolkitzone.com:80/forums/viewtopic.php?t=12539&amp"}
links: []
---

# Can someone help me with the code to a Pokemon battlesystem

### Windwaker101 · 2004-12-13 01:41 · #B138819

Hey, can someone help me with the code to make a pokemon type battle system, because I have been trying for a week or two so I would be happy if some one could just help me.
Thanks,
Windwaker101

### Kasai_Ryane · 2004-12-15 18:56 · #B140180

ill see if someone can help, in the mean time pst this under coding ^-',
i hate following rules...but it nececary. oh and i once though abotu making a pokemon-like game.

### RDemusX · 2004-12-18 00:56 · #B141276

This is my pokemon BS. It works perfectly. Just needs to be expanded a little.

**Code:**

```

*Poke Battle System*

#midiplay("pkmn_trainerbattle.mid")

#include("pokefade.prg")

#pokefade()

*call misc methods*

#include("flarstats.prg")

#include("bkggen.prg")

#include("enemygen.prg")

#include("fight.prg")

*call menu image varables*

#pokemenu$ = "pokemenu.png"

#enemymenu$ = "enemymenu.png"

#cursor$ = "pokeballicon.png"

#pokeselect$ = "pokeselect.png"

#charmenu$ = "charmenu.png"

*call menu coordinate varables*

#pokemenux! = 456

#pokemenuy! = 266

#charmenux! = 11

#charmenuy! = 175

#enemymenux! = 11

#enemymenuy! = 13

#pokeselectx! = 456

#pokeselecty[1]! = 309

#pokeselecty[2]! = 343

#pokeselecty[3]! = 373

#pokeselecty[4]! = 406

#cursorx! = 432

#cursory[1]! = 305

#cursory[2]! = 336

#cursory[3]! = 369

#cursory[4]! = 400

*call menu image sizes*

#pokemenuwidth! = 170

#pokemenuheight! = 208

#charmenuwidth! = 159

#charmenuheight! = 315

#enemymenuwidth! = 280

#enemymenuheight! = 141

#cursorwidth! = 48

#cursorheight! = 33

#pokeselectwidth! = 170

#pokeselectheight! = 24

*call main menu transparent colors*

#iconr! = 255

#icong! = 255

#iconb! = 255

#pokeselectlucent! = 20

#bkggen()

#delay(1.5)

#flareonstats()

#enemygen()

#setimage(bkg$,bkgx!,bkgy!,bkgwidth!,bkgheight!)

#setimage(pokemenu$,pokemenux!,pokemenuy!,pokemenuwidth!,pokemenuheight!)

#setimagetransparent(enemypic$,enemypicx!,enemypicy!,enemypicwidth!,enemypicheight!,enemyr!,enemyg!,enemyb!)

#setimage("enemymenu.png",11,13,280,141)

#setimage(charmenu$,charmenux!,charmenuy!,charmenuwidth!,charmenuheight!)

#savescreen()

#select! = 1

#done! = 1

#while(done! = 1)

      {

      #restorescreen()

      #setimageadditive(pokeselect$,pokeselectx!,pokeselecty[select!]!,pokeselectwidth!,pokeselectheight!,pokeselectlucent!)

      #setimagetransparent(cursor$,cursorx!,cursory[select!]!,cursorwidth!,cursorheight!,iconr!,icong!,iconb!)

      #wait(a$)

      #if(a$ == "UP")

         {

         #if(select! > 1)

            {

            #select! = select! - 1

            #select2! = select2! - 1

            }

         }

      #if(a$ == "DOWN")

         {

         #if(select! < 4)

            {

            #select! = select! + 1

            #select2! = select2! + 1

            }

         }

      #if(a$ == "ENTER")

         {

         #if(select! == 1)

            {

            #attack()

            }

         #if(select! == 2)

            {

            #run("summon.prg")

            }

         #if(select! == 3)

            {

            #run("bagbattle.prg")

            }

         #if(select! == 4)

            {

            #random(4,flee!)

            #if(flee! <=2)

               {

               #midirest()

               #midiplay("pokemon1.mid")

               #done! = 2

               }

            #if(flee! >=3)

               {

               #mwin("Your escape has been cut off!")

               #delay(1)

               #mwincls()

               #done! = 1

               }

            }

```

**Code:**

```

*end battle program*

#setimage("mwin.png",26,18,588,136)

#random(1000,exp!)

#text(4,2,exp!)

#playerexp[0]! = playerexp[0]!

#playerexp[0]! = playerexp[0]! + exp!

#delay(1)

#midirest()

#midiplay("pokemon1.mid")

#done! = 2
```

**Code:**

```

*call background generator*

#method bkggen()

{

#if(boardskill! = 0)

   {

   #bkg$ = "plains.png"

   #bkgx! = 0

   #bkgy! = 0

   #bkgwidth! = 640

   #bkgheight! = 480

   }

}
```

**Code:**

```

*call enemy generator*

#method enemygen()

{

#if(boardskill! = 0)

   {

   #random(2,enemy!)

   #if(enemy! = 1)

      {

      #enemypic$ = "flareon.png"

      #enemypicx! = 378

      #enemypicy! = 41

      #enemypicwidth! = 156

      #enemypicheight! = 180

      #enemyr! = 255

      #enemyg! = 255

      #enemyb! = 255

      #flareonanm$ =

      }

   #if(enemy! = 2)

      {

      #enemypic$ = "alachzam.png"

      #enemypicx! = 378

      #enemypicy! = 41

      #enemypicwidth! = 245

      #enemypicheight! = 231

      #enemyr! = 255

      #enemyg! = 255

      #enemyb! = 255

      #flareonanm$ =

      }

   }

}
```

**Code:**

```

*fight program*

#method attack()

{

#fontsize(32)

#color(39)

#bold("on")

#random(10,hit!)

#if(hit! <= 5)

   {

   #text(16,8,"miss")

   #delay(1)

   }

#if(hit! >= 6)

   {

   #random(300,dam!)

   #text(16,8,dam!)

   #enemyhp! = enemyhp!-dam!

   #delay(1)

   }

#if(enemyhp! <= 0)

   {

   #run("battleend.prg")

   }

#if(enemyhp! >= 1)

   {

   #done! = 1

   }

}
```

**Code:**

```

*Flareon Stats*

*call stats*

#method flareonstats()

{

#enemyhp! = 220

#flaratt! = 36

#flardef! = 25

#flarspec[1]$ =

#flarspec[2]$ =

#flarspec[3]$ =

#flarspec[4]$ =

}
```

Like I said THIS NEEDS TO BE EXPANDED ... HAVE FUN ... IT WORKS PERFECTLY.
RDX
