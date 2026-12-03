---
kind: doc
id: "toolkitzone.com/247"
site: "toolkitzone.com"
title: "Connecting to Databases"
original_url: "http://toolkitzone.com/library.php?mode=read&doc=247"
written: "2005-07-16T08:39:00"
date_confidence: "exact"
updated: null
captured: ["20051217164217", "20060312094013"]
author: "Muse"
repliers: ["Colosseus", "Alex0Xander"]
authors: ["Muse", "Colosseus", "Alex0Xander"]
comments_present: 2
f_author: "Muse"
f_date: "July 16, 2005, 8:39 am"
f_description: "As more users begin to use PHP to help create more innovative and interactive sites across the community, muse101 begins a new series of articles discussing a key component; databases. The opening article looks at connecting to a database."
f_section: "Programming > PHP"
f_title: "An Introduction to Databases"
converter_version: "2"
source_captures:
  - {path: "wayback/toolkitzone.com/library.php__mode_read_doc_247", captured: "20051217164217", sha256: "0979f2396826b8f0a9f97180475f0cf971a66d9c4600f1a0f3524c8bc80f760d", wayback_url: "https://web.archive.org/web/20051217164217/http://toolkitzone.com:80/library.php?mode=read&doc=247&PHPSESSID=22af9c29bceeb94dce4bcfc8b732692e"}
  - {path: "wayback/toolkitzone.com/library.php__mode_read_view_cadd_doc_247", captured: "20060312094013", sha256: "fe8c8d2b742087cda87ee980d3ca00ff3e84bafa4f260ec31d046e7dd0fcf3e0", wayback_url: "https://web.archive.org/web/20060312094013/http://toolkitzone.com:80/library.php?mode=read&view=cadd&doc=247&PHPSESSID=bdcceeefceef8ff863ad82d0d089ece4"}
---

# Connecting to Databases

**PHP & MySQL
An Introduction to Databases
Databases are just containers that hold information. In this article , we will look at MySQL databases. These hold information for things like forums, chatrooms, usernames and passwords etc.
I don't want to bore you with all the technical information about them so I'll just get right into the coding bit.
**Connecting to Databases**
Too connect to MySQL the PHP mysql_connect() function requiers three arguments to connect, a vaild domain name,a username and a password. In this example these arguments are localhost, username and password. If the connection is successful is returns true therefore displaying "Congratulations! You connected to MySQL" and if the connection fails then it returns false and will display nothing on the screen.
connect.php
<?php
$conn = mysql_connect("localhost", "username", "password");
if($conn)
$msg = "Congratulations! You connected to MySQL!";
?>
<html><body><?php echo($msg); ?></body></html>
This simply connects to MySQL on localhost using the user account username with the password password. Then if the connection attempt is successful, it will display "Congratulations! You connected to MySQL", if the connection attempt was not successful then it will not output anything.
The user details specified in the code, e.g. username, are case sensitive meaning if you were to type USERNAME instead of username then the connection attempt would fail.
**Listing Databases**
The mysql_list_dbs() function returns a result set of all the information about all of the databases and in this case, stores them into a variable, .
All the details of a database are held in a separate row from another database's details. You can use the mysql_num_rows() function to find out how many rows there are in the result set.
The name of each database and table can be taken from a result set using the mysql_tablename() function. The arguents for this function are a result set and a row number.
list_dbs.php
<?php
$conn = @mysql_connect("localhost", "username", "password") or die("Sorry, could not connect to MySQL");
$rs = mysql_list_dbs($conn);
for($row = 0; $row < mysql_num_rows($rs); $row++)
$db_list .= mysql_tablename($rs, $row) . "<br>";
?>
<html><body><?php echo($db_list); ?></body></html>
This connects to MySQL then gets the names of the databases and stores them in . It then adds the database name to $db_list using a for loop.
**Listing Database Tables**
The function mysql_list_tables() is very similar to the mysql_list_dbs() function although it returns a result set of information about all the tables in a specific database.
To get a table name you need to specify a result set and it's row number in the result set. See the example below.
list_tables.php
<?php
$conn = @mysql_connect("localhost", "username", "password") or die("Sorry, could not connect to MySQL");
$rs1 = mysql_list_dbs($conn);
for($row = 0; $row < mysql_num_rows($rs1); $row++)
$db = mysql_tablename($rs1, $row);
$list .= "<b>" . $db . "</b><br>";
if($db != "mysql")
$rs2 = mysql_list_tables($db);
for($num = 0; $num < mysql_num_rows($rs2); $num++)
{ $list .= " - " . mysql_tablename($rs2, $num) . "<br>"; }
?>
<html><body><?php echo($list); ?></body></html>
This script just outputs the table names underneath their database.
Thank you for reading my quick article on MySQL and PHP.
In the next installment, I will show you how to create MySQL databases and tables and how to insert data into them.
*muse101*
If you find any bugs or errors in this article then please email me at (redacted: email) or PM me.
As more users begin to use PHP to help create more innovative and interactive sites across the community, muse101 begins a new series of articles discussing a key component; databases. The opening article looks at connecting to a database.
Dec 29, '04
Dec 29, '04

### Colosseus · 2005-07-16 10:13 · #c1

I think it's a good article, and a good place for people to start when they want to take PHP further to the level where databases become important. I'm curious, though - will you extend these articles to include PEAR as well? It would be really helpful for people who'd like to work with different database formats using the same procedures. Anyway, keep it up - I'm looking forward to the next article.

### Alex0Xander · 2005-07-18 09:01 · #c2

Muse, code for me you lazy bum. ;q
(nice article)
