---
kind: forum-thread
id: "toolkitzone-forums/23869"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "Programming"
skin: "phpbb2"
thread_id: "23869"
title: "A new dilemna (Thanks Ersuis for solving the last one)"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=23869"
written: "2005-09-28T00:15:00"
last_post: "2005-09-29T14:33:00"
date_confidence: "exact"
captured: ["20060111104836"]
author: "Ross L."
repliers: ["TheCPPFreak220", "Ersuis", "Dragonmaster", "Caliber Mengsk"]
authors: ["Ross L.", "TheCPPFreak220", "Ersuis", "Dragonmaster", "Caliber Mengsk"]
posts_present: 10
pages_present: [1]
pages_total: 1
posts_per_page: 15
complete: true
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_23869_amp_3Bsid_66f7a85c64583cbb779004febec1e1c5", captured: "20060111104836", sha256: "87104f04b52d7eaff1db9dc5931e9ce4ed195c2f7d26619123525934b12a8d7d", wayback_url: "https://web.archive.org/web/20060111104836/http://www.toolkitzone.com/forums/viewtopic.php?t=23869&amp%3Bsid=66f7a85c64583cbb779004febec1e1c5"}
links: []
---

# A new dilemna (Thanks Ersuis for solving the last one)

### Ross L. · 2005-09-28 00:15 · #B260695

Ok I have a dilemna:

**Code:**

```
/////////////////////////////////////////////////////////////

// Coder name: Ross Leland

// Program: battle.java

// Purpose: A battle system for a text based RPG

/////////////////////////////////////////////////////////////

import java.awt.*;

public class battle {

   public static void main (String[] args) {

      System.out.println("You encountered a Soldier!");

      battlemenu();

   }

   public boolean keyDown (Event e, int key) {

      while (true) {

         //Runs the attack subroutine when 'a' is pressed.

         if (key==97) {

            attack();

         }

         //Runs the defend subroutine when 'd' is pressed.

         else if (key==100) {

            defend();

         }

         //Runs the escape subroutine when 'e' is pressed.

         else if (key==101) {

            escape();

         }

         //Runs the spell subroutine when 's' is pressed.

         else if (key==115) {

            spell();

         }

         //Runs the exit subroutine when 'x' is pressed.

         else if (key==120) {

            exit();

         }

         else {}

      }

   }

   static void attack () {

      //Player attack rolling system

      int attackupper = 6;

      double attackrand = Math.random();

      double attackexpand = attackrand * attackupper;

      int attackresult = (int) (attackexpand + 1);

      System.out.println("Your attack roll was:");

      System.out.println(attackresult);

      //Computer defend rolling system

      int compdefendupper = 6;

      double compdefendrand = Math.random();

      double compdefendexpand = compdefendrand * compdefendupper;

      int compdefendresult = (int) (compdefendexpand + 1);

      System.out.println ("Your opponent's defense roll was:");

      System.out.println (compdefendresult);

      if (attackresult > compdefendresult) {

         System.out.println (" ");

         System.out.println ("Your attack managed to penetrate your opponent's defense!");

         exit();

      }

      if (attackresult == compdefendresult) {

         System.out.println (" ");

         System.out.println ("Your opponent barely managed to block your attack.");

         defend();

      }

      if (attackresult < compdefendresult) {

         System.out.println (" ");

         System.out.println ("You failed to succeed in penetrating your opponent's defense.");

         defend();

      }

   }

   static void battlemenu() {

      /* int counter = 0, selection = 0;*/

      System.out.print("Your stats: HP=");

      //System.out.print(hp);

      System.out.print(" MP=");

      //System.out.println(mp);

      System.out.println(" ");

      System.out.print("Your opponents stats: HP=");

      //System.out.print(soldierhp);

      System.out.print(" MP=");

      //System.out.println(mp);

      System.out.println("Enter 'a' to Attack, 'd' to Defend, 'e' to escape, 's' for Spell list, and 'x' to Exit the game! \n");

      }

   static void defend () {

      //Player defend

      int defendupper = 6;

      double defendrand = Math.random();

      double defendexpand = defendrand * defendupper;

      int defendresult = (int) (defendexpand + 1);

      //Computer attack

      int compattackupper = 6;

      double compattackrand = Math.random();

      double compattackexpand = compattackrand * compattackupper;

      int compattackresult = (int) (compattackexpand + 1);

      System.out.println("Your opponent's attack roll was:");

      System.out.println(compattackresult);

      System.out.println("Your defense roll was:");

      System.out.println(defendresult);

      if (compattackresult > defendresult) {

         System.out.println (" ");

         System.out.println ("Your defense was penetrated!");

         exit();

      }

      if (compattackresult == defendresult) {

         System.out.println (" ");

         System.out.println ("Your defense barely blocked your opponent's attack.");

         battlemenu();

      }

      if (compattackresult < defendresult) {

         System.out.println (" ");

         System.out.println ("Your defense has succeeded in deflecting your opponent's attack!");

         battlemenu();

      }

   }

   static void exit() {

      //Exits program

      System.out.println("This battle simulator was designed, coded, and tested by Ross B. Leland.");

      System.out.println("Thanks for playing!");

   }

   static void escape() {

      //Player run

      int escapeupper = 6;

      double escaperand = Math.random();

      double escapeexpand = escaperand * escapeupper;

      int escaperesult = (int) (escapeexpand + 1);

      if (escaperesult > 3) {

         System.out.println("You successfully managed to escape from the battle.");

      }

      if (escaperesult == 3) {

         System.out.println("You almost escaped but your opponent caught up with you.");

         battlemenu();

      }

      if (escaperesult < 3) {

         System.out.println("Your opponent easily intercepted your attempt to escape.");

         battlemenu();

      }

   }

   static void spell() {

      //Player spell list ***TO BE ADDED!!!***

      System.out.println("You are a FIRE innate. Mana costs are relative to your innate element.");

      System.out.println("Breeze         6MP");

      System.out.println("Dirtball      6MP");

      System.out.println("Droplet        8MP");

      System.out.println("Spark          4MP /n");

      System.out.println("You realize that you know these spells, but forgot the incantions for them. Please choose something else.");

      battlemenu();

   }

}
```

*PROBLEM THAT WAS HERE WAS SOLVED BY ERSUIS* Thanks again man. ^^ The new problem is below.

### TheCPPFreak220 · 2005-09-28 02:08 · #B260730

My guess would be that it's trying to run main as it's startup function (similar to C/++), but can't find the function.

### Ross L. · 2005-09-28 06:22 · #B260776

**TheCPPFreak220 wrote:**

> My guess would be that it's trying to run main as it's startup function (similar to C/++), but can't find the function.
>

Any ideas as to why it would be doing that?

### Ersuis · 2005-09-28 11:53 · #B260811

I don't really know much about Java, but it seems to demand that you form the main function according to their rules. Change the definition from public static void main() to public static void main(String[] args).

### Ross L. · 2005-09-28 14:12 · #B260835

**Ersuis wrote:**

> I don't really know much about Java, but it seems to demand that you form the main function according to their rules. Change the definition from public static void main() to public static void main(String[] args).
>

O!!!! Thank you very much Ersuis!!! Ok now I have another problem. Hopefully I will figure it out by the end of my AP Comp Science class today but I doubt it. The application closes before keyDown can get any keypresses from the user. I am unsure how to go about coding this. I know that I need a loop of some sort but I am unsure what to use here. Any help would be greatly appreciated. Thanks again. ^^

### Dragonmaster · 2005-09-28 16:34 · #B260871

Dont you have to do a System.In in order to get input from the keyboard? So after you show your battle menu you have to do a System.In Unless you have a Key Listener set up. HTH

### Ross L. · 2005-09-28 23:56 · #B261021

**Dragonmaster wrote:**

> Dont you have to do a System.In in order to get input from the keyboard? So after you show your battle menu you have to do a System.In Unless you have a Key Listener set up. HTH
>

Ahhh ok.... so..... how would I code something like that? ><

### Caliber Mengsk · 2005-09-29 02:33 · #B261061

^_^; I would help.... but I am not to sure of my Java skills (only knowing anything in it for the past 4-5 weeks or so). I know how to do an action listener (for like click buttons or hit enter, that kind of thing) but I don't know about a key listener.
Sorry I can't help any... I want to.... but can't.

### Dragonmaster · 2005-09-29 11:30 · #B261108

You can find many keylistener code examples on the web, if you want to go that route. I believe its part of awt. It sounds like you want a simple System.In though. Keep in mind I havent programmed in Java since 2001. I believe there are new ways to catch input from the keyboard, but this should still work. Your keydown method should now catch the actual char instead the int value. HTH

**Code:**

```

/////////////////////////////////////////////////////////////

// Coder name: Ross Leland

// Program: battle.java

// Purpose: A battle system for a text based RPG

/////////////////////////////////////////////////////////////

import java.awt.*;

int HP;

public class battle {

   public static void main (String[] args) {

      HP = 100;  //added

      System.out.println("You encountered a Soldier!");

      while(HP>0)  //added

     {                   //added

      battlemenu();

     }                   //added

   }

   public boolean keyDown (int key) {  //changed removed event

      while (true) {

         //Runs the attack subroutine when 'a' is pressed.

         if (key==97) {

            attack();

         }

         //Runs the defend subroutine when 'd' is pressed.

         else if (key==100) {

            defend();

         }

         //Runs the escape subroutine when 'e' is pressed.

         else if (key==101) {

            escape();

         }

         //Runs the spell subroutine when 's' is pressed.

         else if (key==115) {

            spell();

         }

         //Runs the exit subroutine when 'x' is pressed.

         else if (key==120) {

            exit();

         }

         else {}

      }

   }

   static void attack () {

      //Player attack rolling system

      int attackupper = 6;

      double attackrand = Math.random();

      double attackexpand = attackrand * attackupper;

      int attackresult = (int) (attackexpand + 1);

      System.out.println("Your attack roll was:");

      System.out.println(attackresult);

      //Computer defend rolling system

      int compdefendupper = 6;

      double compdefendrand = Math.random();

      double compdefendexpand = compdefendrand * compdefendupper;

      int compdefendresult = (int) (compdefendexpand + 1);

      System.out.println ("Your opponent's defense roll was:");

      System.out.println (compdefendresult);

      if (attackresult > compdefendresult) {

         System.out.println (" ");

         System.out.println ("Your attack managed to penetrate your opponent's defense!");

         exit();

      }

      if (attackresult == compdefendresult) {

         System.out.println (" ");

         System.out.println ("Your opponent barely managed to block your attack.");

         defend();

      }

      if (attackresult < compdefendresult) {

         System.out.println (" ");

         System.out.println ("You failed to succeed in penetrating your opponent's defense.");

         defend();

      }

   }

   static void battlemenu() {

      /* int counter = 0, selection = 0;*/

      System.out.print("Your stats: HP=");

      //System.out.print(hp);

      System.out.print(" MP=");

      //System.out.println(mp);

      System.out.println(" ");

      System.out.print("Your opponents stats: HP=");

      //System.out.print(soldierhp);

      System.out.print(" MP=");

      //System.out.println(mp);

      System.out.println("Enter 'a' to Attack, 'd' to Defend, 'e' to escape, 's' for Spell list, and 'x' to Exit the game! \n");

      //Added next  3 lines

      char inChar;

      inChar = (char) System.in.read();

      keydown(inChar);

      }

   static void defend () {

      //Player defend

      int defendupper = 6;

      double defendrand = Math.random();

      double defendexpand = defendrand * defendupper;

      int defendresult = (int) (defendexpand + 1);

      //Computer attack

      int compattackupper = 6;

      double compattackrand = Math.random();

      double compattackexpand = compattackrand * compattackupper;

      int compattackresult = (int) (compattackexpand + 1);

      System.out.println("Your opponent's attack roll was:");

      System.out.println(compattackresult);

      System.out.println("Your defense roll was:");

      System.out.println(defendresult);

      if (compattackresult > defendresult) {

         System.out.println (" ");

         System.out.println ("Your defense was penetrated!");

         exit();

      }

      if (compattackresult == defendresult) {

         System.out.println (" ");

         System.out.println ("Your defense barely blocked your opponent's attack.");

         battlemenu();

      }

      if (compattackresult < defendresult) {

         System.out.println (" ");

         System.out.println ("Your defense has succeeded in deflecting your opponent's attack!");

         battlemenu();

      }

   }

   static void exit() {

      //Exits program

      System.out.println("This battle simulator was designed, coded, and tested by Ross B. Leland.");

      System.out.println("Thanks for playing!");

   }

   static void escape() {

      //Player run

      int escapeupper = 6;

      double escaperand = Math.random();

      double escapeexpand = escaperand * escapeupper;

      int escaperesult = (int) (escapeexpand + 1);

      if (escaperesult > 3) {

         System.out.println("You successfully managed to escape from the battle.");

      }

      if (escaperesult == 3) {

         System.out.println("You almost escaped but your opponent caught up with you.");

         battlemenu();

      }

      if (escaperesult < 3) {

         System.out.println("Your opponent easily intercepted your attempt to escape.");

         battlemenu();

      }

   }

   static void spell() {

      //Player spell list ***TO BE ADDED!!!***

      System.out.println("You are a FIRE innate. Mana costs are relative to your innate element.");

      System.out.println("Breeze         6MP");

      System.out.println("Dirtball      6MP");

      System.out.println("Droplet        8MP");

      System.out.println("Spark          4MP /n");

      System.out.println("You realize that you know these spells, but forgot the incantions for them. Please choose something else.");

      battlemenu();

   }

}
```

### Ross L. · 2005-09-29 14:33 · #B261117

Thanks dude! Any errors you made I am sure my programming teacher or myself can catch and fix. *gives Dragonmaster a giant pizza* ^^
