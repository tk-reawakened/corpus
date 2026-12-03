---
kind: page
id: "rpgtoolkit.net/rpgtoolkit.net/tutorials/coding/class-and-object-reference/achievements/"
site: "rpgtoolkit.net"
title: "April 19th, 2011"
original_url: "http://rpgtoolkit.net/tutorials/coding/class-and-object-reference/achievements/"
written: "2011-04-19"
date_confidence: "day"
updated: null
captured: ["20140612211946"]
author: null
repliers: []
authors: []
comments_present: 0
converter_version: "2"
source_captures:
  - {path: "wayback/rpgtoolkit.net/tutorials/coding/class-and-object-reference/achievements/index", captured: "20140612211946", sha256: "2de42d90cb7712d82e5653729bc1fc55866a654cf81016ca9574aff2b987fb60", wayback_url: "https://web.archive.org/web/20140612211946/http://rpgtoolkit.net/tutorials/coding/class-and-object-reference/achievements/"}
---

# April 19th, 2011

Galaxy Fighter / Grindalf
there are no other members currently online
[![Occasionally_Correct](thumb/80/community/images/avatars/upload/94_1395111535.png)](member/occasionally-correct/)
Published
**April 19th, 2011**
Read **5,766** times
Class and Object Reference
Written by Occasionally_Correct
**Concise, technical overview of how classes and objects work in RPGCode.**
About this document
Hi there! OC here, and today I have a new (very lengthy) article about some RPGCode things.
As the name implies, this is a technical document about the syntax and semantics behind classes (and therefore structs) and objects in RPGCode. I aim to be as brief and clear as possible, so in interest of that this is not a tutorial-style article: I'm not going to spend much time on theories or why these features are good to use. If you don't already have the basics down, feel free to read this alongside a tutorial. (But even if you don't, there are code examples throughout!)
An important note about document structure: It isn't meant to be read in any particular order. That makes it a lot easier to write because I don't have to worry about "dependency issues" (must cover topics a, b, and c before mentioning d, e, or f), but at the same time I have tried to avoid overlap as much as I can without compromising the examples. The best way to read it is to just jump in, jump around, and absorb little pieces as you go.
With that said, there *is* some logical order to the sections where possible.
Differences between classes and structs
There aren't any big differences. A class defaults to private scope and a struct defaults to public scope. Because of this one tiny difference between the two, we're just going to focus on classes because they get the most widespread use. Moving right along... :)
Class definitions
Classes are defined in much the same way that functions are. The most barebones class you can have is simply:
```
classAnEmptyClass
```
The class keyword defines a new class. The next part is the name of the class. The last part is a set of curly braces that contain the *body* of the class (in the above example, the body is empty). This is the least amount of information you need to provide to have a valid class. (Just because it's valid doesn't mean it's useful. Well, good thing the document doesn't end here!)
Method definitions
Class methods[1] can either be defined within the class body itself, or declared and then defined outside. Consider these two examples:
```
1
2
3
4
5
6
7
8
9
10
classSomeClass
public
    functionsomeMethod
        mwin"Here I am!"
    functionsumab
        returnab
```
```
1
2
3
4
5
6
7
8
9
10
11
12
13
classSomeClass
public
    functionsomeMethod
    functionsumab
functionSomeClasssomeMethod
    mwin"Here I am!"
functionSomeClasssumab
    returnab
```
In the first example, a method is defined within the class body. In the second, a method is declared in the class body, but it is defined outside. Note that instead of just using the method's name, you must type the class name, followed by the scope resolution operator, then finally the name of the method. There are no noticeable differences when running the code, but there are practical differences when reading it (eg., being able to look at what methods the class defines without having to see their implementation details). Whichever you choose is up to your preferences.
The scope resolution operator
The scope resolution operator—seen in the above example—is used to define a method that belongs to a class. It looks suspiciously like two colons: ::. Its left operand is the name of the class and its right operand is the name of the method.
Type hinting
Although RPGCode is a dynamically typed language, it allows type hinting to be used with function parameters (much like PHP). *Type hinting* allows you to force an argument to be of a specific type, or else an error will be raised. Note that the *type* must be a class; you can't hint a parameter to be a "built in" type like a string or integer. To require a specific type, you only have to write a class name before the parameter. Example:
```
1
2
3
4
5
6
7
8
9
functionhintSomeClasso
    osomeMethod
// This works:
hintSomeClass());
// An error:
hint"test"
```
One thing to watch out for is that type hinting has no bearing on overloaded functions (that is to say, for example, that you cannot overload a function with f(A obj) and f(B obj)).
Things that might matter
- Class methods can appear in both the public and private sections of a class. Private methods can only be accessed internally.
- Because of the way function calls are handled in RPGCode in 3.1.0, class methods may not share their names with built-in functions. Eg., show(x) and o->show(x) conflict[2].
- Class methods cannot be inlined. You are still allowed to put the inline keyword before the method—it will not throw an error or give you any kind of warning—but it will be ignored when running the code.
- RPGCode will define a few different methods for you when an object is created. Amongst these are the default constructor, default destructor, and the release method. These will be explained later.
- Besides inline expansion, all the usual utilities apply: returning and passing by reference, function overloading, hinting, et cetera.
Known bugs regarding methods
- The constructor method cannot take an object as its first argument.
[1] Method? Function? Difference?
Users of pre-3.1.0 RPGCode will remember that functions were defined with the method keyword. In Object Oriented Programming terminology, class-level functions are called "methods," so when you see the word in this article, that's what it means (and not the old keyword). The function keyword was introduced in 3.1.0 with the thought that method might be phased out some time in the distant future, but whether that will ever happen is unknown at this point. For now, use whichever keyword you're comfortable with.
[2] On the semantics of function calls...
Calling o->show(x) will call the built-in show function with two arguments: The object o and the variable x. This is an error because show only accepts one argument. o->show(), therefore, is equivalent to show(o). Try it! (Note that you actually have to define a function show() within your class first.)
The reason? Behind the scenes, the o->f() notation passes the object o as the first argument of f. In a sense, *all* class methods have at least one parameter; it is just implicit. The "implicit first parameter" is referred to in code as this.
Variable definitions
Variables (called "member variables") can be defined inside a class in both the public and private sections. In its most basic form, you can declare a variable inside a class just by writing its name:
```
1
2
3
4
classSomeClass
    someVariable
    anotherVariable
```
However, the preferred way is to use the var keyword. This keyword was introduced in version 3.1.0 and only has meaning inside the body of a class (ie., elsewhere it can be used as a variable name).
```
1
2
3
4
classSomeClass
    someVariable
    anotherVariable
```
The following definitions are all possible:
- Define a variable: example
- Define an array: example[]
- Define a variable with the var keyword: var example
- Define an array with the var keyword: var example[]
- Define an array with an upper bound[1][2]: var example[3]
- Define a list of variables[1]: var example, example2, example3
For the remainder of the document, variables will be defined exclusively using the var keyword.
[1] Only with var...
You can only use this syntax with the var keyword. For the sake of consistency, it is best to always use var. (It also looks nice, provides a visual cue in a sea of definitions, and was added out of love.)
[2] No respect!
While it's possible to define a member variable as an array with an upper bound, the upper bound isn't respected. For example, if you access outside that bound, trans3 isn't going to yell at you. However, this syntax can be used to provide meaning if you do intend to force a hard upper bound.
Constructors and destructors
Constructors are methods that initialize the class. They allow you to set values for member variables or perform any other setup that needs to happen. The constructor of a class is called when an object is being instantiated. A constructor is declared by naming a function after the class itself.
Destructors are methods[1] that get rid of resources used by a class. They are called when an object is freed with the release() method. A destructor is declared by naming a function after the class preceded by a tilde (~).
```
1
2
3
4
5
6
7
8
9
10
11
12
13
14
15
16
17
18
classSomeClass
public
    functionSomeClass
        mwin"The object is being initialized!"
    functionSomeClass
        mwin"The object is being cleaned up!"
// Call the constructor.
fooSomeClass
// Call the destructor.
foorelease
wait
```
Every class has a constructor and destructor (and release() method) whether you write them or not. A default constructor doesn't do anything special. A default destructor simply frees what data it can. For most classes that you write, you will want to define your own constructor (or several depending on what you're doing). However, you can usually safely ignore writing your own destructor[2]. (The exception to this is when your class keeps special resources—canvases, threads, cursor maps, or resources allocated by plugins, for example—which are not freed by the default destructor.)
Known bugs regarding constructors and destructors
- The constructor method cannot take an object as its first argument.
- An object that has an explicitly defined destructor will stay in memory until the garbage collector removes it (even if release() is called).
[1] We're all the same on the inside
Note that although constructors and destructors have special implications for the instantiation and destruction of objects, they are, after all, normal functions that can take advantages of the niceties of RPGCode (function overloading, pass by reference, et cetera, et cetera). You can even have multiple destructors that can be called by feeding release() different numbers of parameters. (Of course, there's usually no reason *to* do that with destructors, but it's good to know, right?)
[2] Garbage collection...
As of 3.1.0, RPGCode sports a garbage collector that will clean up most resources used by objects once those objects go out of scope (that is, when nothing refers to them anymore). There are a few specific things it will *not* free. This is explained in more detail later.
Scope
Each class usually has a *public* and a *private* section. These correspond somewhat to the ideas of global and local scope in functions, but with a few distinctions. Firstly and most importantly, while a function *can* default to global scope for newly defined variables, a class will *always* default to private for newly defined variables and functions. So to be able to access anything from outside the class, it must have a public section. Otherwise, trying to access anything will pop up an error. Here's how it's done:
```
1
2
3
4
5
6
7
classSomeClass
public
    // Public data resides here.
private
    // Private data resides here.
```
Some random tidbits:
- It doesn't matter if *public* or *private* comes first.
- You can have more than one public and private section in a single class, but it makes no sense to.
- Different objects of the same class can share private data with each other (more on this in a moment).
- Since classes default to private, you don't have to use the private: keyword if you put the private data first (but it's good to be explicit, so better to use private: anyway).
Sharing between objects
Private data is usually not accessible from the outside of an object. There is one exception! If an object is used within a method and they both share the same type of class, the private data is freely accessible. If that didn't make a lot of sense, here's an easier example to understand:
```
1
2
3
4
5
6
7
8
9
10
11
12
13
14
15
16
17
18
19
20
classExample
public
    functionExampledata
        _datadata
    functionshareExamplep
        show"The data is: "p_data
private
    _data
objAExample"I love cookies"
objBExample"cookies love me"
objAshareobjB
objBshareobjA
wait
```
Here, two objects are instantiated from the same class. The class has a method, share(), that does one thing: Take an object of the same type and show its private data. If you run this code, you'll see that objA shows the message from objB and vice versa.
Parameters and members
If a method's parameters are named after member variables of the class, the parameters will be introduced as new variables inside the method's scope. If a situation like this arises, it becomes necessary to use this to refer to the member variables (otherwise, the parameters will be used).
```
1
2
3
4
5
6
7
8
9
10
11
12
13
14
classParameterTest
public
    functionParameterTestxy
        thisxx
        thisyy
    xy
objParameterTest
showobjx
showobjy
wait
```
This
Internally, every class method takes at least one argument that is assigned by the engine (implicitly) when the method is called from an object. The "implicit first parameter" is called this in code, and it is a reference to the object that the method was called from. You can use this like any other variable within a function. Because it's a reference to the calling object (ie., it "is" the calling object), you can treat it the same way:
```
1
2
3
4
5
6
7
8
9
10
11
12
13
14
15
16
17
18
19
20
21
22
23
24
25
26
27
28
29
30
31
32
classThisTest
public
    functionThisTest
        print"Creating object #"this
        this_x153749
    functioncountdownn
        n
            print"Counted down!"
            return
        returnthiscountdownn
    functionshowX
        print"The value of X is "this_x
private
    _x
text"Demonstrating 'this'"
print
objThisTest
print"Object #"obj" created!"
objcountdown
objshowX
wait
```
There are a few spots to point out. On line 4, this is appended to the end of a string. When you print the value of an object, it appears as a number. (The corresponding print() on line 29 is there to show that obj and this do indeed have the same value.) On line 5, this is used to access the member variable _x (and once again on line 18). On line 14, this is used to call the method countdown().
Of course, the use of this is optional for calling functions or accessing variables.
Objects
Objects are implementations—called "instances"—of the functionality described by classes (and structs). In other words, a class is a general description of how an object (an instance of the class) should behave. Each instance is unique: Changes made to one object do not effect any other objects that share the same class ("type"). Objects are instantiated by calling a class' constructor. Functions and variables are accessed with an operator that looks like it might be part of a sign that has "that way" written on it: ->.
```
1
2
3
4
5
6
7
8
9
10
11
12
13
14
15
16
17
18
classSomeClass
public
    functionSomeClass
        show"Creating an instance of SomeClass"
    someField
objSomeClass
objsomeField
obj2SomeClass
obj2someField"Hello world!"
showobjsomeField
showobj2someField
wait
```
Object variables are references
When one variable is used in an assignment to another—as in x = y—the assignee normally gets a copy of the assigned value. However, if an object is assigned to another variable, then both variables will refer to the same object (again, each instance is unique, but any number of variables can reference a single object). Here's an example:
```
1
2
3
4
5
6
7
8
9
10
11
12
13
14
15
16
17
18
19
20
21
22
23
24
classReferenceTest
public
    value
// Create a unique instance of ReferenceTest.
objReferenceTest
objvalue
showobjvalue
// Create a second reference to it.
refobj
// This'll change obj's "value" member.
refvalue"references!!!"
showrefvalue
showobjvalue
// You can kill either variable; it won't touch the actual object.
killobj
showrefvalue
wait
```
Copying objects
If you ever wish to make a copy of an object instead of obtaining a reference, you will have to create your own copy() (or clone() or some other name that hopefully conveys what you want to do) method. That should be straightforward, but I'll provide a quick example that gives you two options for copying.
```
1
2
3
4
5
6
7
8
9
10
11
12
13
14
15
16
17
18
19
20
21
22
23
classCopyTest
public
    /**
     * Return a copy of the object.
     */
    functioncopy
        newCopyTest
        new_x_x
        new_y_y
        returnnew
    /**
     * Copy another instance of CopyTest into this one.
     */
    functioncopyCopyTestobj
        _xobj_x
        _yobj_y
private
    _x_y
```
Garbage collection
RPGCode's *garbage collector* (abbreviated GC) is a mechanism which frees memory that is no longer referenced by a variable. It is not directly related to the subject matter, but it has some implications for how objects are managed.
So, how does it work? Every ten minutes, the garbage collector runs (whether during normal play or when an RPGCode program is running) and determines which data is not being referenced—ie., any variables that have gone out of scope. Whatever data it finds is freed so the memory it used can be given to some other resource. For example, if you have a function that creates a local variable x, and you call that function several times, x will be created each time using new memory. When the function call ends, x goes out of scope—it is unreachable by any identifier. When the garbage collector runs, it will free the memory used by however many x variables were created. The same goes for variables local to program files and, of course, objects.
Objects get a little more thorough cleaning. When an object goes out of scope, the garbage collector will free the unused memory including member variables of the object (even arrays and other objects). As a side effect of the way unreachable objects are managed, it's usually unnecessary to call a local object's destructor.
There are two caveats: Firstly, the garbage collector will not free certain resources (canvases, cursor maps, threads, resources allocated by plugins, et cetera). Secondly, it won't call an object's destructor. So if your class needs to hold on to special resources, you must clean them up yourself. Thankfully, there's a rule of thumb you can use so that you don't have to remember just what isn't caught: If you've created some resource that has an ID or handle associated with it (except objects), you need to clean it up yourself.
Here's a commented code example of what exactly the above paragraphs mean:
```
1
2
3
4
5
6
7
8
9
10
11
12
13
14
15
16
17
18
19
20
21
22
23
24
25
26
27
28
29
30
31
32
33
34
35
36
37
38
39
40
41
42
43
44
45
46
47
48
49
// Create local variables unless I say otherwise.
autolocaltrue
// Remember: structs are classes with default public scope.
structGarbageTest
    junkgarbage
classSecondGarbageTest
public
    functionSecondGarbageTest
        _cnvcreateCanvas
    functionSecondGarbageTest
        killCanvas_cnv
private
    _cnv
functionallocateMemory
    iii
        memoryWasterii
// This object only allocates memory for regular variables; no
// destructor is needed and the GC will free it.
objGarbageTest
objjunk"in the trunk"
objgarbage"goes in the trashcan"
// The constructor here allocates a special resource (a canvas), so if we leave
// it up to the GC, we'll have a memory leak (it won't free the canvas). We
// have to call the destructor ourselves.
// Also note that when we reassign "obj," the old memory stored in it will
// no longer be referenced by an identifier.
objSecondGarbageTest
objrelease
// Allocate an array with 100 elements. When the function ends, the array will
// go out of scope. The GC will free all the memory allocated by this function.
allocateMemory
// This is global and will live on after the script ends: The GC won't free it.
globallongLasting
```
Inheritance
I'm going to warn you now that inheritance is "broken"[1] in version 3.1.0 (if you're really curious about the brainy details, you can check [this post](http://rpgtoolkit.net/community/post/484222) and then [this topic](http://rpgtoolkit.net/community/discussion/44202)). *However*, there is one situation where it does work, so I will include this section for the sake of completeness.
Inerhitance is just as it sounds: It allows one class to inherit or *derive* the members (variables and methods) of another. The deriving class is often called the *child* or *subclass*, and the one being derived from is often called the *parent* or *base class*. The syntax to derive one class from another looks a bit like this:
```
1
2
3
classChildClassParentClass
```
A single colon is written after the name of the deriving class followed by the name of the class that's being derived from.
One important thing to remember is that when an instance of a derived class is created, only the derived class' constructor is called. If you need to call the base class' constructor, you can do so manully within the constructor of the derived class. For example:
```
1
2
3
4
5
6
7
8
9
10
11
12
13
14
15
16
17
18
19
20
21
classParent
public
    functionParent
        _importantDatatrue
private
    _importantData
classChildParent
public
    functionChild
        // Need the important data initialized correctly!
        thisParent
        show_importantData
objChild
wait
```
Note one potential pitfall: When calling the constructor of the base class, you must use this to call it to ensure that the inherited function is called. Otherwise, the engine won't resolve it correctly and an error will be raised.
[1] What's this inheritance bug?
Inheritance only behaves properly when both classes are in the same file and all the code that uses the classes is also in that same file. Basically, if you have to include a class that uses inheritance (or you have to include the class it's inheriting from), you'll get some bad results when using inherited functions.
Operator overloading
Operator overloading allows you to specify custom behavior for operators used in conjunction with objects. Most operators can be overloaded, with few exceptions (-> and ::, for example). If you wanted to overload the increment operator, you would do something like this:
```
1
2
3
4
5
6
7
8
9
10
11
12
13
14
15
16
17
18
19
20
21
22
23
24
25
classOperatorTest
public
    functionOperatorTest
        // Keep track of the count.
        _count
    functionoperator++()
        _count
    functionshowCount
        show_count
private
    _count
objOperatorTest
obj
obj
obj
objshowCount
wait
```
On line 8, the increment operator (this includes pre- and post-increment) is overloaded by defining the method operator++(). It increments the member variable _count each time the increment operator is used on the object. On lines 21 to 23, it is called three times, and then the value of _count is shown.
Other operators can be overloaded by replacing the ++ with the proper symbol. The following operators can be overloaded:
- Arithmetic: +, -, *, /, ^, %, ++, --
- Logic: ==, ~=, >, >=, <, <=, &&, ||, !
- Bitwise: &, |, ~, `, >>, <<
- Other: =, []
Arithmetic and bitwise assignment operators that were omitted from the list, like +=, can also be overloaded. For any operator that requires two operands, a parameter is required for the operator method. In those cases, the calling object is treated as the left-hand operand and the parameter is the right-hand operand ("rhs" or *right-hand side* in the next example). Likewise, the few operators (!, ++, --) that only have one operand (the object) should not have any parameters (like the above example).
```
1
2
3
4
5
6
7
8
9
10
11
12
13
functionoperatorrhs
    return_someDatarhs
functionoperatorindex
    indexindex_size
        debugger"Array index out of bounds!"
        returnnull
    return_dataindex
```
Chaining operators
Anyone who was curious enough to implement the previous operator+ example may have noticed odd behavior upon chaining it into a longer expression (such as obj1 + something + something). On closer examination, it's not hard to see why: The return value of operator+ is something other than the object (or an object of the same type). The ability to "chain" operators can be achieved by either returning a new object or this. For example, one might want to allow writes to a custom message window with the left shift operator (<<):
```
1
2
3
4
5
6
7
functionoperatorstr
    _lines_lineCountstr
    _lineCount
    returnthis
msgwin"first line""second line"
```
Time for RPGCode 101: msgwin << "first line" is evaluated first and returns a reference to the calling object. Then the resulting value (the object msgwin) becomes the left-hand side of << "second line", allowing the chain to continue.
Appendix A: A concise look at updating your code
If you are looking to update old code from 3.0.6 to 3.1.0 (or later), there are a few things that need to be changed and features that are no longer implemented. Here's a quick list to get you on your way.
Declare member variables with var
While still possible to declare members of a class just by writing their names (in most cases), it is now preferred to use the new var keyword.
Class methods can conflict with global functions
Because of the way function calls are handled in 3.1.0, you cannot name a method after a built-in function (eg., show()).
The object is always a reference
In 3.0.6, obj2 = obj1, where obj1 is an object, would create a copy of obj1. In 3.1.0, objects are always references, so obj2 and obj1 refer to the same object in memory. Because of that...
There are no copy constructors
In 3.0.6, copy constructors were called when a situation like the one above occurred. But because no copying takes place now, there are no copy constructors. If you need a copy, implement a copy() function. Because of that...
You should reconsider overloading =
Because the default behavior of object assignment has changed and copy constructors no longer exist, you should probably not overload the assignment operator unless you have a very specific reason to. Speaking of overloading operators...
No overloading type characters
RPGCode in 3.1.0 silently ignores type characters in favor of dynamic typing, so it is no longer possible (or meaningful) to overload types.
Broken or unimplemented features
- Inheritance is mostly broken.
- Multiple inheritance is broken even when single inheritance works.
- Pure virtual functions were not implemented in 3.1.0.
That's all, folks...
...or is it?!
Thanks for reading! Any suggestions :), mistakes :O, or complaints :'( may be sent to me (Occasionally_Correct) via PM on the forums.
