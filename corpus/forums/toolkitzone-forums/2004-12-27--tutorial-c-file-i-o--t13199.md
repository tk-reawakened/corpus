---
kind: forum-thread
id: "toolkitzone-forums/13199"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "programming"
skin: "phpbb2"
thread_id: "13199"
title: "TUTORIAL: C++ FILE I/O"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=13199"
written: "2004-12-27T09:36:00"
last_post: "2004-12-27T09:36:00"
date_confidence: "exact"
captured: ["20050212211654"]
author: "Zap!"
repliers: []
authors: ["Zap!"]
posts_present: 1
pages_present: [1]
pages_total: 1
posts_per_page: 15
complete: true
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_13199", captured: "20050212211654", sha256: "b5a5c97dd8ffd6fe0396c76f5eeb8fc0df9ca61c7a6cd51d17473c9700cd9320", wayback_url: "https://web.archive.org/web/20050212211654/http://www.toolkitzone.com/forums/viewtopic.php?t=13199"}
links:
  - {url: "http://www.toolkitzone.com/forums/viewtopic.php?t=4021", status: "captured", local: "wayback/toolkitzone.com/forums/viewtopic.php__t_4021"}
---

# TUTORIAL: C++ FILE I/O

### Zap! · 2004-12-27 09:36 · #B146306

File I/o [Input/Output] In C++
1: Chapter 1 - What IS I/O?
2: Chapter 2 - Setting Up A FileStream
3: Chapter 3 - Doctor Code
What IS I/O?
Hello everyone and welcome to class. Today I will be teaching you all about FIle I/O in C++. That is, File Input/Output, so if you have ever wanted to make a "Save/Load" system this is where you will learn how! Today we will be learning how to make a "Save/Load System" - For file type [*.sl]. Have you ever heard of this filetype? Probably not, but one of the '1337' things that comes with File I/o is being able to use our own filetype extensions Very Happy. [ Yes that means .sav isn't a standard file save extension, just a majorly used one Razz ] So, what does this mean with our [*.sl] file type? It means we have the ability to put any type of information in the file and then load it! To keep it simple though, our Save/Load system will consist of only text Smile
So, get you're compiler ready and start a new project, a simple console project. Becuase of the Input being the first "part" of File I/O lets begin with learning how to do that. My style is to show code, then explain it, so get ready. set go!

**Code:**

```
#include <fstream>

#include <iostream>

using namespace std;

int main()

{

   ofstream InputFile("C:\test.sl");

   InputFile << "Inputing...";

   cout << "Inputing...  Done!\n";

   InputFile.close();

   return 0;

}
```

Ok, now lets look at this code litterally. We have, Basic things like headers and namespace and main, but we also have ofstream, InputFile, and InputFile.Close(). All of these commands are Setting Up The FileStream but more on that later. Right now I want you too look at the difference between cout and InputFile, see the thing with these two commands is that they are very VERY much alike. The only diffrence is cout prints text to the screen, and InputFile prints text to a file.

**Code:**

```
ifstream OpenFile("test.sl");

   char let;

   while(!OpenFile.eof())

   {

      OpenFile.get(ch);

      cout << let;

   }

   OpenFile.close();
```

I will let you play with this code before moving on.
[ 5 second break ]
Setting Up A FileStream
Now is where we go into Setting up a FileStream, how do we do this? Well, we have a few ways, but I will teach the basic ways and let you play with them some. All the streams I will teach you how to use, use the <fstream> header, and the std namespace. The main two streams are Ofstream and Ifstream. O[utput]f[ile]stream and I[nput]F[ile]stream. I have showed you how to intilize both, but you can change the name of the word you use to call the stream. So it could be any of these:

**Code:**

```
#include <fstream>

#include <iostream>

using namespace std;

int main()

{

   ofstream SaveFile("C:\test.sl");

   SaveFile << "Inputing...";

   cout << "Inputing...  Done!\n";

   SaveFile.close();

   return 0;

}

#include <fstream>

#include <iostream>

using namespace std;

int main()

{

   ofstream H("C:\test.sl");

   H << "Inputing...";

   cout << "Inputing...  Done!\n";

   H.close();

   return 0;

}

#include <fstream>

#include <iostream>

using namespace std;

int main()

{

   ofstream omgwtf("C:\test.sl");

   omgwtf << "Inputing...";

   cout << "Inputing...  Done!\n";

   omgwtf.close();

   return 0;

}
```

Same with the ifstream. Pretty easy eh? Well the entire thing is pretty simple, and I am about to show you some tricks to help you do some 'specical' things.
ios::in Allows you to 'read-in' a file.
ios::out Allows you to 'write-to' a file.
ios::app Allows you to 'write-to the end' of a file.
ios::trunc Clears the file, starts writing it again[good to use this one when doing a complete-save style thing]
ios::nocreate Only opens the file if it is there.
ios::noreplace Only opens the file if it isn't there, if it is there then it returns an error.
ios::binary Opens the file in 'binary'. This one is interesting Wink
So, what do all of those do? How do you use them? Hmm..let's take a look at our ofstream function.

**Code:**

```
#include <fstream>

#include <iostream>

using namespace std;

int main()

{

   ofstream InputFile("test.sl", ios::trunc);

   InputFile << "I hope nothing important was here before...";

   InputFile.close();

}
```

It's that second option we can use. I believe they are called 'modes'. And we can use more than one of these 'modes'! Check this:

**Code:**

```
#include <fstream>

#include <iostream>

using namespace std;

int main()

{

   ofstream InputFile("test.sl", ios::trunc | ios::nocreate);

   InputFile << "Now I know something was there...";

   InputFile.close();

}
```

Fool around with these modes, then get ready to see some code.
Doctor Code
Yes, we have come to the last chapter. This was a pretty short tutorial eh? Well, I have a few more words, some code and I'm out of here. I have to go train people on sheep tag today:P Yes it has been busy!

**Code:**

```
#include <fstream>

#include <iostream>

#include <cstdlib>

#include <ctime>

using namespace std;

void SaveNum(int num);

int main()  //Main req func.

{

   cout << "\t\tRandom Number Is:";

   srand(static_cast<unsigned>(time(0)));

   int randnum = rand();

   randnum = randnum - 24400;

   cout << endl << "\t\t\t" << randnum << endl;

   system("pause");

   SaveNum(randnum);

   return 0;

}

void SaveNum(int num)

{

   fstream File("num.sl",ios::out);

   File << num;

   File.close();

}
```

Basically this introduces the last thing I want to talk about, the fstream. This doesn't have a preset input or output defined function. So we can use it for whichever one we want using those 'modes'. In the example code I used ios::out to write to the file. If you run the program a few times you're going to have one very long number in num.sl (Which you can open with notepad, or write a program to open it for you Wink)
There is a bit of random number generating in this example too, but let's save that for another tutorial eh? I hope you had fun with this and I hope you can now do file I/O! If not, then I'm sorry I did the best I could.
Oh and as an ending note I would like to say one thing. You can read in from a file the same way you read in from user input via cin. Sorry I forgot to put that earlier so here is an example:

**Code:**

```
#include <fstream>

#include <iostream>

using namespace std;

char *pass;

char *name;

char *t_pass;

char *t_name;

int main()

{

  fstream File("C:\database.dat", ios::out | ios::in);

  File.seekg(ios::beg);

  File >> name;

  File.seekg(sizeof(name));

  File >> pass;

  cout << "Input name: ";

  cin.getline(t_name, 30, '\n');

  cout << "\nInput Password: ";

  cin.getline(t_pass, 30, '\n');

  if ( t_name == name )

  {

     if ( t_pass == pass )

     {

        cout << "\nLogged In.";

     }

     else

        cout << "Bad pass!";

  }

  else

     cout << "Bad pass!";

  return 0;

}
```

If you liked this great tutorial check out Zap!'s Guide to Making a C&C type Text Game in C++!
<http://www.toolkitzone.com/forums/viewtopic.php?t=4021>
