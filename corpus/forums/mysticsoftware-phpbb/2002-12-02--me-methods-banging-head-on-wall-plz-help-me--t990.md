---
kind: forum-thread
id: "mysticsoftware-phpbb/990"
site: "mysticsoftware.net"
board: "forums.mysticsoftware.net (phpBB3)"
forum: null
skin: "phpbb"
thread_id: "990"
title: "Me+Methods= Banging head on wall PLZ HELP ME!!!!!!!!!!!!!!!!"
original_url: "http://forums.mysticsoftware.net/viewtopic.php?t=990"
written: "2002-12-02T17:23:00"
last_post: "2002-12-17T16:15:00"
date_confidence: "exact"
captured: ["20030130123346"]
author: "Krafter"
repliers: ["kronical", "forsakenMarz", "BP", "Tosoto", "GameCharmer", "The Eternal EoN"]
authors: ["Krafter", "kronical", "forsakenMarz", "BP", "Tosoto", "GameCharmer", "The Eternal EoN"]
posts_present: 12
pages_present: []
pages_total: null
posts_per_page: null
complete: null
encoding: "utf-8"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/mysticsoftware.net/forums.mysticsoftware.net/viewtopic.php__t_990_amp_", captured: "20030130123346", sha256: "1b7b40dd9a79c1e2847a9a906a7875dc589ccef53bbc1f2b448a9d2f852833c0", wayback_url: "https://web.archive.org/web/20030130123346/http://forums.mysticsoftware.net:80/viewtopic.php?t=990&amp"}
links: []
---

# Me+Methods= Banging head on wall PLZ HELP ME!!!!!!!!!!!!!!!!

### Krafter · 2002-12-02 17:23 · #P9257

THIS IS REALLY EMBARRASING BUT...
i am a kinda expierienced rpgcode programmer...
but there is one thing that is F****** annoying
methods all i know is you do icon_evil.gif
#method.... and the rest is a complete blur
if a moderator guy is looking i will probay regret the swearword later when i alredy post this icon_redface.gif
PLZ HELP ME COZ I WILL KILL YOU ALL IF YOU DON'T! icon_twisted.gif

### kronical · 2002-12-03 11:54 · #P9268

erm

> code:
>
> ---
> #method methodname(paremeters)
> {
> commands inside the method
> }
>
> ---
>
to call a method just put this

> code:
>
> ---
> methodname(paremeters)
>
> ---
>

### forsakenMarz · 2002-12-03 23:09 · #P9281

Kronical lies! Don't listen to him!
It's more like this
********** Example of Methods **************
#method kronicalmustdie(times!)
{
#time!=0
#kronicdiarhea!=0
#While(kronicdiarhea!==0)
{
#MWin("Kronical must Die")
#Wait(a$)
#time!=time!+1
#If (time!==times!)
{
kronicdiarhea!=1
}
}
}
*Then to call it, put something like this:
#kronicalmustdie(1000000000)
************* End of Program **************
There ya go...

### BP · 2002-12-04 03:49 · #P9288

> quote:
>
> ---
> *Originally posted by forsakenMarz*
> Kronical lies! Don't listen to him!
> It's more like this
> ********** Example of Methods **************
> #method kronicalmustdie(times!)
> {
> #time!=0
> #kronicdiarhea!=0
> #While(kronicdiarhea!==0)
> {
> #MWin("Kronical must Die")
> #Wait(a$)
> #time!=time!+1
> #If (time!==times!)
> {
> kronicdiarhea!=1
> }
> }
> }
> *Then to call it, put something like this:
> #kronicalmustdie(1000000000)
> ************* End of Program **************
> There ya go...
>
> ---
>
Hell, it's more like this:
#method kronicalmustdie(times!)
{
#time!=0
#kronicdiarhea!=0
#While(kronicdiarhea!==0)
{
#MWin("Kronical must Die")
#Wait(a$)
#time!=time!+1
#If (time!==times!)
{
kronicdiarhea!=1
}
}
}
*Then to call it, put something like this:
#method kronicalmustdie(times!)
{
#time!=0
#kronicdiarhea!=0
#While(kronicdiarhea!==0)
{
#MWin("Kronical must Die")
#Wait(a$)
#time!=time!+1
#If (time!==times!)
{
kronicdiarhea!=1
}
}
}
*Then to call it, put something like this:
#kronicalmustdie(1000000000)
************* End of Program **************
There ya go...[/quote]
Hell, it's more like this:
#method bpRules(times!)
{
#for(for!=1;for!<=times!;for!=for!+1)
{
#MWin("BP da Coder rules!!!")
#Wait(a$)
}
}
Do you see? It's actually alot better to use #For i such an example.. but while works too..
Definition of method:
Method are custom-made commands, that consists by other RPGcode Commands.
You can pass spesific vaules to a method, by selecting arguments...
These are what is inside the "( )"'s.
Define a method by:
#Method MethodName(argument1!,argument2$)
{
*
*commands here
*
#ReturnMethod(argument1!)
}
A method doesnt have to have arguments.
#ReturnMethod is best if you wish to acually return a value, for instance a calculation...
example: #Add(num1!,num2!,return!)
#Method Add(num1!,num2!,return!)
{
#return!=num1!+num2!
#ReturnMethod(return!)
}
#Add(4,6,test_add!) *this will put 10 into the variable test_add!
You should also #Kill all variables used in a method, and you should also prefix the names of the variables... this means that you add soimething to the name, for instance #add_num1! and add_num2!.
Have fun,
-BP

### Krafter · 2002-12-05 14:22 · #P9341

AAAAAAAAGGGGGHHHHHHH!!!!!!!!
CAN'T ANYONE GIVE A DAMN STRAIGHTFORWARD ANSWER!!!!
I'M DOOMED TO MAKING CRAP GAMES WITH NO METHODS!!!!
I HATE IT WHGEN THIS HAPPENS!
um....
if there is anyone with a straightforward ansdwer send it to
(redacted: email)

### forsakenMarz · 2002-12-05 15:50 · #P9349

Straight forward... okay, I'll try to not insult Kronical for one post and give you a definition:
Simply make a method by putting #Method, then a method name. Then in those little curly braces '{' and '}', put the mini-program you want to run e.g. an Inn program.

### kronical · 2002-12-05 20:06 · #P9353

krafter please change ur avator... it scares me icon_sad.gif

### Krafter · 2002-12-06 12:18 · #P9373

But i like my RedXIII avatar icon_cool.gif

### Tosoto · 2002-12-07 02:48 · #P9391

RedXlll is cool

### GameCharmer · 2002-12-12 10:01 · #P9665

Could someone jsut answer the question? I'd also like to know.

### Krafter · 2002-12-17 14:29 · #P9852

> quote:
>
> ---
> *Originally posted by forsakenMarz*
> Straight forward... okay, I'll try to not insult Kronical for one post and give you a definition:
> Simply make a method by putting #Method, then a method name. Then in those little curly braces '{' and '}', put the mini-program you want to run e.g. an Inn program.
>
> ---
>
this is the answer SIMPLE IF U ACTUALLY READ THE POSTS!

### The Eternal EoN · 2002-12-17 16:15 · #P9856

#method poopiepoo(parameters)
{
commands
}
To call a method from the same prog its stored in:
#poopiepoo()
To call the method from another program:
#include("crappyrappy.prg")
#poopiepoo()
or
#crappyrappy.poopiepoo()
