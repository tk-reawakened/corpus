---
kind: forum-thread
id: "toolkitzone-forums/10310"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "programming"
skin: "phpbb2"
thread_id: "10310"
title: "C++, classes, relationships..."
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=10310"
written: "2004-10-19T01:37:00"
last_post: "2004-10-20T14:40:00"
date_confidence: "exact"
captured: ["20041226085913", "20041228174919"]
author: "Serge"
repliers: ["Levi", "Ersuis", "khin", "Colin", "blackpanther6389", "gcn_zelda"]
authors: ["Serge", "Levi", "Ersuis", "khin", "Colin", "blackpanther6389", "gcn_zelda"]
posts_present: 20
pages_present: [1, 2]
pages_total: 2
posts_per_page: 15
complete: true
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__p_113598_amp_", captured: "20041226085913", sha256: "20bf73d7a95a1bb47891c0b7cb6bfebff917a86ddce9bb5033fcaec00d91d63c", wayback_url: "https://web.archive.org/web/20041226085913/http://www.toolkitzone.com/forums/viewtopic.php?p=113598&amp="}
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_10310_amp_", captured: "20041228174919", sha256: "c3e569cce6d7072c4b25ad8fa16f5d2bc6d2e69b0ee7e6b3c44c7415defba214", wayback_url: "https://web.archive.org/web/20041228174919/http://www.toolkitzone.com/forums/viewtopic.php?t=10310&amp="}
links: []
---

# C++, classes, relationships...

### Serge · 2004-10-19 01:37 · #B112873

Let me explain the situation.
I have two classes, let's say they're Class A and Class B.
Class A has a private variable, with public function EditVar() to change it.
Class B needs to be able to use EditVar() to edit the variable of class A.
BUT, Class A has some functions and stuff that Class B should not be able to use, so I decided inheritance would not be the proper solution. Besides that, from the way I understand it, if I used inheritance, it would create a new local variable and function for Class B, but I want it to edit the CLASS A variable.
So, I am trying to get this "friend class" dealio to work.
But I can't seem to get it to set the variable, it doesn't set it when I call the EditVar function. Let me give you a simplified version of my code, with only the pertaining lines:
// class declarations
class ClassA
{
public:
friend class ClassB;
void EditVar(int newVar);
private:
int variable;
};
class ClassB
{
public:
void SomeFunction(int newVar);
};
// function prototypes
void ClassA::EditVar(int newVar)
{
variable = newVar;
}
void ClassB::SomeFunction(int newVar)
{
EditVar(newVar);
}
That is essentially how my code works. I'm not getting any debugging errors, but it's not setting the ClassA variable.
Is there something I'm doing wrong (obviously, but what?)? Shouldn't ClassB be able to use the EditVar to edit ClassA's variable? Am I going about this the completely wrong way?

### Levi · 2004-10-19 02:30 · #B112917

Dang...I knew I should have paid more attention to classes when I went through OOP. Well, you seem to know a bit more so let me ask something. You'll probably get someone to answer your question but, when calling EditVar don't you need to do like a class.EditVar? I mean you're not getting any errors so if that was the case then you'd probably get an error. I was just wondering though.

### Serge · 2004-10-19 03:21 · #B112924

Well, if the class is a friend, from my understanding, it should simply be able to use it like that.
I know you can use something like ClassA::EditVar(); to specify when using inheritance, but (from my understanding, again) that's only when you have virtual functions, so I don't think it matters in this case.

### Levi · 2004-10-19 05:15 · #B112959

Okay...thanks for the info. Sorry I couldn't help. Man I've got to look into this stuff. Later.

### Ersuis · 2004-10-19 05:41 · #B112966

I'm not quite sure what you're trying to do, Serge... Remember, a class is kinda like a pattern for a variable type. Unless you're using static variables to keep track of something through all classes, editing another class's variable like so is kinda... bizarre.
Or are you trying to tell class B to edit a variable in an instance of class A? If you were doing that, you could just pass in a reference to class A, like so:
void myFunc(classA* someClass) { someClass->EditVar(5); }
ClassA myClass;
myFunc(&myClass);
myFunc asks for a pointer to your class, and by putting the ampersand in front of the argument in the myFunc() call, you're saying, "give it the address of myClass" (which is useful because a pointer is just looking for an address).
Again, I'm not exactly sure what you're trying to do, so you'll need to clarify a bit.

### khin · 2004-10-19 07:33 · #B112986

Here:

**Code:**

```

#include<iostream.h>

class ClassA;

class ClassB;

class ClassA

{

public:

friend class ClassB;

void EditVar(int newVar);

void display(){

   cout<<variable<<endl;

}

private:

int variable;

};

class ClassB

{

public:

void SomeFunction(ClassA&x,int newVar);

};

// function prototypes

void ClassA::EditVar(int newVar)

{

variable = newVar;

}

void ClassB::SomeFunction(ClassA&x,int newVar)

{

x.variable=newVar;

//or x.EditVar(newVar);

}

void main(){

ClassA x;

ClassB y;

y.SomeFunction(x,4);

x.display();

}
```

You made a small but essential mistake when using "friend classes". The function of the friend class should take it's friend as the parameter. After then it may change the value of the private data members.
void ClassB::SomeFunction(ClassA&x,int newVar)
{
x.variable=newVar;
//or x.EditVar(newVar);
}
Your version did not take ClassA as a parameter. Take note it's a reference parameter. Anyway, test the program. It works.

### Serge · 2004-10-19 12:43 · #B113055

Ah thanks very much to all 3 of you Smile
Ersuis: there is only one instance of ClassA I'm using, but multiple ClassB's. so I want each of the ClassB's to edit the ClassA.

**Quote:**

> void ClassB::SomeFunction(ClassA&x,int newVar)
> {
> x.variable=newVar;
> //or x.EditVar(newVar);
> }
>

Great, that's basically what I needed. I have a couple questions though...
Why is the & in the middle of ClassA and x, does that get the object x from ClassA and pass its value into x so it can be used? Would it be the same, if ClassA were named Screen, and the object I'm trying to get was named GameScreen, to use Screen&GameScreen?
Second, would it work to declare a default value within the function, or maybe within the actual class, like: objectToEdit = ClassA&x ?

### Serge · 2004-10-19 12:43 · #B113056

Ah thanks very much to all 3 of you Smile
Ersuis: there is only one instance of ClassA I'm using, but multiple ClassB's. so I want each of the ClassB's to edit the ClassA.

**Quote:**

> void ClassB::SomeFunction(ClassA&x,int newVar)
> {
> x.variable=newVar;
> //or x.EditVar(newVar);
> }
>

Great, that's basically what I needed. I have a couple questions though...
Why is the & in the middle of ClassA and x, does that get the object x from ClassA and pass its value into x so it can be used? Would it be the same, if ClassA were named Screen, and the object I'm trying to get was named GameScreen, to use Screen&GameScreen?
Second, would it work to declare a default value within the function, or maybe within the actual class, like: ClassA&x = "x"? Or something like that?

### Levi · 2004-10-19 12:46 · #B113057

I thought the ampersand meant like referencing variables and stuff. So you're referencing something either from x or ClassA. C++ is still fuzzy for me. I can barely remember how to use cout.

### Colin · 2004-10-19 13:40 · #B113066

& is the addressof operator, it's the C++ way to avoid passing the address in and taking a pointer, also.

### khin · 2004-10-20 02:06 · #B113424

Okay, i'm gonna answer your questions...
1.) About the '&' sign between 'ClassA' and 'x'.
I'm sure you would be familiar with the proptotype:

**Code:**

```
coid ClassB::SomeFunction(ClassA x, int x);
```

And here's how it is used:

**Code:**

```

void main(){

ClassA z;

ClassB y;

y.SomeFunction(z,4);

z.display();

}
```

If you do it this way, your program will still compile, but will not work properly. The reason for this is because you just passed a COPY of the object, not the object itself. Therefore any change you make with that COPY will not affect the object that you actually want to modify. Based on our 'main' function, object 'z' will never be modified because only the copy of it is modified, and, by the way, that said copy is destroyed once the function 'SomeFunction()' ends, so no change has been made to the original object(z).
What we need is the technique called 'reference passing'. Pointers can also be used, but i find this a better way, plus i don't have to use the -> operator(laziness). Putting an '&' sign before the object variable denotes that we ARE NOT passing a COPY of the object, instead we are passing the MEMORY ADDRESS of the object. Long story short, we are passing the OBJECT ITSELF.

**Code:**

```
coid ClassB::SomeFunction(ClassA[b]&[/b]x, int x);
```

Using the above prototype, it will be clearly understood that the memory location of the object will be taken(not a copy of the value), hence, any change we make to 'x' shall reflect to the object that we passed in our 'main()' function, wich is object 'z'.
2.)About that default parameter.
Yes, it is possible to give functions default parameter values.

**Code:**

```

void setFraction(int num=0,int denom=1);

void setGold(long=0);
```

However, in that particular example that you gave, it's incorrect. ClassA is an Abstract Data Type, or a user-defined structure. '0', or any number for that matter is a primitive value. In short, they are not compatible. Stating z=0, where 'z' is of type ClassA will generate an error because they are not compatible, and not convertible by the compiler. However, if you want to get around this, you may overload the operator of ClassA so that it can be assigned a numerical value.

**Code:**

```

//operator '=' being overloaded

ClassA operator=(int num){

this->variable=num;

return *this;

}
```

That's assuming you have the proper definition for classA. You simply put that as an inline function. Now we use it in the main() function:

**Code:**

```

void main(){

ClassA x;

x=100;

x.display();

}
```

Now you can assign any numerical value in any ClassA data, because we overloaded the operator '=' for ClassA.

### Colin · 2004-10-20 02:18 · #B113435

Or, as I said, it's the C++ way to pass a pointer to a class.
In C, you'd do this:

**Code:**

```
void thing(myClass* x);
```

Then pass in the class with a &.
In C++, you just put the & in the function. Volia.
Edit: Khin, you don't need to return *this in overloaded operators. It's assumed, regardless.

### blackpanther6389 · 2004-10-20 02:22 · #B113437

OMG KSNiloc, how do you know so much, how old are you? You are a freakin' genius. I wish I knew that much about C++, I have to learn it on my own since my teacher is so freaking retarted, not in a literal way, but she doesnt not know how to teach.

### Colin · 2004-10-20 02:31 · #B113443

Gotta love teachers that can't teach.
Our French teacher felt the need to lecture us on that today for no apparant reason Razz

### blackpanther6389 · 2004-10-20 02:32 · #B113447

Are you a high school student or a college student.

### Serge · 2004-10-20 02:39 · #B113454

**Quote:**

> What we need is the technique called 'reference passing'. Pointers can also be used, but i find this a better way, plus i don't have to use the -> operator(laziness). Putting an '&' sign before the object variable denotes that we ARE NOT passing a COPY of the object, instead we are passing the MEMORY ADDRESS of the object. Long story short, we are passing the OBJECT ITSELF.
> Code:
> void ClassB::SomeFunction(ClassA&x, int x);
> Using the above prototype, it will be clearly understood that the memory location of the object will be taken(not a copy of the value), hence, any change we make to 'x' shall reflect to the object that we passed in our 'main()' function, wich is object 'z'.
>

Okay, I think I get it Very Happy
so in the ClassA&x, its declaring a reference to the memory address of an object of ClassA, righto? The ClassA before the &x is what confused me, I guess.
Thanks a ton, KSNiloc and especially Khin.

### gcn_zelda · 2004-10-20 02:39 · #B113455

He's in Junior High Wink

### blackpanther6389 · 2004-10-20 02:41 · #B113458

If you are talking about KSNiloc, then damn, I need to do some studying, I thought I was smart, but in comparison with KSN, I dont even tread water. Embarassed

### khin · 2004-10-20 05:56 · #B113515

Yeah, KSN is right. I just wanted to be more explicit. Good thing he pointed that out.
Oh and blackpanther, nobody taught me C++ too. I just learned C in 3rd year college(my professor sucks by the way), and i self-studied C++. I also self-studied Java and VB.
Lazy teachers can also bring out the best in us, i figured. That way we will be eager to learn things and stand on our own rather than depending on them. Sometimes they teach wrong stuff too Smile
The ClassA before the '&' is the data type. It's part of the generic function declaration. You need a data type then a variable plaveholder. Putting ClassA just tells the compiler to expect data of type ClassA and therefore allocate enough space to 'x' so it could 'catch' the incoming parameter properly.
Yeah, i thought KSN was a genius too, i wasn't wrong. Man, you could even teach my 20-year old students here Smile

### blackpanther6389 · 2004-10-20 14:40 · #B113598

I know. I can learn a lot from you guys I love listening to intelligent people. You guys have inspired me to just go off on my own and teach myself C++ forget my teacher.
