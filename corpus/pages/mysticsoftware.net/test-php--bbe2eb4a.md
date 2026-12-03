---
kind: page
id: "mysticsoftware.net/mysticsoftware.net/test.php?file=files/matt72186smethods.prg&mode=6"
site: "mysticsoftware.net"
title: "Method Pack Compilation - By: Matt721876"
original_url: "http://www.mysticsoftware.net/test.php?mode=6&file=files/matt72186smethods.prg"
written: null
date_confidence: "unknown"
updated: null
captured: ["20040818023508"]
author: null
repliers: []
authors: []
comments_present: 0
converter_version: "2"
source_captures:
  - {path: "wayback/mysticsoftware.net/test.php__mode_6_file_files_2Fmatt72186smethods.prg", captured: "20040818023508", sha256: "df53da94a977557b221a7957e570699f715a488c59c8c3ef461746bf322becb2", wayback_url: "https://web.archive.org/web/20040818023508/http://www.mysticsoftware.net/test.php?mode=6&file=files%2Fmatt72186smethods.prg"}
---

# Method Pack Compilation - By: Matt721876

*#MouseOverClick(x!,y!,click!)
*x! returns the x position of the mouse
*y! returns the y position of the mouse
*click! returns whether or not the mouse was clicked
*#checkClick(x1!,y1!,x2!,y2!,dest!)
*dest! returns 1 if the mouse x and y
*are within the given rectangle
*#LoadChars()
*loads special characters that cannot normally
*be accessed
*#Fadequake(intensity!)
*intensity! controls the intensity of the quake
*the quake starts small, slightly increases until
*it reaches intensity! then decreases
*#litlen(text$,dest!)
*dest! returns the length of text$
*#FollowHero(player!,item!)
*causes the item! to follow player! one step
*#SplitVar(variable$)
*returns each letter of variable$ in an array
*of letter[num!]
*#drawtext(x!,y!,text$)
*draws the text at pixel coordinates
*#killmore(vars$)
*kills multiple vars at a time, the format is
*#killmore("var$,var!,a$,value!,whatever!")
*#RandInt(low!,high!,dest!)
*dest! returns an integer between low! and high!
*#IsLit(source$,dest!)
*dest! returns 1 if the source is a single alpha
*character, and 0 if it is anything else
#Method InitiateMattsMethods()
#Redirect("#Fadequake","#matt72186smethods.Fadequake")
#Redirect("#MouseOverClick","#matt72186smethods.MouseOverClick")
#Redirect("#FollowHero","#matt72186smethods.FollowHero")
#Redirect("#SplitVar","#matt72186smethods.SplitVar")
#Redirect("#LitLen","#matt72186smethods.LitLen")
#Redirect("#checkClick","#matt72186smethods.checkClick")
#Redirect("#LoadChars","#matt72186smethods.LoadChars")
#Redirect("#RandInt","#matt72186smethods.RandInt")
#Redirect("#KillMore","#matt72186smethods.KillMore")
#Method Fadequake(intensity!)
#GetRes(screen_width!,screen_height!)
#SaveScreen()
#for(i!=1;i!<=intensity!;i!=i!+1)
#Random(i!,xshake!)
#Random(i!,yshake!)
#Random(i!,zzoom!)
#shake!=i!/2
#xshake!=xshake!-shake!
#yshake!=yshake!-shake!
#RestoreScreen(0,0,screen_width!,screen_height!,xshake!,yshake!)
#Zoom(i!)
#RestoreScreen()
#for(i!=intensity!;i!>=1;i!=i!-1)
#Random(i!,xshake!)
#Random(i!,yshake!)
#Random(i!,zzoom!)
#shake!=i!/2
#xshake!=xshake!-shake!
#yshake!=yshake!-shake!
#RestoreScreen(0,0,screen_width!,screen_height!,xshake!,yshake!)
#Zoom(i!)
#RestoreScreen()
#Method MouseOverClick(mouseoverclickx!,mouseoverclicky!,mouseoverclickc!)
#mouseoverclickc!=0
#MouseMove(mouseoverclickx!,mouseoverclicky!)
#if(mouseoverclickx2!==mouseoverclickx!)
#if(mouseoverclicky2!==mouseoverclicky!)
#mouseoverclickc!=1
#mouseoverclickx2!=mouseoverclickx!
#mouseoverclicky2!=mouseoverclicky!
#returnmethod(mouseoverclickx!)
#returnmethod(mouseoverclicky!)
#returnmethod(mouseoverclickc!)
#method litlen(text$,dest!)
#i!=2
#CharAt(text$,1,lit$)
#while(lit$~="")
#CharAt(text$,i!,lit$)
#i!=i!+1
#i!=i!-2
#dest!=i!
#ReturnMethod(dest!)
#Method Followhero(player!,item!)
#GetPlayerCoords(player!,player_x!,player_y!)
#ItemLocation(item!,item_x!,item_y!,layer!)
#kill(layer!)
#if(item_x!<player_x!)
#item_x!=item_x!+1
#if(item_x!<player_x!)
#PushItem(item!,"E")
#if(item_x!>player_x!)
#item_x!=item_x!-1
#if(item_x!>player_x!)
#PushItem(item!,"W")
#if(item_y!<player_y!)
#item_y!=item_y!+1
#if(item_y!<player_y!)
#PushItem(item!,"S")
#if(item_y!>player_y!)
#item_y!=item_y!-1
#if(item_y!>player_y!)
#PushItem(item!,"N")
#kill(player_x!)
#kill(player_y!)
#kill(item_x!)
#kill(item_y!)
#Method SplitVar(variable$)
#i!=1
#CharAt(variable$,i!,letter$)
#CastLit(i!,i$)
#comm$="#letter["+i$+"]$=letter$"
#RPGCode(comm$)
#while(letter$~="")
#i!=i!+1
#CharAt(variable$,i!,letter$ )
#CastLit(i!,i$)
#comm$="#letter["+i$+"]$=letter$"
#RPGCode(comm$)
#kill(i$)
#Method LoadChars()
#KEY[1]$ = "F1"
#KEY[2]$ = "F2"
#KEY[3]$ = "F3"
#KEY[4]$ = "F4"
#KEY[5]$ = "F5"
#KEY[6]$ = "F6"
#KEY[7]$ = "F7"
#KEY[8]$ = "F8"
#KEY[9]$ = "F9"
#KEY[10]$ = "F10"
#KEY[11]$ = "F11"
#KEY[12]$ = "F12"
#KEY[13]$ = "BACKSPACE"
#KEY[14]$ = "ESC"
#KEY[15]$ = "SHIFT"
#KEY[16]$ = "CTRL"
#KEY[17]$ = "ALT"
#KEY[18]$ = "CAPSLOCK"
#KEY[19]$ = "INSERT"
#KEY[20]$ = "HOME"
#KEY[21]$ = "PAGEUP"
#KEY[22]$ = "DELETE"
#KEY[23]$ = "ENDPAGEDOWN"
#KEY[24]$ = "NUMLOCK"
#KEY[25]$ = "DIVIDEMULTIPLY"
#KEY[26]$ = "MINUS"
#KEY[27]$ = "ADD"
#KEY[28]$ = "CURLYLEFT"
#KEY[29]$ = "CURLYRIGHT"
#KEY[30]$ = "SLASH"
#KEY[31]$ = "COLON"
#KEY[32]$ = "QUOTE"
#KEY[33]$ = "LESSTHAN"
#KEY[34]$ = "MORETHAN"
#KEY[35]$ = "QUESTIONMARK"
#KEY[36]$ = "SPACE"
#KEY[37]$ = "ENTER"
#KEY[38]$ = "LEFT"
#KEY[39]$ = "RIGHT"
#KEY[40]$ = "UP"
#KEY[41]$ = "DOWN"
#KEY["F1"]$ = "p"
#KEY["F2"]$ = "q"
#KEY["F3"]$ = "r"
#KEY["F4"]$ = "s"
#KEY["F5"]$ = "t"
#KEY["F6"]$ = "u"
#KEY["F7"]$ = "v"
#KEY["F8"]$ = "w"
#KEY["F9"]$ = "x"
#KEY["F10"]$ = "y"
#KEY["F11"]$ = "z"
#KEY["F12"]$ = "{"
#KEY["BACKSPACE"]$ = ""
#KEY["ESC"]$ = ""
#KEY["SHIFT"]$ = ""
#KEY["CTRL"]$ = ""
#KEY["ALT"]$ = ""
#KEY["CAPSLOCK"]$ = ""
#KEY["INSERT"]$ = "-"
#KEY["HOME"]$ = "$"
#KEY["PAGEUP"]$ = "!"
#KEY["DELETE"]$ = "."
#KEY["END"]$ = "#"
#KEY["PAGEDOWN"]$ = """
#KEY["NUMLOCK"]$ = ""
#KEY["DIVIDE"]$ = "o"
#KEY["MULTIPLY"]$ = "j"
#KEY["MINUS"]$ = "m"
#KEY["ADD"]$ = "k"
#KEY["CURLYLEFT"]$ = "Û"
#KEY["CURLYRIGHT"]$ = "Ý"
#KEY["SLASH"]$ = "Ü"
#KEY["COLON"]$ = "º"
#KEY["QUOTE"]$ = "Þ"
#KEY["LESSTHAN"]$ = "¼"
#KEY["MORETHAN"]$ = "¾"
#KEY["QUESTIONMARK"]$ = "¿"
#KEY["SPACE"]$ = " "
#KEY["ENTER"]$ = "ENTER"
#KEY["LEFT"]$ = "LEFT"
#KEY["RIGHT"]$ = "RIGHT"
#KEY["UP"]$ = "UP"
#KEY["DOWN"]$ = "DOWN"
#Method checkClick(x!,y!,x1!,y1!,x2!,y2!,dest!)
#dest!=0
#if(x!>=x1!)
#if(x!<=x2!)
#if(y!>=y1!)
#if(y!<=y2!)
#dest!=1
#ReturnMethod(dest!)
#Method RandInt(low!,high!,dest!)
#low!=low!-1
#range!=high!-low!
#Random(range!,dest!)
#dest!=dest!+low!
#ReturnMethod(dest!)
#method killmore(vars$)
#pos!=1
#Charat(vars$,1,char$)
#while(char$~="")
#CharAt(vars$,pos!,char$)
#if(char$==",")
#pos!=pos!+1
#CharAt(vars$,pos!,char$)
#pos!=pos!+1
#var$=var$+char$
#if(char$=="$")
#comm$="#kill("+var$+")"
#RPGCode(Comm$)
#var$=""
#if(char$=="!")
#comm$="#kill("+var$+")"
#RPGCode(Comm$)
#var$=""
#Method drawtext(textx!,texty!,textstring$)
#GetFontSize(textfontsize!)
#textx!=textx!/textfontsize!+1
#texty!=texty!/textfontsize!+1
#text(textx!,texty!,textstring$)
#Method IsLit(islittext$,dest!)
#dest!=1
#for(key!=1;key!<=41;key!=key!+1)
#inKey$ = KEY[key!]$
#if(islittext$==KEY[inKey$]$)
#dest!=0
#ReturnMethod(dest!)
