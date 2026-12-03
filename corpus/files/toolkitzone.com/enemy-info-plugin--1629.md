---
kind: file
id: "toolkitzone.com/1629"
site: "toolkitzone.com"
title: "Enemy info Plugin"
original_url: "http://toolkitzone.com/files.php?file=1629"
written: null
date_confidence: "unknown"
updated: null
captured: ["20100101162721"]
author: "jackyboy"
repliers: ["furyX639", "seraphic22", "brenthenry", "Mineat", "armaniac", "amv93", "Auron", "RPGWarriorX", "Wolf", "Hallo1198"]
authors: ["jackyboy", "furyX639", "seraphic22", "brenthenry", "Mineat", "armaniac", "amv93", "Auron", "RPGWarriorX", "Wolf", "Hallo1198"]
comments_present: 23
uploader: "jackyboy"
f_category: "All Categories Audio | -- Background | -- Effects | -- Other Graphics | -- Animations | -- Battle Backgrounds | -- Other | -- Tilesets | -- | -- Buildings (Exterior) | -- | -- Buildings (Interior) | -- | -- Characters | -- | -- Collections | -- | -- Items | -- | -- Monsters | -- | -- Other | -- | -- Terrain RPG Code | -- Custom Systems | -- Methods | -- Other | -- Plugins"
converter_version: "2"
source_captures:
  - {path: "wayback/toolkitzone.com/files.php__file_1629", captured: "20100101162721", sha256: "cd7588ede2176bd241ad30bf344c71859dc9b74fe1004eb098ae783dc45c2b7c", wayback_url: "https://web.archive.org/web/20100101162721/http://toolkitzone.com/files.php?file=1629"}
---

# Enemy info Plugin

v.4
Sunday 5.24am, October 4th 2009
The Enemy info plugin allows you to load *.ene files into multiple slots. From there you may access all the information from the enemy file as well as the variables for that particular copy of the enemy.
This will definitely help for anyone working on a battle system wanting to use RPG Toolkit's internal file formats. It's a very complete package that's gives you full acess to the otherwise unusable enemy files (unless you code a plugin yourself).
Updated 10/03/2009 with bugfixes, and added the player animation commands and the ability to set a target and source handle.
![TBD](templates/default/images/icons/rating_blue_4.5.gif)
*5 votes cast.*
> Well, this is definitely what I need, but I am confused as to how you use this plugin after... y'know, plugging it in.
funny, i dont either.

### furyX639 · 2008-08-02 09:26 · #c1

Finally! Thank you jackyboy for this, slowly but surely I finally am are to use RPG Toolkit's file formats for custom systems without coding a plugin.

### jackyboy · 2008-08-02 16:49 · #c2

You're welcome. :D As always let me know if you think there's something missing, if you want something added. I have one more update planned but that doesn't include much. Always willing to add more.

### seraphic22 · 2008-08-04 09:28 · #c3

jackyboy, do you think it would be possible to allow us to set custom stats (like speed) in a future update? I am not sure if the toolkit would throw a hissy fit if you alter the contents of an ene file, but you could always achieve this by creating a second file with that data in it and just link the two using this plugin.
That would make this ultra useful.

### brenthenry · 2008-08-06 17:04 · #c4

O.O 5/5

### Mineat · 2008-10-02 02:13 · #c5

Enemyx, y, or layer should help, but this plugin is great!

### jackyboy · 2008-10-02 05:08 · #c6

Seeing as how enemies are not actually placed on the board unless you draw the animations keeping track of enemy X, Y, and layer in the plugin is unnecessary. Keeping track of it in RPGCode should be sufficient.

### brenthenry · 2008-10-14 03:04 · #c7

why does DrawAnimation() only draw 32x32?

### jackyboy · 2008-10-14 04:12 · #c8

Because you don't need anything bigger. If you think you do you're fooling yourself.
Just kidding.
Because in the midst of fixing some things I must have broken another. However with school, and an upcoming vacation I don't think I'll have time to fix it for at least another week or so. Just hang tight, and keep reporting any errors you find. The more I can fix in one update the better.

### armaniac · 2008-12-27 23:53 · #c9

Well, this is definitely what I need, but I am confused as to how you use this plugin after... y'know, plugging it in.

### amv93 · 2009-06-04 05:34 · #c10

armaniac wrote:

### Auron · 2009-09-19 05:24 · #c11

Nice work on the updates.

### jackyboy · 2009-09-19 07:17 · #c12

Maybe, I haven't actually tested the changes and additions. I find it easier to let others do that for me.

### brenthenry · 2009-09-19 18:19 · #c13

Should these two return the same thing?
Because they don't.
[code]
debugger(getSMDamage("burn.spc")+"|"+GetBattleSmInfo("burn.spc",6))
function getSMDamage(file){
orig_hp = getHP(playerHandle[0]);
useplayersm(0,0,file);
cur_hp = getHp(playerHandle[0])
damage = orig_hp - cur_hp;
giveHP(playerHandle[0], damage);
return damage;
}[/code]
It shows RPGCode Error: 5|

### jackyboy · 2009-09-19 20:20 · #c14

Your questions are so silly, brenthenry.
If it's not returning anything at all, not a zero, not anything, then there's something wrong and it's not acting like it should. Did you even try accessing the rest of the options?
But to answer your question, yes they should but apparently one doesn't return anything at all.
And that's admittedly my fault. I stupidly forgot to remove the place-holder at the end of the function. When I first create my functions have them all return an empty string by default until I work them out. Just forgot to remove that part when I finished it.

### brenthenry · 2009-09-19 20:22 · #c15

[quote="jackyboy"]Your questions are so silly, brenthenry.
If it's not returning anything at all, not a zero, not anything, then there's something wrong and it's not acting like it should. Did you even try accessing the rest of the options?
But to answer your question, yes they should but apparently one doesn't return anything at all.[/quote]
So, is it bugged or is it just my "silliness"? :P

### jackyboy · 2009-09-19 20:42 · #c16

You're purposely being silly now aren't you?
I already said it was both.

### brenthenry · 2009-09-20 05:05 · #c17

Your classy way of talking confuses me.

### jackyboy · 2009-09-20 09:27 · #c18

Bah, it's not classy. I'm just a naturally confusing person. Well the update was accepted so hopefully the problem is solved.

### RPGWarriorX · 2009-09-20 14:32 · #c19

You know what jackyboy, I don't even care what files you put on the site. if i were a staff member i would approve them ALL. Without even looking at it.

### jackyboy · 2009-09-20 20:42 · #c20

Uhhh, they accept everything that I've put up so far. But there is quality to be concerned with.

### furyX639 · 2009-09-21 07:43 · #c21

Thank you jackyboy! I was putting off making a function to read fight backgrounds for last, and now I won't have to :)

### Wolf · 2009-10-05 14:17 · #c22

Yes!! Thanks alot jackyboy!

### Hallo1198 · 2009-11-04 00:40 · #c23

Good plugin, i have found it very useful!
