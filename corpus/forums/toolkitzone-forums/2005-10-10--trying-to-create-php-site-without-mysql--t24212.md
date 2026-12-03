---
kind: forum-thread
id: "toolkitzone-forums/24212"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "Programming"
skin: "phpbb2"
thread_id: "24212"
title: "Trying to create PHP site without MySQL"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=24212"
written: "2005-10-10T13:44:00"
last_post: "2005-10-18T22:31:00"
date_confidence: "exact"
captured: ["20060111110118"]
author: "drcrazy4"
repliers: ["Xavier", "zzz", "Charlie", "Oyerth", "lavarock09", "Talyn"]
authors: ["drcrazy4", "Xavier", "zzz", "Charlie", "Oyerth", "lavarock09", "Talyn"]
posts_present: 15
pages_present: [1]
pages_total: 1
posts_per_page: 15
complete: true
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_24212_amp_3Bsid_66f7a85c64583cbb779004febec1e1c5", captured: "20060111110118", sha256: "5a2406f52707fd3eddf6873db6ddac4a6b724890af469d22e5fbe292ae4d6121", wayback_url: "https://web.archive.org/web/20060111110118/http://www.toolkitzone.com/forums/viewtopic.php?t=24212&amp%3Bsid=66f7a85c64583cbb779004febec1e1c5"}
links:
  - {url: "http://us3.php.net/manual/en/function.explode.php", status: "external", local: null}
  - {url: "http://www.sqlcourse.com", status: "external", local: null}
---

# Trying to create PHP site without MySQL

### drcrazy4 · 2005-10-10 13:44 · #B263738

Yeah you saw the title. i know this is possible so I am going to give it a try. If anybody knows how you could get round doing this and how to code a simple username and password login script please tell me!

### Xavier · 2005-10-10 14:15 · #B263744

The obvious answer is reading/writing to textfile. A million and one articles and tutorials on this are a google search away.

### zzz · 2005-10-10 14:44 · #B263756

Ah...you can easly use a .txt file the same was as a SQL database, but, the function [explode()](http://us3.php.net/manual/en/function.explode.php) will help you out alot.
For ex. , have a text file like so

**Code:**

```
Username 1 | Username 2 | Username 3
```

Then, have your PHP file get the contents of your file, and explode it and put it into an array

**Code:**

```
$stuff=file_get_contents("yourfile.txt");

$newstuff=explode("|",$stuff);
```

This will break the contents of $stuff into
$newstuff[1], $newstuff[2], $newstuff[3],
breaking at the | on each one. This function also will remove the | in the process.
Hope that helps Wink.

### Charlie · 2005-10-10 15:10 · #B263770

Or if you weren't so damn lazy, you could find FreeSQL and sign up for it.

### drcrazy4 · 2005-10-11 15:24 · #B263984

i'm not lazy i just want a challenge to start me off with the php language.

### Charlie · 2005-10-11 20:58 · #B264058

A challenge WOULD be using MySQL to great use.
Like something like Veris:Lite.

### zzz · 2005-10-11 21:19 · #B264069

Yea, using .txt files are easy, MySQL is harder, atleast, IMO.

### Xavier · 2005-10-12 11:37 · #B264183

MySQL is harder? It's a doddle, especially for complex searching that involves multiple, related tables. There's a reason everyone uses MSQL - it's simple and easy to pick-up.

### Oyerth · 2005-10-12 15:09 · #B264211

Indeed. I suggest you read the mysql documentation (for those who think it's hard).

### drcrazy4 · 2005-10-12 15:17 · #B264212

thanks for comments. I have signed up for freesql so I wont be using flatfiles.

### zzz · 2005-10-12 20:32 · #B264240

**Xavier wrote:**

> MySQL is harder? It's a doddle, especially for complex searching that involves multiple, related tables. There's a reason everyone uses MSQL - it's simple and easy to pick-up.
>

I tried to learn it last night...didn't work. I think I got it to write, but it wouldn't ouput :\.

### lavarock09 · 2005-10-12 20:34 · #B264242

MySQL Is really easy if you use it with PHP...the stuff I have done is

### Charlie · 2005-10-12 20:47 · #B264247

**Xavier wrote:**

> MySQL is harder? It's a doddle, especially for complex searching that involves multiple, related tables. There's a reason everyone uses MSQL - it's simple and easy to pick-up.
>

Please remember I said to 'great use'. I said this because nearly anyone can make a member system, but nearly no-one can make a system as efficient as filefront.com's or TKZs.

### drcrazy4 · 2005-10-18 19:27 · #B265336

okay i am deciding to post and get from a php file. it is easy and has alot less errors than mysql

### Talyn · 2005-10-18 22:31 · #B265387

<http://www.sqlcourse.com>
Learn the SQL language there. Very easy and it has a built in testing engine to see if you actually understood it.
SQL is a simple as languages get, so if you find it hard, better start running.
