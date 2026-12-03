---
kind: page
id: "mysticsoftware.net/mysticsoftware.net/test.php?file=files/mathmethods.prg&mode=6"
site: "mysticsoftware.net"
title: "#CalcPercent()"
original_url: "http://www.mysticsoftware.net/test.php?mode=6&file=files/mathmethods.prg"
written: null
date_confidence: "unknown"
updated: null
captured: ["20040818023553"]
author: null
repliers: []
authors: []
comments_present: 0
converter_version: "2"
source_captures:
  - {path: "wayback/mysticsoftware.net/test.php__mode_6_file_files_2Fmathmethods.prg", captured: "20040818023553", sha256: "cd445fd9a15cf376f1fbd9255a8a17b24be0820348b077c6182ad4dde971d332", wayback_url: "https://web.archive.org/web/20040818023553/http://www.mysticsoftware.net/test.php?mode=6&file=files%2Fmathmethods.prg"}
---

# #CalcPercent()

#CalcCircumference()
#CalcRadius()
#CalcCircleArea()
#CalcRectangleArea()
#CalcTriangleArea()
#CalcParalellogramArea()
#Method CalcPercent()
#FontSize(16)
#Prompt(" How many total parts of the polygon/shape?",percent1!)
#Prompt(" How many pieces are filled in?",percent2!)
#percent3!=percent2!/percent1!*100
#Mwin(" The percentage of the polygon taken up is: <percent3!> % ")
#Wait(a$)
#Mwincls()
*************************************************
#Method CalcCircumference()
#FontSize(16)
#Prompt(" What is the Diameter of the circle? ",d!)
#c!=d!*3.14
#Mwin(" The Circumference of the circle is <c!> ")
#Wait(a$)
#Mwincls()
**************************************************
#Method CalcRadius()
#FontSize(16)
#Prompt(" What is the diameter of the circle? ",diameter!)
#radius!=diameter!/2
#mwin(" The radius of the circle is <radius!> ")
#Wait(a$)
#Mwincls()
**************************************************
#Method CalcCircleArea()
#FontSize(16)
#Prompt(" What is the radius of the circle? ",r!)
#circlearea!=r!*r!*3.14
#Mwin(" The circle\'s area is <circlearea!> ")
#Wait(a$)
#Mwincls()
**************************************************
#Method CalcRectangleArea()
#Prompt(" What is the rectangles base? ",rectanglebase!)
#Prompt(" What is the rectangles height? ",rectangleheight!)
#rectanglearea!=rectanglebase!*rectangleheight!
#Mwin(" The Rectangles area is <rectanglearea!> ")
#Wait(a$)
#Mwincls()
***************************************************
#Method CalcTriangleArea()
#Prompt(" What is the base of the Traingle? ",trianglebase!)
#Prompt(" What is the height of the Triangle? ",triangleheight!)
#trianglearea!=trianglebase!*triangleheight!/2
#mwin(" The Traingles area is <trianglearea!> ")
#Wait(a$)
#mwincls()
***************************************************
#Method CalcParalellogramArea()
#Prompt(" What is the Paralellogram\'s base? ",pbase!)
#Prompt(" What is the Paralellogram\'s height? ",pheight!)
#parea!=pbase!*pheight!
#Mwin(" The Paralellogram\'s area is <parea!> ")
#wait(a$)
#Mwincls()
******************************************************
