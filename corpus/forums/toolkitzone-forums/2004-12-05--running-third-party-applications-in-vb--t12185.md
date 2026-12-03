---
kind: forum-thread
id: "toolkitzone-forums/12185"
site: "toolkitzone.com"
board: "toolkitzone.com forums (phpBB2)"
forum: "programming"
skin: "phpbb2"
thread_id: "12185"
title: "Running third party applications in VB"
original_url: "http://toolkitzone.com/forums/viewtopic.php?t=12185"
written: "2004-12-05T15:26:00"
last_post: "2004-12-05T21:58:00"
date_confidence: "exact"
captured: ["20050102201108"]
author: "Talyn"
repliers: ["Colin"]
authors: ["Talyn", "Colin"]
posts_present: 3
pages_present: [1]
pages_total: 1
posts_per_page: 15
complete: true
encoding: "windows-1252"
converter_version: "2"
gaps: []
source_captures:
  - {path: "wayback/toolkitzone.com/forums/viewtopic.php__t_12185_amp_", captured: "20050102201108", sha256: "7502dd150a502fbd2118154a02ce00d4874c5b2a1ff34beb883a3913063f0e3d", wayback_url: "https://web.archive.org/web/20050102201108/http://www.toolkitzone.com:80/forums/viewtopic.php?t=12185&amp"}
links: []
---

# Running third party applications in VB

### Talyn · 2004-12-05 15:26 · #B135064

The titles a bit misleading, bu that's the only way I could think of saying it.
How do you make Visual Basic run another application, and then close itself? For example, run trans3.exe and then close itself. I've looked through my book, but it doesn't tell you.

### Colin · 2004-12-05 16:44 · #B135081

You can uset the 'shell' function, but a better solution might be this:

**Code:**

```
'=========================================================================

' Win32 APIs

'=========================================================================

Private Declare Function CreateProcessA Lib "kernel32" (ByVal lpApplicationName As Long, ByVal lpCommandLine As String, ByVal lpProcessAttributes As Long, ByVal lpThreadAttributes As Long, ByVal bInheritHandles As Long, ByVal dwCreationFlags As Long, ByVal lpEnvironment As Long, ByVal lpCurrentDirectory As Long, lpStartupInfo As STARTUPINFO, lpProcessInformation As PROCESS_INFORMATION) As Long

Private Declare Function CloseHandle Lib "kernel32" (ByVal hObject As Long) As Long

Private Declare Function WaitForSingleObject Lib "kernel32" (ByVal hHandle As Long, ByVal dwMilliseconds As Long) As Long

Private Declare Function GetExitCodeProcess Lib "kernel32" (ByVal hProcess As Long, lpExitCode As Long) As Long

'=========================================================================

' Win32 constants

'=========================================================================

Private Const NORMAL_PRIORITY_CLASS = &H20&

Private Const INFINITE = -1&

'=========================================================================

' Win32 startup info structure

'=========================================================================

Private Type STARTUPINFO

   cb As Long

   lpReserved As String

   lpDesktop As String

   lpTitle As String

   dwX As Long

   dwY As Long

   dwXSize As Long

   dwYSize As Long

   dwXCountChars As Long

   dwYCountChars As Long

   dwFillAttribute As Long

   dwFlags As Long

   wShowWindow As Integer

   cbReserved2 As Integer

   lpReserved2 As Long

   hStdInput As Long

   hStdOutput As Long

   hStdError As Long

End Type

'=========================================================================

' Win32 process information structure

'=========================================================================

Private Type PROCESS_INFORMATION

   hProcess As Long

   hThread As Long

   dwProcessID As Long

   dwThreadID As Long

End Type

'=========================================================================

' Wait for a command to finish

'=========================================================================

Public Sub execCmd(ByVal cmdline As String)

    Dim proc As PROCESS_INFORMATION

    Dim start As STARTUPINFO

    Dim ret As Long

    ' Initialize the STARTUPINFO structure:

    start.cb = Len(start)

    ' Start the shelled application:

    ret = CreateProcessA(0, cmdline, 0, 0, 1, NORMAL_PRIORITY_CLASS, 0, 0, start, proc)

    ' Wait for the shelled application to finish:

    ret = WaitForSingleObject(proc.hProcess, INFINITE)

    Call GetExitCodeProcess(proc.hProcess, ret)

    Call CloseHandle(proc.hThread)

    Call CloseHandle(proc.hProcess)

End Sub
```

### Talyn · 2004-12-05 21:58 · #B135219

Ok, cheers Colin.
