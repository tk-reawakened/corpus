---
kind: file
id: "toolkitzone.com/730"
site: "toolkitzone.com"
title: "1=Right to left 2=left to right 3=up to down 4=down to up"
original_url: "http://www.toolkitzone.com/fileman.php?id=10&file=730"
written: null
date_confidence: "unknown"
updated: null
captured: ["20040811022315", "20040815035536", "20040815035652", "20041107025727"]
author: null
repliers: []
authors: []
comments_present: 0
converter_version: "2"
source_captures:
  - {path: "wayback/toolkitzone.com/fileman.php__id_3_file_730", captured: "20040811022315", sha256: "3208b717b9b76fc3a9be71a8881ea5b3304b723aea7977c01021dc34396cbcf7", wayback_url: "https://web.archive.org/web/20040811022315/http://www.toolkitzone.com/fileman.php?id=3&file=730"}
  - {path: "wayback/toolkitzone.com/fileman.php__id_10_file_730", captured: "20040815035536", sha256: "f43008531b67b9a3900b532df56fcd549d953b227b076cac2d1af4d840586840", wayback_url: "https://web.archive.org/web/20040815035536/http://www.toolkitzone.com/fileman.php?id=10&file=730"}
  - {path: "wayback/toolkitzone.com/fileman.php__id_5_file_730", captured: "20040815035652", sha256: "375f6b132daa9a2a88e39fb19d1ede07255b4b7ea3ea921369462d08314b292e", wayback_url: "https://web.archive.org/web/20040815035652/http://www.toolkitzone.com/fileman.php?id=5&file=730"}
  - {path: "wayback/toolkitzone.com/fileman.php__id_7_file_730", captured: "20041107025727", sha256: "ecc3785cdcbc47100c8f563062191a712a5f542ca12a0530d46cbaf23e840b58", wayback_url: "https://web.archive.org/web/20041107025727/http://www.toolkitzone.com/fileman.php?id=7&file=730"}
---

# 1=Right to left 2=left to right 3=up to down 4=down to up

beta version - report any problems to (redacted: email)
*1=Right to left 2=left to right 3=up to down 4=down to up
#clear()
#x1!=100
#y1!=100
#x2!=130
#y2!=100
#random(255,R!)
#random(255,G!)
#random(255,B!)
#colorRGB(R!,G!,B!)
#drawline(x1!,y1!,x2!,y2!)
:top
#random(255,R!)
#random(255,G!)
#random(255,B!)
#colorRGB(R!,G!,B!)
#wait(key!)
#if(key!=1){
#clear()
#x1!=x1!+1
#x2!=x2!+1
#drawline(x1!,y1!,x2!,y2!)
#branch(:top)
#if(key!=2){
#clear()
#x1!=x1!-1
#x2!=x2!-1
#drawline(x1!,y1!,x2!,y2!)
#branch(:top)
#if(key!=3){
#clear()
#y1!=y1!+1
#y2!=y2!+1
#drawline(x1!,y1!,x2!,y2!)
#branch(:top)
#if(key!=4){
#clear()
#y1!=y1!-1
#y2!=y2!-1
#drawline(x1!,y1!,x2!,y2!)
#branch(:top)
