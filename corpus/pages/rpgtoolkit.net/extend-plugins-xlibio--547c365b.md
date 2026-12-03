---
kind: page
id: "rpgtoolkit.net/rpgtoolkit.net/extend/plugins/xlibio/"
site: "rpgtoolkit.net"
title: "July 22nd, 2014"
original_url: "http://rpgtoolkit.net/extend/plugins/xlibio/"
written: "2014-07-22"
date_confidence: "day"
updated: null
captured: ["20141011074653"]
author: null
repliers: []
authors: []
comments_present: 0
converter_version: "2"
source_captures:
  - {path: "wayback/rpgtoolkit.net/extend/plugins/xlibio/index", captured: "20141011074653", sha256: "85aeda8c6aaaf3d7c92c16084b9d4935ea869f4ce586fe20c1bde90bff6cb56a", wayback_url: "https://web.archive.org/web/20141011074653/http://rpgtoolkit.net/extend/plugins/xlibio/"}
---

# July 22nd, 2014

Fishbate the Worm / Grindalf & Lotusware
[![Xavier](thumb/80/community/images/avatars/upload/202350491243172dcbd2811.png)](member/xavier/)
Released
**July 22nd, 2014**
Viewed **236** times
Downloaded **45** times
**0** comments have been written
xLib.IO
Developed by Xavier
**Read and write functionality to text files.**
Provides more concise commands for easy writing and reading, especially as the Toolkit 3.2 input/output commands are broke.
id = ioOpen(filename, mode)
Filename is relative to your game directory, so you can include a path (e.g. Misc/file.txt). Mode is either r (read), w (write, overwrites any existing file), or a (append, adds to any existing file).
If the file doesn't exist, it creates it for you. The command returns a numerical id for referencing with future commands.
ioWrite(id, text)
Writes the next line.
text = ioRead(id)
Reads the next line.
end = ioEndOfFile(id)
Whether you've reached the end of the file when reading lines, 1 = yes, 0 = no
ioClose(id)
Close the file when you're done with it, releasing memory.
ioDelete(filename)
Delete a file for good. Filename is relative to your game directory, so you can include a path (e.g. Misc/file.txt).
