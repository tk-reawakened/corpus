---
kind: forum-thread
id: "toolkitzone-forums/12136"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "computing & technology"
skin: "phpbb2"
thread_id: "12136"
title: "Problem with the cpu speed. need help plz!!"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=12136"
written: "2004-12-04T23:14:00"
last_post: "2004-12-06T10:11:00"
date_confidence: "exact"
captured: ["20050102201012"]
author: "Empirial Dragon"
repliers: ["Michael J. Hill", "Spyder", "Randy", "EB"]
authors: ["Empirial Dragon", "Michael J. Hill", "Spyder", "Randy", "EB"]
posts_present: 15
pages_present: [1]
pages_total: 1
posts_per_page: 15
complete: true
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_12136_amp_", captured: "20050102201012", sha256: "2f365ad0b8552daead742107f09577ab34cbe0a10e5a1e895199b4ba9da1a077", wayback_url: "https://web.archive.org/web/20050102201012/http://www.toolkitzone.com/forums/viewtopic.php?t=12136&amp="}
links:
  - {url: "http://www.ocworkbench.com/2003/asrock/k7s8x/Picture%20653%20copy.jpg", status: "external", local: null}
---

# Problem with the cpu speed. need help plz!!

### Empirial Dragon · 2004-12-04 23:14 · #B134721

well the problem is that i bought a AMD XP 2500+ processor i installed it but the FSB was set at 266mhz so it was detected as a 1900+ so i changed the jumper to 300mhz and it worked fine until it loaded windows up and after about 5 to 10secs in crashed and it did this all the time until i changed it back, so i was wondering if any 1 knew what the problem could be?

### Michael J. Hill · 2004-12-04 23:44 · #B134738

Where did you buy it from?
Some companies may market processors at what they're actually not, i.e. they could be selling a 1900+ as a 2500+. This is usually shown by what you just experienced, or it could be that you're cooling system is inadequate for a a 2500+.

### Spyder · 2004-12-05 00:35 · #B134752

Also, the 2500 should be running on a 333MHz bus, not a 300. That shouldn't cause the crashing though. You remembered your thermal paste right? Does your motherboard support a 333MHz FSB, or are you overclocking it to 300?

### Empirial Dragon · 2004-12-05 01:40 · #B134775

yeah i remembered the thermal paste and yeah my motherboard supports upto 400Mhz and i forgot that it was 333Mhz and i did set it to that and the cooling fan supports upto 2600+ processor
and in reply to Michael J. Hill i bought it from amazon and i eve checked the processor myself and it said 2500+

### Randy · 2004-12-05 04:45 · #B134843

What motherboard do you have? I have a theory, but I need to know what board you're using first.

### Empirial Dragon · 2004-12-05 09:30 · #B135015

my motherboard is an ASROCK K7S8X

### Michael J. Hill · 2004-12-05 14:26 · #B135060

Same motherboard i have, hasn't given me any trouble yet.

### EB · 2004-12-05 14:48 · #B135063

Could be windows. Could be a bad installation of chipset drivers. Could be a number of things. Your motherboard should have a Health Monitor screen in the bios, check the temps and voltages.

### Empirial Dragon · 2004-12-05 18:52 · #B135127

i've checked that first of all to see if they changed dramaticly but they never, they stayed around about they same temp and voltage

### Randy · 2004-12-05 19:58 · #B135158

Download the latest BIOS and flash it. That might be the problem.
Also, try using the jumpers on your motherboard to set the FSB to 166 mhz (333mhz ddr)
here's the jumper you're looking for
![](http://www.ocworkbench.com/2003/asrock/k7s8x/Picture%20653%20copy.jpg)
Also, your RAM might not support the DDR333 speed so check that out too.

### Empirial Dragon · 2004-12-05 20:17 · #B135164

i've done the jumpers b4 and i don't think i need to flash the bios seeing as though its a new motherboard

### Randy · 2004-12-05 20:34 · #B135170

**Empirial Dragon wrote:**

> i've done the jumpers b4 and i don't think i need to flash the bios seeing as though its a new motherboard
>

New motherboards don't always come with the latest BIOS.
I'm guessing it's your RAM. Do you know anything about it?
If not, then you might have been sold a faulty processor.

### Empirial Dragon · 2004-12-05 21:41 · #B135202

i did I.C.T (computers) in college for 2 years and i built this comp from scratch

### Randy · 2004-12-05 23:05 · #B135259

Your point? I'm an A+ certified professional myself and have been doing this stuff since I was 14, built my first from scratch at 15 and am 21 now.
Lets not get into a credentials war here. They really don't mean squat.
I think I know what the problem might be though. Often times Windows XP and 2000 are really picky about upgrading components like CPUs and motherboards. You might have to reinstall your OS before it will work correctly.

### Empirial Dragon · 2004-12-06 10:11 · #B135488

k thanks for the advice, i didn't mean to come across as aragant so soz if i did.
