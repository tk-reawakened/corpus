---
kind: page
id: "mysticsoftware.net/mysticsoftware.net/test.php?file=files/scrolltext.prg&mode=6"
site: "mysticsoftware.net"
title: "Scrolling text method version 2.0 made"
original_url: "http://www.mysticsoftware.net/test.php?mode=6&file=files/scrolltext.prg"
written: null
date_confidence: "unknown"
updated: null
captured: ["20040818023305"]
author: null
repliers: []
authors: []
comments_present: 0
f_notes: "x! can be set at a negative so the text scrolls"
converter_version: "2"
source_captures:
  - {path: "wayback/mysticsoftware.net/test.php__mode_6_file_files_2Fscrolltext.prg", captured: "20040818023305", sha256: "523c27824db3ad4994e0f81586db859677cb9052d96bcb443e5d2156254fcb37", wayback_url: "https://web.archive.org/web/20040818023305/http://www.mysticsoftware.net/test.php?mode=6&file=files%2Fscrolltext.prg"}
---

# Scrolling text method version 2.0 made

*****************************************************
*Scrolling text method version 2.0 made *
*by Jer1400 on Febuary 12th 2002 *
*between the times of 6:08pm and 6:17pm. *
*(Said like the guy on "Unsolved Mysteries".) *
*****************************************************
*Updates: *
*Added left and right scrolling. *
*Changed format so it will be easier to remember. *
*Added codes so it "kills" all of the variables *
*when it is done. *
*****************************************************
*Direction$-put either up, down, right or left here.*
*Speed!-put 1-5 here, 5=the fastest, 1=the slowest. *
*****************************************************
*For best quality: *
*Fontsize should be set at 12. *
*If scrolling down, put y! at 0. *
*If scrolling up, put y! at 30. *
*If scrolling right, put x! at a location *
*depending on how long the text is. *
*If scrolling left, put x! at a location *
*depending on how long the text is. *
*****************************************************
*x! can be set at a negative so the text scrolls *
*on to, and then off of, the screen. *
*****************************************************
*If you do not use the default settings *
*above, then you will have to tweak the *
*program a bit to get it to look right. *
*****************************************************
*Old versions: *
*****************************************************
*Scrolling text method version 1.0 made *
*by Jer1400 on Febuary 11th 2002 *
*between the times of 1:48pm and 2:05pm. *
*(Said like the guy on "Unsolved Mysteries".) *
*****************************************************
*Direction$-put either up or down here. *
*Speed!-put 1-5 here, 5=the fastest, 1=the slowest. *
*****************************************************
*For best quality: *
*Fontsize should be set at 12. *
*If scrolling down, put y! at 0. *
*If scrolling up, put y! at 30. *
*****************************************************
*If you do not use the default settings *
*above, then you will have to tweak the *
*program a bit to get it to look right. *
*****************************************************
#method scrolltext(text$,direction$,speed!,x!,y!)
#if(direction$=up)
#clear()
#count!=0
:text
#count!=count!+1
#if(count!=30)
#kill(count!)
#kill(x!)
#kill(y!)
#kill(direction$)
#kill(speed!)
#kill(text$)
*************************************************
*Change the #done to #run to run another program*
*that uses my scrolling text method if you want *
*another message to scroll after the first one *
*scrolls to the end of the screen. *
*************************************************
#done()
#y!=y!-1
#color(15)
#text(x!,y!,text$)
#if(speed!=1)
#delay(.5)
#if(speed!=2)
#delay(.4)
#if(speed!=3)
#delay(.3)
#if(speed!=4)
#delay(.2)
#if(speed!=5)
#delay(.1)
#color(0)
#text(x!,y!,text$)
#branch(:text)
#if(direction$=down)
#clear()
#count!=0
:text2
#count!=count!+1
#if(count!=30)
#kill(count!)
#kill(x!)
#kill(y!)
#kill(direction$)
#kill(speed!)
#kill(text$)
*************************************************
*Change the #done to #run to run another program*
*that uses my scrolling text method if you want *
*another message to scroll after the first one *
*scrolls to the end of the screen. *
*************************************************
#done()
#y!=y!+1
#color(15)
#text(x!,y!,text$)
#if(speed!=1)
#delay(.5)
#if(speed!=2)
#delay(.4)
#if(speed!=3)
#delay(.3)
#if(speed!=4)
#delay(.2)
#if(speed!=5)
#delay(.1)
#color(0)
#text(x!,y!,text$)
#branch(:text2)
#if(direction$=right)
#clear()
#count!=0
:text3
#count!=count!+1
#if(count!=60)
#kill(count!)
#kill(x!)
#kill(y!)
#kill(direction$)
#kill(speed!)
#kill(text$)
*************************************************
*Change the #done to #run to run another program*
*that uses my scrolling text method if you want *
*another message to scroll after the first one *
*scrolls to the end of the screen. *
*************************************************
#done()
#x!=x!+1
#color(15)
#text(x!,y!,text$)
#if(speed!=1)
#delay(.5)
#if(speed!=2)
#delay(.4)
#if(speed!=3)
#delay(.3)
#if(speed!=4)
#delay(.2)
#if(speed!=5)
#delay(.1)
#color(0)
#text(x!,y!,text$)
#branch(:text3)
#if(direction$=left)
#clear()
#count!=0
:text4
#count!=count!+1
#if(count!=60)
#kill(count!)
#kill(x!)
#kill(y!)
#kill(direction$)
#kill(speed!)
#kill(text$)
*************************************************
*Change the #done to #run to run another program*
*that uses my scrolling text method if you want *
*another message to scroll after the first one *
*scrolls to the end of the screen. *
*************************************************
#done()
#x!=x!-1
#color(15)
#text(x!,y!,text$)
#if(speed!=1)
#delay(.5)
#if(speed!=2)
#delay(.4)
#if(speed!=3)
#delay(.3)
#if(speed!=4)
#delay(.2)
#if(speed!=5)
#delay(.1)
#color(0)
#text(x!,y!,text$)
#branch(:text4)
****************************************************
*------ ------ ---- -- - - ---- ---- *
* ! ! ! ! ! ! ! ! !! ! *
* ! !-- ! / ! !----! ! !! ! *
* ! ! ! \ ! ! ! !! ! *
*--/ ------ ! \ ----- ! ---- ---- *
****************************************************
