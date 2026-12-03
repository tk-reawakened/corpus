---
kind: page
id: "mysticsoftware.net/mysticsoftware.net/articles.php?article=28&category=3&mode=1"
site: "mysticsoftware.net"
title: "jump command programed by slipknot42388"
original_url: "http://www.mysticsoftware.net/articles.php?category=3&mode=1&article=28"
written: null
date_confidence: "unknown"
updated: null
captured: ["20070212114726"]
author: "Slipknot42388 AKA Sean"
repliers: []
authors: ["Slipknot42388 AKA Sean"]
comments_present: 0
converter_version: "2"
source_captures:
  - {path: "wayback/mysticsoftware.net/articles.php__category_3_mode_1_article_28", captured: "20070212114726", sha256: "bc23f80285df3d4c293cdbde58fd30e863db4ebbd325922ae2defb35b854cd63", wayback_url: "https://web.archive.org/web/20070212114726/http://www.mysticsoftware.net/articles.php?category=3&mode=1&article=28"}
---

# jump command programed by slipknot42388

EASY SIDE SCROLLER
Chapter 1 : The Jump program
By Slipknot42388 AKA Sean
this is for RPG toolkit 3.0.6
***********************************************************************
Hello everyone welcome to my first tutorial. Today we will talk about making a jump command for a side scroller. I have seen around in the form's people asking how to do one. So here is my version of how to do one.
***********************************************************************
What you'll need
1: understand a little bit of programing
***********************************************************************
Command's we'll be using
push()
get()
Time()
moveME()
**********************************************************************************
method's well be making
Time()
moveME()
**********************************************************************************
Ok everyone now that you have seen what command's we will be using , and what method's we will be making let's start with the jump program
Here is how the main program will look for the jumping part
*jump command programed by slipknot42388*
```
*************************************
include("time.prg")
push("N,N","sam")
moveME()
 time(1)
 push("S,S,S,S,S,S,S","sam")
**************************************
```
there you have the main program for a jump command let's look at what I did
1st : I had to include a program that holds the two method's we'll be making later
2nd : I used the command push() to move the player upward two spaces
3rd : I used a command we'll be making later moveME() what this does is check's to see if a button was pressed such as "left" and moves them in that direction while the player is in the air.
4th : I used another command we'll be making later. time() what this does is makes a set time the player will be in the air. I explain this better later on when we get to it.
5th : I used the push() command again but this time sending the player back down. This is to make it look like gravity is polling the player back down.
Ok there you have it nothing hard as you can see. Now let's move on to making our method's.
**********************************************************************************
method 1: time() let's make our time method
*method coded by slipknot42388*
```
*******************************
method time(num!)
{
  time!=0
  run!=random(num!)
  If(run!==1)
  {
   total!=time!+1
   time!=total!
  }
}
*********************************
```
Ok there you have the time method let's take a look at this
1st : We have to declare it a method and the method name "time" and then we have a variable num! inside the ( and ), is the number to put in for the random number slot
2nd : we declared a variable called "time!" and we made it equal 0
3rd : We used the random command putting the variable we declared at the top "num!" inside the bracket's. so what ever number is put in when using the command well be used to select a random number from 1- to what ever the number is for "num!"
4th We used a "IF" statement "if you don't know what that is look at the toolkit's help files. " Inside the bracket's we put the variable that equal's the random number command "run!" and have it check if it's equal to "1"
5th : If the variable "run!" did equal "1" then the block of code is run. So inside this block we declare a new variable called "total!" and this equal's the variable we declared earlier "time!" and then adds "1" to it. so in other word's making the variable "time!" equal "1"
6th we have the variable time equals the variable total. you should know by now why that is like that.
And that is it for that method. If you are wondering why we needed this method well when you jump normally you have some hang time and then come back down well this method just gives the player a little hang time. Of course you can add on to the code to make it have more hang time. Lets move on to the next method
**********************************************************************************
method 2: moveME() this method will let the player move in a direction while in the air
*method coded by slipknot42388*
```
***************************************************
method moveME()
{
  get(move$)
  If(move$=="LEFT")
  {
   push("NE","sam")
   push("E","sam")
   push("SE","sam")
  }
  ElseIf(move$=="RIGHT")
  {
   push("NW","sam")
   push("W","sam")
   push("SW","sam")
  }
  ElseIf(move$=="B")
  {
   get(move2$)
   push("N,N","sam")
    If(move2$=="LEFT")
    {
     push("NE","sam")
     push("E","sam")
     push("SE,"sam")
     push("S,S","sam")
    }
    ElseIf(move2$=="RIGHT")
    {
     push("NW","sam")
     push("W","sam")
     push("SW","sam")
     push("S,S","sam")
    }
  }
  Else
  {
   get(move$)
   If(move$=="LEFT")
   {
    push("E,E,E","sam")
   }
   ElseIF(move$=="RIGHT")
   {
    push("W,W,W","sam")
   }
  }
}
*******************************************
```
Ok there is the method for "moveME" lets take a look at what I have done
1st : I used the command get() if you don't know what this command does look it up in the toolkit's help files then I set a variable called "move$" inside the bracket's
2nd : I have it check if a button is pressed . Ok here you have to pay attention because this might get confusing
. In the first IF statement It check's if the "LEFT" key was pressed as it says above but what it really does is check if the "Right" key was pressed don't ask me why this is, but it is. I tried putting in "RIGHT" for it to move right , but for some reason this check's the left key instead of the right so you'll have to put in "LEFT" to get it to check if the right key is pressed and the vise versa for the left key.
Then you'll see I used the push()command to push the player in a ark like motion.
3rd : you probably seen I have it set to IF "move$" equal's "B" this is to create a double jump like move. So in other word's it sends the player up higher than they would normally jump.
4th : you'll see that there is another get() command with another variable "move2$" inside of it. So as the same before it'll be used to check if a button is pressed. "move2$" is being used for the right and left movement in the double jump.
5th you'll see a "else" command up there this is to just check if the left or right button is pressed down to move the player a few extra spaces while there still in the air.
there you have it that's the jump command. If your good at programing your probably shiting your self how easy it is to make a jump program
**********************************************************************************
And there you have it that is everything you'll need in the programing department. But what about the graphics I hear you say . This is easy all you have to do is set the player's north and and south graphics to the east graphics and there you have it a person who looks like there jumping easy enough. Then you'll need to make some graphics for the background . You know with a ground and a sky . Add thing's for the player to jump onto .
Now your probably asking yourself where do I set this program to run it. Well open your mainfile box in the toolkit editor. then go to the RPGCODE button then select the "Run time program" button then select the jump program. Then go down to the "run time program activation key" and click in the box and set it to what button you want to use. now save the mainfile and go play around with our new jumping player.
I'll be messing around with this some more to make some cool thing's for this type of game. I'll put it in the update for this tutorial. If you tweak any of the codes to make them run better let me know I'll be sure to put your's in the update.
Well this is all for now I hope this help people understand thing's a lot better on making a jump program
later on
Sean
