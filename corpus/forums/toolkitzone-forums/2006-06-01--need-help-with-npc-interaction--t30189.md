---
kind: forum-thread
id: "toolkitzone-forums/30189"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "Newbie Haven"
skin: "phpbb2"
thread_id: "30189"
title: "need help with npc interaction."
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=30189"
written: "2006-06-01T23:11:00"
last_post: "2006-06-03T19:03:00"
date_confidence: "exact"
captured: ["20060612042740", "20060612065007", "20060612065022"]
author: "darkangel"
repliers: ["legomaster88", "EnvoyRising"]
authors: ["darkangel", "legomaster88", "EnvoyRising"]
posts_present: 8
pages_present: [1]
pages_total: 1
posts_per_page: 15
complete: true
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_30189", captured: "20060612042740", sha256: "3a47554751ede3fb139977cd32abdb2807f13b28acbb9a6b75b6b69612e0511e", wayback_url: "https://web.archive.org/web/20060612042740/http://www.toolkitzone.com/forums/viewtopic.php?t=30189"}
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_30193_view_next", captured: "20060612065022", sha256: "f90dc8b0c55b128282e7ab75c8721aa6f62c1ce8b09cbe0b95bdaad64a40d619", wayback_url: "https://web.archive.org/web/20060612065022/http://www.toolkitzone.com/forums/viewtopic.php?t=30193&view=next"}
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_30239_view_previous", captured: "20060612065007", sha256: "8725221bd85ea19a0c4192d7975879ab47a555354824355ea938803d247791d8", wayback_url: "https://web.archive.org/web/20060612065007/http://www.toolkitzone.com/forums/viewtopic.php?t=30239&view=previous"}
links: []
---

# need help with npc interaction.

### darkangel · 2006-06-01 23:11 · #B324372

ok, i just got tk3 yesterday and i need help with how to iteract with the mother on my game. i want the conversation to go like this:
"How is you day so far, honey?"
"1-good"
"2-bad"
then i want her to say something in response to my answer. (sorry, im having a hard time mading rpgcode) one more thing. I want it so that if I talk to the mother later on in the game, she will say something different.
Please help this noob!!!
thnx

### legomaster88 · 2006-06-02 12:05 · #B324485

This won't be too long, just for fair warning...
Alright, make a new program. Put this in the new white typing area:

**Code:**

```
If(talkedtomom! == 0)

{

mwin("MOM: Hello, dear. How are you this fine morning?")

wait()

mwin("Press 1 for: I'm good.")

mwin("Press 2 for: Not that good actually.")

a$ = wait()

mwincls()

If(a$ == "1")

{

mwin("YOU: I'm good mom.")

wait()

mwincls

}

ElseIf(a$ == "2")

{

mwin("Not that good, actually.")

wait()

mwincls

}

talkedtomom! == 1

}

ElseIf(talkedtomom! == 1)

{

If(a$ == "1")

{

mwin("MOM: Still feeling pretty good today?")

wait()

mwincls

mwin("YOU: You bet!")

wait()

mwincls

}

If("a$ == "2")

{

mwin("MOM: Feeling any better now?")

wait()

mwincls

mwin("YOU: Not really.")

wait()

mwincls

}

}
```

Save this program, probably as: Talk to Mom.prg
Now, go to the Item Editor that represents the mom. You may have saved it as: mom.itm. idk.... Check the check box of Board-driven. Click the button. Type in the name of the program in the white box next to "program to be activated when item is picked up." OK this miniwindow, and save the item. Since you probably already know how to place items on the board, I'll sign off here. Enjoy...

### darkangel · 2006-06-02 17:24 · #B324523

wait... I tried this program and it errored out on me. it said: invalid conjunction--==--talkedtomom! = 1 +0+0
ok, i tried redoing the whole code by myself with a while loop.
here is how it goes:

**Code:**

```
talkedtomom!=false

while(!talkedtomom!)

{

mwin("How is your day, sweetie?")

wait()

mwin("1-It sucks")

mwin("2-Great")

answer$=wait()

mwincls

}

if(answer$="1")

{

mwin("You: It sucks.")

wait()

mwincls

mwin("Oh, thats to bad. Anyways, can you please")

mwin("go to the next town over for some groceries?)

wait()

mwin("1-say no")

mwin("2-say sure")

answertwo$=wait()

talkedtomom!=true

{

elseif(answertwo$="1")

{

mwin("Thank you so much, honey.)

wait()

mwincls

mwin("You: No problem, Mom.")

wait()

mwincls

{

elseif(answertwo$="2")

mwin("Mom: It was more like an order.")

wait()

mwincls

mwin("You: Fine.")

wait()

mwincls

}

if(answer$="2")

{

mwin("You: Great!")

wait()

mwincls

mwin("Good for you! Anyways, can you please")

mwin("go to the next town over for some groceries?)

wait()

mwin("1-say no")

mwin("2-say sure")

answerthree$=wait()

talkedtomom!=true

{

elseif(answerthree$="1")

{

mwin("Thank you so much, honey.)

wait()

mwincls

mwin("You: No problem, Mom.")

wait()

mwincls

{

elseif(answerthree$="2")

mwin("Mom: It was more like an order.")

wait()

mwincls

mwin("You: Fine.")

wait()

mwincls

}
```

I know its long, but i tried to get her to ask two questions, and have me give multiple answers. i also need it so she will keep saying the same thing after the round of questions is done. here, like this:
how is your day honey?
1-good
2-bad
either way she'll say this:
can you please go to the store and get some groceries?
Then ill answer yes or no
after ALLLLL that, she'll keep saying this no matter how many times i walk up to her:
thank you.
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
lastly, after i beat the game, she'll say shes proud of me.
WHEW!
oh and how do you do cutseens.
Shocked that was alot

### legomaster88 · 2006-06-02 22:12 · #B324604

cutscenes? just use createItem and PutItem and probably pushItem... as a regular code... throw in some mwin's etc and you can call it a cutscene....
PS... how didn't it work....... I'll test it, and see what's wrong... back in a few seconds...
EDIT-
K I checked it out modified it. The problem was that I had put the line:
talkedtomom! = 1
with 2 equal signs (=)! How embarrasingly stupid..........
Well here you go.

**Code:**

```
If(talkedtomom! == 0)

{

   mwin("MOM: Hello, dear. How are you this fine morning?")

   wait()

   mwin("Press 1 for: I'm good.")

   mwin("Press 2 for: Not that good actually.")

   wait(a$)

   mwincls()

   If(a$ == "1")

   {

      mwin("YOU: I'm good mom.")

      wait()

      mwincls

   }

   ElseIf(a$ == "2")

   {

      mwin("Not that good, actually.")

      wait()

      mwincls

   }

   talkedtomom! = 1

}

ElseIf(talkedtomom! == 1)

{

   If(a$ == "1")

   {

      mwin("MOM: Still feeling pretty good today?")

      wait()

      mwincls

      mwin("YOU: You bet!")

      wait()

      mwincls

   }

   If(a$ == "2")

   {

      mwin("MOM: Feeling any better now?")

      wait()

      mwincls

      mwin("YOU: Not really.")

      wait()

      mwincls

   }

}

wait()
```

tested and proven to work.

### EnvoyRising · 2006-06-03 01:05 · #B324659

I'm going to walk through the line of code you wrote step by step and explain WHATs wrong, WHY it's wrong, and HOW you can fix it. What I will NOT be doing (for once, lol) is critiquing the overal structure of the program and how efficient your code is (unless you later ask me to do so. You're just learning, so it's ok to ignore that right now.

**darkangel wrote:**

> talkedtomom!=false
> while(!talkedtomom!)
> {
> mwin("How is your day, sweetie?")
> wait()
> mwin("1-It sucks")
> mwin("2-Great")
> answer$=wait() //Error #1
> mwincls
> } // Error #2
> if(answer$="1")
> {
> mwin("You: It sucks.")
> wait()
> mwincls
> mwin("Oh, thats to bad. Anyways, can you please")
> mwin("go to the next town over for some groceries?)
> wait()
> mwin("1-say no")
> mwin("2-say sure")
> answertwo$=wait()
> talkedtomom!=true
> { //Error #3
> elseif(answertwo$="1") // Error #4
> {
> mwin("Thank you so much, honey.)
> wait()
> mwincls
> mwin("You: No problem, Mom.")
> wait()
> mwincls
> { //Error #5
> elseif(answertwo$="2")
> mwin("Mom: It was more like an order.")
> wait()
> mwincls
> mwin("You: Fine.")
> wait()
> mwincls
> }
> if(answer$="2")
> {
> mwin("You: Great!")
> wait()
> mwincls
> mwin("Good for you! Anyways, can you please")
> mwin("go to the next town over for some groceries?)
> wait()
> mwin("1-say no")
> mwin("2-say sure")
> answerthree$=wait()
> talkedtomom!=true
> { //Error #6
> elseif(answerthree$="1") //error #7
> {
> mwin("Thank you so much, honey.)
> wait()
> mwincls
> mwin("You: No problem, Mom.")
> wait()
> mwincls
> { //Error #8
> elseif(answerthree$="2")
> mwin("Mom: It was more like an order.")
> wait()
> mwincls
> mwin("You: Fine.")
> wait()
> mwincls
> }
>

Error Explainaitions:
1-
What: answer$ = wait() is wrong
WHy: It's the way RPGCode works as far as I know. If you do it this way, you HAVE to use integers
How: just change the line to wait(answer$) and you'll be ok.
2-
What: the } is in the wrong spot
Why: When you make loops (FOR, WHILE, and IF) you include them in { and }. Using this code as example, You say "Hey, if I haven't talked to mom, make her say this. However, because the only code inbetween the { and } is this:

**Code:**

```
talkedtomom!=false

   while(!talkedtomom!)

   {

   mwin("How is your day, sweetie?")

   wait()

   mwin("1-It sucks")

   mwin("2-Great")

   answer$=wait()

   mwincls

   }
```

All thats going to happen is the computer is going to say "dude, you never told me when you talked to mom (the talkedtomom! = true was set outside of the { and }), I'm gonna keep asking the same thing forever.
How: Move it to the end of your code
3, 5, 6, and 8-
What: The { should instead be }
Why: As I mentioned above, loops should be contained within { and }. An easy way to think of it is like a hamburger. Tilt your head to the left, and imagine that { is the top bun, and } is the bottom bun. Which would you rather eat:
{cheese tomatoe lettuce meat ketchup, mustard, mayo{
or
{cheese tomatoe lettuce meat ketchup, mustard, mayo}
Sure, you could eat the first, but it'd be awkard. Computers are picky eaters, and will only eat what looks right, so by having these the wrong way, it's saying "dude, there's no way I'm going to eat that until you put a bottom bun on it.
How: Just change the {'s (the ones with error by them ONLY) to }'s
4 and 7-
What:You code basically says:

**Code:**

```

DO this stuff as long as I have never talked to my mom before:

{

   ask question 1

   only do this stuff if they answered 1 to that first question

   {

      say this stuff

      ask question 2

   }

   only do this stuff if the answer to question 1 wasn't 1 and the answer to question 2 is 1

   {

        say this stuff

   }

   only do this stuff if the answer to question 1 wasn't 1, the answer to quesiton 2 wasn't 1, an the answer to question 2 is 2

   {

       say this stuff

   }

   only do this stuff if the answer to question 1 is 2

   {

      say this stuff

      ask question 3

    }

    only do this stuff if the answer to quesiton 1 wasn't 2 and the answer to number three is 2

    {

        say this stuff

    }

    only do this stuff if the answer to question 1 wasn't 2 and the answer to question number 3 wasn't 1 and the answer to number three is 2

    {

         say this stuff

     }
```

confused? So is the computer.
Why: it's the elseifs, they're in all the wrong spots. iF you rearrange them and take some things OUT of them, not only will your code work, you can delete some lines too!
How:Kinda what your code should look like:

**Code:**

```
if(!talkedtomom!)

         {

               ask mom first question

               if (answer == 1)

               {

                   say this

                }

                elseif (answer == 2)

                {

                    say this

                }

                ask mom second question

                if (answer == 1)

                {

                    say this

                }

                elseif (answer == 2)

                {

                    say this

                }

       }

       elseif(talkedtomom!)

       {

             stuff to say after you've talked to mom

       }
```

You'll also notice that I changed the while loop into an if statement and added an ifthen for stuff to say if you've already spoken to your mom
quick notes over what forgot to check for:
scan your code and make sure you're enclosing all your dialogs in ""s. Also, make sure you have all your { and }s (notice how I keep stressing that.
-----------------------------------------------------------------------------------
I hope this helps you understand a bit. I know it was a lot to chew on, but I tried to make it as simple as possible for anyone (not just you) to understand, so they might be able to learn from this. Again, if you want tips on how to not only make this code work, but make it more efficient and save your precious fingers some work, reply and I'll get right on it
--EnvoyRising

### darkangel · 2006-06-03 05:05 · #B324697

ok, i got it to work... somewhat. heres the code:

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

}

elseif (answer$ == "2")

{

mwin("YOU: Not so good...")

wait()

mwincls()

mwin("MOM: Oh, thats to bad.")

wait()

mwincls()

}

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

}

elseif (answertwo$ == "2")

{

mwin("YOU: No way!")

wait()

mwincls()

mwin("MOM: You do what I asked!")

wait()

mwincls()

}

}

if(!talkedtomom!)

{

mwin("MOM: Have you got the groceries?")

wait()

mwincls()

mwin("YOU: No.")

wait()

mwincls()

mwin("MOM: Then go get them!")

wait()

mwincls()

}
```

the only problem is that once one question is done, it automatically goes to the next, then the next, and so on.
i want it so she asks the first question, i reply, she replies to my reply, then, when i press enter, the mesage window closes until i walk up to her again. then when i do walk up to her again, she asks the next one.
after all the questions are asked, she just asks me if I have the groceries and i reply no (no matter how many times i walk up to her, she asks if i have the groceries again).
thnx! Smile

### EnvoyRising · 2006-06-03 14:35 · #B324735

**darkangel wrote:**

> ok, i got it to work... somewhat. heres the code:
> the only problem is that once one question is done, it automatically goes to the next, then the next, and so on.
> i want it so she asks the first question, i reply, she replies to my reply, then, when i press enter, the mesage window closes until i walk up to her again. then when i do walk up to her again, she asks the next one.
> after all the questions are asked, she just asks me if I have the groceries and i reply no (no matter how many times i walk up to her, she asks if i have the groceries again).
> thnx! Smile
>

OH! That's my bad dude. SO let me get this straight: User walks up to mom the first time and she asks the first question. User leaves and comes back and she asks, the second question...THEN if the user leaves and comes back, she'll ALWAYS ask about groceries unless the user got them?
Change these things...

**Quote:**

> if (!talkedtomom!)
> {
> mwin("MOM: Hello honey, how is your day?")
> wait()
> mwin("1-good")
> mwin("2-not so good")
> wait(answer$)
> mwincls()
> if (answer$ == "1")
> {
> mwin("YOU: I'm doin' great mom!")
> wait()
> mwincls
> mwin("MOM: Good for you!")
> wait()
> mwincls
> }
> elseif (answer$ == "2")
> {
> mwin("YOU: Not so good...")
> wait()
> mwincls()
> mwin("MOM: Oh, thats to bad.")
> wait()
> mwincls()//change #1
> }
> //change#2
> //change #3
> mwin("MOM: Honey, can you get some groceries")
> mwin("for me at the store in the town to the east?")
> wait()
> mwin("1-sure")
> mwin("2-no"
> wait(answertwo$)
> mwincls()
> if (answertwo$ == "1")
> {
> mwin("YOU: Sure thing, mom!")
> wait()
> mwincls()
> mwin("MOM: Thanks, honey.")
> wait()
> mwincls
> }
> elseif (answertwo$ == "2")
> {
> mwin("YOU: No way!")
> wait()
> mwincls()
> mwin("MOM: You do what I asked!")
> wait()
> mwincls()//change #4
> }
> }
> //change #5
> if(!talkedtomom!) //change #6
> {
> mwin("MOM: Have you got the groceries?")
> wait()
> mwincls()
> mwin("YOU: No.")
> wait()
> mwincls()
> mwin("MOM: Then go get them!")
> wait()
> mwincls()
> }
>

Before you get to the changes, in your main program you need to make a variable called talkedtomom!
change #1 - nothing wrong with this line, just need to add a line after it saying "talkedtomom! +=1. This line means "add 1 to the number of times I've talked to mom"
change #2 - just add a }. you forgot to close your first if statement
change #3 - just add the line "stop()". This makes the player have to talk to mom again. After that, put "elseif(talkedtomom! == 1) {". That makes sure that mom only asks this question after player walks away and comes back.
change #4 - again, just add the line "talkedtomom! +=1".
change #5 - again, just add the line "stop()"
change #6 - change this line to "else {". This means (as i'm sure you figured out by now) well geez, if ive already talked to mom twice, keep saying this.
As for the message to say if you bring her groceries, we'll get to that after we fix this, k?
note:
saying TRUE is equivilant to saying 1. Saying False is equivilant to saying 0. So, in other words, "if (!talkedtomom!) and "if (talkedtomom! == false), and (if talkedtomom! == 0) all mean the same thing. That's why we didn't change those lines of your code.

### darkangel · 2006-06-03 19:03 · #B324767

FINALLY!
I got it to work perfectly! I had to use end() instead of stop() and i had to kill some variables, cause they were slowin the game down. oh, and i changed the else at the end to if.
heres the code:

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

talkedtomom! += 1

kill(!talkedtomom!)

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

kill(!talkedtomom!)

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

talkedtomom! += 1

kill(talkedtomom! == 1)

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

talkedtomom! += 1

kill(talkedtomom! == 1)

end()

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

wait()

mwincls()

}

```

THANK YOU LEGOMASTER!
THANK YOU ENVOYRISING!
you guys helped ALOT! Very Happy Very Happy Very Happy Very Happy Very Happy Very Happy Very Happy Very Happy
thnx
