---
kind: doc
id: "toolkitzone.com/132"
site: "toolkitzone.com"
title: "Prelude"
original_url: "http://www.toolkitzone.com/library.php?mode=read&doc=132"
written: "2005-01-02T17:48:00"
date_confidence: "exact"
updated: null
captured: ["20060206163629"]
author: "Colin"
repliers: ["Levi", "Talyn"]
authors: ["Colin", "Levi", "Talyn"]
comments_present: 2
f_author: "Colin"
f_date: "January 2, 2005, 5:48 pm"
f_description: "Colin argues strings are something too often taken for granted in high-level programming, the details are abstracted to the point where many high-level coders don't even have the slightest clue what a string really is. Certainly an article for the more experienced programmers to ponder."
f_title: "The Evil that is Strings"
converter_version: "2"
source_captures:
  - {path: "wayback/toolkitzone.com/library.php__mode_read_doc_132", captured: "20060206163629", sha256: "50b715ef0c43ea7e25a80e9d4440f21cb3e12af97e3a4aeb6c5d03a83456867d", wayback_url: "https://web.archive.org/web/20060206163629/http://www.toolkitzone.com:80/library.php?mode=read&doc=132&PHPSESSID=6c1f0d3aa43a19d10f2020f481c20c7a"}
---

# Prelude

TK3 Amelioration VII The Evil that is Strings
**Prelude****
Strings are something too often taken for granted in [high-level programming](http://toolkitzone.com/myfiles.php?mode=docs&view=preview&doc=36). The ability to store a series of numbers, letters and symbols; to add to this series, search throughout it, compare to others, even to change it. The details are abstracted to the point where many high-level coders don't even have the slightest clue what a string *really* is. But how can this be a bad thing? Isn't the idea of abstraction that you don't have to worry about the details? If it works - it works; right? Wrong.
Only by understanding the very method in which a high-level entity works can we learn to fear it. Consider the RPGCode function branch; to the untrained eye, this function may seem completely harmless and without fault, but once you begin to understand its nature, you move towards friendlier program-flow constructs. As you may have guessed from its title, this article will explain exactly why *strings are evil*. An exaggerated claim, perhaps, but, after reading this document, the fear that rattles you from the very *thought* of using a string will be justly founded.
**Allocation****
RPGCode makes strings very easy to use. To many people, this seems all well and good. However, in reality it prevents the coder from understanding what they cannot see. Consider the following RPGCode sample:
str$ = "Hello, world!"
text(1, 1, str$)
Those two, innocent, lines set a string to ``Hello, world!'' and display it on the screen. It's *painfully easy*. The problem lies in what you cannot see. The following code is the same thing in C, using macros which hide all the same details.
STRING str = STRING_ALLOC(255, "Hello, world!\n");
STRING_PRINT(str);
STRING_FREE(str);
This snippet performs a task similar to the RPGCode above. Note that the 255 sent to STRING_ALLOC is the length of the string to allocate (it will be a fixed length string). STRING_FREE simply deletes a string (similar to the RPGCode function kill(), but mandatory). Unfortunately, C does not natively provide these macros. I have coded the macros as follows:
typedef char *STRING;
#define STRING_FREE(x) free(x)
#define STRING_PRINT(x) printf("%s", x)
The typedef statement, which is fairly self-explanatory, sets the type STRING to be a *pointer to data of type* *char*. STRING_FREE simply invokes the standard C function free and STRING_PRINT calls another standard C function. Right away we can see that many more function calls are involved that meet the eye and *every single call* costs precious execution time. I've intentionally ignored STRING_ALLOC. Let's take a look at it:
#define STRING_ALLOC(x, y) (strcpy(((STRING)malloc(sizeof(char) * x)), y))
Since this macro is blatantly convoluted, observe how allocating a string might be *greatly* expanded, for clarity:
const size_t size = sizeof(char) * 255;
The sizeof( intrinsic function returns the size, in bytes, a type occupies in memory - in this case, one character. We multiply the result by 255 to calculate the size in memory of a 255 character string. Using ASCII C Strings, the result is 255 as characters occupy one byte. RPGCode, however, uses UNICODE for its strings, where every character occupies two bytes.
const void *pMem = malloc(size);
The malloc() intrinsic function allocates a memory block and returns its address - we pass in the size calculated above to allocate a 255 character string.
STRING str = (STRING)pMem;
Here we cast the above memory address to type STRING, defined above as a *pointer to characters*.
strcpy(str, "Hello, world!\n");
Finally, we use standard function strcpy() (also intrinsic) to copy the initial value into the string. But wait a moment! How does that function work? How does it know the length of the source string? Without knowing the length, it might (and will) copy the incorrect number of bytes to the destination string - possibly both reading *and* writing memory incorrectly. But it doesn't, so there's obviously something else going on here.
**Null Termination****
In C, every string encased in double quotes (``'') automatically has a NULL post fixed to it so functions like strcpy() know where it ends. This means, however, that functions working with strings must *locate the* *NULL* before they can do *anything* safely with the string. Imagine the time this *alone* takes on *every* string operation. You might code such a null-searching function like this:
size_t strlen(const STRING str)
size_t i = 0;
while (str[++i] != '\0');
return i;
This function has to walk *every character* until it locates the null terminator (`\0'). In relative terms, that takes a *long* time (the astute reader might ask why we don't just use a memory searching function - the answer is simple; these functions can only search for a certain number of characters and the *point* of this function is to obtain the length of a string). Keep in mind that this function will have to be called, be it directly or indirectly, by *every* other string related function; the milliseconds add up *very* quickly. Armed with this function, the copy function seen above is easy to implement:
STRING strcpy(STRING strDest, const STRING strSource)
return memcpy(strDest, strSource, strlen(strSource) + 1);
Note that because this function wants to copy *including* the NULL, we *also* need to add one to the result of the length function - this takes yet *more* time. Consider the following RPGCode line:
str$ = "Hello, " + "world!"
This line first allocates the string ``Hello, ``. Next, it allocates the string ``world!'' and appends it to the previously allocated string. Sometime in here, the latter string is freed. Finally, the result of the appending is copied to a newly allocated string (str$) and, along with the ``Hello, `` string, is freed itself. A function used to do the appending might look somewhat like this:
STRING strcat(STRING strDest, const STRING strSource)
return memcpy(strDest + strlen(strDest), strSource, strlen(strSource) + 1);
As you can see, this function features *two* calls to the length function, *and* addition! And this is if we keep ignoring how memcpy() is implemented (which, fortunately, we will)!
**Alternatives**
Do the huge execution costs strings bestow upon you mean that you should never use them? Of course not, but you should use them *sparingly* and *with great care*, especially when a better alternative exists. Consider this script:
method moveDirection(dir$)
// Note that comparisons take extra time, yet again!
switch (dir$)
case ("N")
g_y!--
case ("E")
g_x!++
case ("W")
g_x!--
case ("S")
g_y!++
Code similar to this is not a rare sight. Unfortunately for the creator, the above code is *garbage*. There is absolutely no logical reason to use strings for this task! The recently released version 3.05 provides grounds for a very nice alternative:
#global DIR_N! 1
#global DIR_E! 2
#global DIR_W! 3
#global DIR_S! 4
method moveDirection(dir!)
switch (dir!)
case (DIR_N!)
g_y!--
case (DIR_E!)
g_x!++
case (DIR_W!)
g_x!--
case (DI_S!)
g_y!++
Simply using constants preserves all the pros of the above code, namely having logical labels for the directions, but loses the outrageous overhead of using strings.
**Conclusion**
High-level languages make performing tasking like string manipulation amazingly easy - but at what cost? Because they cannot see how something is implemented, people assume it can be used without contemplation of its cost. Unfortunately, this is not true, and using features like strings for tasks that can be done without wastes valuable execution time. Always consider the low-level costs of an entity before you use it - If something sounds too good to be fast (or even if it doesn't), it likely is. Hopefully, I'll see you all again next week.
Toolkit 3.x > TK3 Amelioration
Colin argues strings are something too often taken for granted in high-level programming, the details are abstracted to the point where many high-level coders don't even have the slightest clue what a string really is. Certainly an article for the more experienced programmers to ponder.
**Past Columns**
Feb 28, '05
Feb 13, '05
Feb 7, '05
Jan 30, '05
Jan 16, '05
Feb 28, '05
Feb 13, '05
Feb 7, '05
Jan 30, '05
Jan 16, '05

### Levi · 2005-01-03 00:21 · #c1

Again you show an interesting view on the way people program. I agree with what you say, I basically have no choice.
Though I still wouldn't call them evil. Just necessary only when relating user friendly messages, and facts to the user.

### Talyn · 2005-01-03 04:52 · #c2

Very interesting. It's true, I've never worried about strings before, but now I'm going to try and avoid them as you suggest.
