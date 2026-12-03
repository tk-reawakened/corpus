---
kind: page
id: "mysticsoftware.net/mysticsoftware.net/test.php?file=files/chrizmethods.prg&mode=6"
site: "mysticsoftware.net"
title: "Chriz\\'s Method Pack Version 1 BETA"
original_url: "http://www.mysticsoftware.net/test.php?mode=6&file=files/chrizmethods.prg"
written: null
date_confidence: "unknown"
updated: null
captured: ["20040818023207"]
author: null
repliers: []
authors: []
comments_present: 0
converter_version: "2"
source_captures:
  - {path: "wayback/mysticsoftware.net/test.php__mode_6_file_files_2Fchrizmethods.prg", captured: "20040818023207", sha256: "f9502c840bab0cb2fa97591fe718096841611f776bd421be8efa8a2ee1d3b86e", wayback_url: "https://web.archive.org/web/20040818023207/http://www.mysticsoftware.net/test.php?mode=6&file=files%2Fchrizmethods.prg"}
---

# Chriz\'s Method Pack Version 1 BETA

*********************************
*Current Methods: 6
*
* Special Thanks to Stalfospk *********
*********************************
****** (( Get Character Stats )) ******
#Method GetPlayerStats(Handle1$,Handle2$,Handle3$,Handle4$,Handle5$)
* Replace HandleX$ above with your characters handles.
* the naming should go from the first player to the last.
******** First Players Stats ***********
#GetHP("Handle1$",hp1!)
#GetMaxHP("Handle1$",maxhp1!)
#GetSMP("Handle1$",smp1!)
#GetMaxSMP("Handle1$",maxsmp1!)
#GetFP("Handle1$",fp1!)
#GetDP("Handle1$",dp1!)
#GetLevel("Handle1$",lvl1!)\
******** Second Players Stats **********
#GetHP("Handle2$",hp2!)
#GetMaxHP("Handle2$",maxhp2!)
#GetSMP("Handle2$",smp2!)
#GetMaxSMP("Handle2$",maxsmp2!)
#GetFP("Handle2$",fp2!)
#GetDP("Handle2$",dp2!)
#GetLevel("Handle2$",lvl2!)
********* Third Players Stats **********
#GetHP("Handle3$",hp3!)
#GetMaxHP("Handle3$",maxhp3!)
#GetSMP("Handle3$",smp3!)
#GetMaxSMP("Handle3$",maxsmp3!)
#GetFP("Handle3$",fp3!)
#GetDP("Handle3$",dp3!)
#GetLevel("Handle3$",lvl3!)
********* Fourth Players Stats **********
#GetHP("Handle4$",hp4!)
#GetMaxHP("Handle4$",maxhp4!)
#GetSMP("Handle4$",smp4!)
#GetMaxSMP("Handle4$",maxsmp4!)
#GetFP("Handle4$",fp4!)
#GetDP("Handle4$",dp4!)
#GetLevel("Handle4$",lvl4!)
********* Fifth Players Stats *************
#GetHP("Handle5$",hp1!)
#GetMaxHP("Handle5$",maxhp1!)
#GetSMP("Handle5$",smp1!)
#GetMaxSMP("Handle5$",maxsmp1!)
#GetFP("Handle5$",fp1!)
#GetDP("Handle5$",dp1!)
#GetLevel("Handle5$",lvl1!)
**********************************
******* (( Inn Method )) *************
* Make sure you customize this program*
* to suit your needs *****************
**********************************
#Method CallInn()
#mwin(" Welcome <name$> How are you today? ")
#mwin(" Would you like to stay its only 10 GP... ")
#wait(a$)
#mwincls()
#GetGP(money!)
:top
#mwin(" Current GP: <money!> ")
@
#mwin(" 1- Yes ")
#mwin(" 2- No ")
#wait(result!)
#mwincls()
#If(result!==1)
#If(money!>10)
#mwin(" Sorry.... You don\'t have enough GP ")
#mwin(" Come Again ")
#wait(a$)
#mwincls()
#Branch(:top)
#If(money!<=10)
#TakeGP(10)
#mwin("Thank You.... Have a nice stay! ")
#wait(a$)
#mwincls()
#fade(3)
#If(result!==2)
#mwin(" You aren\'t staying with us tonight? ")
#mwin(" Thats too bad... Come Again! ")
#wait(a$)
#mwincls()
#Kill(result!)
#done()
********************************
***** (( Map Method ))*************
#Method Map()
#mwin(" View your map? ")
#mwin(" 1- Yes ")
#mwin(" 2- No ")
#wait(result!)
#mwincls()
#If(result!==1)
* Configure this part of the section, make sure your board has a title
* also the number between the [ and ] is the board layer.
*#Bitmap("MAPIMAGE")
*#Text(1,1," Your location: <boardtitle[0]> ")
#If(result!==2)
#mwin(" Closing Map... ")
#wait(a$)
#mwincls()
#Kill(result!)
#done()
*********************************
*** (( Border FLash )) **************
#Method BorderFlash()
#FlashSwitch!=0 * Change 0 to 1 to keep flash repeating forever
**********************************
#If(FlashSwitch!=0)
#BorderColor(0,0,0) * These create a small color flash around the border
#BorderColor(45,45,45)
#BorderColor(255,255,255)
#BorderColor(0,0,0)
#BorderColor(45,45,45)
#BorderColor(255,255,255)
#BorderColor(0,0,0)
#If(FlashSwitch!=1)
:Top
#BorderColor(0,0,0) * These create a small color flash around the border forever
#BorderColor(45,45,45)
#BorderColor(255,255,255)
#BorderColor(0,0,0)
#BorderColor(45,45,45)
#BorderColor(255,255,255)
#BorderColor(0,0,0)
#Branch(:Top)
*************************************
******* (( XAttackAll )) ********************
#Method XAttackAll ()
#AttackAllDamage!= * After the = set amount of damage attack all does.
#DrainAllDamage!= * After the= Set amount of SMP is taken from all enemies.
*---------------------------------------------------------
#AttackAll(AttackAllDamage!)
#DrainAll(DrainAllDamage!)
*--------------------------------------------------------
This attack does AttackAll and Drain All together.
***************************************
******** (( Cheat Menu )) ****************
#Method CheatMenu
#Prompt(" Type in cheat code... ",code$) * Configure
#If(code$==CODE NAME) * Change CODE NAME to what the user has to type in to
activate the code
* CODE ACTIONS * Change CODE ACTIONS to what the code does
when the user types in the CODE NAME.
*****************************************
