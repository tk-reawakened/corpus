---
kind: page
id: "mysticsoftware.net/mysticsoftware.net/resources/BattleSystem.prg"
site: "mysticsoftware.net"
title: "Final Attack: Fenix Battle System"
original_url: "http://mysticsoftware.net/resources/BattleSystem.prg"
written: null
date_confidence: "unknown"
updated: null
captured: ["20221201100009"]
author: null
repliers: []
authors: []
comments_present: 0
converter_version: "2"
source_captures:
  - {path: "wayback/mysticsoftware.net/resources/BattleSystem.prg", captured: "20221201100009", sha256: "0c267fa5bdf79a32681183b1ccf78e67911dacdc67303b4c53c3667c65efb237", wayback_url: "https://web.archive.org/web/20221201100009/http://mysticsoftware.net/resources/BattleSystem.prg"}
---

# Final Attack: Fenix Battle System

```
************************************************************
************************************************************
**********  Final Attack: Fenix Battle System   ************
************************************************************
************************************************************
#Midiplay("fight2.mid")
#Bitmap("CaveBG.bmp")
#SetPlayer
#LoadEnemy("Soldier")
#Setimage("BattleWindow.bmp",0,252,608,100)
#Savescreen()
#speed1!=PSpeed!
#speed2!=EneSpeed!
:start
#If(EneHp!>0)
{
#SetImageTransparent(eneBMP$,40,100,200,200,255,255,255)
}
#If(EneHp!<=0)
{
#SetImageTransparent("Enemydeath.bmp",40,100,200,200,0,0,0)
}
#PHpLevel!=PMaxHp!/3
#If(PHP!>PHpLevel!)
{
#SetImageTransparent(Pbmp$,400,100,200,200,255,255,255)
}
#If(PHp!<=PHpLevel!)
{
#SetimageTransparent("FenixHPLow.bmp",400,100,200,200,255,255,255)
}
#Color(15)
#fontsize(16)
#Text(3,18,"Enemy")
#Text(8,18,"HP/MaxHP")
#Text(22,18,"HP/MaxHP")
#Text(29,18,"Speed")
#Fontsize(22)
#IF(EneHp!<=0)
{
	#color(4)
	#EneHp!=0
}
#text(2,14,"<enemy$>")
#Text(6,14,"<EneHp!>/<EneMaxHP!>")
#Color(15)
#If(PHp!<=PHpLevel!)
{
	#color(44)
	#If(PHp!<=0)
	{
		#color(4)
		#PHp!=0
	}
}
#Text(12,14,"Fenix")
#Text(16,14,"<PHp!>/<PMaxHp!>")
#Text(21,14,"[          ]")
#Color(15)
#speed!=0
#While(speed!=0)
{
#If(PHP!<=0)
{
	#speed!=1
	#PlayerDeath!=1
	#Branch(:end)
}
#If(EneHP!<=0)
{
	#speed!=1
	#EnemyDeath!=1
	#Branch(:end)
}
#Delay(0.5)
#EneSpeed!=EneSpeed!+speed2!
#Pspeed!=Pspeed!+speed1!
#If(PSpeed!>=10){#Text(21,14,"[-          ")}
#If(Pspeed!>=20){#Text(21,14,"[--         ")}
#If(Pspeed!>=30){#Text(21,14,"[---        ")}
#If(Pspeed!>=40){#Text(21,14,"[----       ")}
#IF(Pspeed!>=50){#Text(21,14,"[-----     ")}
#If(Pspeed!>=60){#Text(21,14,"[------    ")}
#If(Pspeed!>=70){#Text(21,14,"[-------   ")}
#If(Pspeed!>=80){#text(21,14,"[--------  ")}
#IF(Pspeed!>=90){#Text(21,14,"[--------- ")}
#If(Pspeed!>=100)
{
#color(44)
#Wav("beep.wav")
#Text(21,14,"[--------]")
#delay(0.1)
#ColorRGB(0,200,0)
#Text(21,14,"[--------]")
#Delay(0.1)
#Color(44)
#Text(21,14,"[--------]")
#Delay(0.1)
#colorRGB(0,0,255)
#Wav("beep.wav")
#Text(21,14,"[--------]")
#Text(21,14,"[          ]"
#Color(15)
}
#If(PSpeed!>=100){#PlayerTurn}
#If(EneSpeed!>=100){#EnemyTurn}
}
#Method PlayerTurn()
{
#Color(15)
#Bwin("Your Turn!")
#Delay(1)
:pturn1
#pturn!=1
#While(pturn!=1)
{
#SetImageTransparent("Pwin.bmp",0,252,608,100,0,0,0)
#SetImageTransparent("Cursor1.bmp",100,272,16,16,255,255,255)
#Wait(bp$)
***** Controls *****
#If(bp$~="DOWN")
{
	#If(bp$~="ENTER")
	{
		#If(bp$~="UP")
		{
			#wav("beep.wav")
		}
	}
}
#If(bp$="UP")
{
	#Wav("Beep.wav")
}
#IF(bp$="DOWN")
{
	#Wav("Menu select.wav")
	#pturn!=2
	#Branch(:pturn2)
}
#If(bp$="ENTER")
{
	#Kill(dam!)
	#Dam!=PFp!-EneDp!
	#If(Dam!<=0)
	{
		#Dam!=1
	}
	#EneHp!=EneHp!-Dam!
	#Animation("FenixShooting.anm",400,100)
	#Delay(0.5)
	#Color(4)
	#Text(8,9,"<Dam!>")
	#Wav("fight.wav")
	#Delay(1)
	#Color(15)
	#Pspeed!=0
	#pturn!=0
	#Restorescreen
	#Branch(:start)
}
}
:pturn2
#While(pturn!=2)
{
#SetImageTransparent("Pwin.bmp",0,252,608,100,0,0,0)
#SetImageTransparent("Cursor1.bmp",100,288,16,16,255,255,255)
#Wait(bp$)
#Wav("Menu select.wav")
***** Controls *****
#If(bp$~="DOWN")
{
	#If(bp$~="ENTER")
	{
		#If(bp$~="UP")
		{
			#wav("beep.wav")
		}
	}
}
#If(bp$="UP")
{
	#pturn!=1
	#Branch(:pturn1)
}
#IF(bp$="DOWN")
{
	#pturn!=3
	#Branch(:pturn3)
}
#If(bp$="ENTER")
{
***************************
*******   To  Be  Done  ***
***************************
}
}
:pturn3
#While(pturn!=3)
{
#SetImageTransparent("Pwin.bmp",0,252,608,100,0,0,0)
#SetImageTransparent("Cursor1.bmp",100,304,16,16,255,255,255)
#Wait(bp$)
#Wav("Menu select.wav")
***** Controls *****
#If(bp$~="DOWN")
{
	#If(bp$~="ENTER")
	{
		#If(bp$~="UP")
		{
			#wav("beep.wav")
		}
	}
}
#If(bp$="UP")
{
	#pturn!=2
	#Branch(:pturn2)
}
#IF(bp$="DOWN")
{
	#pturn!=4
	#Branch(:pturn4)
}
#If(bp$="ENTER")
{
***************************
*******   To  Be  Done  ***
***************************
}
}
:pturn4
#While(pturn!=4)
{
#SetImageTransparent("Pwin.bmp",0,252,608,100,0,0,0)
#SetImageTransparent("Cursor1.bmp",100,320,16,16,255,255,255)
#Wait(bp$)
#Wav("Menu select.wav")
***** Controls *****
#If(bp$~="DOWN")
{
	#If(bp$~="ENTER")
	{
		#If(bp$~="UP")
		{
			#wav("beep.wav")
		}
	}
}
#If(bp$="UP")
{
	#pturn!=3
	#Branch(:pturn3)
}
#IF(bp$="DOWN")
{
	#Wav("beep.wav")
}
#If(bp$="ENTER")
{
	#pturn!=0
	#Speed!=1
	#Run!=1
	#Restorescreen
	#Branch(:end)
}
}
#method EnemyTurn()
{
	#Color(15)
	#Bwin("Enemy's Turn!")
	#DelaY(1)
	#Kill(dam!)
	#Dam!=EneFp!-PDp!
	#If(Dam!<=0)
	{
		#Dam!=1
	}
	#PHp!=PHp!-Dam!
	#Color(4)
	#Text(22,9,"<Dam!>")
	#Wav("fight.wav")
	#Color(15)
	#Delay(1)
	#EneSpeed!=0
	#Restorescreen
	#Branch(:start)
}
#Method SetPlayer()
{
	#Pbmp$="FenixBattle.bmp"
	#PHP!=50
	#PMaxHP!=50
	#PFp!=20
	#PDp!=5
	#PAmmo!=15
	#PMaxAmmo!=30
	#PSpeed!=12
	#Exp!=Exp!
	#Cash!=Cash!
}
#Method LoadEnemy(enemy$)
{
#If(enemy$=="Soldier")
{
	#EneBMP$="Soldier.bmp"
	#EneSpeed!=10
	#EneHP!=50
	#EneMaxHP!=50
	#EneFp!=10
	#EneDp!=2
	#EneMaxAmmo!=10
	#EneAmmo!=10
	#EneCash!=5
	#EneEXP!=5
	#EneNumTech!=1
	#EneTechRatio!=2
	#EneTech[1]!="Grenade"
}
}
#Method Bwin(text$)
{
	#getfontsize(font!)
	#Getcolor(r!,g!,b!)
	#ColorRGB(0,100,0)
	#FillRect(6,6,602,45)
	#ColorRGB(80,80,80)
	#DrawRect(2,2,605,49)
	#colorRGB(150,150,150)
	#DrawRect(3,3,604,48)
	#ColorRGB(220,220,220)
	#Drawrect(4,4,603,47)
	#ColorRGB(255,255,255)
	#DrawRect(5,5,602,46)
	#color(0)
	#Fontsize(30)
	#Text(1.55,1.5,"<text$>")
	#ColorRGB(r!,g!,b!)
	#Text(1.5,1.4,"<text$>")
	#fontsize(font!)
}
:end
#Mwincls
#if(EnemyDeath!==1)
{
#Bwin("")
#Color(0)
#Text(1.6,1.5,"<enemy$> has Died. You gained <EneExp!> Experience!")
#Color(15)
#Text(1.5,1.4,"<enemy$> has Died. You gained <EneExp!> Experience!")
#Exp!=Exp!+EneExp!
#Delay(3)
#Bwin("")
#Color(0)
#Text(1.6,1.5,"You found <EneCash!>$ on <enemy$>!")
#color(15)
#Text(1.5,1.4,"You found <EneCash!>$ on <enemy$>!")
#Cash!=Cash!+EneCash!
#Delay(3)
#EnemyDeath!=0
#End
}
#If(Run!==1)
{
#Bwin("You ran from Battle.")
#Losses!=Losses!+1
#DelaY(3)
#Kill(run!)
#Run!=0
#End
}
#IF(PlayerDeath!==1)
{
#Bwin("You have Died")
#Delay(3)
#PlayerDeath!=0
#End
}
```
