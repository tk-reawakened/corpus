---
kind: page
id: "mysticsoftware.net/mysticsoftware.net/resources/Jer1400s_Duck.prg"
site: "mysticsoftware.net"
title: "#bordercolor(0,0,0)"
original_url: "http://mysticsoftware.net/resources/Jer1400s_Duck.prg"
written: null
date_confidence: "unknown"
updated: null
captured: ["20221201094320"]
author: null
repliers: []
authors: []
comments_present: 0
converter_version: "2"
source_captures:
  - {path: "wayback/mysticsoftware.net/resources/Jer1400s_Duck.prg", captured: "20221201094320", sha256: "6e73006f87d07e9812090b34608c4fb8ad9cff36cf346ed7554e8b0b06f190e4", wayback_url: "https://web.archive.org/web/20221201094320/http://mysticsoftware.net/resources/Jer1400s_Duck.prg"}
---

# #bordercolor(0,0,0)

```
#bordercolor(0,0,0)
#clear()
#font("MGI Archon")
#bold("on")
#fontsize(90)
#colorrgb(255,255,0)
#fillrect(30,10,110,90)
#x!=70
#x2!=30
#x3!=70
#x4!=110
#color(0)
#while(x!>29)
{
#drawline(x!,10,x2!,90)
#drawline(x3!,10,x4!,90)
#x!=x!-1
#x2!=x2!-1
#x3!=x3!+1
#x4!=x4!+1
}
#color(15)
#drawline(70,10,30,90)
#drawline(70,10,110,90)
#drawline(30,90,111,90)
#color(0)
#text(1.65,1.15,"!")
#color(15)
#fontsize(110)
#text(2.1,1,"WARNING")
#font("arial black")
#bold("off")
#fontsize(20)
#drawrect(30,100,578,260)
#text(2.7,6,"Due to the flashing lights and colors in this show it is a possibility that")
#text(2.7,7,"a seizure will happen. If you have had a history of seizures it's advised")
#text(2.7,8,"that you exit this program now. If you choose to watch this show you're")
#text(2.7,9,"doing so at your own risk and are fully responsible for anything that")
#text(2.7,10,"happens. I will not be held accountable or responsible for anything that")
#text(2.7,11,"occurs durring or after the show. By choosing yes you are saying that")
#text(2.7,12,"you have read, understand, and agree to this. If you have not read, do")
#text(2.7,13,"not understand, or do not agree with these guide lines you must exit.")
#fontsize(40)
#text(1,7.6,"           Do you wish to continue?")
#fontsize(60)
#text(2,6,"        Yes     No")
#i$=""
#spot!=1
#c!=255
#x!=169
#x2!=260
#cm!=1
#c!=255
#while(i$~="ENTER")
{
#get(i$)
#if(c!>255){#cm!=-1}
#if(c!<0){#cm!=1}
#c!=c!+cm!
#colorrgb(c!,c!,c!)
#drawrect(x!,313,x2!,350)
#if(i$="LEFT")
{
#if(spot!=1)
{
#spot!=2
#color(0)
#drawrect(x!,313,x2!,350)
#x!=x!+161
#x2!=x2!+135
}
}
#if(i$="RIGHT")
{
#if(spot!=2)
{
#spot!=1
#color(0)
#drawrect(x!,313,x2!,350)
#x!=x!-161
#x2!=x2!-135
}
}
}
#if(spot!=2){#dos()}
#y!=0
#y2!=352
#c!=0
#while(y!<166)
{
#colorrgb(c!,c!,c!)
#drawline(0,y!,608,y!)
#drawline(0,y2!,608,y2!)
#y!=y!+1
#y2!=y2!-1
#c!=c!+1
}
#x!=0
#x2!=608
#while(x!<305)
{
#drawcircle(x!,176,10,90,270)
#drawcircle(x2!,176,10,270,90)
#x!=x!+1
#x2!=x2!-1
}
#for(r!=1; r!<11; r!=r!+1)
{
#fillcircle(304,176,r!)
#delay(.01)
}
#savescreen()
#font("Arial Black")
#fontsize(60)
#i$=""
#cm!=1
#c!=255
#while(i$="")
{
#get(i$)
#if(c!>255){#cm!=-1}
#if(c!<0){#cm!=1}
#c!=c!+cm!
#colorrgb(c!,c!,c!)
#text(3.5,2.3,"Welcome to")
#text(1.5,3.5,"Jer1400's Spectacular")
#text(2.9,4.7,"Graphics Show")
}
#restorescreen()
#y!=0
#y2!=352
#for(c!=255; y!<180; c!=c!-2)
{
#colorrgb(c!,c!,c!)
#drawline(0,y!,608,y!)
#drawline(0,y2!,608,y2!)
#y!=y!+2
#y2!=y2!-2
}
#for(c!=0; c!<40; c!=c!+1)
{
#color!=255
#random(608,x!)
#random(352,y!)
#if(x!<100){#x!=100}
#if(x!>508){#x!=508}
#if(y!<100){#y!=100}
#if(y!>252){#y!=252}
#for(r!=1; r!<101; r!=r!+2)
{
#colorrgb(color!,color!,color!)
#drawcircle(x!,y!,r!)
#color!=color!-5
}
}
#color(0)
#x!=0
#x2!=8
#x3!=600
#x4!=608
#y!=32
#y2!=320
#y3!=0
#y4!=352
#fillrect(x!,0,x2!,y!)
#fillrect(x3!,352,x4!,y2!)
#while(switch!<11)
{
#while(bars!<37)
{
#bars!=bars!+1
#x!=x!+16
#x2!=x2!+16
#x3!=x3!-16
#x4!=x4!-16
#fillrect(x!,y3!,x2!,y!)
#fillrect(x3!,y4!,x4!,y2!)
}
#x!=0
#x2!=8
#x3!=600
#x4!=608
#bars!=0
#switch!=switch!+1
#y!=y!+32
#y2!=y2!-32
#y3!=y3!+32
#y4!=y4!-32
#fillrect(x!,y3!,x2!,y!)
#fillrect(x3!,y4!,x4!,y2!)
}
#kill(x!)
#kill(x2!)
#kill(x3!)
#kill(x4!)
#kill(y!)
#kill(y2!)
#kill(y3!)
#kill(y4!)
#kill(switch!)
#kill(bars!)
#kill(type!)
#for(c!=0; c!<255; c!=c!+1)
{
#colorrgb(c!,c!,c!)
#bordercolor(c!,c!,c!)
#fillrect(0,0,608,352)
}
#r!=140
#g!=20
#b!=250
#rm!=1
#gm!=1
#bm!=1
#mx!=8
#my!=8
#while(p!<3150)
{
#random(3,bc!)
#if(bc!=1){#bordercolor(255,0,0)}
#if(bc!=2){#bordercolor(0,255,0)}
#if(bc!=3){#bordercolor(0,0,255)}
#if(r!>255){#rm!=-1}
#if(r!<0){#rm!=1}
#if(g!>255){#gm!=-1}
#if(g!<0){#gm!=1}
#if(b!>255){#bm!=-1}
#if(b!<0){#bm!=1}
#r!=r!+rm!
#g!=g!+gm!
#b!=b!+bm!
#colorrgb(r!,g!,b!)
#drawline(x!,y!,x2!,y2!)
#p!=p!+1
#if(x!<10){#mx!=8}
#if(x!>598){#mx!=-8}
#if(y!<10){#my!=8}
#if(y!>342){#my!=-8}
#x!=x!+mx!
#y!=y!+my!
#x2left!=x!+18
#x2right!=x!-18
#y2up!=y!+18
#y2down!=y!-18
#tx!=x!-x2!
#if(tx!>10){#mx3!=1}
#if(tx!>20){#mx3!=2.5}
#if(tx!>30){#mx3!=4}
#if(tx!>40){#mx3!=5.5}
#if(tx!>50){#mx3!=7}
#if(tx!>60){#mx3!=9}
#if(tx!>70){#mx3!=11}
#if(tx!<-10){#mx4!=1}
#if(tx!<-20){#mx4!=-2.5}
#if(tx!<-30){#mx4!=-4}
#if(tx!<-40){#mx4!=-5.5}
#if(tx!<-50){#mx4!=-7}
#if(tx!<-60){#mx4!=-9}
#if(tx!<-70){#mx4!=-11}
#ty!=y!-y2!
#if(ty!>10){#my3!=1}
#if(ty!>20){#my3!=2.5}
#if(ty!>30){#my3!=4}
#if(ty!>40){#my3!=5.5}
#if(ty!>50){#my3!=7}
#if(ty!>60){#my3!=9}
#if(ty!>70){#my3!=11}
#if(ty!<-10){#my4!=-1}
#if(ty!<-20){#my4!=-2.5}
#if(ty!<-30){#my4!=-4}
#if(ty!<-40){#my4!=-5.5}
#if(ty!<-50){#my4!=-7}
#if(ty!<-60){#my4!=-9}
#if(ty!<-70){#my4!=-11}
#if(x2!<x2left!){#mx2!=mx3!}
#if(x2!>x2right!){#mx2!=mx4!}
#if(y2!<y2up!){#my2!=my3!}
#if(y2!>y2down!){#my2!=my4!}
#y2!=y2!+my2!
#x2!=x2!+mx2!
}
#bordercolor(0,0,255)
#r!=0
#g!=0
#while(r!<256)
{
#bordercolor(r!,g!,255)
#r!=r!+1
#g!=g!+1
#for(f!=0; f!<16; f!=f!+1)
{
*moo
}
}
#bordercolor(255,255,255)
#for(y!=0; y!<352; y!=y!+6)
{
#for(x!=0; x!<608; x!=x!+6)
{
#getpixel(x!,y!,r!,g!,b!)
#colorrgb(r!,g!,b!)
#x2!=x!+5
#y2!=y!+5
#fillrect(x!,y!,x2!,y2!)
}
}
#for(y!=0; y!<352; y!=y!+11)
{
#for(x!=0; x!<608; x!=x!+11)
{
#getpixel(x!,y!,r!,g!,b!)
#colorrgb(r!,g!,b!)
#x2!=x!+10
#y2!=y!+10
#fillrect(x!,y!,x2!,y2!)
}
}
#for(y!=0; y!<352; y!=y!+26)
{
#for(x!=0; x!<608; x!=x!+26)
{
#getpixel(x!,y!,r!,g!,b!)
#colorrgb(r!,g!,b!)
#x2!=x!+25
#y2!=y!+25
#fillrect(x!,y!,x2!,y2!)
}
}
#for(y!=0; y!<352; y!=y!+46)
{
#for(x!=0; x!<608; x!=x!+46)
{
#getpixel(x!,y!,r!,g!,b!)
#colorrgb(r!,g!,b!)
#x2!=x!+45
#y2!=y!+45
#fillrect(x!,y!,x2!,y2!)
}
}
#for(y!=0; y!<352; y!=y!+76)
{
#for(x!=0; x!<608; x!=x!+76)
{
#getpixel(x!,y!,r!,g!,b!)
#colorrgb(r!,g!,b!)
#x2!=x!+75
#y2!=y!+75
#fillrect(x!,y!,x2!,y2!)
}
}
#for(y!=0; y!<352; y!=y!+106)
{
#for(x!=0; x!<608; x!=x!+106)
{
#getpixel(x!,y!,r!,g!,b!)
#colorrgb(r!,g!,b!)
#x2!=x!+105
#y2!=y!+105
#fillrect(x!,y!,x2!,y2!)
}
}
#color(15)
#fillrect(0,0,608,352)
#for(c!=255; c!>-1; c!=c!-1)
{
#bordercolor(c!,c!,c!)
#colorrgb(c!,c!,c!)
#fillrect(0,0,608,352)
}
#f!=0
#while(f!<50)
{
#f!=f!+1
#random(608,x!)
#random(5,speed!)
#speed!=speed!+3
#random(200,height!)
#height!=height!+50
#for(ly!=355; ly!>height!; ly!=ly!-speed!)
{
#color(15)
#fillcircle(x!,ly!,3)
#colorrgb(128,128,128)
#drawcircle(x!,ly!,4!)
#color(0)
#fillcircle(x!,ly!,5)
#random(2,mx!)
#random(4,rl!)
#if(rl!=1){#x!=x!+mx!}
#if(rl!=2){#x!=x!-mx!}
}
#r!=0
#g!=0
#b!=0
#random(7,color!)
#if(color!=1){#b!=255}
#if(color!=2){#r!=215}
#if(color!=3){#r!=255}
#if(color!=4){#g!=230}
#if(color!=5)
{
#r!=225
#g!=225
#b!=255
}
#if(color!=6)
{
#r!=255
#g!=255
}
#if(color!=7)
{
#g!=130
#b!=130
}
#colorrgb(r!,g!,b!)
#random(3,rm!)
#rm!=rm!+1
#random(30,radius!)
#radius!=radius!+50
#for(r!=0; r!<radius!; r!=r!+rm!)
{
#drawcircle(x!,ly!,r!)
}
#bordercolor(r!,g!,b!)
#delay(.05)
#color(0)
#bordercolor(0,0,0)
#for(r!=radius!; r!>0; r!=r!-1)
{
#drawcircle(x!,ly!,r!)
}
}
}
#x!=304
#for(height!=360; height!>175; height!=height!-1)
{
#color(15)
#fillcircle(x!,height!,7)
#colorrgb(180,180,180)
#drawcircle(x!,height!,8)
#colorrgb(100,100,100)
#drawcircle(x!,height!,9)
#color(0)
#fillcircle(x!,height!,9)
}
#r!=0
#g!=0
#b!=255
#rm!=1
#colorrgb(r!,g!,b!)
#for(r!=0; r!<366; r!=r!+rm!)
{
#rm!=rm!+.25
#drawcircle(x!,height!,r!)
}
#bordercolor(0,0,255)
#for(r!=366; r!>0; r!=r!-1)
{
#drawcircle(x!,height!,r!)
}
#while(r!<260)
{
#colorrgb(r!,g!,b!)
#bordercolor(r!,g!,b!)
#fillrect(0,0,608,352)
#r!=r!+1
#g!=g!+1
}
#color(15)
#bordercolor(255,255,255)
#fillrect(0,0,608,352)
#delay(1)
#for(c!=255; c!>-1; c!=c!-1){#bordercolor(c!,c!,c!)}
#x!=450
#y!=100
#r!=40
#for(c!=0; c!<120; c!=c!+2)
{
#colorrgb(c!,c!,c!)
#fillcircle(x!,y!,r!)
#x!=x!-.5
#y!=y!-.5
#r!=r!-1
}
#x!=472
#color(0)
#for(y!=134; y!>120; y!=y!-1)
{
#x2!=x!+20
#y2!=y!+20
#drawline(x!,y!,x2!,y2!)
#x!=x!+1
}
#x!=473
#for(y!=134; y!>120; y!=y!-1)
{
#x2!=x!+20
#y2!=y!+20
#drawline(x!,y!,x2!,y2!)
#x!=x!+1
}
#g!=80
#x!=430
#y!=80
#for(r!=5; r!>0; r!=r!-1)
{
#colorrgb(0,g!,0)
#fillcircle(x!,y!,r!)
#x!=x!-.5
#y!=y!-.5
#g!=g!+15
}
#x!=365
#y!=108
#x2!=412
#y2!=93
#g!=255
#for(y2!=93; y2!<109; y2!=y2!+1)
{
#colorrgb(255,g!,0)
#drawline(x!,y!,x2!,y2!)
#g!=g!-15
}
#r!=190
#g!=20
#x!=373
#y!=109
#x2!=412
#y2!=109
#for(y2!=109; y2!<120; y2!=y2!+1)
{
#colorrgb(r!,g!,0)
#drawline(x!,y!,x2!,y2!)
#r!=r!+20
#g!=g!+10
#x2!=x2!+.25
}
#colorrgb(128,0,0)
#fillcircle(495,144,10)
#dots!=0
#while(dots!<200)
{
#random(15,x!)
#random(15,y!)
#x!=x!+487
#y!=y!+135
#random(100,r!)
#r!=r!+100
#colorrgb(r!,0,0)
#setpixel(x!,y!)
#dots!=dots!+1
}
#colorrgb(200,200,200)
#fillcircle(495,144,3)
#colorrgb(240,240,240)
#fillcircle(494,143,1)
#color(0)
#font("Arial")
#bold("on")
#fontsize(26)
#text(1,1,"Mr. Severed Duck Head Says:")
#fontsize(18)
#text(1,3,"People don't want to do contests because somehow Vampz")
#text(1,4,"brain-washed them into thinking contests are evil!")
#text(1,5,"Then, because everyone had loads of free time, he")
#text(1,6,"made them work day and night on the 'Evil-Take")
#text(1,7,"-Over-The-World-Machine-of-DOOM!' Of course,")
#text(1,8,"this does not mean you shouldn't partake in the")
#text(1,9,"contests!  You all know I didn't enter in the last")
#text(1,10,"contest, and look what happened to me!")
#color(0)
#drawrect(5,185,305,195)
#for(x!=105; x!>0; x!=x!-5)
{
#linex[num!]!=x!
#num!=num!+1
}
#for(num!=0; num!<22; num!=num!+1)
{
#move[num!]!=1
}
#c!=128
#for(num!=0; num!<22; num!=num!+1)
{
#color[num!]!=c!
#c!=c!+8
}
#num!=0
#i$=""
#while(i$~="ENTER")
{
#get(i$)
#if(linex[num!]!>303){#move[num!]!=-1}
#if(linex[num!]!<7){#move[num!]!=1}
#linex[num!]!=linex[num!]!+move[num!]!
#colorrgb(color[num!]!,color[num!]!,color[num!]!)
#drawline(linex[num!]!,186,linex[num!]!,195)
#num!=num!+1
#if(num!>20){#num!=0}
}
#savescreen()
#x!=365
#for(y!=60; y!<142; y!=y!+1){#restorescreen(365,58,506,155,x!,y!)}
#for(x!=365; x!>306; x!=x!-1){#restorescreen(365,58,507,155,x!,y!)}
#for(x!=4; x!>-350; x!=x!-1){#restorescreen(4,184,307,199,x!,184)}
#x!=307
#for(y!=142; y!<200; y!=y!+1){#restorescreen(365,58,508,155,x!,y!)}
#for(x!=307; x!>50; x!=x!-1){#restorescreen(365,58,507,155,x!,y!)}
#for(y!=200; y!>175; y!=y!-1){#restorescreen(365,58,508,156,x!,y!)}
#savescreen()
#for(y!=0; y!>-250; y!=y!-1){#restorescreen(0,0,418,177,0,y!)}
#dots!=0
#color(15)
#while(dots!<1800)
{
#random(145,x!)
#random(105,y!)
#x!=x!+48
#y!=y!+176
#x2!=x!+4
#y2!=y!+4
#fillrect(x!,y!,x2!,y2!)
#dots!=dots!+1
}
#fillrect(0,0,608,352)
#for(c!=255; c!>-1; c!=c!-1)
{
#colorrgb(c!,c!,c!)
#fillrect(0,0,608,352)
}
#delay(2.5)
#bold("off")
#fontsize(40)
#for(c!=0; c!<256; c!=c!+1)
{
#colorrgb(c!,c!,c!)
#text(1.8,5,"http://www.flatface.net/~jer1400/sse")
#for(t!=0; t!<10; t!=t!+1){}
}
#delay(3.5)
#for(c!=255; c!>-1; c!=c!-1)
{
#colorrgb(c!,c!,c!)
#text(1.8,5,"http://www.flatface.net/~jer1400/sse")
#for(t!=0; t!<10; t!=t!+1){}
}
#delay(.5)
```
