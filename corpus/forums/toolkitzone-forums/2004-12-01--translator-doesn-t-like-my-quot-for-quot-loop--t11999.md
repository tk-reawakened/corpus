---
kind: forum-thread
id: "toolkitzone-forums/11999"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "advanced"
skin: "phpbb2"
thread_id: "11999"
title: "Translator doesn't like my &quot;for&quot; loop"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=11999"
written: "2004-12-01T11:29:00"
last_post: "2004-12-04T18:08:00"
date_confidence: "exact"
captured: ["20050114192018", "20050124155232"]
author: "Colosseus"
repliers: ["Euix", "catwhowalksbyhimself", "Dont_Think_So", "Levi", "Colin"]
authors: ["Colosseus", "Euix", "catwhowalksbyhimself", "Dont_Think_So", "Levi", "Colin"]
posts_present: 16
pages_present: [1, 2]
pages_total: 2
posts_per_page: 15
complete: true
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__p_134584_amp_", captured: "20050114192018", sha256: "926c9f1f5f39a171e3a111a259f77d9a3b0eb240799161678a6ee00634c9793e", wayback_url: "https://web.archive.org/web/20050114192018/http://www.toolkitzone.com/forums/viewtopic.php?p=134584&amp="}
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_11999_amp_", captured: "20050124155232", sha256: "e2668b6c3d5d1b92cbd6f89972aed85a8e93bad74751d16d3cad40981c84ea74", wayback_url: "https://web.archive.org/web/20050124155232/http://www.toolkitzone.com/forums/viewtopic.php?t=11999&amp="}
links: []
---

# Translator doesn't like my &quot;for&quot; loop

### Colosseus · 2004-12-01 11:29 · #B132797

I'm making a custom cursor system, and for that I am using a "for" loop. Now, this is the loop:

**Code:**

```
for(n! = 0; n! == areacount! - 1; n!++) {

  areay[n]! = initialy! + cursorheight! * n!

}
```

However, when that loop is run, the debugger pops up with this message:
"Type mismatch-- n! <= areacount! - 1"
I don't understand why that shouldn't be legal. So, now I want to know: what is the alternative, or how do I fix this? Keep in mind that it's vital that I can use the areacount! variable in this loop.

### Euix · 2004-12-01 13:26 · #B132812

Try this:

**Code:**

```

areaCheck! = areaCount! - 1

for (n! = 0; n! <= areaCheck!; n!++){

 array[n!]! = initialy! + cursorHeight! * n!

}
```

TK3.04 doesn't seem to like math in the parameters in For loops. It doesn't really like Math in parameters at all. Anyway, that should work fine.
Also, you forgot the variable n's type symbol. You still need that, even if it's in an array of the same type like that. Oh, and you spelled "initially" wrong ;P
I hope that fixed your problem Razz

### catwhowalksbyhimself · 2004-12-01 23:07 · #B133134

The problem was the == in the for loop. For math expressions, it should be =.

### Dont_Think_So · 2004-12-01 23:13 · #B133141

He's not doing math in his for loop...

### catwhowalksbyhimself · 2004-12-01 23:38 · #B133185

n! == areacount! - 1
he is subtracting 1 from areacount! and putting it in n!. That is math.

### Levi · 2004-12-01 23:41 · #B133190

But in a for loop you set the initial. You set up the condition, then you increment or decrement depending on what you're doing.
So where n!==areacoutn!-1 that's like saying while n! is equal to areacount!-1
That area doesn't set it equal to anything. Its a condition.
Now not knowing how he uses or gets the areacount! it looks odd and should be <=. But I'm not sure.

### catwhowalksbyhimself · 2004-12-02 21:53 · #B133724

yes but the == still is improper. It should be used only for comparisons, I believe.

### Levi · 2004-12-02 21:58 · #B133728

conditional comparisons, yes. He's comparint n! to areacount! - 1. areacoutn! - 1 is a mathematical expression but the only equality this thing says is a comparison equality. Compare N! and AreaCount! -1 if N! = AreaCount -1 then loop still active, increment n!.

### Dont_Think_So · 2004-12-02 22:17 · #B133758

Exactly. He is using a comparison. However, that is not the operator he wants anyway (he needs <=).

### Colosseus · 2004-12-03 14:35 · #B134124

Thanks, I'll check it out. Btw... It wasn't "initially" it was "initial Y" --> "initialy" =P

### catwhowalksbyhimself · 2004-12-03 23:14 · #B134302

Okay, I get you now.

### catwhowalksbyhimself · 2004-12-03 23:15 · #B134304

I know, though, that the TK3 translator has trouble with things like that. I have had to break things apart into several lines for similar reasons. So I was right in where the problems was, just not why.

### Colin · 2004-12-03 23:18 · #B134306

That stuff was all fixed, get my latest build.

### Colosseus · 2004-12-04 12:04 · #B134501

... Where is it? Very Happy

### Levi · 2004-12-04 13:31 · #B134515

If I remember from another post it is in his stuff folder. But unless you are looking to help him find all the bugs before the release I don't suggest using it. There have already been a few problems.

### Colin · 2004-12-04 18:08 · #B134584

The problems are only with people who have poor code (branching is a killer), they still need to be fixed, though. Colosseus should be fine as he already has a fairly recent build. Try the links in my signature.
