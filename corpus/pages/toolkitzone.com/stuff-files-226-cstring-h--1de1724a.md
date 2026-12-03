---
kind: page
id: "toolkitzone.com/toolkitzone.com/stuff/files/226/CString.h"
site: "toolkitzone.com"
title: "// All contents copyright 2004, Colin James Fitzpatrick (KSNiloc)"
original_url: "http://www.toolkitzone.com/stuff/files/226/CString.h"
written: null
date_confidence: "unknown"
updated: null
captured: ["20041117224429"]
author: null
repliers: []
authors: []
comments_present: 0
converter_version: "2"
source_captures:
  - {path: "wayback/toolkitzone.com/stuff/files/226/CString.h", captured: "20041117224429", sha256: "be5e8b9bba755cc4c05547b47703f40898b611c8802166dff51dc6c8a5660c9c", wayback_url: "https://web.archive.org/web/20041117224429/http://www.toolkitzone.com/stuff/files/226/CString.h"}
---

# // All contents copyright 2004, Colin James Fitzpatrick (KSNiloc)

```
//-------------------------------------------------------------------------
// All contents copyright 2004, Colin James Fitzpatrick (KSNiloc)
// All rights reserved. YOU MAY NOT REMOVE THIS NOTICE.
// YOU MUST GIVE CREDIT TO THE AUTHOR FOR USAGE OF THIS FILE.
//-------------------------------------------------------------------------
//-------------------------------------------------------------------------
// CString - comptent string class
//-------------------------------------------------------------------------
//-------------------------------------------------------------------------
// Protect the header file
//-------------------------------------------------------------------------
#ifndef _C_STRING_H_
#define _C_STRING_H_
//-------------------------------------------------------------------------
// Pragmas
//-------------------------------------------------------------------------
#if _MSC_VER > 1000				// If compiling with recent VC++ version
#	pragma once					// Compile only once
#endif
//-------------------------------------------------------------------------
// Inclusions
//-------------------------------------------------------------------------
#include <string>				// For std::strings
#include <string.h>				// For strings
#include <wtypes.h>				// For wide types
#include <oleauto.h>			// For BSTR API
#include <iostream>				// For streams
//-------------------------------------------------------------------------
// Type definitions
//-------------------------------------------------------------------------
/* The VB_STRING is a BSTR allocated with	 |
|  ASCII characters, VB will convert these	 |
|  characters to UNICODE itself, and that	 |
|  is why they must be ASCII.				*/
typedef BSTR VB_STRING;
/* The UNICODE_STRING is an array of wide	 |
|  (two-byte) characters; useful for apps	 |
|  that require localization.				*/
typedef OLECHAR* UNICODE_STRING;
/* NOTE: The VB_STRING, the BSTR, and the	 |
|		 UNICODE_STRING are size-wise, the	 |
|		 same. As a result, all operators	 |
|		 will assume BSTR, and where		 |
|		 differenciating is required, named	 |
|		 functions will be provided.		*/
/* The ASCII_CHAR is a single ascii			 |
|  character; ascii strings are made up of	 |
|  these one-byte entities.					*/
typedef char ASCII_CHAR;
/* The ASCII_STRING is a traditional, ascii, |
|  C style string; ideal where speed, memory |
|  conservation are required, and			 |
|  localization is not.						*/
typedef ASCII_CHAR* ASCII_STRING;
//-------------------------------------------------------------------------
// The CString class
//-------------------------------------------------------------------------
class CString
{
	//-------------------
	// Public visibility
	//-------------------
	public:
		//------------------
		// Main constructor
		//------------------
		CString(const ASCII_STRING data, int size = 4048)
		{
			if (size <= 0) size = 1;
			m_length = (++size);
			m_contents = new ASCII_CHAR[m_length];
			strcpy(m_contents, data);
		}
		//--------------
		// Empty string
		//--------------
		CString(int size = 4048)
		{
			if (size <= 0) size = 1;
			m_length = (++size);
			m_contents = new ASCII_CHAR[m_length];
			m_contents[0] = '\0';
		}
		//----------------------
		// One character string
		//----------------------
		CString(const ASCII_CHAR data, int size = 4048)
		{
			if (size <= 0) size = 1;
			m_length = (++size);
			m_contents = new ASCII_CHAR[m_length];
			m_contents[0] = data;
			m_contents[1] = '\0';
		}
		//-------------
		// From a BSTR
		//-------------
		CString(const BSTR data, int size = 4048)
		{
			if (size <= 0) size = 1;
			m_length = (++size);
			m_contents = new ASCII_CHAR[m_length];
			const ASCII_STRING theString = VbStringToChar(data);
			strcpy(m_contents, theString);
			delete [] theString;
		}
		//--------------------
		// From an STL string
		//--------------------
		CString(const std::string data, int size = 4048)
		{
			if (size <= 0) size = 1;
			m_length = (++size);
			m_contents = new ASCII_CHAR[m_length];
			const ASCII_STRING theString = (ASCII_STRING)data.c_str();
			strcpy(m_contents, data.c_str());
			delete [] theString;
		}
		//-------------------
		// Copy constrtuctor
		//-------------------
		CString(const CString& data)
		{
			m_length = data.m_length;
			m_contents = new ASCII_CHAR[m_length];
			strcpy(m_contents, data.m_contents);
		}
		//------------------------------
		// Get the length of the string
		//------------------------------
		int len(void) const {return strlen(m_contents);}
		//-----------------------------
		// Return a copy of the string
		//-----------------------------
		ASCII_STRING copy(void) const
		{
			ASCII_STRING toRet = new ASCII_CHAR[len() + 1];
			strcpy(toRet, m_contents);
			return toRet;
		}
		//-------------------------------
		// Copy the string to new memory
		//-------------------------------
		void copyTo(ASCII_STRING* dest) const
		{
			ASCII_STRING toRet = new ASCII_CHAR[len() + 1];
			strcpy(toRet, m_contents);
			*dest = toRet;
		}
		//------------------------------------
		// Get characters at start for length
		//------------------------------------
		CString& mid(const int start, const int length) const
		{
			return getChars(start, length);
		}
		//-----------------------------------
		// Get characters from start onwards
		//-----------------------------------
		CString& mid(const int start) const
		{
			return getChars(start, len() - start + 1);
		}
		//------------------------------------------------
		// Get characters from start of string for length
		//------------------------------------------------
		CString& left(const int length) const
		{
			return getChars(1, length);
		}
		//----------------------------------------------
		// Get characters from end of string for length
		//----------------------------------------------
		CString& right(const int length) const
		{
			return getChars(len() - length + 1, length + 1);
		}
		//------------------------------------------------
		// Remove spaces from the left side of the string
		//------------------------------------------------
		CString LTrim(void) const
		{
			// Determine whether our string is just one space
			if (*this == ' ')
				// Return empty string
				return '\0';
			// Record length of the string
			const int length = len() - 1;
			// Loop over each character
			for (int idx = 0; idx <= length; idx++)
				// If this character is not a space
				if (m_contents[idx] != ' ')
					// Take from here forward
					return mid(idx + 1, length - idx + 3);
			// Return unmodified string
			return *this;
		}
		//-------------------------------------------------
		// Remove spaces from the right side of the string
		//-------------------------------------------------
		CString RTrim(void) const
		{
			// Determine whether our string is just one space
			if (*this == ' ')
				// Return empty string
				return '\0';
			// Record length of the string
			const int length = len() - 1;
			// Loop over each character
			for (int idx = length; idx >= 0; idx--)
				// If this character is not a space
				if (m_contents[idx] != ' ')
					// Take to here
					return mid(1, idx + 1);
			// Return unmodified string
			return *this;
		}
		//---------------------------------------------
		// Remove spaces from both sides of the string
		//---------------------------------------------
		CString Trim(void) const
		{
			// Call both LTrim and RTrim
			return LTrim().RTrim();
		}
		//------------------------------------------
		// Return capitalized version of the string
		//------------------------------------------
		CString UCase(void) const
		{
			// Create a CString to return
			CString toRet = *this;
			// Record length of the string
			const int length = len() - 1;
			// Loop over each character
			for (int idx = 0; idx <= length; idx++)
				// If this character is lower case
				if (toRet[idx] >= 97 && toRet[idx] <= 122)
					// Capitalize it
					toRet[idx] -= 32;
			// Return the result
			return toRet;
		}
		//----------------------------------------
		// Return lowercase version of the string
		//----------------------------------------
		CString LCase(void) const
		{
			// Create a CString to return
			CString toRet = *this;
			// Record length of the string
			const int length = len() - 1;
			// Loop over each character
			for (int idx = 0; idx <= length; idx++)
				// If this character is capital
				if (toRet[idx] >= 65 && toRet[idx] <= 90)
					// Make it lowercase
					toRet[idx] += 32;
			// Return the result
			return toRet;
		}
		//------------------------------------
		// Return the first occurence of find
		//------------------------------------
		int inStr(const CString find) const
		{
			// Obtain a pointer to the substring
			const ASCII_STRING result = strstr(m_contents, find);
			// Compute distance from contents
			const int distance = result - m_contents + 1;
			// Return the result
			return distance < 0 ? 0 : distance;
		}
		//--------------------------------------------------------
		// Return the first occurence of find, beginning at begin
		//--------------------------------------------------------
		int inStr(const CString find, const int begin) const
		{
			// Obtain a pointer to the substring
			const ASCII_STRING result = strstr(m_contents + begin - 1, find);
			// Compute distance from contents
			const int distance = result - m_contents + 1;
			// Return the result
			return distance < 0 ? 0 : distance;
		}
		//---------------------------------------------
		// Replace find with replace starting at begin
		//---------------------------------------------
		CString replace(const CString find, const CString replace, const int begin = 1) const
		{
			// Make sure find is not null
			if (find == '\0')
				// Bail
				return *this;
			// Create a CString to return
			CString toRet = *this;
			// Check length of the find string
			const int findLen = find.len();
			// Record length of the string
			const int theLen = len();
			const int length = theLen - findLen + 1;
			// Loop over each character
			for (int idx = begin; idx <= length; idx++)
			{
				// Take some characters
				CString chars = toRet.mid(idx, findLen);
				// See if they match what we're looking for
				if (chars == find)
				{
					// Grab everything up to where we are
					CString prev = toRet.mid(1, idx - 1);
					// Grab everything past where we are
					CString post = toRet.mid(idx + findLen, theLen - idx + findLen + 1);
					// Give toRet its new value
					toRet = prev + replace + post;
				}
			}
			// Return the result
			return toRet;
		}
		//--------------------------------
		// Concat something to the string
		//--------------------------------
		CString& operator += (const CString& toAdd) {strcat(m_contents, toAdd); return *this;}
		CString& operator += (const ASCII_STRING toAdd) {strcat(m_contents, toAdd); return *this;}
		CString& operator += (const ASCII_CHAR toAdd) {strcat(m_contents, CString(toAdd)); return *this;}
		CString& operator += (const std::string toAdd)
		{
			const ASCII_STRING str = (ASCII_STRING)toAdd.c_str();
			strcat(m_contents, str);
			delete [] str;
			return *this;
		}
		CString& operator += (const BSTR toAdd)
		{
			const ASCII_STRING str = VbStringToChar(toAdd);
			strcat(m_contents, str);
			delete [] str;
			return *this;
		}
		//-------------------
		// Add to the string
		//-------------------
		CString operator + (const ASCII_STRING toAdd) const {return CString(*this) += toAdd;}
		CString operator + (const ASCII_CHAR toAdd) const {return CString(*this) += toAdd;}
		CString operator + (const CString& toAdd) const {return CString(*this) += toAdd;}
		CString operator + (const BSTR toAdd) const {return CString(*this) += toAdd;}
		CString operator + (const std::string toAdd) const {return CString(*this) += toAdd;}
		//--------------------------------
		// Change the value of the string
		//--------------------------------
		CString& operator = (const ASCII_STRING newVal) {strcpy(m_contents, newVal); return *this;}
		CString& operator = (const ASCII_CHAR newVal) {strcpy(m_contents, CString(newVal)); return *this;}
		CString& operator = (const CString& newVal) {strcpy(m_contents, newVal); return *this;}
		CString& operator = (const std::string newVal)
		{
			const ASCII_STRING str = (ASCII_STRING)newVal.c_str();
			strcpy(m_contents, str);
			delete [] str;
			return *this;
		}
		CString& operator = (const BSTR newVal)
		{
			const ASCII_STRING str = VbStringToChar(newVal);
			strcpy(m_contents, str);
			delete [] str;
			return *this;
		}
		//----------------
		// Check equality
		//----------------
		bool operator == (const ASCII_STRING in) const {return (strcmp(m_contents, in) == 0);}
		bool operator == (const CString& in) const {return (strcmp(m_contents, in) == 0);}
		bool operator == (const ASCII_CHAR in) const {return (strcmp(m_contents, CString(in)) == 0);}
		bool operator == (const std::string in) const
		{
			const ASCII_STRING str = (ASCII_STRING)in.c_str();
			const bool toRet = (strcmp(m_contents, str) == 0);
			delete [] str;
			return toRet;
		}
		bool operator == (const BSTR in) const
		{
			const ASCII_STRING str = VbStringToChar(in);
			const bool toRet = (strcmp(m_contents, str) == 0);
			delete [] str;
			return toRet;
		}
		//------------------
		// Check inequality
		//------------------
		bool operator != (const ASCII_STRING in) const {return (strcmp(m_contents, in) != 0);}
		bool operator != (const CString& in) const {return (strcmp(m_contents, in) != 0);}
		bool operator != (const ASCII_CHAR in) const {return (strcmp(m_contents, CString(in)) != 0);}
		bool operator != (const std::string in) const
		{
			const ASCII_STRING str = (ASCII_STRING)in.c_str();
			const bool toRet = (strcmp(m_contents, str) != 0);
			delete [] str;
			return toRet;
		}
		bool operator != (const BSTR in) const
		{
			const ASCII_STRING str = VbStringToChar(in);
			const bool toRet = (strcmp(m_contents, str) != 0);
			delete [] str;
			return toRet;
		}
		//-------------------
		// Write to a stream
		//-------------------
		friend std::ostream& operator << (std::ostream& theStream, const CString& toWrite)
		{
            // Read from the contents of the string
  		    return theStream << (ASCII_STRING)toWrite;
		}
		//--------------------
		// Read from a stream
		//--------------------
		friend std::istream& operator >> (std::istream& theStream, CString& dest)
		{
		    // Compute size of the stream
		    const std::streamsize theSize = dest.m_length - dest.len();
            // Create a var to read into
            ASCII_STRING toReadInto = new ASCII_CHAR[theSize];
		    // Read into said var
		    theStream.getline(toReadInto, theSize);
		    // Append the var to the string passed in
		    dest += toReadInto;
		    // Kill the var
            delete [] toReadInto;
            // Return the stream
            return theStream;
		}
		//-------------------------------------
		// Cast to a vb string (quasi-unicode)
		//-------------------------------------
		VB_STRING toVbString(void) const
		{
			// Return a vb string
			return SysAllocStringByteLen(m_contents, len());
		}
		//--------------------------
		// Cast to a unicode string
		//--------------------------
		UNICODE_STRING toUnicodeString(void) const
		{
			// Return the string in unicode
			return CharToVbString(m_contents);
		}
		//----------------
		// Cast to a BSTR
		//----------------
		BSTR toBstr(void) const
		{
			// Convert the string to unicode
			const UNICODE_STRING unicode = CharToVbString(m_contents);
			// Allocate a BSTR
			const BSTR toRet = SysAllocString(unicode);
			// Free the unicode string
			delete [] unicode;
			// Return the BSTR
			return toRet;
		}
		//-----------------------
		// Cast to a std::string
		//-----------------------
		std::string toStlString(void) const
		{
			// Return a new std::string
			return std::string(m_contents);
		}
		//-------------------------
		// Returns actual contents
		//-------------------------
		operator ASCII_STRING(void) const {return m_contents;}
		//-----------------------------------
		// Returns first character in string
		//-----------------------------------
		operator ASCII_CHAR(void) {return m_contents[0];}
		//-----------------------------------
		// Returns a character in the string
		//-----------------------------------
		ASCII_CHAR& operator [] (const int pos){return m_contents[pos];}
		//------------------------
		// Deconstruct the string
		//------------------------
		~CString(void)
		{
			// Delete the ASCII_CHAR array
			delete [] m_contents;
		}
	//--------------------
	// Private visibility
	//--------------------
	private:
		//--------------------------------
		// Get characters from the string
		//--------------------------------
		CString& getChars(const int start, int length) const
		{
			// Check for potential error
			if ((start + length) > m_length)
				// Overflow
				if (start <= m_length)
					// We can fix this
					length = m_length - start + 1;
				else
					// Not fixable (starting past end of string)
					return *new CString();
			else if (length <= 0)
				// Not fixable (starting before start of string)
				return *new CString();
			// String to return
			ASCII_STRING const toRet = new(ASCII_CHAR[length + 1]);
			// Position in string
			int pos = 0;
			// Set in the characters
			const int forEndingPoint = start + length - 2;
			for (int chrIdx = (start - 1); chrIdx <= forEndingPoint; chrIdx++)
			{
				toRet[pos] = m_contents[chrIdx];
				pos++;
			}
			// Set in NULL (signals end of the string)
			toRet[pos] = '\0';
			// Return the result
			return *new CString(toRet);
		}
		//-------------------------------
		// Get the length of a VB_STRING
		//-------------------------------
		int VbStringLen(const VB_STRING theVbString) const
		{
			// Take the easy route-- see if the system has
			// the string's length stored.
			int toRet = SysStringLen(theVbString);
			// Check if failed
			if (toRet == 0)
				// Just look for a NULL in the string
				toRet = wcslen(theVbString);
			// Return the result
			return toRet;
		}
		//-----------------------------------------
		// Create an ASCII_STRING from a VB_STRING
		//-----------------------------------------
		ASCII_STRING VbStringToChar(const VB_STRING theBstr) const
		{
			const int len = VbStringLen(theBstr);
			ASCII_STRING const pstrRet = new(ASCII_CHAR[len + 1]);
			pstrRet[0] = '\0';
			for (int i = 0; i < len; i++)
			{
				OLECHAR part = theBstr[i];
				pstrRet[i] = ASCII_CHAR(part);
				pstrRet[i + 1] = '\0';
			}
			return pstrRet;
		}
		//-----------------------------------------
		// Create a VB_STRING from an ASCII_STRING
		//-----------------------------------------
		VB_STRING CharToVbString(const ASCII_STRING theChar) const
		{
			const int len = strlen(theChar);
			VB_STRING const bstrRet = new(OLECHAR[len + 1]);
			if (len == 0)
				bstrRet[0] = '\0';
			else
				for (int i = 0; i < len; i++)
				{
					ASCII_CHAR part = theChar[i];
					bstrRet[i] = part;
					bstrRet[i + 1] = '\0';
				}
			return bstrRet;
		}
		//------------------------
		// Contents of the string
		//------------------------
		ASCII_STRING m_contents;
		//----------------------
		// Max length of string
		//----------------------
		int m_length;
};
//-------------------------------------------------------------------------
// End of the header file
//-------------------------------------------------------------------------
#endif
```
