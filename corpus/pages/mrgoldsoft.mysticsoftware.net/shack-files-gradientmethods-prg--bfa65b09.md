---
kind: page
id: "mrgoldsoft.mysticsoftware.net/mrgoldsoft.mysticsoftware.net/shack/files/gradientmethods.prg"
site: "mrgoldsoft.mysticsoftware.net"
title: "Created by Grey_Havoc of Freak Monkey Designs"
original_url: "http://mrgoldsoft.mysticsoftware.net/shack/files/gradientmethods.prg"
written: null
date_confidence: "unknown"
updated: null
captured: ["20030831135804"]
author: null
repliers: []
authors: []
comments_present: 0
converter_version: "2"
source_captures:
  - {path: "wayback/mysticsoftware.net/mrgoldsoft.mysticsoftware.net/shack/files/gradientmethods.prg", captured: "20030831135804", sha256: "80070a08a1af7f09a86f42ec6fba13e96ca14f4569b73ac2fc40dfae49ba77e4", wayback_url: "https://web.archive.org/web/20030831135804/http://mrgoldsoft.mysticsoftware.net/shack/files/gradientmethods.prg"}
---

# Created by Grey_Havoc of Freak Monkey Designs

```
#method drawgradient(origx!,origy!,text$,fontsize!,r!,g!,b!,layers!,finalr!,fina lg!,finalb!,roffset!,goffset!,boffset!)
{
#fontsize(fontsize!)
#layvar!==layers!/100
#origx!==origx!+layvar!
#origy!==origy!+layvar!
#colorrgb(1,1,1)
#for(loop!=0; loop!<=layers!; loop!=loop!+1)
{
#colorrgb(r!,g!,b!)
#text(origx!,origy!,text$)
#origx!==origx!-0.01
#origy!==origy!-0.01
#r!==r!+roffset!
#g!==g!+goffset!
#b!==b!+boffset!
}
#colorrgb(finalr!,finalg!,finalb!)
#text(origx!,origy!,text$)
}
****and testing:
#colorrgb(0,0,0)
#fillrect(0,0,1000,1000)
#drawgradient(5,5,"Craaazzzyyy ColOrS",12,0,0,255,255,0,0,0,1,0,-1)** this would be a drop shadow with 255 different colors that runs from blue to red.
#wait()
#windows()
*//////////////////////////////////////////////*
*Created by Grey_Havoc of Freak Monkey Designs**
********http://fmd.efxpro.com*******************
*******Explanation of Method********************
****For the God-Like Programming-Impaired*******
*\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\*
*Definition of the variables used in method:
*origx!.... This is the x-loc where you want your text to be.  Note that the shadow drops down-right, but with tweaking it can go wherever
*origy!.... This is the y-loc of the "original" text
*text$..... This is what you want to be displayed
*fontsize!. This is the fontsize that you want
*r!........ The initial red coloring.  Note: r!,g!, and b! deal with the bottom-most color
*g!........ The initial green coloring.
*b!........ The initial blue coloring.
*layers!... The numbers of times you want shadow-gradient to repeat itself. IE: how thick it is
*finalr!... The red coloring of the actual text with no shadow. (Top most color)
*finalb!... The blue coloring of the actual text with no shadow.
*finalg!... the green coloring of the actual text with no shadow
*roffset!.. RED   as the shadow goes up, this determines the rate at which the color changes. A higher number means a faster change.
*goffset!.. GREEN see above
*boffset!.. BLUE  see two above
#Method DrawBar(r!,g!,b!,roffset!,goffset!,boffset!,fr!,fg!,fb!,x1!,y1!,x2!,y2!, p!,maxp!,drectx1!,drecty1!,drectx2!,drecty2!)
{
#colorrgb(r!,g!,b!)
#var!==p!/maxp!
#var!==var!*100
#castint(var!,var!)
#var!==var!/100
#loops!==111
#loops!==111*var!
#antiloops!==111-loops!
#castint(loops!,loops!)
#castint(antiloops!,antiloops!)
#for(loop!=0; loop!<=loops!; loop!=loop!+1)
{
#drawline(x1!,y1!,x2!,y2!)
#r!==r!+roffset!
#g!==g!+goffset!
#b!==b!+boffset!
#colorrgb(r!,g!,b!)
#x1!=x1!+1
#x2!=x2!+1
#y1!=y1!+0
#y2!=y2!+0
}
#x1!=x1!+1
#x2!=x2!+1
#y1!=y1!+0
#y2!=y2!+0
#colorrgb(fr!,fg!,fb!)
#for(loop!=0; loop!<=antiloops!; loop!==loop!+1)
{
#drawline(x1!,y1!,x2!,y2!)
#x1!=x1!+1
#x2!=x2!+1
#y1!=y1!+0
#y2!=y2!+0
}
#colorrgb(1,1,1)
#drawrect(drectx1!,drecty1!,drectx2!,drecty2!)
#colorrgb(255,255,255)
#drectx1!==drectx1!+1
#drectx2!==drectx2!+1
#drecty1!==drecty1!+1
#drecty2!==drecty2!+1
#drawrect(drectx1!,drecty1!,drectx2!,drecty2!)
}
**test:
#colorrgb(100,100,100)
#fillrect(0,0,1000,1000)
#hp!==800
#maxhp!==974
#drawbar(0,50,0,0,2,0,175,175,175,200,200,200,210,hp!,maxhp!,323,383,434 ,401)
*creates a bar that fades (left to right) from dark green to light green.
#wait()
#windows()
*////////////////////////*
*Created By Grey_Havoc****
*of Freak Monkey Designs**
*Definition of Variables:*
*\\\\\\\\\\\\\\\\\\\\\\\\*
*
*r!........original red value (starting color)
*g!........original green value (starting color)
*b!........original blue value (starting color)
*roffset!..the amount of red added with each cycle
*goffset!..the amount of green added with each cycle
*boffset!..the amount of blue added with each cycle
*fr!.......the negative color left over (red)
*fg!.......the negative color left over (green)
*fb!.......the negative color left over (blue)
*x1!.......x1 position
*y1!.......y1 position
*x2!.......x2 position
*y2!.......y2 position
*p!........the hp, mp, op, ap, etc. etc.
*maxp!.....the max hp, mp, op, ap, etc. etc.
*drectx1!..the rectangle that goes around the bar (x1)
*drecty1!..the rectangle that goes around the bar (y1)
*drectx2!..the rectangle that goes around the bar (x2)
*drecty2!..the rectangle that goes around the bar (y2)
```
