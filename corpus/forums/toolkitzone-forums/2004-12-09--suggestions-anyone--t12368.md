---
kind: forum-thread
id: "toolkitzone-forums/12368"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "general chat"
skin: "phpbb2"
thread_id: "12368"
title: "Suggestions, anyone?"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=12368"
written: "2004-12-09T16:32:00"
last_post: "2004-12-10T15:53:00"
date_confidence: "exact"
captured: ["20050106135526"]
author: "Occasionally_Correct"
repliers: ["William", "Alex0Xander", "Colin", "oblivious_casualty", "Dont_Think_So"]
authors: ["Occasionally_Correct", "William", "Alex0Xander", "Colin", "oblivious_casualty", "Dont_Think_So"]
posts_present: 7
pages_present: [1]
pages_total: 1
posts_per_page: 15
complete: true
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_12368_amp_", captured: "20050106135526", sha256: "36fc1529e64ebfe8ae5bf03a45c406ffd37556d4922ac148cbc16b3f933f102f", wayback_url: "https://web.archive.org/web/20050106135526/http://www.toolkitzone.com/forums/viewtopic.php?t=12368&amp="}
links: []
---

# Suggestions, anyone?

### Occasionally_Correct · 2004-12-09 16:32 · #B137003

Heya.
As you may know, I've recently taken the position as writer for the RPGCode Tips & Tricks column. To keep this message short, I'll get straight to the point.
What do you want me to cover in future articles? I'm interested in hearing what the community wants, so suggestions would be awesome.

### William · 2004-12-09 16:38 · #B137006

It would be good to see all the different symbols for the #if command.
Like:
<
>
~
etc... could you make an explination on all of them?

### Alex0Xander · 2004-12-09 20:56 · #B137078

Tips on proper multitasking using threads. Do's and Dont's basicly.

### Colin · 2004-12-10 00:12 · #B137167

Those "symbols" are not exclusively for if(), William. In fact, in 3.05, they work everywhere. Anyway:
Note: A statement is said to be true if it evaluates to a non-zero value.
Operators
- Unary
-x - returns the product of x and negative 1
~x - returns the complement of x
!x - returns 1 is x is zero, else 0
x++ - increments x, returning the new value
x-- - decrements x, returning the new value
- Comparison
x == y - returns 1 if x is equal to y, else 0
x ~= y - returns 1 if x is inequal to y, else 0
x > y - returns 1 if x is greater than y, else 0
x >= y - returns 1 if x is greater than or equal to y, else 0
x < y - returns 1 if x is less than y, else 0
x <= y - returns 1 if x is less than or equal to y, else 0
- Maths
x + y - returns the sum of x and y
x - y - returns the difference of x and y
x * y - returns the product of x and y
x / y - returns the quotient of x and y
x ^ y - returns x to the y power
x | y - returns x OR y
x & y - returns x AND y
x ` y - returns x XOR y
x << y - returns x shifted y bits left (x * 2 ^ y)
x >> y - returns x shifted y bits right (x / 2 ^ y)
- Assignment
x = y - sets x to y, then returns x
x += y - adds y to x, then returns x
x -= y - subtracts y from x, then returns x
x *= y - multiplies x by y, then returns x
x /= y - divides x by y, then returns x
x ^= y - raises x to y, then returns x
x |= y - performs x OR y, then returns x
x &= y - performs x AND y, then returns x
x `= y - performs x XOR y, then returns x
x <<= y - shifts x y bits left, then returns x
x >>= y - shifts x y bits right, then returns x
- Logic
x && y - returns 1 if x and y are both non-zero, else 0
x || y - returns 1 if either x or y are non-zero, else 0
- Other
x.y - calls method y from file x
x->y - invokes/accesses y from object x
x::y - calls a static class member or used in defining a member of x named y

### oblivious_casualty · 2004-12-10 00:30 · #B137181

i'd like some tips for classes in RPGCode in your column sometime, OC.

### Dont_Think_So · 2004-12-10 02:42 · #B137303

I didn't even know half those operators existed.
You should really start to document this stuff before you forget all the stuff you added to TK3.05 Razz

### Occasionally_Correct · 2004-12-10 15:53 · #B137576

**Quote:**

> It would be good to see all the different symbols for the #if command.
>

There isn't too much to explain about them, really. But thanks for the suggestion!

**Quote:**

> Tips on proper multitasking using threads. Do's and Dont's basicly.
>

That could be interesting. I'll have to think about that one.

**Quote:**

> i'd like some tips for classes in RPGCode in your column sometime, OC.
>

I'll definitely be covering classes. I'm trying not to until an official release of TK3.0.5 comes out, though. Razz But if you want my documentation on them ahead of time, just PM me. Smile
Thanks for the suggestions! If anyone has anymore, feel free to PM me or post, or whatever. Razz
