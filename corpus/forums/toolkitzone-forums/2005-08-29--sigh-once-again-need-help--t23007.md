---
kind: forum-thread
id: "toolkitzone-forums/23007"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "Programming"
skin: "phpbb2"
thread_id: "23007"
title: "*sigh* Once again... need help."
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=23007"
written: "2005-08-29T15:11:00"
last_post: "2005-08-30T18:58:00"
date_confidence: "exact"
captured: ["20051105130710"]
author: "Caliber Mengsk"
repliers: ["Sander"]
authors: ["Caliber Mengsk", "Sander"]
posts_present: 4
pages_present: [1]
pages_total: 1
posts_per_page: 15
complete: true
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_23007_amp_3Bsid_9cb115aff7d3b8ba5814f106b2283f26", captured: "20051105130710", sha256: "d77500b55ab4972ad2e073c4506a3e1a9f64643a5cd0e9ea47aecefe7b55ce2f", wayback_url: "https://web.archive.org/web/20051105130710/http://www.toolkitzone.com/forums/viewtopic.php?t=23007&amp%3Bsid=9cb115aff7d3b8ba5814f106b2283f26"}
links: []
---

# *sigh* Once again... need help.

### Caliber Mengsk · 2005-08-29 15:11 · #B251703

Ok, I have been foriging over this for the last hour or so... Everything works except posting the subject... Any help?

**Code:**

```
   If(isset($_POST[addnews])){

      $query = "SELECT * FROM news";

      $rs = mysql_query($query);

      while($row = mysql_fetch_array($rs))

      {

         if($row[news_id] == '')

         {

            $news_id = 1;

         }else{

            $news_id = $row[news_id] + 1;

         }

      }

      $news_date = date('G:i') . " /" . date('j') . "/" . date('Y') . " (mm/dd/yyyy)" ;

      $result = mysql_query("INSERT INTO news (news_id, news_date, news_body, news_poster, news_subject) VALUES ('$news_id', '$news_date', '$_POST[news]', '$_SESSION[username]', '$_POST[newssubject]')");

      Echo "You have sucessfully Added News.";

   }else{

      ?>

      <tr border='0'>

      <td valign='top' align='left'>

      <hr color='black' width='90%'>

      News Subject: <input name='newssubject' type'textbox' id='newssubject'><br>

      <form method='POST'>

      Add News: <textarea name='news' rows='10' cols='100'></textarea>

      <input name='addnews' type='submit' id='addnews' value='Add News'></form>

      <?

   }
```

### Sander · 2005-08-30 17:35 · #B252270

First of all, change the very first line to this:

**Code:**

```
If(isset($_POST['addnews'])){
```

You forgot the single quotes in the array. You should also change that in the query ($_POST['news'], etc).
As for why the news subject won't work, you didn't put it inside the <form> part Wink

### Caliber Mengsk · 2005-08-30 18:52 · #B252280

XD
I just didn't see it. Thanks. (You don't need to put 's in the arrays anymore. If you use them in strings, it can really get funky if you do.

### Sander · 2005-08-30 18:58 · #B252282

You should put 's in arrays, actually. I'll just c&p this from php.net:

**php.net wrote:**

> <?php
> $foo[bar] = 'enemy';
> echo $foo[bar];
> // etc
> ?>
> This is wrong, but it works. Then, why is it wrong? The reason is that this code has an undefined constant (bar) rather than a string ('bar' - notice the quotes), and PHP may in future define constants which, unfortunately for your code, have the same name. It works because PHP automatically converts a bare string (an unquoted string which does not correspond to any known symbol) into a string which contains the bare string. For instance, if there is no defined constant named bar, then PHP will substitute in the string 'bar' and use that.
>

I guess you won't get any problems with not using the ' in most cases. Still, you should use them. It also looks better IMO Smile
