---
kind: file
id: "toolkitzone.com/95"
site: "toolkitzone.com"
title: "By Luke Scott (Cy)"
original_url: "http://www.toolkitzone.com/fileman.php?id=10&file=95"
written: null
date_confidence: "unknown"
updated: null
captured: ["20041108111045", "20041113122058", "20041116060352"]
author: null
repliers: []
authors: []
comments_present: 0
converter_version: "2"
source_captures:
  - {path: "wayback/toolkitzone.com/fileman.php__id_3_file_95", captured: "20041108111045", sha256: "c88082d0fcd8823b3f3b20780623e2d13fbce52d9f4f006a64cfa89e6f75db8f", wayback_url: "https://web.archive.org/web/20041108111045/http://www.toolkitzone.com/fileman.php?id=3&file=95"}
  - {path: "wayback/toolkitzone.com/fileman.php__id_10_file_95", captured: "20041113122058", sha256: "ef47158a6d96a9febde58547452a2f241068834dabffa2b038fb8a4ec4e639d3", wayback_url: "https://web.archive.org/web/20041113122058/http://www.toolkitzone.com/fileman.php?id=10&file=95"}
  - {path: "wayback/toolkitzone.com/fileman.php__id_7_file_95", captured: "20041116060352", sha256: "ecc3785cdcbc47100c8f563062191a712a5f542ca12a0530d46cbaf23e840b58", wayback_url: "https://web.archive.org/web/20041116060352/http://www.toolkitzone.com/fileman.php?id=7&file=95"}
---

# By Luke Scott (Cy)

Saving & Loading the Tile-Set Format
**By Luke Scott (Cy)**
Introduction
The Tile-Set format is one of the simplest formats there is. People have a problem understanding how it works because they have limited programming knowledge. When starting out in Visual Basic, they might learn how to save/load a file in ASCII format (which is what *.prg files are saved as). ASCII is a normal text format. If you were to open up an ASCII file in word, you would see exactly what you typed in. Tile-Sets are saved in binary, which most people have no clue how to do this. In binary you may save multiple variable types: arrays, strings, integers, bytes, words.
Tile-Set Makeup
```
Header (6 bytes)
	Variable Type			Description
	WORD				tile version (i.e 20 for v2.0)
	WORD				Number of Tiles (since limit is 255, don’t trust this)
					Max Tile # = 65536
	WORD				Detail
	Or
	Variable Type			Description
	BYTE				tile version (i.e 20 for v2.0)
	BYTE				(empty)
	BYTE				Number of Tiles (since limit is 255, don’t trust this)
					Max Tile # = 65536
	BYTE				Overflow (0=no, 1=yes) [theory, may not be correct]
	BYTE				Detail Level
	BYTE				(empty)
Tile Pixels (RGB)
	Variable Type			Description
	BYTE				red
	BYTE				green
	BYTE				blue
```
Followed by the header (made up of 3 word variables) is a tile. After each tile is another tile etc… There is no separation between tiles. You know how many bytes each tile is by the detail level.
```
Detail Level
1		All tiles are 32x32 pixels x 16.7 million colors
		Each tile is made up of 3072 bytes (32x32x3, 3 = RGB)
		Each pixel is made up of the RGB structure (3 bytes)
		Transparent Color: Red = 0;Green = 1;Blue = 2
2		All tiles are 16x16 pixels x 16.7 million colors
		Each tile is made up of 768 bytes (16x16x3, 3 = RGB)
		Each pixel is made up of the RGB structure (3 bytes)
		Transparent Color: Red = 0;Green = 1;Blue = 2
3		All tiles are 32x32 pixels x 256 colors
		Each tile is made up of 1024 bytes (32x32x1)
		Each pixel is made up of 1 byte (DOS 13h VGA palette)
		Transparent Color: 255
4		All tiles are 16x16 pixels x 256 colors
		Each tile is made up of 256 bytes (16x16x1)
		Each pixel is made up of 1 byte (DOS 13h VGA palette)
		Transparent Color: 255
5		All tiles are 32x32 pixels x 256 colors
		Each tile is made up of 1024 bytes (32x32x1)
		Each pixel is made up of 1 byte (DOS 13h VGA palette)
		Uses only first 16 colors of the DOS 13h VGA palette
		Transparent Color: 255
6		All tiles are 16x16 pixels x 256 colors
		Each tile is made up of 256 bytes (16x16x1)
		Each pixel is made up of 1 byte (DOS 13h VGA palette)
		Uses only first 16 colors of the DOS 13h VGA palette
		Transparent Color: 255
```
Detail level 1 and 2 are practically the only detail levels used. Detail level 2 is becoming more rare than ever because TK3 doesn’t let you make 16x16 tiles like TK2. Detail levels 3-6 isn’t used since the release of TK2, most people want the best quality possible, and most ripped tiles need more colors than the DOS 13h VGA palette can support.
Using For Loops
When the right amount of bytes is obtained, you must use two for loops to draw each pixel.
C++/PHP for Loop Example
```
(x=0; x<TILE_SIZE; x++) // Replace TILE_SIZE with 32 or 16
{
	(y = 0; y<TILE_SIZE; y++) // Replace TILE_SIZE with 32 or 16
	{
			// Grab necessary colors, Draw pixel.
	}
}
```
Visual Basic for Loop Example
```
 x as integer
 y as integer
 x = 0  TILE_SIZE ' Replace TILE_SIZE with 31 or 15
	 y = 0  TILE_SIZE ' Replace TILE_SIZE with 31 or 15
		' Grab necessary colors, Draw Pixel
	Next
Next
```
Reading Binary
Being able to read binary files is the key when working with tile-sets. If you can’t read binary, forget about saving/loading tile-sets.
Reading Binary in Visual Basic
Reading binary in Visual Basic is as easy as eating ice cream. You can open a binary file directly and start working with the values.
Example:
```
 Filename as String
 TileVersion as byte
 TileCount as byte
 DetailLevel as byte
Filename = App.path & "tileset.tst"
Open filename For Binary As #1
	 #1, 1, TileVersion
	 #1, 3, TileCount
	 #1, 5, DetailLevel
Close #1
MsgBox "Tile Version: " & cStr(TileVersion) & vbCrlf & "Tile Count(don’t trust it): " & cStr(TileCount) & vbCrlf & "DetailLevel: " & cStr(DetailLevel)
```
Saving Binary in Visual Basic
Saving binary in Visual Basic is just as easy. You save to a file directly.
Example:
```
 Filename as String
 TileVersion as byte
 TileCount as byte
 DetailLevel as byte
Filename = App.path & "tileset.tst"
Open filename For Binary As #1
	 #1, 1, 20 ' Version. 20 means v2.0
	 #1, 3, 139 ' # of tiles
	 #1, 5, 1 ' Detail Level = 1
Close #1
```
Reading Binary in PHP
Reading binary in PHP is a little difficult. PHP only opens files in ASCII, but you can tell it to be "binary safe". After you have the contents of the file loaded you must use "unpack" to read the bytes. Most people that know PHP either don’t know of unpack, or have no clue how to use it. To see how it works, see [here](http://fooassociates.com/phpfer/html/rn45re878.html).
Example:
```
$file="tileset.tst";
$fw = fopen($file,"rb");
$contents = fread($fw, filesize($fw)); // Read file as binary safe.
$TileVersion = implode(,unpack("Cbyte",$contents)); // Get version
$TileCount = implode(,unpack("@2/Cbyte",$contents)); // Tile Count
$DetailLevel = implode(,unpack("@4/Cbyte",$contents)); // D-Level
$tst = unpack("@7/C*byte",$contents); // Bytes for all tiles
fclose($fw);
echo "Tile Version: "$TileVersion"Tile Count: "$TileCount"Detail Level:"$DetailLevel;
```
Saving Binary in PHP
Saving binary in PHP is just little difficult. PHP only saves files in ASCII, but you can tell it to be "binary safe". Before you have the you must "pack" the file into binary format. Most people that know PHP either don’t know of "pack", or have no clue how to use it. To see how it works, see [this](http://fooassociates.com/phpfer/html/rn45re877.html).
Example:
```
$file="tileset.tst";
$TileVersion = 0;
$TileCount = 139;
$DetailLevel = 1;
$tst = $tilebytes 'This is where tile bytes would go.
$packed = pack(, $TileVersion, $TileCount, $DetailLevel, $tst);
$fw = fopen($file,"wb");
$contents = fwrite($fw, $packed); // Write file as binary safe.
fclose($fw);
```
"Don’t Trust Tile-Count"
Throughout this tutorial notes like "don’t trust tile-count" have been placed. Tile-Count can’t be trusted because a bytes maximum value is 255, and Tile-sets may contain the maximum amount 65536 tiles. A way to get a correct amount of tiles is the Dividend of the File Size and The number of bytes per tile, rounded up.
PHP Example:
```
$TileCount = ceil(filesize("tileset.tst")/3072); // for DetailLevel=1
```
Visual Basic Example:
```
 one as integer
 two as integer
 TileCount as integer
one = (FileLen(app.path & "tileset.tst") / 3072) 'Get decimal
two = (two) ' Get integer
 two < one Then ' Round the decimal up when you have a decimal
	TileCount = two + 1 'one had a decimal, round up
Else
	TileCount = two 'two wasn’t less than one. Don’t round up.
End If
```
Drawling Pixels In Visual Basic
Example:
```
Picturebox.line (x,y)-(x,y), color,  ' Draw one pixel
Picturebox.line (x,y)-((x+1),(y+1)), color,  ' Draw 2x2 pixels.
```
Drawling Pixels In PHP
```
In PHP you create an image, draw on it, output it. In the following example, PHP creates a png image 32x32 in size, and draws a red pixel at the top-left corner.
```
PHP Example:
```
$width=32;
$height=32;
header ("Content-type: image/png"); // Tell browser type of file is png
$image = imagecreatetruecolor($width, $height);
$bkg_color = imagecolorallocate($image, 255, 255, 255); // color to var
// The first time you use imagecolorallocate,
// it sets the background color to that color
$r=255;
$g=0
$b=0;
$x=0;
$y=0;
$color = imagecolorallocate($image, $r, $g, $b);
imagesetpixel($image, $x, $y, $color);
imagepng($image); // Put image on screen
imagedestroy($image); // Cleanup
```
Drawling your first tile in Visual Basic
It’s time to draw a tile in VB! Open VB and start a new project. Add one button (named Command1) and one PictureBox (named Picture1). Then add the following code:
```
Private Sub Command1_Click()
 TileVersion  Byte
 TileCount  Integer
 TileDetail  Byte
 R Byte
 G Byte
 B Byte
 pos  Long
 h  Integer
 w Integer
 x Integer
 y Integer
 TileSize Integer
 filename String
 OffSet Integer
filename = App.Path & "\tileset.tst" ' change this to the filename of your tileset.
OffSet = 0 ' This is the tile number. Starting with 0
Open filename For Binary As #1
     #1, 1, TileVersion
     #1, 5, TileDetail
     TileDetail = 1 Then ' 32x32 16 mil
        TileCount = FileLen(filename) / 3072 ' Get file size (32x32)
        TileSize = 32
        pos = 6 + (3072 * OffSet) ' Add bytes to starting possition for offset
    End If
     TileDetail = 2 Then ' 16x16 16 mil
        TileCount = FileLen(filename) / 768 ' Get file size (32x32)
        TileSize = 16
        pos = 6 + (768 * OffSet) ' Add bytes to starting possition for offset
    End If
     TileDetail = 1  TileDetail = 2 Then
         x = 0  (TileSize - 1)
             y = 0  (TileSize - 1)
                pos = pos + 1 ' Next Byte
                 #1, pos, R ' Get Color Red
                pos = pos + 1 ' Next Byte
                 #1, pos, G ' Get Color Green
                pos = pos + 1 ' Next Byte
                 #1, pos, B ' Get Color Blue
                 TileSize = 32 Then ' 32x32 16 mil
                    Picture1.Line (x, y)-(x, y), (R, G, B),  ' Draw pixel
                Else ' 16x16 16 mil
                    Picture1.Line ((x * 2), (y * 2))-(((x * 2) + 2), ((y * 2) + 2)), RGB(R, G, B), BF ' Draw 2x2 pixels
                End If
            Next
        Next
    End If
Close #1
End Sub
```
Drawling your first tile in PHP
It’s time to draw a tile in PHP! Open Notepad. Save the file, and upload it to a PHP compatible server. Upload a tile-set along with your file. Then add the following code:
```
$file="tileset.tst"; // change this to your tile-set
$fw = fopen($file,"rb"); // Open File for binary use
$contents = fread($fw,filesize($file));
$TileVersion = implode(,unpack("Cbyte",$contents)); // Get TileSet version
$DetailLevel = implode(,unpack("@4/Cbyte",$contents)); // Get Detail Level
$offset=0; // This is the tile number. Starting with 0
($DetailLevel==1)
{
	$tile_size="3072";
	$pixel_size="32";
	$TileCount = ((filesize($file)-6)/$tile_size); // Get Tile Count
	$pos = 6+(3072*$offset);
}
($DetailLevel==2)
{
	$tile_size="768";
	$pixel_size="16";
	$TileCount = ((filesize($file)-6)/$tile_size); // Get Tile Count
	$pos = 6+(768*$offset);
}
$tst = unpack("C*byte",$contents); // Construct Bytes
fclose($fw);
header ("Content-type: image/png"); // Specify that the display output is a png file.
$image = imagecreatetruecolor(32, 32);  //Create image
$bkg_color = imagecolorallocate($image, 255, 255, 255); // Set bkg color
($i=0; $i<$pixel_size; $i++)
{
	($e=0; $e<$pixel_size; $e++)
	{
		// Draw Pixel
		$pos=$pos+1;
		$r = $tst["byte".$pos];
		$pos=$pos+1;
		$g = $tst["byte".$pos];
		$pos=$pos+1;
		$b = $tst["byte".$pos];
		($r==0 && $g==1 && $b==2)
		{
			$color = $bkg_color // Transparent color
		}else{
			$color = imagecolorallocate($image, $r, $g, $b); // Get pixel color
		}
		// Draw Pixel
		($DetailLevel==1) //32x32
		{
			imagesetpixel($image, ($i + (32 * $w)), ($e + (32 * $h)), $color);
		}
		($DetailLevel==2) // 16x16
		{
			imagesetpixel($image, ($i*2), ($e*2), $color);
			imagesetpixel($image, (($i*2)+1), ($e*2), $color);
			imagesetpixel($image, ($i*2), (($e*2)+1), $color);
			imagesetpixel($image, (($i*2)+1), (($e*2)+1), $color);
		}
	}
}
imagepng($image); // Put image on screen
imagedestroy($image); // Cleanup
```
Conclusion
I hope this has helped many of you understand the tile-set format. Have fun!
PS: Next edition of this tutorial will have some c++ examples.
Credits
Thank you Pests for helping me figure out how to read binary in php.
