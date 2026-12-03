---
kind: forum-thread
id: "toolkitzone-forums/22589"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "Programming"
skin: "phpbb2"
thread_id: "22589"
title: "image via PHP &amp; a form trouble 'Nother new Question"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=22589"
written: "2005-08-16T23:18:00"
last_post: "2005-08-22T22:27:00"
date_confidence: "exact"
captured: ["20051105132914", "20051112102804"]
author: "zzz"
repliers: ["Muse", "Colin", "Caliber Mengsk", "Occasionally_Correct", "zyrshnikashnu", "matt72186"]
authors: ["zzz", "Muse", "Colin", "Caliber Mengsk", "Occasionally_Correct", "zyrshnikashnu", "matt72186"]
posts_present: 16
pages_present: [1, 2]
pages_total: 2
posts_per_page: 15
complete: true
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__p_249194_amp_3Bsid_9cb115aff7d3b8ba5814f106b2283f26", captured: "20051105132914", sha256: "915f365261aab7abd62bed315ca5342d598e7df862b20742331b239f023741ab", wayback_url: "https://web.archive.org/web/20051105132914/http://www.toolkitzone.com/forums/viewtopic.php?p=249194&amp%3Bsid=9cb115aff7d3b8ba5814f106b2283f26"}
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_22589_amp_3Bstart_0_amp_3Bsid_9cb115aff7d3b8ba5814f106b2283f26", captured: "20051112102804", sha256: "2551442a4120168d2921aa923e334cfa70ae163e465353c49575a2d4e2628b47", wayback_url: "https://web.archive.org/web/20051112102804/http://www.toolkitzone.com/forums/viewtopic.php?t=22589&amp%3Bstart=0&amp%3Bsid=9cb115aff7d3b8ba5814f106b2283f26"}
links:
  - {url: "http://www.php.net/manual/en/", status: "external", local: null}
---

# image via PHP &amp; a form trouble 'Nother new Question

### zzz · 2005-08-16 23:18 · #B246755

New question is at the bottom Wink
Mkay, I'm messing around with PHP, and I was trying to get an image to display via a form. Can't get it to work...
Here is my code
showimage.html

**Code:**

```
<form action="imagefinder.php" method="post">

Name: <input type="text" name="name"><br>

<input type="submit" value="Submit">

</form>
```

imagefinder.php

**Code:**

```
<?php

$name=$_POST['name'];

$img1=img1;

$img2=img2;

if ($name=$img1) {

echo "<img src=fille.jpg>";

}

if($name=$img2) {

echo "<img src=orginal.jpg>";

}

?>
```

### Muse · 2005-08-16 23:36 · #B246760

**Code:**

```
$img1=img1;

$img2=img2;
```

I'm not sure what you mean by this. How can an image be someone's name? Unless it displays the person's name. But I think you mean this.

**Code:**

```
$img1 = "img1";

$img2 = "img2";
```

**Code:**

```
if ($name=$img1) {

echo "<img src=fille.jpg>";

}

if($name=$img2) {

echo "<img src=orginal.jpg>";

}
```

You need inverted commas for the images.

**Code:**

```
if ($name=$img1) {

echo "<img src=\"fille.jpg\">";

}

if($name=$img2) {

echo "<img src=\"orginal.jpg\">";

}
```

I sure hope this helps.

### Colin · 2005-08-16 23:45 · #B246763

...inverted commas?
The problem is that you've typed = when you mean ==.

### zzz · 2005-08-17 02:04 · #B246827

@muse101 name of the image...?
and the way I had it works ::shrugs::
Thanks Colin ::tests::
Kay it, works...
and I would use
else
{
echo "File not found";
}
correct?
BTW, just wondering, why is it == and not =? Is == litteral, and = numarical?

### Colin · 2005-08-17 02:24 · #B246833

= is the assignment operator, and == is the equality operator.

### zzz · 2005-08-17 03:35 · #B246847

Gwa...
Okay, since I figured that out, I started expanding on my idea. You don't realy need the rest of the code, so heres where it messes up

**Code:**

```
if ($b==$w1) {

echo '<div id=layer1 style="position:absolute; z-index:1; top:100 ; left:200">

<img scr=\"b1.png\" alt="b" />

</div>';

}

if ($f==$f1) {

echo '<div id=layer1 style="position:absolute; z-index:2; top:100 ; left:200">

<img scr="f1.png" alt="f" />

</div>';

}

if ($h==$h1) {

echo '<div id=layer1 style="position:absolute; z-index:3; top:100 ; left:200">

<img scr="h1.png" alt="h"/>

</div>';

}

if ($a==$a1) {

echo '<div id=layer1 style="position:absolute; z-index:4; top:100 ; left:200">

<img scr="a1.png" alt="a"/>

</div>';

}

if ($w==$w1) {

echo '<div id=layer1 style="position:absolute; z-index:5; top:100 ; left:200">

<img scr="w1.png" alt="w"/>

</div>';
```

It will only show thier alt's in place of the image, I even tried Muse101's lil \ thing. Reason why it won't display ;;?

### Colin · 2005-08-17 04:53 · #B246882

You can't spell src.

### zzz · 2005-08-17 04:55 · #B246884

Rofl. I feel like an idiot Wink.

### Caliber Mengsk · 2005-08-17 13:08 · #B246987

Here is a tip for you... Instead of using /", Use all Containments (like the text after echo) with "s, and use 's for the HTML inside of the echo. If you need a quote in your text, simply use the old method of two 's... like " = ''
See... Looks the same when reading, and doesn't make all of the /" crap happen. It never worked for me, and I have seen on many websites a /' or /" in the text which makes you look like an idiot, because most people don't know why there is a / there in the first place.
O-o... I hope that made sense... you can use ' in place of ".

### Occasionally_Correct · 2005-08-17 14:22 · #B247011

It probably never worked for you because it's a back-slash, not a forward-slash. Razz

### zzz · 2005-08-17 18:40 · #B247138

so it would be
echo "'<html>'";
?

### zyrshnikashnu · 2005-08-17 19:00 · #B247168

What do you need that for? Why not just use...

**Code:**

```
<?php

//session start and other php code here

?>

<html>

<!-- header stuff -->

<?

//more php stuff

?>
```

There's no reason everything needs to be within the <? and ?>.

### zzz · 2005-08-17 19:12 · #B247186

Will do Wink.
I have another question. I wanna display an image via a variable, so I don't havta do

**Code:**

```

if($var=="somthing")

{

echo "'<img src=somthing.jpg>'";

}
```

To much work ;;
I would like to do just

**Code:**

```

echo "'<img src=$var>'";
```

### Caliber Mengsk · 2005-08-22 20:46 · #B249138

**zzz wrote:**

>
> **Code:**
>
> ```
> echo "'<img src=$var>'";
> ```
>

O-o... uh... no. No reason to use parenthesis around something right next to the quotes just like it were the quotes... What I ment was something like...

**Code:**

```
Echo "<img src='yourimg.png'>";
```

If you want to use variables in your PHP's echo command, you don't have to do anything special. So, using a variable in a PHP echo would look like this...

**Code:**

```
Echo "<Img Src=$var>"
```

If you have a lot of HTML, and don't want to add an echo command to everything... (Making it easier to use quotes in the actual body of text.)

**Code:**

```
<html><body><img src="<? Echo $var;?>.png"></body></html>
```

And that would do the same as the above echo code. What you typed would work... but it is a redundancy problem with double encasing.

### matt72186 · 2005-08-22 20:50 · #B249140

What's the deal with all these kiddies attemping to jump into PHP. You gotta learn the basics first, please [read this](http://www.php.net/manual/en/) most of us aren't here to teach you how to program, we're just here to help you.

### zzz · 2005-08-22 22:27 · #B249194

I figured it out on my own Razz.
