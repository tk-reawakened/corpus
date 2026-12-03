---
kind: forum-thread
id: "toolkitzone-forums/21516"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "Programming"
skin: "phpbb2"
thread_id: "21516"
title: "Help with graphics in c++"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=21516"
written: "2005-07-19T02:42:00"
last_post: "2005-10-20T08:53:00"
date_confidence: "exact"
captured: ["20051212022127", "20060111094732", "20060111150441", "20060111152805"]
author: "ob211"
repliers: ["Notsosuperhero", "Katana", "Chad Smith", "dbough", "Marc", "Oyerth", "Ersuis", "Zap!", "Dominea", "Colin", "Levi"]
authors: ["ob211", "Notsosuperhero", "Katana", "Chad Smith", "dbough", "Marc", "Oyerth", "Ersuis", "Zap!", "Dominea", "Colin", "Levi"]
posts_present: 24
pages_present: [1, 2]
pages_total: 2
posts_per_page: 15
complete: true
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__p_265058_amp_3Bsid_b4534c849086ea60f22aa5790d1e69a7", captured: "20051212022127", sha256: "1f3d00e36d2e5d7f2e14f37afad3aa65f9d2a044a3e7c9e0ebc234bdaf260108", wayback_url: "https://web.archive.org/web/20051212022127/http://toolkitzone.com/forums/viewtopic.php?p=265058&amp%3Bsid=b4534c849086ea60f22aa5790d1e69a7"}
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_21516_amp_3Bsid_66f7a85c64583cbb779004febec1e1c5", captured: "20060111094732", sha256: "c01298aa2d5de2ae39a7efda794fb73e5582132b50a7a568b02a287bb93d44dc", wayback_url: "https://web.archive.org/web/20060111094732/http://www.toolkitzone.com/forums/viewtopic.php?t=21516&amp%3Bsid=66f7a85c64583cbb779004febec1e1c5"}
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_21516_amp_3Bstart_0_amp_3Bsid_66f7a85c64583cbb779004febec1e1c5", captured: "20060111150441", sha256: "29e1ffa690f5e767b2622f31852e1382e1110ea07f8676a069a7664937ce4df3", wayback_url: "https://web.archive.org/web/20060111150441/http://www.toolkitzone.com/forums/viewtopic.php?t=21516&amp%3Bstart=0&amp%3Bsid=66f7a85c64583cbb779004febec1e1c5"}
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_21516_amp_3Bstart_15_amp_3Bsid_66f7a85c64583cbb779004febec1e1c5", captured: "20060111152805", sha256: "87875147fe3306842cc85096c688c43e33bb0a1c1dd9642565fa3c91b75ed42b", wayback_url: "https://web.archive.org/web/20060111152805/http://www.toolkitzone.com/forums/viewtopic.php?t=21516&amp%3Bstart=15&amp%3Bsid=66f7a85c64583cbb779004febec1e1c5"}
links:
  - {url: "http://www.gamedev.net/", status: "external", local: null}
---

# Help with graphics in c++

### ob211 · 2005-07-19 02:42 · #B234552

Can someone point me to a tutorial or something?
Everything I found about c++ is about whiting text based programms, and I dont know anything about graphics.

### Notsosuperhero · 2005-07-19 02:44 · #B234553

Well that depends, what do you want to use, OpenGL, DirectX, etc...?
You can find alot of stuff here
<http://www.gamedev.net/>

### ob211 · 2005-07-20 17:51 · #B235239

Thanx, im trying to learn DirectX (I would do OpenGL but my graphics card hates it.)

### Katana · 2005-07-27 23:28 · #B238896

I am just learning C++ and all I've read about so far are how to make "Hello world" flash on the screen for .5 milliseconds in and MSDOS window.
I have found a better and easier way to make 3D objects than to have to search the internet over for a site that is in japanese and the yahoo translator ad ends up covering your entire screen... the program is called milkshape. It is very, very easy to use. When you download it off the internet, you even get the full version insead of a lame demo that only does half the capability of the program

### Chad Smith · 2005-10-13 01:20 · #B264306

You see, I would try out SDL. SDL is a SIMPLE(hence it's name![Sime DirectMedia])API. I learned SDL in 2 Days. I know people who learned the whole thing in a day. It is simple. Sure, it is only 2D, but you can do 3D by doing SDL and OpenGL together!(Another great thing about SDL). Google some stuff on it.
Also...Milkshape is a MODELING program. He might want to be a programmer. Not a Moddler. I HATE modeling!
Also...the reason why your Hello World Program isn't showing up, because you need.....cin.get(); before your return 0;.
PS:I'M SORRY TO BUMP SUCH AN OLD POST! ATLEAST I HAD A REASON! LOL.

### dbough · 2005-10-13 02:29 · #B264335

**Katana wrote:**

> I am just learning C++ and all I've read about so far are how to make "Hello world" flash on the screen for .5 milliseconds in and MSDOS window.
>

**Code:**

```

#include <iostream>

#include <stdlib.h>

using namespace std

int main()

{

  cout <<"Hello World!\n";

  system ("pause"); // Pauses until a key is pressed

  return 0;

}
```

Had that issue myself when I began to learn C++. Funny how very few tutorials tell you about the system("pause") function. Those bastards!!
Never got far in C++ - I started to get confused when pointers were introduced. Only so much you can get out of Sam’s Teach Yourself books sometimes I guess Sad. I'd love to learn it thoroughly someday!

### Marc · 2005-10-13 02:49 · #B264344

Allegro is very powerful. Not good with music or other media, but it gets it's job done, and its relitivly new.

### Oyerth · 2005-10-13 03:08 · #B264347

Allegro is crap. Complete crap. I'd suggest DirectX for those who don't mind Windows only development. ;p

### Ersuis · 2005-10-13 03:13 · #B264348

Very few probably teach you because all you need to do on Windows to make it stay is check the box in the properties for the binary to keep the window open after the program has exited. ;)
Real systems, when you run a console program, don't automatically close the window. ;)

### Zap! · 2005-10-13 04:44 · #B264358

**Ersuis wrote:**

> Very few probably teach you because all you need to do on Windows to make it stay is check the box in the properties for the binary to keep the window open after the program has exited. Wink
> Real systems, when you run a console program, don't automatically close the window. Wink
>

A hint of windows hating going on? Razz

### Notsosuperhero · 2005-10-13 20:12 · #B264434

DirectX can be very intimidating at first(I guess OpenGL can too though), but once you start to get an understanding of the way DirectX works then it becomes really cool. Sometimes you have to put a little elbow grease on it to make it work with Windows because the guys that made DirectX had little support from the guys who developed the OS, man Microsoft is weird. But I like DirectX better than OpenGL, don't know why, I just do. My recommendation would be start with 2D, or else you'll go crazy with all the 3D math and functions.

### Marc · 2005-10-13 20:16 · #B264435

**Oyerth wrote:**

> Allegro is crap. Complete crap. I'd suggest DirectX for those who don't mind Windows only development. ;p
>

Yeah, but allegro is fairly new, and is crossplatform.
I would love to use DirectX myself. Its powerful, and demands respect.

### Ersuis · 2005-10-13 20:59 · #B264440

Allegro isn't fairly new; I looked into it when I first started learning C++ in 2001, and it was old news then. The WayBack Machine only has an archive up to 1999, but it's still at version three on the archived page.
DirectX is the best way to go if you only care about Windows development.

### Ersuis · 2005-10-13 21:00 · #B264441

Allegro isn't fairly new; I looked into it when I first started learning C++ in 2001, and it was old news then. The WayBack Machine only has an archive up to 1999, but it's still at version three on the archived page.
DirectX is the best way to go if you only care about Windows development.

### Notsosuperhero · 2005-10-13 22:13 · #B264452

**Quote:**

> I would love to use DirectX myself. Its powerful, and demands respect.
>

It does demand respect, everyone seems to think that just cause its a Microsoft product its shit, IMO It looks alot cleaner than OpenGL which I like.
Right now I'm learning how to develop a 3D Game Engine, its so intense awsome though. The book I'm leaning from is 3D Game Engine Programming by Stefen Zurbst and Oliver Duvelle. Great book, it takes you through Rendering graphics, network play, audio, and input.

### Dominea · 2005-10-17 02:20 · #B264936

**Quote:**

> It does demand respect, everyone seems to think that just cause its a Microsoft product its shit, IMO It looks alot cleaner than OpenGL which I like.
>

I personally like OpenGL better but its all good. Personally I think Direct DirectX could have been done without all the needed macro sizeof and LP_SOMETYPE shit but ya. SDL is a good start too bro.(plus you can tie it in with OGL.

### Colin · 2005-10-17 02:24 · #B264940

**Code:**

```
typedef struct tagSomething

{

   /* ... */

} SOMETHING, *LPSOMETHING;
```

People have been making structs this way for forty years. It might be a good time to notice the pattern.

### Marc · 2005-10-17 19:23 · #B265049

Indeed, Colin.
I prefer DirectX to openGL because, some of the computers that I've seen don't support/fully support openGL. But then again, I haven't fiddled with them.

### Dominea · 2005-10-17 20:14 · #B265053

**Colin wrote:**

>
> **Code:**
>
> ```
> typedef struct tagSomething
>
>
> {
>
>
>    /* ... */
>
>
> } SOMETHING, *LPSOMETHING;
> ```
>
> People have been making structs this way for forty years. It might be a good time to notice the pattern.
>

SOmetimes staying traditional isnt the best thing to do bro. C++ is the new language of choice for games not C.

### Colin · 2005-10-17 20:22 · #B265058

It isn't done that way because all programmers are afraid of new things. It is done that way because that is the best way to do it. I find pointer typedefs incredibly useful. You just showed that you knew nothing by talking about 'LP_SOMETYPE shit', so I hoped to help by illustrating the pattern.

### Dominea · 2005-10-19 02:55 · #B265468

oh yes I didnt know anything because I used an example. Sure Colin lets all bow down to the Programming Know it all that obviously doesnt understand that OOP is better than C. God I missed the arguments:)

### Ersuis · 2005-10-19 04:38 · #B265478

OOP is a paradigm.
C is a language.
They're not comparable at all.
At my uni, you can take courses on C++ and C fairly early in the computer science program, if you don't already know them. Do they teach you those where you are, or is it just code that you're supposed to copy from some other game's source?

### Levi · 2005-10-19 04:53 · #B265480

I wouldn't call him a programming know it all. He does however know quite a lot and is very proficient in what he does. So he stated an opinion, no need to get riled up about it.
I do however have question. Why are pointer typedefs so much better in certain cases over OOP? I mean you stated before that in C++ a struct is just another form of class or something along those lines. I can't recall exactly what was said.
But rather than this back and forth that seems to go on. Could you explain for those of us less knowledgeable as to why you deem them to be better, or as to why they just are better in this case/scenario.
I've found typedefs to be somewhat annoying while learning API because I keep mistaking a single data parameter in the function calls with the different types and structures one needs to use. So I went to VB where I wasn't forced to know any of that. (Yes I am lazy.)
So I'm just curious as to why it was done this way.

### Dominea · 2005-10-20 08:53 · #B265695

In C++ structs are just classes that are defaulted to public. All that Typedefing a struct in C is so you can create two keywords in one. Notice the SOMETHING and LPSOMETHING. One denotes the struct itself and one denotes a pointer to it. Thats pretty much all that does. I dont know if I have explained it that well but meh.
