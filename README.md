[]=========---> How to run Goam?

First, you must have node.js
link : https://nodejs.org/

and Click Goam Shortcut

How to add the song?
Go to file Lagu.json and create object like this :
{
    "id": "L001",                           id the song
    "judul": "Lily",                        name the song
    "artists": ["Lorem", "Ipsum"],          name artists the song
    "file": "Lily.mp3",                     file music the song
    "icon": "Lily.jpg",                     file photo the song
    "deskripsi": "Lorem impsum",            description the song
    "ciri": ["~##(*)", "Lorem"],            familiar
    "release": "00/00/0000",                date release the song
    "special": "📀",                       behind the song name
    "symbol": "⭐ ✨ 🆕 ✏️",              Stats song
    "complete": "Yes"                       Up to you
  }

Template :
{
    "id": "L000",
    "judul": "",
    "artists": [""],
    "file": ".mp3",
    "icon": ".jpg",
    "deskripsi": "",
    "ciri": ["~##(*)"],
    "release": "",
    "special": "",
    "symbol": "",
    "complete": ""
  }

How to add Lyric?
First, add the file into the lirik folder. The lyrics file must be the same as the song ID.

DON'T CHANGE THE Script.js & update.html FILE !


C:\Users\USER>cd LAGU

C:\Users\USER\LAGU>cd music-search

C:\Users\USER\LAGU\music-search>npm start

> music-search@1.0.0 start
> node server.js

Server berjalan di http://localhost:8000

