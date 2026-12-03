---
kind: doc
id: "toolkitzone.com/61"
site: "toolkitzone.com"
title: "History of C++"
original_url: "http://toolkitzone.com/library.php?mode=read&doc=61"
written: "2005-08-01T11:27:00"
date_confidence: "exact"
updated: null
captured: ["20051217153346", "20060312111540"]
author: "Lord Partikle"
repliers: ["Ashims", "Juggernaut"]
authors: ["Lord Partikle", "Ashims", "Juggernaut"]
comments_present: 6
f_author: "Lord Partikle"
f_date: "August 1, 2005, 11:27 am"
f_description: "Lord Partikle discusses the history of the language and introduces the C++ hello world program."
f_section: "Programming"
f_title: "C++ Basics"
converter_version: "2"
source_captures:
  - {path: "wayback/toolkitzone.com/library.php__mode_read_doc_61", captured: "20051217153346", sha256: "f83219ec83986089e1c8cde5912fe1dc0f490d3a7d7442bcaac831354fd900d9", wayback_url: "https://web.archive.org/web/20051217153346/http://toolkitzone.com:80/library.php?mode=read&doc=61&PHPSESSID=22af9c29bceeb94dce4bcfc8b732692e"}
  - {path: "wayback/toolkitzone.com/library.php__mode_read_view_cadd_doc_61", captured: "20060312111540", sha256: "162b751bd3168da7c4e826172afa2f026f431ca4d275038fd0ef47ba69c9e945", wayback_url: "https://web.archive.org/web/20060312111540/http://toolkitzone.com:80/library.php?mode=read&view=cadd&doc=61&PHPSESSID=bdcceeefceef8ff863ad82d0d089ece4"}
---

# History of C++

C++ Basics A1
This is a new series of articles to help you move on from RPG Code to the (almost) limitless powers of C++, and is written in two parts: The history of C++ and Beginning C++.
***History of C++***
Before we begin, it may be important to know some history of C++. C was considered by most as the start of modern programming, and C++ is simply and expanded and more complex version of C. C was invented and first used by a person named Dennis Ritchie on a DEC PDP-11 using Unix. C was part of a developmental process that began with BCPL, an early language. From BCPL sprang B, and developed of B was C. Before C, languages were used mainly for academica purpose and trade corporations. C was different, it was made and developed by real working programmers (like might already be). C's features were tested and developed and rethought of by the people who actually used the language! Because of the fact that C put programmers themselves in control, it quickly became widespread. It became the favorite of many 70' and 80's programmers. C was made with the structured programming philosophy, which began in the 1960's as the need for developing moderately large and complex programs became imminent. You might be wondering now why the hell would you need something different if you already had such a good and widespread language like C? The easiest answer for that would be complexity. By the 1970's, programs were getting to complex and large for even structured programming to handle, and the need for something different arose. As a response to this growing concern, the newest way to program unleashed itself onto the world: OOP (object oriented programming). Using this, the programmer was able to develop even more and more complex programs without everything turning into spaghetti code. Seeing this need, a man named Bjarne Stroutstrup invented a programming language called C with Classes, four years of development later it became known as C++ (I think they got the idea of that from the increment operator :-/). Ever since C++ was originally created there was three major revisions, the latest one being the standardization of C++, the ISO (International Standards Organization) and ANSI (American National Standards Institute) grouped together for a few years and worked out what C++ standards should be. One major note of what happened during the standardization is a contribution by someone named Alexander Stepanov. He introduced C++ to the STL, or standard template library.
Another thing you might want to know before we get to coding is how C++ relates to two other modern programming languages: C# by Microsoft and Java by Sun Microsystems. Both of those languages is simply a modified C++ with features added, removed, and changed to suit others' needs. One main differential factor is speed and portability. Java and C# both have intermediate translators, Java's is known as Java Virtual Machine (JVM), and C#'s is Microsoft Intermediate Language (MSIL), to make each language completely portable to other operating systems. Let me explain how this works... If you compile C++ code with a compiler, you get a result machine code that can be executed by your computers CPU, which you might notice means that it is OS and CPU dependent, Java and C# however, first compile your code into their intermediate language, (commonly known as bytecode), then the byte code is translated by the JVM or MSIL to suit your OS and CPU. You might recognize at this point that would generate some kind of overhead- well that’s true, portability comes at a cost. C++ on the other hand, is extremely fast and efficient because it is specific. If you are just reading this to pick a modern language to learn, keep this in mind: it is not which language is better, simply which language will perform your task better then the others. If you want fast high end applications, choose C++. If you want to sacrifice a bit of speed and power for portability, pick Java or C#. Get on with the coding shall we?
In order to effectively learn a language, its best to practice as you learn. It is your choice what kind of compiler you get, but I would recommend Bloodshed Software's Dev-C++. Most of the code in this series is dedicated to it. For all projects use Dev-C++ "Empty Project" type. I'll get into windows and DLL etc much later in this series. Most of this code will also compile under Microsoft's Visual C++.
***Beginning C++***
I will start with a simple "Hello World" program and explain the parts after. Please replace the asterisks(*) with lesser then and greater then symbols, as this document editor thinks they are HTML tags.
//This program will display "Hello World"
/* Written by Lord Partikle */
#include *iostream*
#include *stdlib.h*
using namespace std;
int main(int argc, char *argv[])
cout << "Hello World\n";
system("PAUSE");
return 0;
![](/library/images/docs/636.PNG)
Once you compile this program with Dev-C++, it simply types Hello World in a command prompt window, and "Press and key to continue....". The first two lines of this example are the two types of comments. For shorter, single line comments people usually use //, for anything longer then a line, I use
/* comment line one
comment line two */
**// and /* */** Comments are simply for the programmers' ease of use and readability, the compiler ignores them.
**Pre-processor**The next two lines use the 'include' preprocessor. I will explain them in more detail on later parts of the series, until then, just stick with those whenever you write a program (in this case, the second preprocessor line isn't needed).
**Namespace** Under the preprocessors is the namespace, I will explain namespaces in greater detail when you have a better understanding of C++ for now, suffice it to say is that the namespace you are using now contains the STL (standard template library).
**Main Function** Below the namespace declaration is the main function (or method if you're a Java junkie). Every C++ program has a main function, and only one main function. You have more then that, and it gives you an error message >.<. Each C++ method (and RPG Code) has brackets; these brackets can transfer information and variables, known as function arguments. The arguments currently residing in the main function right now are a bit more advanced, so I will explain them in greater detail later on. Again, trust me ^_^. To maintain good programming practice, after each function (i.e. main) put a curly brace and another when it ends, all the information inside a curly brace is known as a block of code. Use these with all your functions.
**Console Output (cout)** The next line has a cout (console output) identifier, followed by a << (output operator) and a string of characters to display between “and ".
**Performance Tip**One common practice with programmers who are writing smaller programs simple say: std::cout << "blah blah blah", instead of declaring that your using the whole namespace, again, more on this later.
**Command Prompt Specific** The remaining two lines of code are simply for the command prompt, the system pause is only so that the user has time to actually read the program, for a better understanding, remove system ("PAUSE") and see the result. The return 0 simply ends the program, and it will be explained in more clarity on the next article, as it contains variables, operators and program control statements (this one being boolean). Then the program ends with a closing curly brace from the main function. As a last note, all statements (lines of code, with the exeption of functions) end with a ; (semi-colon). ~Lord Partikle
PS: I'm waiting for Colin to berate me on inaccuracy.
Next Article: Variables, Operators, and Control Statements A2
Lord Partikle discusses the history of the language and introduces the C++ hello world program.

### Ashims · 2005-08-02 00:52 · #c1

I'd just like to point out that C# is a C breed language... Unlike java which sacrifices a lot for its portability C# can achieve speeds resembling C++ in many situations. It is also a marginally simpler and slightly more powerful language out of the box, though its nowhere near as well aged as C++.
I just dont want people reading this to get the wrong idea about C#.
Other than that, great little doc. :)
- Ash.

### Lord Partikle · 2005-08-02 01:44 · #c2

C++ is simply... better. Long story short, I know and program in c sharp, C++ is better for now. When MS releases a new mainstream OS that replaces XP on the market, then C# may have a chance, but not now.
PS: Thx for comment, and C# handles destructors like crap.

### Ashims · 2005-08-02 02:04 · #c3

Fair comment about destructors.
And fair enough that you've got your preferences. I dont really think there is THAT much of a big deal in the difference. (of course, I'm personally not exactly sure of the size of the microsoft .net download-- if you're taking the download angle-- mono isn't very big). Java of course is a much smaller download, but doesn't run as fast. I figure thats probably a way you can rank it fairly. Java is the most portable. It runs hell slow, but you can get it on any machine extremely fast. C# is portable enough, but it runs significantly faster than Java-- Its got a bigger download tho... best to burn off the Runtimes so you dont have to reinstall them. C++ Then is the least portable, being, essentially not portable in the sense we mean here, at all. But its the fastest language out there. It also has more support, libraries, tutorials, and professional examples than either of the other languages.
C++ has a hell of a lot to offer, I just think that you cant let people get the idea that C# should be sold short at this early stage. As even you admit, once Longhorn (Vista... O_o') is released, or rather, .NET becomes standard (which will happen if microsoft wants it to... which it does...), all windows machines will be able to run C# code as transparently as C++. The plus side of course that you'll also be having transparent running of .NET softwares in *nix environments too thanks to mono. (Because soon enough mono will be a standard pick for distros... I mean... if all goes well).
C# currently falls short to C++, sure, but you cant be narrow minded and ignore it. It is teeming with potential... hence the fact I dont want people getting the wrong idea about it ^_^'.
Cheers.
Ash.

### Lord Partikle · 2005-08-02 02:19 · #c4

I'm not.. biasd... Anyways, fair point, but I'll sell C# short until Microsoft comes out with their new mainstream OS. Every Microsoft OS will have CLR and .NET from The next OS on, but for now, C++ is a better choice- ESPECIALLY when it comes to games and/or gaming. Application and portability, C# and Java are quite nice, but again, C++ has everything you need, want, and dream of for game development.

### Juggernaut · 2005-08-02 20:25 · #c5

Finally. I know a little about C++, so I will be looking forward to future tutorials. I just wanted to know what all those arguments you were passing for int Main() were for? I've never used them. And another question, what version of Dev C++ are you using?

### Lord Partikle · 2005-08-02 22:35 · #c6

ThI use the version right before the beta- the commands in Main are simply for Command Prompt, I'll explain them later.. lol I'm to lazy to tell you at lenth in a comment, I'll write the next article tomorrow... (yawn).
