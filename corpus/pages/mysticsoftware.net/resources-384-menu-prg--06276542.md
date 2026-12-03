---
kind: page
id: "mysticsoftware.net/mysticsoftware.net/resources/384_menu.prg"
site: "mysticsoftware.net"
title: "Custom Menu Program"
original_url: "http://mysticsoftware.net/resources/384_menu.prg"
written: null
date_confidence: "unknown"
updated: null
captured: ["20221201091127"]
author: null
repliers: []
authors: []
comments_present: 0
converter_version: "2"
source_captures:
  - {path: "wayback/mysticsoftware.net/resources/384_menu.prg", captured: "20221201091127", sha256: "4aba4ed57e643b8ac7fa8a69e7e8fde5ab613fd1e943fe384edbe666295dcb70", wayback_url: "https://web.archive.org/web/20221201091127/http://mysticsoftware.net/resources/384_menu.prg"}
---

# Custom Menu Program

```
*****************************
***Custom Menu Program*******
***NEW!!! Version 1.15********
***Date: 1/27/06 5:47 P.M.***
*****************************
*Defines the method (duh.)
#method menu ()
{
	*Stores the previous location of the player before accessing the menu.
	#previousboard$=BoardTitle[1]$
	#previousx!=playerX[0]!
	#previousy!=playerY[0]!
	#previouslayer!=playerLayer[0]!
	*You may change this...
	#colorrgb (255,255,255)
	#clear
	*You may change the color of the border when fading...
:main
	*You may change the fade type...
	#fade (1)
	#bordercolor (255,255,255)
	#bordercolor (0,0,0)
	*DON'T TOUCH THIS PART!!!!!!!!!!!!!!!!!
	#gethp (playerHandle[0]$,playerHP[0]!)
	#getmaxhp (playerHandle[0]$,playerMaxHP[0]!)
	#gethp (playerHandle[1]$,playerHP[1]!)
	#getmaxhp (playerHandle[1]$,playerMaxHP[1]!)
	#gethp (playerHandle[2]$,playerHP[2]!)
	#getmaxhp (playerHandle[2]$,playerMaxHP[2]!)
	#gethp (playerHandle[3]$,playerHP[3]!)
	#getmaxhp (playerHandle[3]$,playerMaxHP[3]!)
	#gethp (playerHandle[4]$,playerHP[4]!)
	#getmaxhp (playerHandle[4]$,playerMaxHP[4]!)
	#getsmp (playerHandle[0]$,playerSMP[0]!)
	#getmaxsmp (playerHandle[0]$,playerMaxSMP[0]!)
	#getsmp (playerHandle[1]$,playerSMP[1]!)
	#getmaxsmp (playerHandle[1]$,playerMaxSMP[1]!)
	#getsmp (playerHandle[2]$,playerSMP[2]!)
	#getmaxsmp (playerHandle[2]$,playerMaxSMP[2]!)
	#getsmp (playerHandle[3]$,playerSMP[3]!)
	#getmaxsmp (playerHandle[3]$,playerMaxSMP[3]!)
	#getsmp (playerHandle[4]$,playerSMP[4]!)
	#getmaxsmp (playerHandle[4]$,playerMaxSMP[4]!)
	#getfp (playerHandle[0]$,playerFP[0]!)
	#getfp (playerHandle[1]$,playerFP[1]!)
	#getfp (playerHandle[2]$,playerFP[2]!)
	#getfp (playerHandle[3]$,playerFP[3]!)
	#getfp (playerHandle[4]$,playerFP[4]!)
	#getdp (playerHandle[0]$,playerDP[0]!)
	#getdp (playerHandle[1]$,playerDP[1]!)
	#getdp (playerHandle[2]$,playerDP[2]!)
	#getdp (playerHandle[3]$,playerDP[3]!)
	#getdp (playerHandle[4]$,playerDP[4]!)
	#getlevel (playerHandle[0]$,playerLevel[0]!)
	#getlevel (playerHandle[1]$,playerLevel[1]!)
	#getlevel (playerHandle[2]$,playerLevel[2]!)
	#getlevel (playerHandle[3]$,playerLevel[3]!)
	#getlevel (playerHandle[4]$,playerLevel[4]!)
	#getgp (gp!)
	*Go ahead, change it now.
	#fontsize (24)
	#text (11,1,"Pause Menu")
	*Displays player info now!
	*Now doesn't display info if a certain player isn't on certain slots.
	#fontsize (16)
	#if (playerHandle[0]$~="")
	{
		#colorrgb (255,0,0)
		#text (1.5,2.25,"<playerHandle[0]$>")
		#text (7.5,2.25,"Level <playerLevel[0]!>")
		#text (1.5,3,"HP: <playerHP[0]!>/<playerMaxHP[0]!>")
		#text (1.5,3.75,"SMP: <playerSMP[0]!>/<playerMaxSMP[0]!>")
		#text (7.5,3,"Attack: <playerFP[0]!>")
		#text (7.5,3.75,"Defense: <playerDP[0]!>")
	}
	*Aww, c'mon! Common sense, guys. The color changes for every player!!!!
	#if (playerHandle[1]$~="")
	{
		#colorrgb (0,255,0)
		#text (1.5,5,"<playerHandle[1]$>")
		#text (7.5,5,"Level <playerLevel[1]!>")
		#text (1.5,5.75,"HP: <playerHP[1]!>/<playerMaxHP[1]!>")
		#text (1.5,6.5,"SMP: <playerSMP[1]!>/<playerMaxSMP[1]!>")
		#text (7.5,5.75,"Attack: <playerFP[1]!>")
		#text (7.5,6.5,"Defense: <playerDP[1]!>")
	}
	#if (playerHandle[2]$~="")
	{
		#colorrgb (0,0,255)
		#text (1.5,8,"<playerHandle[2]$>")
		#text (7.5,8,"Level <playerLevel[2]!>")
		#text (1.5,8.75,"HP: <playerHP[2]!>/<playerMaxHP[2]!>")
		#text (1.5,9.5,"SMP: <playerSMP[2]!>/<playerMaxSMP[2]!>")
		#text (7.5,8.75,"Attack: <playerFP[2]!>")
		#text (7.5,9.5,"Defense: <playerDP[2]!>")
	}
	#if (playerHandle[3]$~="")
	{
		#colorrgb (255,255,0)
		#text (1.5,10.75,"<playerHandle[3]$>")
		#text (7.5,10.75,"Level <playerLevel[3]!>")
		#text (1.5,11.5,"HP: <playerHP[3]!>/<playerMaxHP[3]!>")
		#text (1.5,12.25,"SMP: <playerSMP[3]!>/<playerMaxSMP[3]!>")
		#text (7.5,11.5,"Attack: <playerFP[3]!>")
		#text (7.5,12.25,"Defense: <playerDP[3]!>")
	}
	#if (playerHandle[4]$~="")
	{
		#colorrgb (0,255,255)
		#text (1.5,14,"<playerHandle[4]$>")
		#text (7.5,14,"Level <playerLevel[4]!>")
		#text (1.5,14.75,"HP: <playerHP[4]!>/<playerMaxHP[4]!>")
		#text (1.5,15.5,"SMP: <playerSMP[4]!>/<playerMaxSMP[4]!>")
		#text (7.5,14.75,"Attack: <playerFP[4]!>")
		#text (7.5,15.5,"Defense: <playerDP[4]!>")
	}
	#if (gp!=0)
	{
			#colorrgb (255,255,255)
			#text (1.5,20,"You have no money!")
	}
	#if (gp!>0)
	{
		#colorrgb (255,255,255)
		#text (1.5,20,"GP: <gp!>")
	}
	#done!=0
	*Makes buttons. Change the graphics if you like.
	#setbutton ("button_items.GIF",0,520,1,60,60)
	#setbutton ("button_players.GIF",1,520,75,60,60)
	#setbutton ("button_save.GIF",2,520,150,60,60)
	#setbutton ("button_cheat.GIF",3,520,225,60,60)
	#setbutton ("button_return.GIF",4,520,300,60,60)
	#setbutton ("button_quit.GIF",5,520,375,60,60)
	*Waits for you to click. (CLICK NOW!!!)
	#while (done!=0)
	{
		#mouseclick (x!,y!)
		#checkbutton (x!,y!,click!)
		#if (click!=0)
		{
			#done!=1
			#bordercolor (255,255,255)
			#bordercolor (0,0,0)
			*Item Button Click
			#internalmenu (1)
			#branch (:main)
		}
		#if (click!=1)
		{
			#done!=1
			#bordercolor (255,255,255)
			#bordercolor (0,0,0)
			*Player Button Click
			#prompt ("What will you do? Check [status], [equip]/remove items, or check/use [abilities]? Type nothing/anything else to cancel",player$)
			#if (player$="status")
			{
				*Want to check players status
				#internalmenu (3)
				#branch (:main)
			}
			#if (player$="equip")
			{
				*Equip/remove items
				#internalmenu (2)
				#branch (:main)
			}
			#if (player$="abilities")
			{
				*Check/use abilities
				#internalmenu (4)
				#branch (:main)
			}
			#branch (:main)
		}
		#if (click!=2)
		{
			*Save Game
			#done!=1
			#dirsav (dest$)
			#if (dest$~="CANCEL")
			{
				#save (dest$)
			}
			#bordercolor (255,255,255)
			#bordercolor (0,0,0)
			#mwin ("Game Saved!")
			#wait
			#mwincls
			#branch (:main)
		}
		#if (click!=3)
		{
			*Cheater! Cheat System. Edit cheats and passwords if you like.
			#done!=1
			#prompt ("Type a cheat word.",cheat$)
			#if (cheat$="Monopoly")
			{
				#bordercolor (255,255,255)
				#bordercolor (0,0,0)
				#givegp (1000000)
				#mwin ("Received 1,000,000 GP!!!")
				#wait
				#mwincls
				#branch (:main)
			}
			#if (cheat$="Elixir")
			{
				#bordercolor (255,255,255)
				#bordercolor (0,0,0)
				#inn
				#mwin ("All players restored to full energy!!!")
				#wait
				#mwincls
				#branch (:main)
			}
			#if (cheat$="Superman")
			{
				#bordercolor (255,255,255)
				#bordercolor (0,0,0)
				#giveexp (playerHandle[0]$,10000)
				#giveexp (playerHandle[1]$,10000)
				#giveexp (playerHandle[2]$,10000)
				#giveexp (playerHandle[3]$,10000)
				#giveexp (playerHandle[4]$,10000)
				#inn
				#mwin ("All players get 10,000 additional experience points!!!!")
				#wait
				#mwincls
				#branch (:main)
			}
			#branch (:main)
		}
		#if (click!=4)
		{
			#done!=1
			#send (previousboard$,previousx!,previousy!,previouslayer!)
			#end
		}
		#if (click!=5)
		{
			#dos
		}
	}
}
#menu
```
