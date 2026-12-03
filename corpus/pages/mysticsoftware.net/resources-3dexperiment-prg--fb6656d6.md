---
kind: page
id: "mysticsoftware.net/mysticsoftware.net/resources/3dexperiment.prg"
site: "mysticsoftware.net"
title: "#clear"
original_url: "http://mysticsoftware.net/resources/3dexperiment.prg"
written: null
date_confidence: "unknown"
updated: null
captured: ["20221201112909"]
author: null
repliers: []
authors: []
comments_present: 0
converter_version: "2"
source_captures:
  - {path: "wayback/mysticsoftware.net/resources/3dexperiment.prg", captured: "20221201112909", sha256: "a9da7bc1c82460c6e05bd9c0521ba93b500b434d704053058eb0d34f9a6dc6ef", wayback_url: "https://web.archive.org/web/20221201112909/http://mysticsoftware.net/resources/3dexperiment.prg"}
---

# #clear

```
#clear
#font(base.fnt)
#fontsize(10)
#drawline(201,0,201,401)
#drawline(0,201,401,201)
#drawline(401,0,401,401)
#drawline(0,401,401,401)
#text(5,1,"Front XY")
#text(25,1,"Side ZY")
#text(5,21.1,"Top XZ")
#text(25,21.1,"Isometric XYZ")
#vnum!=0
#fnum!=0
#text(43,29,"Notes")
#Text(3,45,"Press")
#Text(3,46,"1-Creat Vertices")
#Text(3,47,"2-Creat Face")
#Text(3,48,"3-Refresh Information")
#Text(3,49,"4-Get Information on a Vertice")
#Text(3,50,"5-Get Information on a Face")
#Text(3,51,"6-Modify a Vertice")
#Text(3,52,"7-Modify a Face")
#Text(3,53,"8-Add Notes")
#Text(3,54,"9-Save Model")
#Text(3,55,"0-Load Model")
#savescreen
:restart
#wait(a!)
#if(a!=1)
    {
    #vnum!=vnum!+1
    #colorrgb(255,0,0)
    #prompt("X",x!)
    #prompt("Y",y!)
    #prompt("Z",z!)
    #CastLit(vnum!,vnum$)
    #CastLit(x!,x$)
    #CastLit(y!,y$)
    #CastLit(z!,z$)
    *---------[Saves X Y And Z]-------------
    #code$="#CastLit(x!,VX[" + vnum$ + "]!)"
    #rpgcode(code$)
    #code$="#CastLit(y!,VY[" + vnum$ + "]!)"
    #rpgcode(code$)
    #code$="#CastLit(z!,VZ[" + vnum$ + "]!)"
    #rpgcode(code$)
    *--------------[Done]-------------------
    #textx!=x!/10
    #texty!=y!/10
    #texty!=texty!+1
    #text(textx!,texty!,vnum!)
    #SetPixel(x!,y!)
    #z!=z!+200
    #SetPixel(z!,y!)
    #textx!=z!/10
    #texty!=y!/10
    #texty!=texty!+1
    #text(textx!,texty!,vnum!)
    #SetPixel(x!,z!)
    #textx!=x!/10
    #texty!=z!/10
    #texty!=texty!+1
    #text(textx!,texty!,vnum!)
    #z!=z!-200
    #3dy!=y!+y!-z!+x!
    #3dx!=x!+z!
    #3dy!=3dy!/4
    #3dx!=3dx!/2
    #3dy!=3dy!+250
    #3dx!=3dx!+200
    #setpixel(3dx!,3dy!)
    #textx!=3dx!/10
    #texty!=3dy!/10
    #texty!=texty!+1
    #text(textx!,texty!,vnum!)
    }
#if(a!=2)
    {
    #fnum!=fnum!+1
    #colorrgb(0,255,0)
    #prompt("Face Point 1",Fpoint1$)
    #prompt("Face Point 2",Fpoint2$)
    #prompt("Face Point 3",Fpoint3$)
    #CastLit(fnum!,fnum$)
    #code$="#Castint(" + Fpoint1$ + ",FPoint1[" + Fnum$ + "]!)"
    #rpgcode(code$)
    #code$="#Castint(" + Fpoint2$ + ",FPoint2[" + Fnum$ + "]!)"
    #rpgcode(code$)
    #code$="#Castint(" + Fpoint3$ + ",FPoint3[" + Fnum$ + "]!)"
    #rpgcode(code$)
    #code$ = "#CastLit(VX[" + Fpoint1$ + "]!,line1x!)"
    #rpgcode(code$)
    #code$ = "#CastLit(VY[" + Fpoint1$ + "]!,line1y!)"
    #rpgcode(code$)
    #code$ = "#CastLit(VZ[" + Fpoint1$ + "]!,line1z!)"
    #rpgcode(code$)
    #code$ = "#CastLit(VX[" + Fpoint2$ + "]!,line2x!)"
    #rpgcode(code$)
    #code$ = "#CastLit(VY[" + Fpoint2$ + "]!,line2y!)"
    #rpgcode(code$)
    #code$ = "#CastLit(VZ[" + Fpoint2$ + "]!,line2z!)"
    #rpgcode(code$)
    #code$ = "#CastLit(VX[" + Fpoint3$ + "]!,line3x!)"
    #rpgcode(code$)
    #code$ = "#CastLit(VY[" + Fpoint3$ + "]!,line3y!)"
    #rpgcode(code$)
    #code$ = "#CastLit(VZ[" + Fpoint3$ + "]!,line3z!)"
    #rpgcode(code$)
    #drawline(line1x!,line1y!,line2x!,line2y!)
    #drawline(line2x!,line2y!,line3x!,line3y!)
    #drawline(line3x!,line3y!,line1x!,line1y!)
    #line1z!=line1z!+200
    #line2z!=line2z!+200
    #line3z!=line3z!+200
    #drawline(line1z!,line1y!,line2z!,line2y!)
    #drawline(line2z!,line2y!,line3z!,line3y!)
    #drawline(line3z!,line3y!,line1z!,line1y!)
    #drawline(line1x!,line1z!,line2x!,line2z!)
    #drawline(line2x!,line2z!,line3x!,line3z!)
    #drawline(line3x!,line3z!,line1x!,line1z!)
    #line1z!=line1z!-200
    #line2z!=line2z!-200
    #line3z!=line3z!-200
    #3dline1y!=line1y!+line1y!-line1z!+line1x!
    #3dline1x!=line1x!+line1z!
    #3dline2y!=line2y!+line2y!-line2z!+line2x!
    #3dline2x!=line2x!+line2z!
    #3dline3y!=line3y!+line3y!-line3z!+line3x!
    #3dline3x!=line3x!+line3z!
#3dline1y!=3dline1y!/4
#3dline2y!=3dline2y!/4
#3dline3y!=3dline3y!/4
#3dline1x!=3dline1x!/2
#3dline2x!=3dline2x!/2
#3dline3x!=3dline3x!/2
    #3dline1y!=3dline1y!+250
    #3dline1x!=3dline1x!+200
    #3dline2y!=3dline2y!+250
    #3dline2x!=3dline2x!+200
    #3dline3y!=3dline3y!+250
    #3dline3x!=3dline3x!+200
    #drawline(3dline1x!,3dline1y!,3dline2x!,3dline2y!)
    #drawline(3dline2x!,3dline2y!,3dline3x!,3dline3y!)
    #drawline(3dline3x!,3dline3y!,3dline1x!,3dline1y!)
    }
#if(a!=3)
    {
    #colorrgb(0,0,0)
    #fillrect(422,0,800,50)
    #colorrgb(255,255,255)
    #text(43,2,"Vertices:<vnum!>.")
    #text(43,4,"Faces:<fnum!>.")
    }
#if(a!=4)
    {
    #prompt("What Vertice Would You Like Information On?",vert$)
    #colorrgb(0,0,0)
    #fillrect(422,50,800,180)
    #colorrgb(255,255,255)
    #command$ = "X:<VX[" + vert$ + "]!>"
    #text(43,10,command$)
    #command$ = "Y:<VY[" + vert$ + "]!>"
    #text(43,11,command$)
    #command$ = "Z:<VZ[" + vert$ + "]!>"
    #text(43,12,command$)
    }
#if(a!=5)
    {
    #prompt("What Face Would You Like Information On?",face$)
    #colorrgb(0,0,0)
    #fillrect(422,180,800,280)
    #colorrgb(255,255,255)
    #command$ = "Point One is Vertice <FPoint1[" + face$ + "]!>"
    #text(43,20,command$)
    #command$ = "Point Two is Vertice <FPoint2[" + face$ + "]!>"
    #text(43,21,command$)
    #command$ = "Point Three is Vertice <FPoint3[" + face$ + "]!>"
    #text(43,22,command$)
    }
#if(a!=6)
    {
    #prompt("What Vertice Would You Like to modify?",vert$)
    #castlit(VX[vert$]!,xval$)
    #castlit(VY[vert$]!,yval$)
    #castlit(VZ[vert$]!,zval$)
    #Question$="Please Enter a Value For X Current:" + xval$
    #prompt(Question$,VX[vert$]!)
    #Question$="Please Enter a Value For Y Current:" + yval$
    #prompt(Question$,VY[vert$]!)
    #Question$="Please Enter a Value For Z Current:" + zval$
    #prompt(Question$,VZ[vert$]!)
    #redrawobject()
    }
#if(a!=7)
    {
    #prompt("What Face Would You Like to modify?",face$)
    #castlit(FPoint1[face$]!,1val$)
    #castlit(FPoint2[face$]!,2val$)
    #castlit(FPoint3[face$]!,3val$)
    #Question$="Please Enter a Value For Point 1 Current:" + 1val$
    #prompt(Question$,FPoint1[face$]!)
    #Question$="Please Enter a Value For Point 2 Current:" + 2val$
    #prompt(Question$,FPoint2[face$]!)
    #Question$="Please Enter a Value For Point 3 Current:" + 3val$
    #prompt(Question$,FPoint3[face$]!)
    #redrawobject()
    }
#if(a!=8)
    {
    #prompt("What Notes would you like to add",notes$)
    #prompt("To what line?",line!)
    #castlit(line!,line$)
    #Note[line$]$=notes$
    #colorrgb(0,0,0)
    #notey!=line!+30
    #covery!=notey!*10
    #covery2!=covery!-10
    #fillrect(422,covery2!,800,covery!)
    #colorrgb(255,255,255)
    #text(43,notey!,notes$)
    }
#if(a!=9)
    {
    #DirSav(saveto$)
    #If (saveto$~="")
        {
        #Save(saveto$)
        }
    }
#if(a!=0)
    {
    #DirSav(saveto$)
    #If (saveto$~="")
        {
        #Load(saveto$)
        }
    #restorescreen
    #redrawobject()
    }
#branch(:restart)
#method redrawobject()
{
#restorescreen(0,0,400,400)
#colorrgb(255,0,0)
#for(Va!=1;Va!<=vnum!;Va!=Va!+1)
{
    #CastLit(Va!,vnum$)
    #X!=VX[vnum$]!
    #Y!=VY[vnum$]!
    #Z!=VZ[vnum$]!
    #textx!=x!/10
    #texty!=y!/10
    #texty!=texty!+1
    #text(textx!,texty!,vnum$)
    #SetPixel(x!,y!)
    #z!=z!+200
    #SetPixel(z!,y!)
    #textx!=z!/10
    #texty!=y!/10
    #texty!=texty!+1
    #text(textx!,texty!,vnum$)
    #SetPixel(x!,z!)
    #textx!=x!/10
    #texty!=z!/10
    #texty!=texty!+1
    #text(textx!,texty!,vnum$)
    #z!=z!-200
    #3dy!=y!+y!-z!+x!
    #3dx!=x!+z!
    #3dy!=3dy!/4
    #3dx!=3dx!/2
    #3dy!=3dy!+250
    #3dx!=3dx!+200
    #setpixel(3dx!,3dy!)
    #textx!=3dx!/10
    #texty!=3dy!/10
    #texty!=texty!+1
    #text(textx!,texty!,vnum$)
}
#colorrgb(0,255,0)
#for(Fa!=1;Fa!<=fnum!;fa!=fa!+1)
{
    #CastLit(Fa!,fnum$)
    #castlit(FPoint1[fnum$]!,point1$)
    #castlit(FPoint2[fnum$]!,point2$)
    #castlit(FPoint3[fnum$]!,point3$)
    #line1x!=VX[point1$]!
    #line1y!=Vy[point1$]!
    #line1z!=Vz[point1$]!
    #line2x!=VX[point2$]!
    #line2y!=Vy[point2$]!
    #line2z!=Vz[point2$]!
    #line3x!=VX[point3$]!
    #line3y!=Vy[point3$]!
    #line3z!=Vz[point3$]!
    #drawline(line1x!,line1y!,line2x!,line2y!)
    #drawline(line2x!,line2y!,line3x!,line3y!)
    #drawline(line3x!,line3y!,line1x!,line1y!)
    #line1z!=line1z!+200
    #line2z!=line2z!+200
    #line3z!=line3z!+200
    #drawline(line1z!,line1y!,line2z!,line2y!)
    #drawline(line2z!,line2y!,line3z!,line3y!)
    #drawline(line3z!,line3y!,line1z!,line1y!)
    #drawline(line1x!,line1z!,line2x!,line2z!)
    #drawline(line2x!,line2z!,line3x!,line3z!)
    #drawline(line3x!,line3z!,line1x!,line1z!)
    #line1z!=line1z!-200
    #line2z!=line2z!-200
    #line3z!=line3z!-200
    #3dline1y!=line1y!+line1y!-line1z!+line1x!
    #3dline1x!=line1x!+line1z!
    #3dline2y!=line2y!+line2y!-line2z!+line2x!
    #3dline2x!=line2x!+line2z!
    #3dline3y!=line3y!+line3y!-line3z!+line3x!
    #3dline3x!=line3x!+line3z!
    #3dline1y!=3dline1y!/4
    #3dline2y!=3dline2y!/4
    #3dline3y!=3dline3y!/4
    #3dline1x!=3dline1x!/2
    #3dline2x!=3dline2x!/2
    #3dline3x!=3dline3x!/2
    #3dline1y!=3dline1y!+250
    #3dline1x!=3dline1x!+200
    #3dline2y!=3dline2y!+250
    #3dline2x!=3dline2x!+200
    #3dline3y!=3dline3y!+250
    #3dline3x!=3dline3x!+200
    #drawline(3dline1x!,3dline1y!,3dline2x!,3dline2y!)
    #drawline(3dline2x!,3dline2y!,3dline3x!,3dline3y!)
    #drawline(3dline3x!,3dline3y!,3dline1x!,3dline1y!)
}
}
```
