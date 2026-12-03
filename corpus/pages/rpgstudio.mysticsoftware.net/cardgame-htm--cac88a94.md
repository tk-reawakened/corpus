---
kind: page
id: "rpgstudio.mysticsoftware.net/rpgstudio.mysticsoftware.net/cardgame.htm"
site: "rpgstudio.mysticsoftware.net"
title: "INFO"
original_url: "http://www.rpgstudio.mysticsoftware.net/cardgame.htm"
written: null
date_confidence: "unknown"
updated: null
captured: ["20041212122538", "20041212122538"]
author: null
repliers: []
authors: []
comments_present: 0
converter_version: "2"
source_captures:
  - {path: "wayback/mysticsoftware.net/rpgstudio.mysticsoftware.net/cardgame.htm", captured: "20041212122538", sha256: "7a22e557d2434463a170c4fb980950b122b9d101dd8a85fc7e7c90019eb0d42e", wayback_url: "https://web.archive.org/web/20041212122538/http://www.rpgstudio.mysticsoftware.net/cardgame.htm"}
  - {path: "wayback/mysticsoftware.net/www.rpgstudio.mysticsoftware.net/cardgame.htm", captured: "20041212122538", sha256: "7a22e557d2434463a170c4fb980950b122b9d101dd8a85fc7e7c90019eb0d42e", wayback_url: "https://web.archive.org/web/20041212122538/http://www.rpgstudio.mysticsoftware.net/cardgame.htm"}
---

# INFO

Card Game
This is in the beginning of the card game. You can choose between six buttons, but you can only press three. So if you pressed three buttons, and if you find one sword, one arrow and a star. Then you have two bad and one good. But then you lose, because you need two good, two stars. This is all the buttons:
Bad buttons: Axe, Arrow and Sword.
Good buttons: Stars.
Other buttons: If you press on this button "?". Then you see if it have a good or a bad button in it. And after that the "pressed" button shows up on the button position.
![CardGame](cardgame2.bmp)
This is when you pressed two buttons and when you found one star and one bad button.
![CardGame](cardgame1.bmp)
You can play this game some times in the game. With NPC's and other characters.
This is the code:
*******************INFO******************
*First of all, the program begins. We *
*put the font ze to 15, and make the *
*screen blank with #bitmap(""). Then some*
*information about the card game. *
*****************************************
#fontsize(15)
#bitmap("")
#underline(on)
#Text(18,7,"Information:")
#underline(off)
#Text(12,8,"There is six buttons, but you can only press 3 of them.")
#Text(12,9,"You shall find two stars to win the game.")
#Text(12,10,"But if you find one star, one arrow and one sword, then you lose.")
#Text(12,11,"And when you pressed 3 buttons, the game ends.")
#Text(12,14,"Good buttons: Stars")
#Text(12,15,"Bad buttons: Swords, Axes and Arrows")
#wait()
:top
*******************INFO******************
*Lets use the :top, so we can branch *
*back to the beginning. Den see if we *
*found 2 stars, if not, that program *
*would be skipped. If we have two stars *
*then the game ends. After that, we see *
*if the player pressed 3 buttons (hit!<2*
*, if the player didn't, then run that *
*program. *
*****************************************
#done!=0
#bitmap("")
#ClearButtons()
#Text(30,20,"You found: <klar!>/2 stars.")
#Text(30,21,"You pressed: <hit!>/3 buttons.")
#if(klar!>=2)
{
#Text(15,10,"You found <klar!>/2 stars, and you")
#Text(15,11,"pressed <hit!>/3 buttons.")
#Text(15,12,"Very Good")
#wait()
#done!=1
#ClearButtons()
#run("empty.prg")
#end()
}
#if(hit!<=2)
{
*****start******
*******************INFO******************
*Here we put the buttons, if no buttons *
*where pressed before, then t equals to *
*0. And you can then press the buttons. *
*****************************************
#if (button1!=1)
{
#SetImage("button5.bmp",100,10,100,100)
}
#if (button1!=0)
{
#SetButton("button4.bmp",1,100,10,100,100)
}
****First button commands set*****
#if (button2!=1)
{
#SetImage("button5.bmp",250,10,100,100)
}
#if (button2!=0)
{
#SetButton("button4.bmp",2,250,10,100,100)
}
****Secound button commands set*****
#if (button3!=1)
{
#SetImage("button5.bmp",400,10,100,100)
}
#if (button3!=0)
{
#SetButton("button4.bmp",3,400,10,100,100)
}
****Third button commands set*****
#if (button4!=1)
{
#SetImage("button5.bmp",100,150,100,100)
}
#if (button4!=0)
{
#SetButton("button4.bmp",4,100,150,100,100)
}
****Fourth button commands set*****
#if (button5!=1)
{
#SetImage("button5.bmp",250,150,100,100)
}
#if (button5!=0)
{
#SetButton("button4.bmp",5,250,150,100,100)
}
****Fifth button commands set*****
#if (button6!=1)
{
#SetImage("button5.bmp",400,150,100,100)
}
#if (button6!=0)
{
#SetButton("button4.bmp",6,400,150,100,100)
}
*******************INFO******************
*This is the button start. If button 1 *
*was pressed, then run num!==1. And then*
*I use a random number, so that the *
*player wont find stars on the same *
*place all the time. And we showing a *
*picture of what we find untill the *
*player pressed ENTER, or another button*
*. And I use this command: #button1!=1 *
*so when the program num!==1 once run, *
*then it can't be run again: Because the*
*button is skiped in the top of the *
*program because of the #if command. *
*The same with the other buttons. *
*****************************************
#done!=0
#While(done!==0)
{
#mouseclick(x!,y!)
#CheckButton(x!,y!,num!)
#if (num!==1)
{
#random(3,result!)
#if(result!=1)
{
#SetImage("button1.bmp",100,10,100,100)
#hit!=hit!+1
#klar!=klar!+1
#Text(18,20,"You found a star, very good.")
#button1!=1
#wait()
#branch(:top)
}
#if(result!=2)
{
#SetImage("button2.bmp",100,10,100,100)
#hit!=hit!+1
#Text(18,20,"You found a sword, not good.")
#button1!=1
#wait()
#branch(:top)
}
#if(result!=3)
{
#SetImage("button3.bmp",100,10,100,100)
#hit!=hit!+1
#Text(18,20,"You found a arrow, not good.")
#button1!=1
#wait()
#branch(:top)
}
}
#if (num!==2) *********************************Two bad cards one good
{
#random(3,result!)
#if(result!=1)
{
#SetImage("button6.bmp",250,10,100,100)
#hit!=hit!+1
#Text(18,20,"You found a axe, not good.")
#button2!=1
#wait()
#branch(:top)
}
#if(result!=2)
{
#SetImage("button3.bmp",250,10,100,100)
#hit!=hit!+1
#Text(18,20,"You found a arrow, not good.")
#button2!=1
#wait()
#branch(:top)
}
#if(result!=3)
{
#SetImage("button1.bmp",250,10,100,100)
#hit!=hit!+1
#klar!=klar!+1
#Text(18,20,"You found a star, very good.")
#button2!=1
#wait()
#branch(:top)
}
}
#if (num!==3)*********************************Two bad cards one good
{
#random(3,result!)
#if(result!=1)
{
#SetImage("button3.bmp",400,10,100,100)
#hit!=hit!+1
#Text(18,20,"You found a arrow, not good.")
#button3!=1
#wait()
#branch(:top)
}
#if(result!=2)
{
#SetImage("button2.bmp",400,10,100,100)
#hit!=hit!+1
#Text(18,20,"You found a sword, not good.")
#button3!=1
#wait()
#branch(:top)
}
#if(result!=3)
{
#SetImage("button1.bmp",400,10,100,100)
#hit!=hit!+1
#klar!=klar!+1
#Text(18,20,"You found a star, very good.")
#button3!=1
#wait()
#branch(:top)
}
}
#if (num!==4)
{
#random(2,result!)
#if(result!=1)
{
#SetImage("button1.bmp",100,150,100,100)
#hit!=hit!+1
#klar!=klar!+1
#Text(18,20,"You found a star, very good.")
#button4!=1
#wait()
#branch(:top)
}
#if(result!=2)
{
#SetImage("button2.bmp",100,150,100,100)
#hit!=hit!+1
#Text(18,20,"You found a sword, not good.")
#button4!=1
#wait()
#branch(:top)
}
}
#if (num!==5)
{
#random(3,result!)
#if(result!=1)
{
#SetImage("button6.bmp",250,150,100,100)
#hit!=hit!+1
#Text(18,20,"You found a axe, not good.")
#button5!=1
#wait()
#branch(:top)
}
#if(result!=2)
{
#SetImage("button3.bmp",250,150,100,100)
#hit!=hit!+1
#Text(18,20,"You found a arrow, not good.")
#button5!=1
#wait()
#branch(:top)
}
#if(result!=3)
{
#SetImage("button1.bmp",250,150,100,100)
#hit!=hit!+1
#klar!=klar!+1
#Text(18,20,"You found a star, very good.")
#button5!=1
#wait()
#branch(:top)
}
}
#if (num!==6)
{
#random(3,result!)
#if(result!=1)
{
#SetImage("button3.bmp",400,150,100,100)
#hit!=hit!+1
#Text(18,20,"You found a arrow, not good.")
#button6!=1
#wait()
#branch(:top)
}
#if(result!=2)
{
#SetImage("button6.bmp",400,150,100,100)
#hit!=hit!+1
#Text(18,20,"You found a axe, not good.")
#button6!=1
#wait()
#branch(:top)
}
#if(result!=3)
{
#SetImage("button1.bmp",400,150,100,100)
#hit!=hit!+1
#klar!=klar!+1
#Text(18,20,"You found a star, very good.")
#button6!=1
#wait()
#branch(:top)
}
}
}*end of the while loop*
}
*****stop*******
*******************INFO******************
*If the player pressed 3 buttons and *
*did'nt find two stars, then the program*
*ends, and the player lose. *
*****************************************
#if(hit!>=3)
{
#Text(15,10,"You did'nt win. You found <klar!>/2 stars.")
#Text(15,11,"And you pressed <hit!>/3 buttons.")
#Text(15,12,"So you lose.")
#wait()
#done!=1
#ClearButtons()
#run("empty.prg")
#end()
}
