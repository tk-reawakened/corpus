---
kind: forum-thread
id: "mysticsoftware-phpbb/1113"
site: "mysticsoftware.net"
board: "forums.mysticsoftware.net (phpBB3)"
forum: null
skin: "phpbb"
thread_id: "1113"
title: "I need help with this table in HTML"
original_url: "http://forums.mysticsoftware.net/viewtopic.php?t=1113"
written: "2003-01-17T11:40:00"
last_post: "2003-01-19T03:33:00"
date_confidence: "exact"
captured: ["20030524143026"]
author: "TK Game Boy"
repliers: ["forsakenMarz"]
authors: ["TK Game Boy", "forsakenMarz"]
posts_present: 2
pages_present: []
pages_total: null
posts_per_page: null
complete: null
encoding: "utf-8"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/mysticsoftware.net/forums.mysticsoftware.net/viewtopic.php__t_1113_amp_", captured: "20030524143026", sha256: "0196a5cd78bc3c72f71dfe8764503417f89486e5fc99a5610b6839278df80e79", wayback_url: "https://web.archive.org/web/20030524143026/http://forums.mysticsoftware.net:80/viewtopic.php?t=1113&amp"}
links: []
---

# I need help with this table in HTML

### TK Game Boy · 2003-01-17 11:40 · #P10741

The problem im having is when I create a table, I want to be able to see the lines. I have obtain this code from a referece page:
<TABLE>
<TR>
<TD>CELL ONE, ROW ONE DATA HERE</TD>
<TD>CELL TWO, ROW ONE DATA HERE</TD>
</TR>
<TR>
<TD>CELL ONE, ROW TWO DATA HERE</TD>
<TD>CELL TWO, ROW TWO DATA HERE</TD>
</TR>
</TABLE>
I used this code but and it works but the thing is the lines are invisible. What can I do to make the lines appear and also fill in the boxes with color.

### forsakenMarz · 2003-01-19 03:33 · #P10823

Alright, here ya go:

> code:
>
> ---
> <TABLE border="1" bordercolor="#000000" bgcolor="#00FFFF">
> <TR>
> <TD>CELL ONE, ROW ONE DATA HERE</TD>
> <TD>CELL TWO, ROW ONE DATA HERE</TD>
> </TR>
> <TR>
> <TD>CELL ONE, ROW TWO DATA HERE</TD>
> <TD>CELL TWO, ROW TWO DATA HERE</TD>
> </TR>
> </TABLE>
>
> ---
>
To change the border colour, simple change bordercolor="#whatevercolournumber", and the same goes for bg colour (which is the background of the cells).
Hope that helps.
