---
kind: file
id: "toolkitzone.com/815"
site: "toolkitzone.com"
title: "http://www.toolkitzone.com/forums/viewtopic.php?t=5459"
original_url: "http://www.toolkitzone.com/fileman.php?id=10&file=815"
written: null
date_confidence: "unknown"
updated: null
captured: ["20041103033157", "20041107173227", "20041107173311"]
author: null
repliers: []
authors: []
comments_present: 0
converter_version: "2"
source_captures:
  - {path: "wayback/toolkitzone.com/fileman.php__id_3_file_815", captured: "20041103033157", sha256: "7f58d6e7d8de503c9ef92bda6b3cd6c0bdb9d5db996773e9116fa88f534ce1a5", wayback_url: "https://web.archive.org/web/20041103033157/http://www.toolkitzone.com/fileman.php?id=3&file=815"}
  - {path: "wayback/toolkitzone.com/fileman.php__id_10_file_815", captured: "20041107173227", sha256: "04dcbadf77764e337c343014d8025e98dac8ca40993c1bb080a228a1ac8d33ae", wayback_url: "https://web.archive.org/web/20041107173227/http://www.toolkitzone.com/fileman.php?id=10&file=815"}
  - {path: "wayback/toolkitzone.com/fileman.php__id_5_file_815", captured: "20041107173311", sha256: "63aaf0dacdb6318cce0b5c4fb320e2dfb617bccef32a82bba8b70a28d5c41b74", wayback_url: "https://web.archive.org/web/20041107173311/http://www.toolkitzone.com/fileman.php?id=5&file=815"}
---

# http://www.toolkitzone.com/forums/viewtopic.php?t=5459

[![toolkitzone.com: official home of the rpg toolkit](img/logo.png)](index.php?id=4)
Complete Feature/Fix List For 3.0.4
With the release of 3.0.4 imminent, we developers thought it might be a good idea to produce a comprehensive list of all the features and fixes in this release, since so much has been done no-one exactly knows all of them.
This document lists all the end-user features and fixes, and also all the known problems that we have encountered and that haven't been fixed this time around. There have also been a lot of "internal" changes which aren't visible but have greatly improved the stability and speed of the Toolkit. This document will also act as a sort of history for 3.0.4 - a more condensed version may appear in the history.txt.
Serge has already written a brilliant introduction to the release, which outlines the main features, and can be found here: <http://www.mg.geahost.com/tkg/index.php?id=4&special=2>
This time round the release has contributions from KSNiloc, Woozy, Xavier, Occasionally_Correct, and Delano. The main contributions have come from KSNiloc, who has added some useful constructs and commands to RPGCode, and re-worked the default systems. He's also made a lot of the internal changes which have improved the stability.
Toolkit Editor - toolkit3.exe
+ Toolkit main window (KSNiloc, Delano)
- Files in tree not associated with the tk will open in their default application.
- File tree updated (old files removed) when opening a new project.
- Files and folders listed alphabetically.
- "Show Splashscreen" and "Show Tips" options in the Toolkit menu.
- Window skin implementations begun.
- Toolbars are dockable.
- Known issues: Sometimes unassociated files fail to open in their default application.
+ Project Editor (KSNiloc)
- Pixel movement and speed settings can be made in the StartUp tab.
+ Board Editor (Delano, KSNiloc, Xavier)
- Isometric boards now draw and scroll correctly. Boards size correctly, minimum values appear when changing board size.
- Window to set persistent threads running on boards.
--Link: Detailed thread with images: <http://www.toolkitzone.com/forums/viewtopic.php?t=5186>
- The board item limit (previously 11) has been lifted: you can now have as many items on boards as required!
- Known issues: None.
+Tile Editor (Woozy, KSNiloc)
++ New Tile Editor toolbar (Woozy)
- A few new buttons to make working on the Tile Editor faster.
- Looks more organized.
- New isometric tile mode for .iso tiles (see below).
++ Effects/Tools are updated (Woozy)
- Import image tool has a "Go back to tile after opening" checkbox. When checked, you don't have to click the "Ok" button once more after loading the picture (Requested by Spyder).
- Layer Tile, Shade Tile, Light Source, Texturize, Translucentize, Cut Corner, Skew now all have a Preview checkbox.
- New rotation options, there now are: 180, 90 CW, 90 CCW, Flip Horizontal, Flip Vertical.
- Known issues: None.
+ Animation Editor (Woozy)
- Animation is now always centered.
- You can't make the form smaller than the animation.
- When animation is resized, so is the form.
- The current frame (In the bottom toolbar, right-bottom) doesn't display "-1" anymore.
- Size settings are no longer off the bottom of the screen.
- Known issues: None.
+ RPGCode Editor (KSNiloc)
- Real-time coloring implemented.
- New options screen (Tools -> Options).
- Right-click menu (Copy, Cut, Paste, Select All).
- Bookmark system: "jump to" lists for comments, labels and methods. Link: <http://www.toolkitzone.com/forums/viewtopic.php?t=4737>
- Indent wizard: properly indents code inside {} brackets.
- "Test Program" now works, "Debug" removed.
- Known issues: None.
+ New Tileset Editor (Delano)
- The tileset editor from tk2 is available through launch buttons on the top toolbar and the Editor fly-out bar on the right.
- In the new "Advanced" section you can now re-arrange and delete tiles, and move tiles between sets (.tst and .iso). Has a welcome note with more information.
- Known issues: None.
- Link: <http://www.toolkitzone.com/forums/viewtopic.php?t=5777>
+ Rewritten Tile Grabber (Delano)
- Accessed through the "Image" menu in the Tile Editor ("Grab Tiles").
- Saves directly into tilesets, grabs both normal and isometric tiles (.tst, .iso), has a moveable grid, can grab selections or whole image. Copies a selected tile into the active tile editor. Has a welcome note with more information.
- Known issues: None.
- Future plans: Increased grab speed.
+ New isometric tilesets, ".iso" (Delano, Woozy)
- True isometric (62x32 diamond) tiles - appear exactly as drawn/grabbed.
- Used in the same way as .tst's - can be edited in the Tile Editor, used on (isometric) boards.
- Known issues: Do not work for tile bitmaps, character graphics, items, animated tiles. Tile editor mode not always persistent with multiple tiles open.
- Link: <http://www.toolkitzone.com/forums/viewtopic.php?t=5777>
+ Tileset browser (Delano, KSNiloc)
- Smooth scrolling, row by row.
+ EXE maker (Build -> Make EXE) (KSNiloc)
- Compiles games into one executable file - no need for extracting zips.
- Link: <http://www.toolkitzone.com/forums/viewtopic.php?t=5459>
+ New Toolkit Installer (KSNiloc)
- New install options and appearance.
+ Help File rewrites (Occasionally_Correct)
++ Rewrite of the 'RPGCode Primer', with TK3's RPGCode, new descriptions, and new sections. The new sections include:
- Program Flow > The 'Else' statement. An in-depth look at using the Else() command accordingly with If statements.
- Program Flow > The 'Switch' statement. An in-depth look at using Switch Cases, and how they sometimes have an advantage over If statements.
- Program Flow > For Loops. Not included in the original help files, the For Loop section teaches how to use For Loops and the advantages they sometimes have over other loops.
- Multitasking > Threading. Teaches the basics of threading programs (quite basic at the moment. More to be added for the next release).
- Advanced Features > Scope. The Scope section teaches the difference between local and global scope.
- Advanced Features > In-Line Commands. Teaches the basics of using commands as parameters, equations in parameters, etc..
- Advanced Features > Error Handling. An in-depth look at what error handling is and how it works.
++ Rewrite of the 'Command Reference' using TK3's RPGCode for every code example. It includes 220+ documented commands, and I've taken out all of the out-dated commands.
++ New format using CSS for an easy to read, easy to update layout. The new formatting for both the RPGCode Primer and Command Reference saves at least 600KB of space, while still featuring much more than the originals.
End toolkit3.exe
Toolkit Game Engine - trans3.exe
+ Interface changes (KSNiloc)
- You may notice a slight change to the windowed appearance of trans3 - this is due to a rewrite of the interface.
- Keyboard input is more responsive.
+ Pixel movement (KSNiloc, Delano)
- Pixel movement implemented on 2D boards: sprites now travel a minimum of a quarter tile per move ( = 8 pixels).
- Program, item and tile placement is unaffected, and collision detection and RPGCode have been revised to handle the movement.
- Both RPGCode commands (see below) and options in the Project Window control pixel movement, and the game speed may have to be adjusted to suit your computer (although attempts have been made to "normalize" the speed).
- Known issues: Although tested, there may be situations where characters interact incorrectly with other objects. If this happens, please report it, giving details of how it can be repeated. Note that some problems may occur with "wide" sprites - pixel movement has been configured for use with sprites that are around 32 pixels wide. Also, you may encounter speed issues - try altering the GameSpeed setting,.
+ Ambient effects for sprites (Delano, Woozy)
- Sprites (tiles only) are now affected by ambient effects as boards are (e.g., day/night, weather and the global variables AmbientRed! etc.)
- Known issues: Only works for sprites composed of tiles (.tst, .gph, .tbm), not enabled for image files yet.
+ Battle System (KSNiloc)
- The default battle system has been rewritten, with a new look and increased stability. The bugs that plagued the old system have been fixed too.
- Known issues: None.
+ Shop System (CallShop() command) (KSNiloc)
- The internal shop has had a total make-over, and now works!
- Known issues: None.
RPGCode (KSNiloc)
+ Threading/Multitasking
- For, While and If loops (all constructs that use {}) no longer lock up the Tk: they now properly multitask.
- This allows objects such as persistent HP bars and rain programs to be created, and a dedicated canvas has been created for such things (see below, and board editor above).
- Animations now multitask as well.
+ RPGCode math now follows order of operations (operator precedence).
+ Equations (including funtions) are valid anywhere (even inside parameter brackets).
+ Multi-dimensional arrays added.
New/Altered commands:
**Code:**
```
 + With()
 + Manipulates a particular object or file
 With(System)
 {
 .Pause()
 }
 + Select case
 + Switch(var!$ or command)
 {
 Case("Boo!",x$,Wait())
 {
 *It's "Boo!", the value of x$ or what the user pressed for Wait()
 }
 Case(Else)
 {
 *It wasn't one of the other choices
 }
 }
 + Multiple commands on a line, separated by the hash "#":
 MWin("Test") # Wait()
 + Split one command among multiple lines using the underscore "_" :
 *Check if it is an arrow key...
 if( _
 key$~="LEFT" _
 and key$~="RIGHT" _
 and key$~="UP" _
 and key$~="DOWN" _
 ) _
 {done!=1}
 + Stop() command which stops a program in its tracks (end() doesn't quite work like that)
 + SpliceVariables(text$)
 Show ( SpliceVariables("Bob! = <bob!>") )
 Wait()
 An utterly pointless example. SpliceVariables()
 replaces what's in <var$!> with their values.
 + Split(text$,delimiter$,array$)
 The best string manipulator... ever. It doesn't
 get any better than this. Splits the string in
 text$ at delimiter$ and places it into array$.
 Split("Hi there, OC!"," ","Test[]$")
 The result:
 Test[0]$ = "Hi"
 Test[1]$ = "there,"
 Test[2]$ = "OC!"
 Array$ does _need_ to be in quotes. You can have
 it pumped into the second, third, or any
 dimension of an array too (but don't mention
 this as these cool things are standard amoung
 all commands now). Example:
 Split("I told you!"," ","Test[a!][]$")
 This first finds the value of a! and then pumps
 the results into the second dimension of that
 array.
 + Asc(char$) / Chr(char!)
 Converts characters to and from ASCII. Custom
 system people simply couldn't live without.
 Chr(8) would detect backspace, Chr(9) tab...
 need I go on?
 + Trim(str$)
 Removes spaces and tabs from the edges of a
 string.
 Show( Trim(" I put spaces here!111!!!") )
 Would show "I put spaces here!111!!!"
 + Right(str$,amount!) and Left(str$,amount!)
 Takes characters from the right and left of a
 string respectfully.
 Show( Left("I love you!",4) + "athe" + _
 Right("I love you!",5) )
 Would show "I loathe you!"
 + CursorMapHand(file$, [stretchYN!])
 Changes the hand used on the menu, cursor maps,
 etc to the specified file$ and optionally
 stretches it to 32x32 pixels. You can use the
 word "Default" instead of a file to return the
 cursor to its original graphic.
 + MsgBox(text$,[title$],[type!],[textColor!],[bgColor!],[bgPic$])
 Pops up a message box (but not a windows one...)
 and returns the button that was pressed. I don't
 feel like listing all the return value and types
 so have fun, OC! =P
 + SetConstants()
 Updates the RPGCode constants.
 + RestoreScreenArray(pos! [,other parameters!])
 Restores a screen from the array.
 ---Log(number!)
 + number! (in) - number to find log of
 + return! (out) - evaluation
 ---OnBoard(pNum!)
 + pNum! (in) - player number (0-4)
 + return! (out) - 1/0
 Is player shown on board?
 ---AutoLocal()
 Place at top of program and implicitly created variables will be forced to the local heap.
 ---GetBoardName()
 + return$ (out) - result
 Returns board player is on.
 ---LCase(text$)
 + return$ (out) - lower case of text passed in
 ---UCase(text$)
 + return$ (out) - upper case of text passed in
 ---AppPath()
 + return$ (out) - path to toolkit3\ folder (utterly useless, IMO, yell at ComputerDude!)
 ---Mid(string$,start!,length!)
 Return string$ starting at start! for length! characters.
 ---Replace(string$,find$,replace$)
 Return string$ substituting find$ for replace$
 ---PixelMovement(ON/OFF)
 Toggle pixel movement (now fully functioning!)
 ---GameSpeed(0 - 4)
 Added higher speed (4).
 ---EndAnimation(AnimationID!)
 End an animation created with Animation() or SizedAnimation()
 + MultiRun() {}
 Has all commands run run-after-another in a thread (rather than possibly losing control)
 + PixelMovement(ON/OFF)
 +Change pixel movement in-game
 + ShopColors (pos!, r!, g!, b!)
 + Internal shop colours.
 + RenderNow(ON/OFF)
 + See threading below.
 ---Error Handling
 + Debugger(text$)
 Pops up the RPGCode debugger provided it is
 enabled. Will trigger an error if error handling
 is in place.
 On Error...
 Changes what happens on an error.
 On Error Resume Next
 + Nothing happens, program continues from
 the next line as if there was no error.
 On Error Goto :label
 + The only (and only) time when I will
 actually endorse labels. Branches to
 a label when an error occurs. ONLY
 BRANCH TO PLACES WITHIN THE SAME
 METHOD!!! Can be used for all sorts
 of fun things such as detecting
 whether a file exists.
 When you branch on an error, DO NOT
 continue program flow. Use...
 Resume Next
 to continue from the next line after
 setting a variable like error! to 1
 so you can react appropriately.
 ---Changes to existing commands
 Canvases
 + They work :)
 + All drawing/image commands now take an extra,
 optional parameter (the ID of the canvas)
 Get()
 a$ = Get()
 a$ = Get(milliSeconds!)
 Get(a$)
 Get(a$,milliSeconds!)
 ...are all valid. milliSeconds! is the length
 to doEvents in order to get input for.
 SaveScreen( [pos!] )
 Now can save into an array. In other words,
 unlimited savescreen buffers.
 Animation(file$,x!,y![,loop!])
 Changes ONLY apply to threads:
 + Loop means the animation will loop until the thread
 is ended or EndAnimation() is used
 + It return RETURN an AnimationID (numerical) which
 you can use in EndAnimation() and potentially more
 things later on
 SizedAnimation(file$,x!,y!,width!,height![,loop!])
 + Same changes as Animation()
 + One canvas is already created called cnvRenderNow! If you use RenderNow(on), it will constantly render to the screen (for HP bars and the like)
```
End RPGCode
++ Miscellaneous fixes
+ Isometric tiletype fix
- Was possible to move across corners of solid isometric tiles (aesthetic bug).
+ On isometric tiles in a game pure black pixels appeared transparent.
- (Didn't happen in the board editor and didn't affect 2D boards).
End trans3.exe
++ Notes
+ The RPGCode Class system has been removed for 3.0.4 for reworking, but will re-appear in a later release.
+ KSNiloc's VB Plugin SDK is not included with 3.0.4 - this will be released separately at a later date.
+ Partial transparency has not been coded for this release.
End 3.0.4
