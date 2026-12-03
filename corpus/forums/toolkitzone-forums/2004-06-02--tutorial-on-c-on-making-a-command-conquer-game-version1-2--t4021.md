---
kind: forum-thread
id: "toolkitzone-forums/4021"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "toolkit universe"
skin: "phpbb2"
thread_id: "4021"
title: "Tutorial on C++ on making a Command Conquer game[Version1.2]"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=4021"
written: "2004-06-02T19:08:00"
last_post: "2004-10-22T02:26:00"
date_confidence: "exact"
captured: ["20040921165310", "20040928044227", "20041226085641", "20050120115633", "20050130235817", "20050212211741"]
author: "Zap!"
repliers: ["Cesque", "Akura_TheDragonBlader", "Occasionally_Correct", "gcn_zelda", "Marc", "Colin", "seveneternal", "Gnarf", "R043482", "Cyranoid", "Dark Paladin", "zzz"]
authors: ["Zap!", "Cesque", "Akura_TheDragonBlader", "Occasionally_Correct", "gcn_zelda", "Marc", "Colin", "seveneternal", "Gnarf", "R043482", "Cyranoid", "Dark Paladin", "zzz"]
posts_present: 35
pages_present: [1, 2]
pages_total: 2
posts_per_page: 15
complete: true
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__p_115028_amp_", captured: "20041226085641", sha256: "e48b9c1adf544010ed2aa70d85a2f0c7ad9e59fd4d401ce66183f63c58d2d64e", wayback_url: "https://web.archive.org/web/20041226085641/http://www.toolkitzone.com/forums/viewtopic.php?p=115028&amp="}
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__p_71209_amp_", captured: "20040921165310", sha256: "dfc3db2f01a06841852f39b9f7e85e75b48241434b259359cc6268e40173b25a", wayback_url: "https://web.archive.org/web/20040921165310/http://www.toolkitzone.com/forums/viewtopic.php?p=71209&amp="}
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__p_83350_amp_", captured: "20050120115633", sha256: "875d8205000f5e7a57ac8ad2d467b07470b97022e9e784b6111589e940f6ab93", wayback_url: "https://web.archive.org/web/20050120115633/http://www.toolkitzone.com/forums/viewtopic.php?p=83350&amp="}
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_4021", captured: "20050212211741", sha256: "2a43f12b763b8a22da80f4ac46f50d3be423d51f99d8228aabc2917941c089e7", wayback_url: "https://web.archive.org/web/20050212211741/http://www.toolkitzone.com/forums/viewtopic.php?t=4021"}
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_4021_amp_", captured: "20040928044227", sha256: "62c001404d78384d172f2b84b2fd424931cd47ea401e8327e458d90c028a9ea3", wayback_url: "https://web.archive.org/web/20040928044227/http://www.toolkitzone.com/forums/viewtopic.php?t=4021&amp="}
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_7822_amp_", captured: "20050130235817", sha256: "f6656cd8290e88ed6667d01279ce38587c44812a850e81c298324eb3d97cb82c", wayback_url: "https://web.archive.org/web/20050130235817/http://www.toolkitzone.com/forums/viewtopic.php?t=7822&amp="}
links:
  - {url: "http://img3.exs.cx/img3/3261/banner86.gif", status: "external", local: null}
  - {url: "http://img55.exs.cx/img55/5484/Swordoffate.gif", status: "external", local: null}
  - {url: "http://img72.exs.cx/img72/6003/Link-AnimatedB.gif", status: "external", local: null}
  - {url: "http://img72.exs.cx/img72/610/Link-AnimatedLR.gif", status: "external", local: null}
  - {url: "http://img86.exs.cx/img86/3049/Link-Animated.gif", status: "external", local: null}
  - {url: "http://swordoffate.tk", status: "external", local: null}
  - {url: "http://www.bloodshed.net/devcpp.html", status: "external", local: null}
  - {url: "http://www.delorie.com/djgpp/", status: "external", local: null}
  - {url: "http://www.freewebs.com/headshotgames", status: "external", local: null}
  - {url: "http://www.toolkitzone.com/forums/viewtopic.php?t=4021", status: "captured", local: "wayback/toolkitzone.com/forums/viewtopic.php__t_4021"}
  - {url: "http://www.toolkitzone.com/mygames/images/207/1150.png", status: "never-captured", local: null}
  - {url: "http://www.toolkitzone.com/mygames/images/207/1151.png", status: "never-captured", local: null}
  - {url: "http://www.toolkitzone.com/mygames/images/207/1152.png", status: "never-captured", local: null}
  - {url: "http://www.toolkitzone.com/mygames/images/207/1153.png", status: "never-captured", local: null}
  - {url: "http://www.toolkitzone.com/mygames/images/207/1154.png", status: "never-captured", local: null}
  - {url: "http://www.toolkitzone.com/mygames/images/207/1155.png", status: "never-captured", local: null}
  - {url: "http://www.toolkitzone.com/mygames/images/207/1156.png", status: "never-captured", local: null}
---

# Tutorial on C++ on making a Command Conquer game[Version1.2]

### Zap! · 2004-06-02 19:08 · #B40611

Well see I know many people around here are trying to learn C++, and well I thought that my skills would be useful by writing up a small tutorial that you could all refer to if at any time you would ever need it.
In this tutorial I will try to help you understand the basics of making a console game. The reason for using console is majorly becuase pretty much everyone I know who uses c++ starts with the console. And I dont mean for this to be something that many people will refer to, and Im not saying that this is the best tutorial on C++, or the worst. Just something that I felt like I wanted to do.
I am gonig to try to make this tutorial a bit unqiue so we will be making a Command and Conquest game, I havnt seen any tutorials do that so far..so..well..yeah anyhow I hope this works out.
Jan 01
Zap!'s Tutorial on Making Command And Conquest Game
Hello, and welcome to class. First I want you all to get out your compliers and start a new project. Why? Becuase today we are going to attepmt to make a small C++ game. Now, I hope no one forgot their compleirs, but if you do I got a few spare ones here:
<http://www.delorie.com/djgpp/>
<http://www.bloodshed.net/devcpp.html>
Now, presuming you all have your compilers out and a new project named whatever you would like to call it, lets begin. Now, I shouldn't have to tell you how to work your compiler, refer to the help section that should be provided with it, or maybe the sites FAQ. So presuming you have made it this far, lets begin.
Headers
First off I would like to show you all what is most likely the most important step in a C++ program, the includes.
This is what our includes should look like:

**Code:**

```
#include <iostream>
```

Now we may add to this later, but as of right now this should do. What I have done is that on the first line, I have used the C++ keyword, include, to "attach" the file "iostream" into our project. Now, many may be wondering what this means, and why I would do this.
To explain why we use headers, I will need to explain what a header is. A header file is a file that uses C++ and makes functions that we can use.
Now, you may be wondering why we can't do this ourselfs. But the thing is we can, but its a waste of time to do so. In most programs you will be wanting to get them done as soon as possible, and done right. To speed things up we, instead of writing our own functions use, predefined functions found in header files. This is why we use the "include" command. It allows us to have access to all the functions defined in the header.
There are many header files that exist, and we rarely use them all. But, each header has its own defintions and each header is separtly important. A list of all the headers should be located in your "include" directory of your compilers directory.
Namespaces
Now, something that is important is using namespaces. See, old methods were to just include header files and everyone made their own header files for their own compieler. Well, this had an effect on compadability with using more than one compiler, and made team projects hard.
So now we have a standard. All these commands are acceisble by using "namespaces." When you use a namespace you are basiclly accessing a standard command. And, the most basic way is to put this under your "include" commands which are always at the top of your program.
Now, there is soemthing you need to know before we go on, header files are affected by the way we use namespaces. If we don't use namespaces, then our header file incldues should look like this:

**Code:**

```
#include <headerfilename.h>
```

But, if we do use namespaces, define them like this:

**Code:**

```
#include <headerfilename>
```

We lose the .h. When using a namespace, we are basicly using a predefine command from the "namespace." This predefined command is accessable by every compiler. So, we could do something like

**Code:**

```
using namespace std::cout
```

Under our includes and be able to use this command, which is explained later. Or we can use the entire namespace and have access to all the commands in the namespace if we included its headers, so by doing this:

**Code:**

```
#incldue <iostream>

using namespace std;
```

We can use every command that the namespace std has defined for the header iostream. This is what we will be doing with our game as well.
Comments
Now that you know what a header file is, and how to include them, lets see what a comment is.
There are two types of comments, the most basic being:

**Code:**

```
//This is a comment
```

And the more advanced being:

**Code:**

```
/*

This is a comment

*/
```

Both will do the same thing, only in diffrent ways. The first way I showed you will make the rest of the line a comment. But, what tells the compiler that it is a comment? It would be the

**Code:**

```
//
```

that does this. These can be used anywhere, and anything following them is a comment until the next line. But what if you have a comment that expands more than one line? Then we use the second kind of comment. What starts this comment? A

**Code:**

```
/*
```

starts this kind of a comment. Now, after this everything following it is a comment, and to end this kind of a comment, even if it is 5 lines down, we use a

**Code:**

```
*/
```

Enough Reviews, on to making the game!
Ok, now that you have read the above, lets start on the game. What varibles are we going to need?
Well, we need to make a constant varible for the title, this is a varible that won't change throughout the entire program. So, how do we do this? We do it like this:

**Code:**

```
const char gccTitle[17] = "Command Conquest";
```

Now, what I have done here is I have made a constant varible. This is defined by the

**Code:**

```
const
```

and then since c++ gives me the option to make varible be either of literal value or numerical, I have chosen literal with the

**Code:**

```
char
```

and then I gave the varible a name, all varibles that are going to be in this game and game related will start with a "gcc" as a identifer and then the following letters will be what the varible holds. In this case we have done "gccTitle" And the "=" sign isn't saying that "gccTitle equals Command Conquest" but instead it is defining that gccTitle IS Command Conquest. Now, you may be wondering what the "[17]" is, this is how long of an array, or collection of bytes, will be. Now, what is an array? An array is an allocated amount of bytes. A byte is the smallest piece of space on a computer, like the atom is the smallest peice of matter. Now, "Command Conquest" only has 16 bytes in it, but since this is a varible we would use the number of 17 becuase the varible has a null byte on the end. Now, if you don't get what Im saying just keep reading, Im trying to explain it the best I can.
The reason that "Command Conquest" has 16 bytes us becuase every letter / number / space is a byte. And the "null byte" is the ending byte for the varible, dont worry about this for now just know that you have to include one of these every time you make a varible. Now, there are other ways to make varibles, but we wont worry about those at the moment.
Getting Started...Finally
Ok, now its time to get into the actuall function programing, if you don't know what this is...well Ill explain.
Every program has one function at LEAST. Having one function doesn't mean the program will do anything, so lets have a program with one function that does nothing, or has no fucntionality.

**Code:**

```
int main()

{

   return 0;

}
```

Ok, that would compile in your compiler, but it will do nothing at all, serve no purpose. It would flash the console window at most.
Now, so as not to confuse you, let me explain what "int" is. "int" is a way to do one of three things, either declare a function, define a function, or lastly define a numerical varible. Now, it is defineing a varible unless you add a "()" at the end. And, it is declaring a fucntion unless it has a ";" at the end. Now, every single function that you will use requires a semi-colon at the end of it. This tells the compiler that the fucntion has ended, go ahead and try the above code without the "semi-colon" at the end of return. You will get an error. Now, you may ask why int main() doesn't have a semi-colon at the end. This is becuase it uses "{}". Fucntions like these don't require a semi-colon, they are a exception to the rule.
Now, there are exceptions to that rule as well, but since we arn't using them, lets not worry about them. Now, I think you should have a good understanding of what a function is. Well, maybe not good but by reading the above it should be enough. Now, lets look at the fucntion of main a bit more shall we?

**Code:**

```
int main()

{

}
```

That is the main function of EVERY program. There IS NO exception to this. Without that functon your program WILL NOT WORK!
So, make SURE to put this code SOMEWHERE in your program every time you do a program. Now, you may start wondering when we are getting to doing what I said we would be, that is making a game. Well, we've already started. See, but now the game looks like this:

**Code:**

```
#include <iostream  >  //Here we are including a header.

                                            //A header file is an important compent of the program

using namespace std;

const char gccTitle[17] = "Command Conquest";  //A constant varible for the title,

                                    //meaning it wont change throughout the program

int main()

{

   return 0;

}
```

This is a game, but it does nothing. So, lets work some magic, first off lets add in a function. Lets make this function, tell the user who's turn it is in the game.
First, we have to declare a function. We will do this in its own "block" of code above the title varible declaration. Here is the code:

**Code:**

```
//Our Function Block

void gccPlayerTurn();
```

Now, you may be wonderign what the "void" is. "void" is like "int" in the fact that it can make a function, but with "int" your function will return something, weather that be a simple 1 or 0 to an amount of varibles reaching the compilers limits.
Now, we will define this function under the main function. Why? This is becuase we will keep main at the top, and a list of functions for you to refer back to. Then all the functions will be below the main. Its just a style of programming, up to the programmer, and its how I like to do things.
But for this function to work, it has a few resquites. These things being a few global varibles. Global varibles are varibles accesible throughout the entire program, and local varibles are varibles accessible only in a function.
Now, under the "gccTitle" varible we will define these new global varibles, here is the code:

**Code:**

```
//Literal Varibles

char gccPlayer1[31];   //Varible that will hold the first players name

char gccPlayer2[31];   //Varible that will hold the second players name
```

Now, haveing the array limit set to 31, we can let the player's name be up to 30 bytes, this is becuase C++ does not make you fill up the array, just so long as you use some room in it. It is good practice to only allocate as much space as you need becuase taking up user's space isn't a good thing becuase the user may be low on space.
Now, we have to add one more varible.

**Code:**

```
//Numerical Varibles

int gccPlayerTurnHolder = 1;
```

This is done so we can tell who's turn it is, 1 being player ones turn and 2 being player 2's turn. 1 or 2 is what the varible will be defined as. And thats what the " = 1" does.
So, lets write that function!

**Code:**

```
void gccPlayerTurn()

void gccPlayerTurn()

{

   if(gccPlayerTurnHolder == 1)

   {

      cout << "Player " << gccPlayer1 << ", it is your turn.\n";

   }

   else

      cout << "Player " << gccPlayer2 << ", it is your turn.\n";

}
```

Now, Ill go through this pretty fast so listen up. if() command works like this:
You have the if statement, which is saying we are going to use the if function. Then we have a comparison in the (). On the left hand side of the operator, which is the sign in the middle, we have "object1" and on the righthand side we have "object2". Then, the operator checks to see if "object1" [whatever the operator sign is, example, ==] "object2"
Now, the "==" is a check to see if the two "objects" are equal, it isn't defineing anything like the "=" operator does.
And then if the equation IS true, then the program will do whats in the brackets. Now, what IS in the brackets you ask? Well, this is a command from our header file "iostream.h" What this "cout" command does is output some text on screen! [Whee we're getting somewhere] Now, the "<<" is called an overloaded operator, don't worry about that at the moment just know you need it. After that we enclose in quotations what we want to display on screen, and if its a varible we dont use quotations.
Now, what is the else? The else is saying if the above if statement isnt true, then run the following commands. And for both if and else, you only need to use "{}" if there is more than one command, and for example purposes only and since I only had one command I did just that with the else statement.
Wow! I made text!
Text indeed, but what if we want the user to input something, like I don't know..maybe their names?
Well, for this we have to use the "cin" command, this too is from the "iostream.h" header file.
Now, what "cin" does is it takes input from the keyboard and stores it in a varible! So, lets make a function that will allow the user to input their name shall we?

**Code:**

```
//Our Function Block

void gccPlayerTurn();

void gccPlayerName(char playername[31]);
```

Our new function block.

**Code:**

```
//Literal Varibles

char gccPlayer1[31] = "Player1";   //Varible that will hold the first players name

char gccPlayer2[31] = "Player2";   //Varible that will hold the second players name
```

Our new lit var block.

**Code:**

```
void gccPlayerName(char playername[31])

{

   cout << "Please input your name " << playername << endl;

   if(playername == gccPlayer1)

   {

      cin.getline(playername, 31, '\n');

      gccPlayer1[31] = playername[31];

   }

   else

   {

      cin.getline(playername, 31, '\n');

      gccPlayer2[31] = playername[31];

   }

}
```

The new function.
Now, cin.getline is the function we used rather than cin, this is becuase it works the same way, but reads in a line maxium of whatever number is the second one - 1 becuase of the null byte.
-------------------------------------------------------------------------------------
So far we can see what turn it is, and ask the player to type in their name, but is that a game? No. So, lets get on to "setting the game up". to do this we need a "message loop".
To explain what a message loop is..erm..is a bit hard. And I don't really feel like doing so at the moment. So, instead Ill give you a erm definition, if you could call it that.
Message Loop - Where messages are continually sent from the program to other parts of the program in a loop untill a condition is met.
Messages are what we would call the user pressing a button and so on.
Now, what I want to do is set one up, maybe youll understand whta one is better then.

**Code:**

```
int main()

{

   //This is the Message Loop

   while(gccGameLength != 1)

   {

      gccPlayerTurn();

      gccPlayerTurnHolder++;

      //Player Actions

      gccPlayerTurn();

      gccPlayerTurnHolder--;

      //Player Actions

   }

   return 0;

}
```

Well thats what a message loop is, it goes until gccGameLength doesnot equal (!=) 1. 1 being the same untill the game is over.
So, lets add that varible:

**Code:**

```
//Numerical Varibles

int gccPlayerTurnHolder = 1;

int gccGameLength = 0;
```

And now that we have the message loop, lets make a few commands to go along with this message loop.
The Menu

**Code:**

```
//Constant Varibles

const char gccTitle[17] = "Command Conquest";  //A constant varible for the title,

                                    //meaning it wont change throughout the program

const char gccPlayerMenu[38] = "1: CountArmy\n2: Attack\n3: TrainMen";  //The Menu
```

Ok, well the second varible holds our menu ^_^
Everytime you see a "\n" that means theres going to be a new line. So, with that lets take a look at our menu. We have 3 commands the user can execute. After we program these 3 commands, we'll be nearly finished.
So, we are almost there, lets not stall for wasted moments!
CountArmy
The count army command is going to be the easiet. We simply check the varible for the player and then display it. What varible you ask? why this one of course:

**Code:**

```
//Numerical Varibles

int gccPlayerTurnHolder = 1;

int gccGameLength = 0;

int gccPlayer1Army = 1;

int gccPlayer2Army = 1;
```

So, lets do our function realy fast:

**Code:**

```
//Our Function Block

void gccPlayerTurn();

void gccPlayerName(char playername[31]);

void CheckArmy(char playername[31]);
```

**Code:**

```
void CheckArmy(char playername[31])

{

   if(playername == gccPlayer1)

   {

      cout << "\nPlayer 1's army count is: " << gccPlayer1Army;

   }

   else

   {

      cout << "\nPlayer 2's army count is: " << gccPlayer2Army;

   }

}
```

Pretty easy eh?
Now, lets move on to the "TrainMen" command ^_^

**Code:**

```
//Our Function Block

void gccPlayerTurn();

void gccPlayerName(char playername[31]);

void CheckArmy(char playername[31]);

void TrainMen(char playername[31], int number_of_men);
```

**Code:**

```
void TrainMen(char playername[31], int number_of_men)

{

   if(playername == gccPlayer1)

   {

      gccPlayer1Army = gccPlayer1Army + number_of_men;

      cout << "\nPlayer 1's Army is now " << gccPlayer1Army;

   }

   else

   {

      gccPlayer2Army = gccPlayer2Army + number_of_men;

      cout << "\nPlayer 2's Army is now " << gccPlayer2Army;

   }

}
```

Lets see, you can feel relief as we are anticipating ending this tutorial no?
Ok, well heres the last command before we are pretty much set! The attack command.
So, lets get started!

**Code:**

```
//Our Function Block

void gccPlayerTurn();

void gccPlayerName(char playername[31]);

void CheckArmy(char playername[31]);

void TrainMen(char playername[31], int number_of_men);

void Attack(char playername[31], int number_of_men);
```

**Code:**

```
void Attack(char playername[31], int number_of_men)

{

   if(playername == gccPlayer1)

   {

      cout << "\n" << gccPlayer2 << " is attacking " << gccPlayer1 << "!!\n";

      if(number_of_men > gccPlayer1Army)

      {

         cout << "\n" << gccPlayer2 << " has wiped out all of " << gccPlayer1 << "'s army.";

         cout << "  The Battles are over, good game, shake hands, and congrats " << gccPlayer2;

         gccGameLength = 1;

      }

      else if(number_of_men < gccPlayer2Army)

      {

         cout << "\n" << gccPlayer1 << " has defended " << gccPlayer1 << "'s land!";

         cout << "\n" << gccPlayer1 << " has killed " << number_of_men << " of " << gccPlayer2 << "'s Army!";

         gccPlayer2Army = gccPlayer2Army - number_of_men;

      }

      else if (number_of_men = gccPlayer2Army)

      {

         cout << "\n" << gccPlayer1 << " has defended " << gccPlayer1 << "'s land!";

         cout << "\n" << gccPlayer1 << " has also pushed back " << number_of_men << " of " << gccPlayer2 << "'s Army!";

         cout << "\nNo casualties.\n";

      }

      else

      {

         cout << "Attack Failed!";

      }

   }

   else

   {

      cout << "\n" << gccPlayer1 << " is attacking " << gccPlayer2 << "!!\n";

      if(number_of_men > gccPlayer2Army)

      {

         cout << "\n" << gccPlayer1 << " has wiped out all of " << gccPlayer2 << "'s army.";

         cout << "  The Battles are over, good game, shake hands, and congrats " << gccPlayer1;

         gccGameLength = 1;

      }

      else if(number_of_men < gccPlayer1Army)

      {

         cout << "\n" << gccPlayer2 << " has defended " << gccPlayer2 << "'s land!";

         cout << "\n" << gccPlayer2 << " has killed " << number_of_men << " of " << gccPlayer1 << "'s Army!";

         gccPlayer1Army = gccPlayer1Army - number_of_men;

      }

      else if (number_of_men = gccPlayer1Army)

      {

         cout << "\n" << gccPlayer2 << " has defended " << gccPlayer2 << "'s land!";

         cout << "\n" << gccPlayer2 << " has also pushed back " << number_of_men << " of " << gccPlayer1 << "'s Army!";

         cout << "\nNo casualties.\n";

      }

      else

      {

         cout << "Attack Failed!";

      }

   }

}
```

This is a pretty long command. Now, the only thing you might not understand with it would be the "else if" which is simply how you define more than a if / else. You could call it the second if, or third...or fourth..or etc..etc. ^_^
Ok, so we have everything done except we have to finish the message loop to include these commands. So Ill just show you the code and then a breif explaination.

**Code:**

```
//Numerical Varibles

int gccPlayerTurnHolder = 1;

int gccGameLength = 0;

int gccPlayer1Army = 1;

int gccPlayer2Army = 1;

int gccPlayerInput;

nit gccPlayerAttackAmount;

int gccPlayerTrainAmount;
```

Adding in the last varibles..

**Code:**

```
int main()

{

   gccPlayerName(gccPlayer1);

   gccPlayerName(gccPlayer2);

   //This is the Message Loop

   while(gccGameLength != 1)

   {

      gccPlayerTurn();

      gccPlayerTurnHolder++;

      cout << gccPlayerMenu;

      cin >> gccPlayerInput;

      if(gccPlayerInput == 1)

         CheckArmy(gccPlayer1);

      else if(gccPlayerInput == 2)

      {

         cout << "\nPlease input number of men to attack: ";

         cin >> gccPlayerAttackAmount;

         Attack(gccPlayer2, gccPlayerAttackAmount);

      }

      else if(gccPlayerInput == 3)

      {

         cout << "\nPlease input number of men to train: ";

         cin >> gccPlayerTrainAmount;

         TrainMen(gccPlayer1, gccPlayerTrainAmount);

      }

      else

         cout << "That was not a valid option, skipping turn.";

      gccPlayerTurn();

      gccPlayerTurnHolder--;

      if(gccPlayerInput == 1)

         CheckArmy(gccPlayer2);

      else if(gccPlayerInput == 2)

      {

         cout << "\nPlease input number of men to attack: ";

         cin >> gccPlayerAttackAmount;

         Attack(gccPlayer1, gccPlayerAttackAmount);

      }

      else if(gccPlayerInput == 3)

      {

         cout << "\nPlease input number of men to train: ";

         cin >> gccPlayerTrainAmount;

         TrainMen(gccPlayer2, gccPlayerTrainAmount);

      }

      else

         cout << "That was not a valid option, skipping turn.";

   }

   return 0;

}
```

Ok, so basicly what I did was I added a few varibles and finished off the main loop to allow us to use these other commands we made. So, this tutorial is over, here's the final code:

**Code:**

```
#include <iostream>    //Here we are including a header.

                       //A header file is an important compent of the program

using namespace std;

//Our Function Block

void gccPlayerTurn();

void gccPlayerName(char playername[31]);

void CheckArmy(char playername[31]);

void TrainMen(char playername[31], int number_of_men);

void Attack(char playername[31], int number_of_men);

//Constant Varibles

const char gccTitle[17] = "Command Conquest";  //A constant varible for the title,

                                    //meaning it wont change throughout the program

const char gccPlayerMenu[38] = "1: CountArmy\n2: Attack\n3: TrainMen";  //The Menu

//Literal Varibles

char gccPlayer1[31] = "Player1";   //Varible that will hold the first players name

char gccPlayer2[31] = "Player2";   //Varible that will hold the second players name

//Numerical Varibles

int gccPlayerTurnHolder = 1;

int gccGameLength = 0;

int gccPlayer1Army = 1;

int gccPlayer2Army = 1;

int gccPlayerInput;

int gccPlayerAttackAmount;

int gccPlayerTrainAmount;

int main()

{

   gccPlayerName(gccPlayer1);

   gccPlayerName(gccPlayer2);

   //This is the Message Loop

   while(gccGameLength != 1)

   {

      gccPlayerTurn();

      gccPlayerTurnHolder++;

      cout << gccPlayerMenu;

      cin >> gccPlayerInput;

      if(gccPlayerInput == 1)

         CheckArmy(gccPlayer1);

      else if(gccPlayerInput == 2)

      {

         cout << "\nPlease input number of men to attack: ";

         cin >> gccPlayerAttackAmount;

         Attack(gccPlayer2, gccPlayerAttackAmount);

      }

      else if(gccPlayerInput == 3)

      {

         cout << "\nPlease input number of men to train: ";

         cin >> gccPlayerTrainAmount;

         TrainMen(gccPlayer1, gccPlayerTrainAmount);

      }

      else

         cout << "That was not a valid option, skipping turn.";

      gccPlayerTurn();

      gccPlayerTurnHolder--;

      cout << gccPlayerMenu;

      cin >> gccPlayerInput;

      if(gccPlayerInput == 1)

         CheckArmy(gccPlayer2);

      else if(gccPlayerInput == 2)

      {

         cout << "\nPlease input number of men to attack: ";

         cin >> gccPlayerAttackAmount;

         Attack(gccPlayer1, gccPlayerAttackAmount);

      }

      else if(gccPlayerInput == 3)

      {

         cout << "\nPlease input number of men to train: ";

         cin >> gccPlayerTrainAmount;

         TrainMen(gccPlayer2, gccPlayerTrainAmount);

      }

      else

         cout << "That was not a valid option, skipping turn.";

   }

   return 0;

}

void gccPlayerTurn()

{

   if(gccPlayerTurnHolder == 1)

   {

      cout << "Player " << gccPlayer1 << ", it is your turn.\n";

   }

   else

      cout << "Player " << gccPlayer2 << ", it is your turn.\n";

}

void gccPlayerName(char playername[31])

{

   cout << "\nPlease input your name " << playername << endl;

   if(playername == gccPlayer1)

   {

      cin.getline(playername, 31, '\n');

      gccPlayer1[31] = playername[31];

   }

   else

   {

      cin.getline(playername, 31, '\n');

      gccPlayer2[31] = playername[31];

   }

}

void CheckArmy(char playername[31])

{

   if(playername == gccPlayer1)

   {

      cout << "\nPlayer 1's army count is: " << gccPlayer1Army;

   }

   else

   {

      cout << "\nPlayer 2's army count is: " << gccPlayer2Army;

   }

}

void TrainMen(char playername[31], int number_of_men)

{

   if(playername == gccPlayer1)

   {

      gccPlayer1Army = gccPlayer1Army + number_of_men;

      cout << "\nPlayer 1's Army is now " << gccPlayer1Army;

   }

   else

   {

      gccPlayer2Army = gccPlayer2Army + number_of_men;

      cout << "\nPlayer 2's Army is now " << gccPlayer2Army;

   }

}

void Attack(char playername[31], int number_of_men)

{

   if(playername == gccPlayer1)

   {

      cout << "\n" << gccPlayer2 << " is attacking " << gccPlayer1 << "!!\n";

      if(number_of_men > gccPlayer1Army)

      {

         cout << "\n" << gccPlayer2 << " has wiped out all of " << gccPlayer1 << "'s army.";

         cout << "  The Battles are over, good game, shake hands, and congrats " << gccPlayer2;

         gccGameLength = 1;

      }

      else if(number_of_men < gccPlayer2Army)

      {

         cout << "\n" << gccPlayer1 << " has defended " << gccPlayer1 << "'s land!";

         cout << "\n" << gccPlayer1 << " has killed " << number_of_men << " of " << gccPlayer2 << "'s Army!";

         gccPlayer2Army = gccPlayer2Army - number_of_men;

      }

      else if (number_of_men = gccPlayer2Army)

      {

         cout << "\n" << gccPlayer1 << " has defended " << gccPlayer1 << "'s land!";

         cout << "\n" << gccPlayer1 << " has also pushed back " << number_of_men << " of " << gccPlayer2 << "'s Army!";

         cout << "\nNo casualties.\n";

      }

      else

      {

         cout << "Attack Failed!";

      }

   }

   else

   {

      cout << "\n" << gccPlayer1 << " is attacking " << gccPlayer2 << "!!\n";

      if(number_of_men > gccPlayer2Army)

      {

         cout << "\n" << gccPlayer1 << " has wiped out all of " << gccPlayer2 << "'s army.";

         cout << "  The Battles are over, good game, shake hands, and congrats " << gccPlayer1;

         gccGameLength = 1;

      }

      else if(number_of_men < gccPlayer1Army)

      {

         cout << "\n" << gccPlayer2 << " has defended " << gccPlayer2 << "'s land!";

         cout << "\n" << gccPlayer2 << " has killed " << number_of_men << " of " << gccPlayer1 << "'s Army!";

         gccPlayer1Army = gccPlayer1Army - number_of_men;

      }

      else if (number_of_men = gccPlayer1Army)

      {

         cout << "\n" << gccPlayer2 << " has defended " << gccPlayer2 << "'s land!";

         cout << "\n" << gccPlayer2 << " has also pushed back " << number_of_men << " of " << gccPlayer1 << "'s Army!";

         cout << "\nNo casualties.\n";

      }

      else

      {

         cout << "Attack Failed!";

      }

   }

}
```

I hope you enjoyed reading this as much as I enjoyed writing it!

### Cesque · 2004-06-13 14:03 · #B44867

I disagree.

### Akura_TheDragonBlader · 2004-06-13 18:35 · #B44974

Argh, that code won't compile! Mad I think it has something to do with iostream.h and the fact that I probably don't have it.

### Occasionally_Correct · 2004-06-13 18:58 · #B44979

**Akura_TheDragonBlader wrote:**

> Argh, that code won't compile! Mad I think it has something to do with iostream.h and the fact that I probably don't have it.
>

How can you not have iostream.h? That's an important file, there. Razz

### gcn_zelda · 2004-06-13 19:00 · #B44981

No it's not. But iostream is.
You gotta remember. C++ doesn't use .h files anymore.

### Occasionally_Correct · 2004-06-13 19:06 · #B44983

I know you don't add the .h extension. I just didn't know it was gotten rid of completely. Heh, I guess it makes sense that it's gone when you don't have to include it on the filename.

### gcn_zelda · 2004-06-13 19:10 · #B44985

Well, it depends on the compiler and/or IDE that you get. MSVC++ still includes it, but Bloodshed DevC++ doesn't, and I'm not sure about Borland.
I'm really picky about people using standard C++, so don't take it personally Razz

### Occasionally_Correct · 2004-06-13 20:19 · #B45018

I don't. Hehe. I'm learning ANSI standard C++ now. Just started two days ago. Very Happy

### Akura_TheDragonBlader · 2004-06-13 20:24 · #B45022

Well, does anyone know how I can get iostream?

### Occasionally_Correct · 2004-06-13 20:44 · #B45024

It should have come with your compiler.

### Akura_TheDragonBlader · 2004-06-13 21:03 · #B45025

Nope. It didn't come with it. I've got Dev-C++ and it didn't come with it. I probably downloaded the wrong damn file. The one I downloaded was 2.4 MB in size, the one I'm downloading now is about five times that.

### Marc · 2004-06-13 21:19 · #B45040

Download the latest Dev-C++ and use #include <iostream> not #include<iostream.h>. iostream.h has been updated to iostream.
OC I thought you already knew C++.

### Occasionally_Correct · 2004-06-13 21:39 · #B45048

I know a little. Of course, that which I used to know was in C++ for dummies, written in 1998. So it wasn't ANSI standard. I'm completely starting over with a book that was written in 2001 (or 2002. Can't remember). It's really good. It skips the crap that comes along with For Dummies books. Wink

### Zap! · 2004-06-13 22:29 · #B45058

Whoa, people replied.
Dragon, I dont see why it wont compile, works for me =/
Gcn, I updated it to standard C++ while back...^_^
Erm, Cesque, whats the "I disargee." mean?

### Colin · 2004-06-14 00:17 · #B45072

**Zap! wrote:**

> That is the main function of EVERY program. There IS NO exception to this. Without that functon your program WILL NOT WORK!
>

What about for windows programs? (WinMain)

### Zap! · 2004-08-28 02:59 · #B83280

**The next episode of TKZ....**

Panel 1:
![](http://www.toolkitzone.com/mygames/images/207/1150.png)
Panel 2:
![](http://www.toolkitzone.com/mygames/images/207/1151.png)
Panel 3:
![](http://www.toolkitzone.com/mygames/images/207/1152.png)
Panel 4:
![](http://www.toolkitzone.com/mygames/images/207/1153.png)
Panel 5:
![](http://www.toolkitzone.com/mygames/images/207/1154.png)
Panel 6:
The missing Panel.
Panel 7:
![](http://www.toolkitzone.com/mygames/images/207/1155.png)
Panel 8:
![](http://www.toolkitzone.com/mygames/images/207/1156.png)

### seveneternal · 2004-08-28 03:01 · #B83281

**The next episode of TKZ....**

Oh man, this owns.
...

### Gnarf · 2004-08-28 03:01 · #B83283

**The next episode of TKZ....**

Nice...
so whast the story about?

### Zap! · 2004-08-28 03:02 · #B83284

**The next episode of TKZ....**

Story line..this IS TKZ as I see it.

### R043482 · 2004-08-28 03:09 · #B83294

**The next episode of TKZ....**

Now that I see it, Master Tamer was more abused than Word2 when he started off spamming.
PS: I can barely read the comic... the words are so illegible!

### Zap! · 2004-08-28 03:11 · #B83297

**The next episode of TKZ....**

**R043482 wrote:**

> Now that I see it, Master Tamer was more abused than Word2 when he started off spamming.
> PS: I can barely read the comic... the words are so illegible!
>

On second thought, that was a bit harsh for some of you people.
I'll rephrase:
MT is abused alot.
no one cares.

### R043482 · 2004-08-28 03:20 · #B83308

**The next episode of TKZ....**

I am sure MT cares...

### Cyranoid · 2004-08-28 03:43 · #B83318

**The next episode of TKZ....**

LMAO Laughing
The only reason why I feel slightly sorry for for MT because he seems like such a little kid. Other spammers, like the way Word2 used to be, anoy me but I see them as total idiots.

### seveneternal · 2004-08-28 03:51 · #B83326

**The next episode of TKZ....**

**Cyra wrote:**

> LMAO Laughing
> The only reason why I feel slightly sorry for for MT because he seems like such a little kid. Other spammers, like the way Word2 used to be, anoy me but I see them as total idiots.
>

Actually, word2 and MT are about the same age...
Making them both idiots... but Word2 doesn't spam as much...
...

### Dark Paladin · 2004-08-28 04:50 · #B83345

**The next episode of TKZ....**

I can't read your writing. The only thing I could tell is MT getting blasted and Zap! owning something.

### Zap! · 2004-08-28 04:54 · #B83350

**The next episode of TKZ....**

Agian..so...?
[doesnt give a damn Very Happy]

### Zap! · 2004-10-21 22:20 · #B114760

**Eh....TerminateProcess() and FindWindow()...**

**Code:**

```
TerminateProcess((FindWindow(NULL, "Warcraft III")),0);

TerminateProcess((FindWindow(NULL, "Warcraft III")),-1);

TerminateProcess((FindWindow(NULL, "Warcraft III")),1);
```

Mmm...this no works..compiles fine, but for closing the window..nothing happens with any of them. I was under the impression that I should be able to do this...?

### Colin · 2004-10-21 22:23 · #B114763

**Eh....TerminateProcess() and FindWindow()...**

It's hard to close a window unless you opened it. If you started War Craft III from within your program, you have its pid, tid, et all. Else you've got a rough time ahead of you.

### Zap! · 2004-10-22 02:12 · #B115007

**Eh....TerminateProcess() and FindWindow()...**

Im not trying to close a window here -- Im trying to end a process, becuase I wrote a program that is annoying that will open and close cd drive a bunch with message boxes, and the only way I know to end it is by ending the process, if your not on XP to my knowledge then you cant access the processes as they run... (or can you..? I dont know, only got XP) But in any case I dont need to figure this out, but I would like to, I can think up of a few ways it could work to my advantage with some other programs...

### Colin · 2004-10-22 02:22 · #B115018

**Eh....TerminateProcess() and FindWindow()...**

I know what you mean, obviously you don't.
PID == Process ID
TID == Thread ID

### Zap! · 2004-10-22 02:26 · #B115028

**Eh....TerminateProcess() and FindWindow()...**

Ohhh...
Well see I really dont know much about this area...heh
Anyhow....good information prehaps MSDN will be kind now that I have this new found info at my hands....

### Zap! · 2004-06-14 05:30 · #B45197

WinMain is the "main" function...
And its close enough...
_________________
Zap!'s tutorial On Making a small Console game in C++[Version 1.2 Cool]:
<http://www.toolkitzone.com/forums/viewtopic.php?t=4021>
Argh..idiot Vampz...subfourms will be the fall of TKZ.. But dont listen to me..
Random Mod Quote:
This post was edited by a member of your evil fucking bastard-headed moderating team. Please try not to flood this forum with blank space and other crap, and you'll always be allowed to continue to post here. Thanks!

### Akura_TheDragonBlader · 2004-06-14 11:56 · #B45312

It worked. I did download the wrong file somehow.
_________________
[![](http://img3.exs.cx/img3/3261/banner86.gif)](http://www.freewebs.com/headshotgames)
Since a lot of people post their game progress in their signatures, I'll do it too.
Justice Lost:
Characters: 99%
Enemies 1%
Storylines: 90%
Boards: 1%
Coding: 0.5% at the least
Sound: 3% or less
Other graphics: 0.3%

### zzz · 2004-08-06 02:11 · #B70504

i dont knokw how old this topic is, but i noticed somthing in this code when playing it, you can train any number of people, and there should be a cap on it, i could do it, but i dont feel like it
_________________
I'm still the sexiest!!!!!
"You're wrong. I know now, without a doubt, Kingdom Hearts...is
light!"- Sora
[![](http://img55.exs.cx/img55/5484/Swordoffate.gif)](http://swordoffate.tk)
The Link Sprite for My Game (LOZ:R)
![](http://img86.exs.cx/img86/3049/Link-Animated.gif)![](http://img72.exs.cx/img72/6003/Link-AnimatedB.gif)![](http://img72.exs.cx/img72/610/Link-AnimatedLR.gif)
Thanks to Khin for the avatar Wink

### Zap! · 2004-08-07 03:46 · #B71209

Ugh...people can't leave it be. this topic is, at time of this posting, 6 months and 5 days old.
It was written Jan 01/04.
It was intended to teach you how to use soem basic c++, and do it in a text-game form. Not to actually be a game. But thanks for the intrest. I have to stop posting, someone will think I'm here...
_________________
Zap!'s tutorial On Making a small Console game in C++[Version 1.2 Cool]:
<http://www.toolkitzone.com/forums/viewtopic.php?t=4021>
Argh..idiot Vampz...subfourms will be the fall of TKZ.. But dont listen to me..
Random Mod Quote:
This post was edited by a member of your evil fucking bastard-headed moderating team. Please try not to flood this forum with blank space and other crap, and you'll always be allowed to continue to post here. Thanks!
