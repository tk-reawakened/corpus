---
kind: forum-thread
id: "toolkitzone-forums/12194"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "computing & technology"
skin: "phpbb2"
thread_id: "12194"
title: "Suspicious process slowing everything down (diskw.exe)"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=12194"
written: "2004-12-05T20:55:00"
last_post: "2004-12-06T20:42:00"
date_confidence: "exact"
captured: ["20050102201324"]
author: "zyrshnikashnu"
repliers: ["Dont_Think_So", "gcn_zelda", "Akura_TheDragonBlader", "Koh Wei Zane", "Marz"]
authors: ["zyrshnikashnu", "Dont_Think_So", "gcn_zelda", "Akura_TheDragonBlader", "Koh Wei Zane", "Marz"]
posts_present: 11
pages_present: [1]
pages_total: 1
posts_per_page: 15
complete: true
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_12194_amp_", captured: "20050102201324", sha256: "7cd35603f620edb1d7ee8db40e419e103620d7d0c53852eaccb83bebc13c249a", wayback_url: "https://web.archive.org/web/20050102201324/http://www.toolkitzone.com/forums/viewtopic.php?t=12194&amp="}
links:
  - {url: "http://www.cadt.com/eng/products/madima/1/madima.html", status: "external", local: null}
---

# Suspicious process slowing everything down (diskw.exe)

### zyrshnikashnu · 2004-12-05 20:55 · #B135176

I found a strange process running in the background called "diskw.exe." At any given time it can be using anywhere from 0%-99% of my CPU, though more often than not it's above 60%. This happens even when I'm doing nothing. Does anyone else know what this is all about? Is diskw.exe dangerous, is it a Microsft file? It's in the directory "C:\WINDOWS\Microsoft.NET."
I ran Ad-aware and Norton, but they didn't find anything amiss with it. Then again, my subscription for Norton is old and I think the reference file is from August.
Please, if you know anything at all about diskw.exe, post here.

### Dont_Think_So · 2004-12-05 20:58 · #B135178

Why don't you end the process and see if something bad happens? Razz

### zyrshnikashnu · 2004-12-05 21:00 · #B135179

I forgot to mention that. I ended it numerous times, but it just pops back up in full force.

### gcn_zelda · 2004-12-05 21:03 · #B135184

Try deleting and see if something bad happens Wink
Just kidding Razz
Don't do that.

### zyrshnikashnu · 2004-12-05 21:05 · #B135185

I'm not a complete fool...
Just an occassional one.

### Akura_TheDragonBlader · 2004-12-05 21:17 · #B135192

You might as well. Or at least move the file to a disk and see if something bad happens.

### Dont_Think_So · 2004-12-05 22:23 · #B135236

But, what if that's an important file? Not a good idea to just remove it from you computer and see if something happens, because if it does, then you're out of luck :p
Rather, you should go to Start->Run->MSCONFIG->Startup, then disable anything that you don't know what it is.

### Koh Wei Zane · 2004-12-06 01:27 · #B135321

DTS, I seriously think that zyrshnikashnu should mess with the msconfig thing. Last time I played with it, the next thing I knew was that I had to reformat my PC. Well, actually, it was not msconfig that I messed with... It's some other complicated things...

**zyrshnikashnu wrote:**

> I found a strange process running in the background called "diskw.exe." At any given time it can be using anywhere from 0%-99% of my CPU, though more often than not it's above 60%. This happens even when I'm doing nothing. Does anyone else know what this is all about? Is diskw.exe dangerous, is it a Microsft file? It's in the directory "C:\WINDOWS\Microsoft.NET."
> I ran Ad-aware and Norton, but they didn't find anything amiss with it. Then again, my subscription for Norton is old and I think the reference file is from August.
> Please, if you know anything at all about diskw.exe, post here.
>

diskw.exe... Look at this link... <http://www.cadt.com/eng/products/madima/1/madima.html>.
If it might be any help to you... If you have Norton AV 2005, it MIGHT say that diskw.exe is a spyware, or something like that. Like before I reformatted my PC, it mentioned that explorer.exe is a spyware, isn't that mad? In any case... There are applications which actually does this:
1. You terminate x.exe by CTRL+ALT+DEL.
2. x.exe runs itself again.
3. You search for x.exe, and found it in different locations.
4. You terminate it again and quickly delete x.exe.
5. You find out that x.exe can restore itself after deleting.
Whatever that is, maybe you want to ask your local technician (or whatever is the spelling Razz).

### Marz · 2004-12-06 02:24 · #B135339

Check if its a service (Start>Run>services.msc), and if it is it's probably set to start "automatically". If this is the case, disable it and stop it.

### Koh Wei Zane · 2004-12-06 02:42 · #B135349

Stabs PC.
Erm... What if he disabled boot up? Razz

### zyrshnikashnu · 2004-12-06 20:42 · #B135640

**silent'-darkforce wrote:**

> diskw.exe... Look at this link... <http://www.cadt.com/eng/products/madima/1/madima.html>.
> If it might be any help to you... If you have Norton AV 2005, it MIGHT say that diskw.exe is a spyware, or something like that. Like before I reformatted my PC, it mentioned that explorer.exe is a spyware, isn't that mad? In any case... There are applications which actually does this:
> 1. You terminate x.exe by CTRL+ALT+DEL.
> 2. x.exe runs itself again.
> 3. You search for x.exe, and found it in different locations.
> 4. You terminate it again and quickly delete x.exe.
> 5. You find out that x.exe can restore itself after deleting.
>

Thanks for searching around for me, but that didn't help me. I'm completely sure I didn't download that Madima software. You don't suppose spyware could have done it, do you?
Marz: I checked my services, but it wasn't listed. Yes, I did check the filenames of every service.
I also checked msconfig, and it wasn't listed under Services or Startup. 'Tis bad news. I'm starting to lean toward deleting it. Then again, I might not be able to: it restarts instantly after I end it. Maybe if I try in Safe Mode...
EDIT: Problem solved. File deleted.
