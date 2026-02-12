// ================== ColorThief (inline UMD) ==================
!(function (t, n) {
  "object" == typeof exports && "undefined" != typeof module
    ? (module.exports = n())
    : "function" == typeof define && define.amd
      ? define(n)
      : ((t || self).ColorThief = n());
})(this, function () {
  var t = function (t, n) {
      return t < n ? -1 : t > n ? 1 : 0;
    },
    n = function (t) {
      return t.reduce(function (t, n) {
        return t + n;
      }, 0);
    },
    r = (function () {
      function t(t) {
        this.colors = t;
      }
      var n = t.prototype;
      return (
        (n.palette = function () {
          return this.colors;
        }),
        (n.map = function (t) {
          return t;
        }),
        t
      );
    })(),
    o = (function () {
      function o(t, n, r) {
        return (t << 10) + (n << 5) + r;
      }
      function e(t) {
        var n = [],
          r = !1;
        function o() {
          (n.sort(t), (r = !0));
        }
        return {
          push: function (t) {
            (n.push(t), (r = !1));
          },
          peek: function (t) {
            return (r || o(), void 0 === t && (t = n.length - 1), n[t]);
          },
          pop: function () {
            return (r || o(), n.pop());
          },
          size: function () {
            return n.length;
          },
          map: function (t) {
            return n.map(t);
          },
          debug: function () {
            return (r || o(), n);
          },
        };
      }
      function i(t, n, r, o, e, i, u) {
        var a = this;
        ((a.r1 = t),
          (a.r2 = n),
          (a.g1 = r),
          (a.g2 = o),
          (a.b1 = e),
          (a.b2 = i),
          (a.histo = u));
      }
      function u() {
        this.vboxes = new e(function (n, r) {
          return t(
            n.vbox.count() * n.vbox.volume(),
            r.vbox.count() * r.vbox.volume(),
          );
        });
      }
      function a(t, n) {
        if (n.count()) {
          var r = n.r2 - n.r1 + 1,
            e = n.g2 - n.g1 + 1,
            i = Math.max.apply(null, [r, e, n.b2 - n.b1 + 1]);
          if (1 == n.count()) return [n.copy()];
          var u,
            a,
            c,
            f,
            s = 0,
            h = [],
            l = [];
          if (i == r)
            for (u = n.r1; u <= n.r2; u++) {
              for (f = 0, a = n.g1; a <= n.g2; a++)
                for (c = n.b1; c <= n.b2; c++) f += t[o(u, a, c)] || 0;
              h[u] = s += f;
            }
          else if (i == e)
            for (u = n.g1; u <= n.g2; u++) {
              for (f = 0, a = n.r1; a <= n.r2; a++)
                for (c = n.b1; c <= n.b2; c++) f += t[o(a, u, c)] || 0;
              h[u] = s += f;
            }
          else
            for (u = n.b1; u <= n.b2; u++) {
              for (f = 0, a = n.r1; a <= n.r2; a++)
                for (c = n.g1; c <= n.g2; c++) f += t[o(a, c, u)] || 0;
              h[u] = s += f;
            }
          return (
            h.forEach(function (t, n) {
              l[n] = s - t;
            }),
            (function (t) {
              var r,
                o,
                e,
                i,
                a,
                c = t + "1",
                f = t + "2",
                v = 0;
              for (u = n[c]; u <= n[f]; u++)
                if (h[u] > s / 2) {
                  for (
                    e = n.copy(),
                      i = n.copy(),
                      a =
                        (r = u - n[c]) <= (o = n[f] - u)
                          ? Math.min(n[f] - 1, ~~(u + o / 2))
                          : Math.max(n[c], ~~(u - 1 - r / 2));
                    !h[a];
                  )
                    a++;
                  for (v = l[a]; !v && h[a - 1]; ) v = l[--a];
                  return ((e[f] = a), (i[c] = e[f] + 1), [e, i]);
                }
            })(i == r ? "r" : i == e ? "g" : "b")
          );
        }
      }
      return (
        (i.prototype = {
          volume: function (t) {
            var n = this;
            return (
              (n._volume && !t) ||
                (n._volume =
                  (n.r2 - n.r1 + 1) * (n.g2 - n.g1 + 1) * (n.b2 - n.b1 + 1)),
              n._volume
            );
          },
          count: function (t) {
            var n = this,
              r = n.histo;
            if (!n._count_set || t) {
              var e,
                i,
                u,
                a = 0;
              for (e = n.r1; e <= n.r2; e++)
                for (i = n.g1; i <= n.g2; i++)
                  for (u = n.b1; u <= n.b2; u++) a += r[o(e, i, u)] || 0;
              ((n._count = a), (n._count_set = !0));
            }
            return n._count;
          },
          copy: function () {
            var t = this;
            return new i(t.r1, t.r2, t.g1, t.g2, t.b1, t.b2, t.histo);
          },
          avg: function (t) {
            var n = this,
              r = n.histo;
            if (!n._avg || t) {
              var e,
                i,
                u,
                a,
                c = 0,
                f = 0,
                s = 0,
                h = 0;
              if (n.r1 === n.r2 && n.g1 === n.g2 && n.b1 === n.b2)
                n._avg = [n.r1 << 3, n.g1 << 3, n.b1 << 3];
              else {
                for (i = n.r1; i <= n.r2; i++)
                  for (u = n.g1; u <= n.g2; u++)
                    for (a = n.b1; a <= n.b2; a++)
                      ((c += e = r[o(i, u, a)] || 0),
                        (f += e * (i + 0.5) * 8),
                        (s += e * (u + 0.5) * 8),
                        (h += e * (a + 0.5) * 8));
                n._avg = c
                  ? [~~(f / c), ~~(s / c), ~~(h / c)]
                  : [
                      ~~((8 * (n.r1 + n.r2 + 1)) / 2),
                      ~~((8 * (n.g1 + n.g2 + 1)) / 2),
                      ~~((8 * (n.b1 + n.b2 + 1)) / 2),
                    ];
              }
            }
            return n._avg;
          },
          contains: function (t) {
            var n = this,
              r = t[0] >> 3;
            return (
              (gval = t[1] >> 3),
              (bval = t[2] >> 3),
              r >= n.r1 &&
                r <= n.r2 &&
                gval >= n.g1 &&
                gval <= n.g2 &&
                bval >= n.b1 &&
                bval <= n.b2
            );
          },
        }),
        (u.prototype = {
          push: function (t) {
            this.vboxes.push({ vbox: t, color: t.avg() });
          },
          palette: function () {
            return this.vboxes.map(function (t) {
              return t.color;
            });
          },
          size: function () {
            return this.vboxes.size();
          },
          map: function (t) {
            for (var n = this.vboxes, r = 0; r < n.size(); r++)
              if (n.peek(r).vbox.contains(t)) return n.peek(r).color;
            return this.nearest(t);
          },
          nearest: function (t) {
            for (var n, r, o, e = this.vboxes, i = 0; i < e.size(); i++)
              ((r = Math.sqrt(
                Math.pow(t[0] - e.peek(i).color[0], 2) +
                  Math.pow(t[1] - e.peek(i).color[1], 2) +
                  Math.pow(t[2] - e.peek(i).color[2], 2),
              )) < n ||
                void 0 === n) &&
                ((n = r), (o = e.peek(i).color));
            return o;
          },
          forcebw: function () {
            var r = this.vboxes;
            r.sort(function (r, o) {
              return t(n(r.color), n(o.color));
            });
            var o = r[0].color;
            o[0] < 5 && o[1] < 5 && o[2] < 5 && (r[0].color = [0, 0, 0]);
            var e = r.length - 1,
              i = r[e].color;
            i[0] > 251 &&
              i[1] > 251 &&
              i[2] > 251 &&
              (r[e].color = [255, 255, 255]);
          },
        }),
        {
          quantize: function (n, c) {
            if (!Number.isInteger(c) || c < 1 || c > 256)
              throw new Error(
                "Invalid maximum color count. It must be an integer between 1 and 256.",
              );
            if (!n.length || c < 2 || c > 256) return !1;
            if (!n.length || c < 2 || c > 256) return !1;
            for (var f = [], s = new Set(), h = 0; h < n.length; h++) {
              var l = n[h],
                v = l.join(",");
              s.has(v) || (s.add(v), f.push(l));
            }
            if (f.length <= c) return new r(f);
            var g = (function (t) {
              var n,
                r = new Array(32768);
              return (
                t.forEach(function (t) {
                  ((n = o(t[0] >> 3, t[1] >> 3, t[2] >> 3)),
                    (r[n] = (r[n] || 0) + 1));
                }),
                r
              );
            })(n);
            g.forEach(function () {});
            var p = (function (t, n) {
                var r,
                  o,
                  e,
                  u = 1e6,
                  a = 0,
                  c = 1e6,
                  f = 0,
                  s = 1e6,
                  h = 0;
                return (
                  t.forEach(function (t) {
                    ((r = t[0] >> 3) < u ? (u = r) : r > a && (a = r),
                      (o = t[1] >> 3) < c ? (c = o) : o > f && (f = o),
                      (e = t[2] >> 3) < s ? (s = e) : e > h && (h = e));
                  }),
                  new i(u, a, c, f, s, h, n)
                );
              })(n, g),
              b = new e(function (n, r) {
                return t(n.count(), r.count());
              });
            function d(t, n) {
              for (var r, o = t.size(), e = 0; e < 1e3; ) {
                if (o >= n) return;
                if (e++ > 1e3) return;
                if ((r = t.pop()).count()) {
                  var i = a(g, r),
                    u = i[0],
                    c = i[1];
                  if (!u) return;
                  (t.push(u), c && (t.push(c), o++));
                } else (t.push(r), e++);
              }
            }
            (b.push(p), d(b, 0.75 * c));
            for (
              var m = new e(function (n, r) {
                return t(n.count() * n.volume(), r.count() * r.volume());
              });
              b.size();
            )
              m.push(b.pop());
            d(m, c);
            for (var w = new u(); m.size(); ) w.push(m.pop());
            return w;
          },
        }
      );
    })().quantize,
    e = function (t) {
      ((this.canvas = document.createElement("canvas")),
        (this.context = this.canvas.getContext("2d")),
        (this.width = this.canvas.width = t.naturalWidth),
        (this.height = this.canvas.height = t.naturalHeight),
        this.context.drawImage(t, 0, 0, this.width, this.height));
    };
  e.prototype.getImageData = function () {
    return this.context.getImageData(0, 0, this.width, this.height);
  };
  var u = function () {};
  return (
    (u.prototype.getColor = function (t, n) {
      return (void 0 === n && (n = 10), this.getPalette(t, 5, n)[0]);
    }),
    (u.prototype.getPalette = function (t, n, r) {
      var i = (function (t) {
          var n = t.colorCount,
            r = t.quality;
          if (void 0 !== n && Number.isInteger(n)) {
            if (1 === n)
              throw new Error(
                "colorCount should be between 2 and 20. To get one color, call getColor() instead of getPalette()",
              );
            ((n = Math.max(n, 2)), (n = Math.min(n, 20)));
          } else n = 10;
          return (
            (void 0 === r || !Number.isInteger(r) || r < 1) && (r = 10),
            { colorCount: n, quality: r }
          );
        })({ colorCount: n, quality: r }),
        u = new e(t),
        a = (function (t, n, r) {
          for (var o, e, i, u, a, c = t, f = [], s = 0; s < n; s += r)
            ((e = c[0 + (o = 4 * s)]),
              (i = c[o + 1]),
              (u = c[o + 2]),
              (void 0 === (a = c[o + 3]) || a >= 125) &&
                ((e > 250 && i > 250 && u > 250) || f.push([e, i, u])));
          return f;
        })(u.getImageData().data, u.width * u.height, i.quality),
        c = o(a, i.colorCount);
      return c ? c.palette() : null;
    }),
    (u.prototype.getColorFromUrl = function (t, n, r) {
      var o = this,
        e = document.createElement("img");
      (e.addEventListener("load", function () {
        var i = o.getPalette(e, 5, r);
        n(i[0], t);
      }),
        (e.src = t));
    }),
    (u.prototype.getImageData = function (t, n) {
      var r = new XMLHttpRequest();
      (r.open("GET", t, !0),
        (r.responseType = "arraybuffer"),
        (r.onload = function () {
          if (200 == this.status) {
            var t = new Uint8Array(this.response);
            i = t.length;
            for (var r = new Array(i), o = 0; o < t.length; o++)
              r[o] = String.fromCharCode(t[o]);
            var e = r.join(""),
              u = window.btoa(e);
            n("data:image/png;base64," + u);
          }
        }),
        r.send());
    }),
    (u.prototype.getColorAsync = function (t, n, r) {
      var o = this;
      this.getImageData(t, function (t) {
        var e = document.createElement("img");
        (e.addEventListener("load", function () {
          var t = o.getPalette(e, 5, r);
          n(t[0], this);
        }),
          (e.src = t));
      });
    }),
    u
  );
});
// ================== Main Variables ==================
let daftarLagu = [];
let currentSongIndex = -1;
let isLooping = false;

// Playing history and queue
let playedIndices = [];
let queue = [];

// ================== Multiple Playlists (dynamic) ==================
let playlists = {};
const PLAYLISTS_KEY = "goamPlaylists";
let currentPlaylistName = null;
let playMode = "all";
let currentPlaylistIndex = -1;

// ================== Lyrics Data ==================
let timedLyricsData = [];
let currentLyricIndex = -1;

// ================== Fade Flags ==================
let isFadingPause = false;
let pauseFadeIntervalId = null;
let isFadingPlay = false;
let playFadeIntervalId = null;
let targetVolumePlay = 1;

// ================== UI Elements ==================
const resultDiv      = document.getElementById("result");
const resultDiv2     = document.getElementById("result2");
const audio          = document.getElementById("audioPlayer");
const searchInput    = document.getElementById("searchInput");
const audioControls  = document.getElementById("audioControls");
const btnBackward    = document.getElementById("btnBackward");
const btnForward     = document.getElementById("btnForward");
const btnPrev        = document.getElementById("btnPrev");
const btnNext        = document.getElementById("btnNext");
const btnLoop        = document.getElementById("btnLoop");
const btnQueue       = document.getElementById("btnQueue");
const speedButtons   = document.querySelectorAll(".speed-btn");
const songIcon       = document.getElementById("songIcon");
const description    = document.getElementById("description");
const lyricsDiv      = document.getElementById("lyrics");
const btnAddPlaylist = document.getElementById("btnAddPlaylist");

// Elemen bottom bar 3 kolom
const bottomSongImg     = document.getElementById("bottomSongImg");
const bottomSongTitle   = document.getElementById("bottomSongTitle");
const bottomSongArtist  = document.getElementById("bottomSongArtist");
const bottomAddPlaylist = document.getElementById("bottomAddToPlaylist");

// Toggle speed panel
const toggleSpeedPanelBtn = document.getElementById("toggleSpeedPanel");
const speedPanel          = document.getElementById("audioControls");
const toggleSpeedIcon     = document.getElementById("toggleSpeedIcon");

// ================== Other Globals ==================
const colorThief = new ColorThief();
let lastDominantColor = [18, 18, 18];

btnLoop && btnLoop.classList.remove("active");

// ================== Title ==================
document.title = "Goam — Web Player ";

function updateTitle(lagu) {
  if (lagu && lagu.judul && lagu.artists) {
    document.title = `${lagu.judul} • ${lagu.artists.join(", ")}`;
  } else {
    document.title = "Goam";
  }
}

// ================== LocalStorage Playlists ==================
function savePlaylists() {
  try {
    localStorage.setItem(PLAYLISTS_KEY, JSON.stringify(playlists));
  } catch (e) {
    console.error("Gagal menyimpan playlists:", e);
  }
}

function loadPlaylists() {
  try {
    const data = localStorage.getItem(PLAYLISTS_KEY);
    if (!data) {
      playlists = {};
      return;
    }
    const parsed = JSON.parse(data);
    if (parsed && typeof parsed === "object") {
      playlists = parsed;
    } else {
      playlists = {};
    }
  } catch (e) {
    console.error("Gagal memuat playlists:", e);
    playlists = {};
  }
}

function ensurePlaylist(name) {
  if (!playlists[name]) {
    playlists[name] = [];
  }
}

// ================== Playlist Operations ==================
function addSongToCurrentPlaylist(songId) {
  if (!currentPlaylistName) {
    alert("Buat dan pilih playlist dulu.");
    return;
  }
  const list = playlists[currentPlaylistName] || [];
  if (!list.includes(songId)) {
    list.push(songId);
    playlists[currentPlaylistName] = list;
    savePlaylists();
    updatePlaylistContentUI(currentPlaylistName);
  }
}

function addSongIndexToCurrentPlaylist(index) {
  const song = daftarLagu[index];
  if (!song) return;
  addSongToCurrentPlaylist(song.id);
}

function deletePlaylist(name) {
  if (!playlists[name]) return;
  const ok = confirm(`Hapus playlist "${name}"?`);
  if (!ok) return;

  delete playlists[name];

  if (currentPlaylistName === name) {
    const names = Object.keys(playlists);
    currentPlaylistName = names[0] || null;
    if (!currentPlaylistName) {
      playMode = "all";
      currentPlaylistIndex = -1;
    }
  }

  savePlaylists();
  updatePlaylistsListUI();
  updatePlaylistContentUI(currentPlaylistName);
}

// ================== Queue Functions ==================
function addToQueue(index) {
  if (!queue.includes(index)) {
    queue.push(index);
    const audioAddQueueSound = new Audio('audio/tambah.mp3');
    audioAddQueueSound.currentTime = 0;
    audioAddQueueSound.play();
    updateQueueDisplay();
  }
}

function updateQueueDisplay() {
  const oldQueueContainer = document.querySelector('.queue-container');
  if (oldQueueContainer) oldQueueContainer.remove();

  const container = document.createElement('div');
  const header = document.createElement('h4');
  container.appendChild(header);

  if (queue.length === 0) {
    const emptyMsg = document.createElement('div');
    container.appendChild(emptyMsg);
  } else {
    container.className = 'queue-container';
    queue.forEach(i => {
      const song = daftarLagu[i];
      if (!song) return;
      const item = document.createElement('div');
      item.className = 'queue-item';

      const artistLinks = makeArtistLinks(song);
      const iconFile = song.icons || "default-icon.png";

      item.innerHTML = `
      <div style="display: flex;">
        <img src="icons/${iconFile}" width="50px" style="border-radius:6px;margin-right: 20px;">
        <div style="display:flex;flex-direction:column;gap:2px;">
          <span style="font-size:0.8rem;color:#888;">${song.id}</span>
          <span style="font-weight:500;color:#fff;">${song.judul}</span>
          <span style="font-size:0.8rem;color:#b3b3b3;">
              ${artistLinks}
          </span>
        </div>
      </div>
      `;

      container.appendChild(item);
    });
  }

  const containerInfo = document.querySelector('.song-info-container');
  containerInfo.appendChild(container);
}

// ================== Playlists UI (nama & isi) ==================
function updatePlaylistsListUI() {
  let container = document.querySelector('.playlists-list-container');
  if (container) container.remove();

  container = document.createElement('div');
  container.className = 'playlists-list-container';

  const title = document.createElement('h4');
  title.textContent = "Playlists";
  container.appendChild(title);

  const btnAll = document.createElement('button');
  btnAll.textContent = "Semua lagu";
  btnAll.className = "playlist-all-btn";
  if (playMode === "all") {
    btnAll.classList.add("active");
  }
  btnAll.addEventListener('click', () => {
    playMode = "all";
    currentPlaylistName = null;
    currentPlaylistIndex = -1;
    updatePlaylistsListUI();
    updatePlaylistContentUI(null);
  });
  container.appendChild(btnAll);

  const names = Object.keys(playlists);
  if (names.length === 0) {
    const empty = document.createElement('div');
    empty.textContent = "Belum ada playlist.";
    container.appendChild(empty);
  } else {
    names.forEach(name => {
      const row = document.createElement('div');
      row.className = "playlist-name-row";

      const btn = document.createElement('button');
      btn.textContent = name;
      btn.className = "playlist-name-btn";
      if (name === currentPlaylistName && playMode === "playlist") {
        btn.classList.add("active");
      }
      btn.addEventListener('click', () => {
        currentPlaylistName = name;
        playMode = "playlist";
        currentPlaylistIndex = -1;
        updatePlaylistsListUI();
        updatePlaylistContentUI(name);
      });

      const del = document.createElement('button');
      del.innerHTML = "<i class='fi fi-rr-trash'></i>";
      del.title = "Hapus playlist";
      del.className = "playlist-delete-btn";
      del.addEventListener('click', (e) => {
        e.stopPropagation();
        deletePlaylist(name);
      });

      row.appendChild(btn);
      row.appendChild(del);
      container.appendChild(row);
    });
  }

  const infoContainer = document.querySelector('.song-info-container');
  infoContainer.appendChild(container);
}

function updatePlaylistContentUI(name) {
  let container = document.querySelector('.playlist-content-container');
  if (container) container.remove();

  if (!name) return;

  container = document.createElement('div');
  container.className = 'playlist-content-container';

  const header = document.createElement('h4');
  header.textContent = `${name}`;
  container.appendChild(header);

  if (!playlists[name] || playlists[name].length === 0) {
    const emptyMsg = document.createElement('div');
    emptyMsg.textContent = "Playlist kosong.";
    container.appendChild(emptyMsg);
  } else {
    playlists[name].forEach(id => {
      const song = daftarLagu.find(l => l.id === id);
      if (!song) return;

      const item = document.createElement('div');
      item.className = 'playlist-item';

      const artistLinks = makeArtistLinks(song);
      const iconFile = song.icons || "default-icon.png";

      item.innerHTML = `
        <div style="display: flex;">
          <img src="icons/${iconFile}" width="50px" style="border-radius:6px;margin-right: 20px;">
          <div style="display:flex;flex-direction:column;gap:2px;">
            <span style="font-size:0.8rem;color:#888;">${song.id}</span>
            <span style="font-weight:500;color:#fff;">${song.judul}</span>
            <span style="font-size:0.8rem;color:#b3b3b3;">
                ${artistLinks}
            </span>
          </div>
        </div>
      `;

      item.addEventListener('click', () => {
        playMode = "playlist";
        currentPlaylistName = name;
        currentPlaylistIndex = playlists[name].indexOf(id);
        safePlaySongByIndex(daftarLagu.findIndex(l => l.id === id));
        updatePlaylistsListUI();
        updatePlaylistContentUI(name);
      });

      container.appendChild(item);
    });
  }

  const infoContainer = document.querySelector('.song-info-container');
  infoContainer.appendChild(container);
}

// ================== Lyrics (TXT & HTML) ==================
function parseAndRenderTimedLyricsTXT(rawLyrics) {
  const lines = rawLyrics.split(/\r?\n/);
  const timeTagRegex = /\[(\d{2}):(\d{2})(?:\.(\d{2,3}))?\]/;
  const timedLyrics = [];

  lyricsDiv.innerHTML = '';

  lines.forEach(line => {
    const timeMatch = line.match(timeTagRegex);
    if (timeMatch) {
      const min = parseInt(timeMatch[1], 10);
      const sec = parseInt(timeMatch[2], 10);
      const msec = timeMatch[3] ? parseInt(timeMatch[3], 10) : 0;
      const timeInSeconds = min * 60 + sec + msec / 1000;

      const text = line.replace(timeTagRegex, '').trim();

      const p = document.createElement('p');
      p.textContent = text;
      p.classList.add('inactive-lyric');

      p.dataset.timeInSeconds = timeInSeconds;
      p.addEventListener('click', () => {
        if (!isNaN(timeInSeconds) && audio && audio.duration) {
          audio.currentTime = timeInSeconds;
          audio.play();
        }
      });

      timedLyrics.push({ time: timeInSeconds, element: p });

      lyricsDiv.appendChild(p);
    }
  });

  timedLyrics.sort((a, b) => a.time - b.time);
  return timedLyrics;
}

function startSyncLyricsFromTXT(timedLyrics) {
  timedLyricsData = timedLyrics;
  currentLyricIndex = -1;
  audio.removeEventListener('timeupdate', onTimeUpdateTXT);
  audio.addEventListener('timeupdate', onTimeUpdateTXT);
}

let lastUserScrollTime = 0;
const USER_SCROLL_IGNORE_MS = 100;

lyricsDiv.addEventListener('scroll', () => {
  lastUserScrollTime = Date.now();
});

function scrollElementToCenter(container, element, smooth = true) {
  const containerRect = container.getBoundingClientRect();
  const elemRect = element.getBoundingClientRect();

  const offset = (elemRect.top - containerRect.top) + container.scrollTop;
  const targetScroll = offset - (container.clientHeight / 2) + (element.clientHeight / 2);

  container.scrollTo({
    top: Math.max(0, targetScroll),
    behavior: smooth ? 'smooth' : 'auto'
  });
}

function onTimeUpdateTXT() {
  const currentTime = audio.currentTime;
  const container = lyricsDiv;

  for (let i = timedLyricsData.length - 1; i >= 0; i--) {
    if (currentTime >= timedLyricsData[i].time) {
      if (currentLyricIndex !== i) {
        if (currentLyricIndex >= 0) {
          timedLyricsData[currentLyricIndex].element.classList.remove('current-lyric');
          timedLyricsData[currentLyricIndex].element.classList.add('inactive-lyric');
        }

        currentLyricIndex = i;
        const el = timedLyricsData[i].element;
        el.classList.remove('inactive-lyric');
        el.classList.add('current-lyric');

        const now = Date.now();
        const recentlyUserScrolled = (now - lastUserScrollTime) < USER_SCROLL_IGNORE_MS;
        const isAtTop = container.scrollTop === 0;

        if (!recentlyUserScrolled) {
          if (isAtTop) {
            scrollElementToCenter(container, el, true);
          } else if (i >= 2) {
            scrollElementToCenter(container, el, true);
          }
        }
      }
      break;
    }
  }
}

// ================== HTML Lyrics Helper ==================
function setLyricsContent(content, isHTML = false) {
  if (isHTML) {
    lyricsDiv.innerHTML = content;
  } else {
    lyricsDiv.textContent = content;
  }

  const plainText = lyricsDiv.textContent.trim();
  if (plainText && plainText !== "Lirik tidak tersedia.") {
    lyricsDiv.classList.add("has-content");
  } else {
    lyricsDiv.classList.remove("has-content");
  }
}

function loadLyrics(id) {
  lyricsDiv.textContent = "Memuat lirik...";
  lyricsDiv.classList.add("has-content");

  fetch(`lirik/${id}.txt`)
    .then(res => {
      if (!res.ok) throw new Error("TXT not found");
      return res.text();
    })
    .then(text => {
      const timedLyrics = parseAndRenderTimedLyricsTXT(text);
      if (timedLyrics.length > 0) {
        startSyncLyricsFromTXT(timedLyrics);
      } else {
        lyricsDiv.textContent = text;
        lyricsDiv.classList.add("has-content");
        audio.removeEventListener('timeupdate', onTimeUpdateTXT);
      }
    })
    .catch(() => {
      setLyricsContent("Lirik tidak tersedia.");
      audio.removeEventListener('timeupdate', onTimeUpdateTXT);
    });
}

// ================== Reset UI ==================
function resetUI(message) {
  resultDiv.textContent = message;
  audio.style.display = "";
  audioControls.style.display = "block";
  songIcon.src = "";
  songIcon.style.display = "none";
  description.textContent = "";
  lyricsDiv.textContent = "";
}

// ================== Dynamic Background from Cover ==================
function applyBackgroundFromCover(imgEl) {
  if (!imgEl || !imgEl.src) return;
  if (!colorThief) return;

  const applyColor = () => {
    try {
      const rgb = colorThief.getColor(imgEl);
      lastDominantColor = rgb;
      const [r, g, b] = rgb;

      const darkR = Math.floor(r * 0.25);
      const darkG = Math.floor(g * 0.25);
      const darkB = Math.floor(b * 0.25);
      const bodyBg = `rgb(${darkR}, ${darkG}, ${darkB})`;

      const cardR = Math.floor(r * 0.35);
      const cardG = Math.floor(g * 0.35);
      const cardB = Math.floor(b * 0.35);
      const cardBg = `rgb(${cardR}, ${cardG}, ${cardB})`;

      document.body.style.backgroundColor = bodyBg;

      document.querySelectorAll('.lyrics-box, .info-box, #deskripsi')
        .forEach(el => {
          el.style.backgroundColor = cardBg;
          el.style.boxShadow = `0 6px 18px rgba(${r}, ${g}, ${b}, 0.35)`;
          el.style.borderColor = `rgb(${Math.floor(r * 0.25)}, ${Math.floor(g * 0.25)}, ${Math.floor(b * 0.25)})`;
        });
    } catch (e) {
      console.warn('Gagal ambil warna cover:', e);
    }
  };

  if (imgEl.complete) {
    applyColor();
  } else {
    imgEl.addEventListener('load', applyColor, { once: true });
  }
}

// ================== Fade Helpers (spam-safe) ==================
function stopAllFades(audioEl) {
  if (pauseFadeIntervalId) {
    clearInterval(pauseFadeIntervalId);
    pauseFadeIntervalId = null;
  }
  if (playFadeIntervalId) {
    clearInterval(playFadeIntervalId);
    playFadeIntervalId = null;
  }
  isFadingPause = false;
  isFadingPlay = false;
  if (audioEl && audioEl.volume === 0 && !audioEl.paused) {
    audioEl.volume = targetVolumePlay || 1;
  }
}

function fadeOutForPause(audioEl, duration = 250, onDone) {
  if (!audioEl) return;

  stopAllFades(audioEl);

  if (audioEl.paused) {
    if (onDone) onDone();
    return;
  }

  isFadingPause = true;
  const steps = 15;
  const interval = duration / steps;
  let currentStep = 0;
  const startVolume = audioEl.volume || targetVolumePlay || 1;

  pauseFadeIntervalId = setInterval(() => {
    currentStep++;
    const newVolume = startVolume * (1 - currentStep / steps);
    audioEl.volume = Math.max(0, newVolume);

    if (currentStep >= steps) {
      clearInterval(pauseFadeIntervalId);
      pauseFadeIntervalId = null;
      isFadingPause = false;

      audioEl.pause();
      audioEl.volume = startVolume;
      if (onDone) onDone();
    }
  }, interval);
}

function fadeInForPlay(audioEl, duration = 250, onDone) {
  if (!audioEl) return;

  stopAllFades(audioEl);

  isFadingPlay = true;
  const steps = 15;
  const interval = duration / steps;
  let currentStep = 0;
  const finalVolume = targetVolumePlay || 1;

  const prevPaused = audioEl.paused;
  audioEl.volume = 0;

  if (prevPaused) {
    audioEl.play();
  }

  playFadeIntervalId = setInterval(() => {
    currentStep++;
    const newVolume = finalVolume * (currentStep / steps);
    audioEl.volume = Math.min(finalVolume, newVolume);

    if (currentStep >= steps) {
      clearInterval(playFadeIntervalId);
      playFadeIntervalId = null;
      isFadingPlay = false;

      audioEl.volume = finalVolume;
      if (onDone) onDone();
    }
  }, interval);
}

// ================== VALIDASI LAGU & RANDOM UNIK ==================
function isValidSongData(lagu) {
  if (!lagu) return false;

  const file = (lagu.file || "").trim();
  if (!file || file === ".mp3") return false;

  const lower = file.toLowerCase();
  if (!lower.endsWith(".mp3") && !lower.endsWith(".wav") && !lower.endsWith(".ogg")) {
    return false;
  }

  return true;
}

function getUniqueRandomIndex() {
  if (!daftarLagu.length) return -1;

  if (playedIndices.length >= daftarLagu.length) {
    playedIndices = [];
  }

  let randomIndex;
  if (daftarLagu.length === 1) {
    return 0;
  }

  let guard = 0;
  do {
    randomIndex = Math.floor(Math.random() * daftarLagu.length);
    guard++;
    if (guard > 1000) break;
  } while (
    randomIndex === currentSongIndex ||
    playedIndices.includes(randomIndex)
  );

  playedIndices.push(randomIndex);
  return randomIndex;
}

function safePlaySongByIndex(index) {
  if (index < 0 || index >= daftarLagu.length) return;

  const lagu = daftarLagu[index];

  if (!isValidSongData(lagu)) {
    console.warn("Skip lagu invalid (file kosong / .mp3 saja):", lagu);
    const nextRandom = getUniqueRandomIndex();
    if (nextRandom !== -1 && nextRandom !== index) {
      safePlaySongByIndex(nextRandom);
    }
    return;
  }

  audio.src = `audio/${lagu.file}`;

  const onMeta = () => {
    audio.removeEventListener("loadedmetadata", onMeta);

    if (!audio.duration || isNaN(audio.duration) || audio.duration === 0) {
      console.warn("Skip lagu duration 0 / NaN:", lagu);
      const nextRandom = getUniqueRandomIndex();
      if (nextRandom !== -1 && nextRandom !== index) {
        safePlaySongByIndex(nextRandom);
      }
      return;
    }

    playSong(lagu, true);
  };

  audio.addEventListener("loadedmetadata", onMeta, { once: true });
}

// ================== SEARCH INPUT ==================
searchInput.addEventListener("input", () => {
  const keyword = searchInput.value.trim().toLowerCase();

  if (!keyword) {
    resultDiv.textContent = "";
    return;
  }

  if (!daftarLagu.length) {
    resultDiv.textContent = "Daftar lagu belum termuat.";
    return;
  }

  const laguById = daftarLagu.find(l => l.id.toLowerCase() === keyword);
  if (laguById) {
    playMode = "all";
    currentPlaylistName = null;
    currentPlaylistIndex = -1;
    updatePlaylistsListUI();
    updatePlaylistContentUI(null);
    const idx = daftarLagu.findIndex(l => l.id === laguById.id);
    safePlaySongByIndex(idx);
    return;
  }

  const hasilCari = daftarLagu.filter(lagu => {
    const judul   = lagu.judul.toLowerCase();
    const artists = lagu.artists.map(a => a.toLowerCase());
    const ciri    = lagu.ciri ? lagu.ciri.map(c => c.toLowerCase()) : [];

    return (
      judul.includes(keyword) ||
      artists.some(a => a.includes(keyword)) ||
      ciri.some(c => c.includes(keyword))
    );
  });

  resultDiv.innerHTML = hasilCari
    .map(lagu => {
      const index = daftarLagu.findIndex(l => l.id === lagu.id);
      const iconFile = lagu.icons || "default-icon.png";
      return `
      <style>#result {background-color: #202020;}</style>
      <div class="song-item" data-id="${lagu.id}" title="Artists: ${lagu.artists.join(", ")} ${lagu.id}">
        <span>${lagu.judul}
          <div class="search-judul">${lagu.artists.join(", ")}</div>
          <small class="search-release">${lagu.release}</small>
        </span>
        <div style="display: flex;">
          <img src="icons/${iconFile}" style="width: 64px;border-radius: 2px;" title="${lagu.judul}">
          <button class="add-to-queue-btn" data-index="${index}" aria-label="Add to queue" title="Add to queue" style="margin-left: 10px; padding: 4px 8px; border-radius: 6px; border: none; background-color: #1db954; color: white; cursor: pointer; font-size: 1.5em;">
            +
          </button>
          <button class="add-to-playlist-btn" data-index="${index}" aria-label="Add to playlist" title="Add to playlist" style="margin-left: 6px; padding: 4px 8px; border-radius: 6px; border: none; background-color: #ff9f1c; color: white; cursor: pointer; font-size: 1.5em;">
            ★
          </button>
        </div>
      </div>`;
    })
    .join("");

  document.querySelectorAll(".song-item").forEach(el => {
    el.addEventListener("click", e => {
      if (
        e.target.classList.contains("add-to-queue-btn") ||
        e.target.classList.contains("add-to-playlist-btn")
      ) return;

      const id = el.getAttribute("data-id");
      const idx = daftarLagu.findIndex(l => l.id === id);
      if (idx !== -1) {
        playMode = "all";
        currentPlaylistName = null;
        currentPlaylistIndex = -1;
        updatePlaylistsListUI();
        updatePlaylistContentUI(null);
        safePlaySongByIndex(idx);
      }
    });
  });

  document.querySelectorAll(".add-to-queue-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const idx = parseInt(btn.dataset.index, 10);
      addToQueue(idx);
    });
  });

  document.querySelectorAll(".add-to-playlist-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const idx = parseInt(btn.dataset.index, 10);
      addSongIndexToCurrentPlaylist(idx);
    });
  });
});

// ================== Play Song ==================
function playSong(lagu, autoplay) {
  currentSongIndex = daftarLagu.findIndex(l => l.id === lagu.id);

  resultDiv2.innerHTML = `
    <a href="audio/${lagu.file}" download class="cta-text"><i class="fi fi-rr-download"></i>  Download</a>
  `;
  resultDiv.innerHTML = ``;

  const iconFile = lagu.icons || null;

  if (iconFile || lagu.deskripsi) {
    songIcon.style.display = "inline-block";
    description.textContent = lagu.deskripsi || "";

    const artistLinks = lagu.artists
      .map(artist => {
        const q = encodeURIComponent(`${lagu.judul} ${artist}`);
        return `<a href="https://www.google.com/search?q=${q}" target="_blank" rel="noopener noreferrer" class="artists">${artist}</a>`;
      })
      .join("<i style='font-family: gotham-light;'>,</i> ");

    resultDiv2.innerHTML += `
      <div title="id : ${lagu.id}">
        <table class="info-table" style="margin-top: 10px;">
          <tr>
            <td style="width: 100px; vertical-align: top;">
              ${iconFile ? `<img src="icons/${iconFile}" alt="Cover" style="width: 100px;border-radius: 10px;">` : ""}
              <center><small>\n${lagu.release}</small></center>
            </td>
            <td style="vertical-align: top; padding-left: 10px;">
              <h4>${lagu.special} ${lagu.judul}</h4>
              ${artistLinks}
            </td>
          </tr>
        </table>
      </div>
    `;

    if (iconFile) {
      songIcon.src = `icons/${iconFile}`;
      songIcon.alt = lagu.judul;
      applyBackgroundFromCover(songIcon);
    }
  } else {
    songIcon.style.display = "none";
    description.textContent = "";
  }

  // ========== UPDATE BOTTOM BAR DIV 1 ==========
  if (bottomSongImg) {
    const iconFileBottom = lagu.icons || lagu.icon || null;
    if (iconFileBottom) {
      bottomSongImg.src = `icons/${iconFileBottom}`;
      bottomSongImg.alt = lagu.judul;
    } else {
      bottomSongImg.src = "";
      bottomSongImg.alt = "";
    }
  }

  if (bottomSongTitle) {
    bottomSongTitle.textContent = lagu.judul || "";
  }

  if (bottomSongArtist) {
  bottomSongArtist.innerHTML =
    lagu.artists && lagu.artists.length
      ? makeArtistLinks(lagu)
      : "";
}


  if (bottomAddPlaylist) {
    bottomAddPlaylist.onclick = () => {
      addSongToCurrentPlaylist(lagu.id);
    };
  }
  // ========== END UPDATE BOTTOM BAR =========

  loadLyrics(lagu.id);

  audio.style.display = "block";
  audioControls.style.display = "block";
  audio.playbackRate = 1;

  speedButtons.forEach(btn => btn.classList.remove("active"));
  if (speedButtons[0]) speedButtons[0].classList.add("active");

  audio.currentTime = 0;

  updateTitle(lagu);

  updateQueueDisplay();
  updatePlaylistContentUI(currentPlaylistName);

  if (autoplay) {
    fadeInForPlay(audio, 250);
  }
}

// ================== Control Buttons ==================
btnBackward && btnBackward.addEventListener("click", () => {
  audio.currentTime = Math.max(0, audio.currentTime - 5);
});

btnForward && btnForward.addEventListener("click", () => {
  audio.currentTime = Math.min(audio.duration, audio.currentTime + 10);
});

btnPrev && btnPrev.addEventListener("click", () => {
  if (!daftarLagu.length) return;

  const randomIndex = getUniqueRandomIndex();
  if (randomIndex === -1) return;

  safePlaySongByIndex(randomIndex);
});

btnNext && btnNext.addEventListener("click", () => {
  if (queue.length > 0) {
    const nextIndex = queue.shift();
    safePlaySongByIndex(nextIndex);
    return;
  }

  if (playMode === "playlist" && currentPlaylistName && playlists[currentPlaylistName]) {
    const list = playlists[currentPlaylistName];
    if (list.length === 0) return;

    if (currentPlaylistIndex === -1) {
      const currentSong = daftarLagu[currentSongIndex];
      if (currentSong) currentPlaylistIndex = list.indexOf(currentSong.id);
    }

    currentPlaylistIndex++;
    if (currentPlaylistIndex >= list.length) currentPlaylistIndex = 0;

    const nextId = list[currentPlaylistIndex];
    const nextSongIndex = daftarLagu.findIndex(l => l.id === nextId);
    if (nextSongIndex !== -1) {
      safePlaySongByIndex(nextSongIndex);
    }
    return;
  }

  const randomIndex = getUniqueRandomIndex();
  if (randomIndex === -1) return;

  safePlaySongByIndex(randomIndex);
});

btnLoop && btnLoop.addEventListener("click", () => {
  isLooping = !isLooping;
  btnLoop.classList.toggle("active", isLooping);
});

speedButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    speedButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    audio.playbackRate = parseFloat(btn.dataset.speed);
  });
});

document.addEventListener("keydown", event => {
  if (event.key === "^") {
    if (audio.paused) {
      fadeInForPlay(audio, 250);
    } else {
      fadeOutForPause(audio, 250);
    }
  }
});

// ================== Saat lagu habis ==================
audio.addEventListener("ended", () => {
  if (isLooping) {
    audio.currentTime = 0;
    fadeInForPlay(audio, 200);
    return;
  }

  if (queue.length > 0) {
    const nextIndex = queue.shift();
    safePlaySongByIndex(nextIndex);
    return;
  }

  if (playMode === "playlist" && currentPlaylistName && playlists[currentPlaylistName]) {
    const list = playlists[currentPlaylistName];
    if (list.length === 0) return;

    if (currentPlaylistIndex === -1) {
      const currentSong = daftarLagu[currentSongIndex];
      if (currentSong) currentPlaylistIndex = list.indexOf(currentSong.id);
    }

    currentPlaylistIndex++;
    if (currentPlaylistIndex >= list.length) currentPlaylistIndex = 0;

    const nextId = list[currentPlaylistIndex];
    const nextSongIndex = daftarLagu.findIndex(l => l.id === nextId);
    if (nextSongIndex !== -1) {
      safePlaySongByIndex(nextSongIndex);
    }
    return;
  }

  const randomIndex = getUniqueRandomIndex();
  if (randomIndex === -1) return;
  safePlaySongByIndex(randomIndex);
});

// ================== Custom Audio Controls Modern ==================
document.addEventListener('DOMContentLoaded', function () {
  const audioEl = document.getElementById('audioPlayer');
  const playBtn = document.getElementById('playPauseBtn');
  const playIcon = document.getElementById('playIcon');
  const pauseIcon = document.getElementById('pauseIcon');
  const muteBtn = document.getElementById('muteBtn');
  const muteIcon = document.getElementById('muteIcon');
  const progress = document.getElementById('audioProgress');
  const time = document.getElementById('audioTime');
  const vol = document.getElementById('audioVolume');

  if (!audioEl || !playBtn || !progress || !time || !muteBtn || !vol) return;

  const savedValue = localStorage.getItem("audioVolumeValue");
  if (savedValue !== null) {
    vol.value = savedValue;
    audioEl.volume = savedValue;
    targetVolumePlay = parseFloat(savedValue);
  } else {
    vol.value = 1;
    audioEl.volume = 1;
    targetVolumePlay = 1;
  }

  function format(t) {
    let m = Math.floor(t / 60), s = Math.floor(t % 60);
    return `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
  }

  function update() {
    progress.value = audioEl.duration ? (audioEl.currentTime / audioEl.duration * 100) : 0;
    time.textContent = `${format(audioEl.currentTime)} / ${format(audioEl.duration || 0)}`;
  }

  playBtn.onclick = function () {
    if (audioEl.paused) {
      fadeInForPlay(audioEl, 250, () => {
        playIcon.style.display = 'none';
        pauseIcon.style.display = 'inline';
      });
    } else {
      fadeOutForPause(audioEl, 250, () => {
        playIcon.style.display = 'inline';
        pauseIcon.style.display = 'none';
      });
    }
  };

  audioEl.onplay = function () {
    playIcon.style.display = 'none';
    pauseIcon.style.display = 'inline';
  };
  audioEl.onpause = function () {
    playIcon.style.display = 'inline';
    pauseIcon.style.display = 'none';
  };

  progress.oninput = function () {
    if (audioEl.duration) audioEl.currentTime = progress.value * audioEl.duration / 100;
    update();
  };

  audioEl.ontimeupdate = update;
  audioEl.onloadedmetadata = update;

  muteBtn.onclick = function () {
    audioEl.muted = !audioEl.muted;
    muteIcon.innerHTML = audioEl.muted
      ? '<i class="fi fi-rr-volume-mute" style="display: grid; justify-content: center;"></i>'
      : '<i class="fi fi-rr-volume" style="display: grid; justify-content: center;"></i>';
  };

  vol.oninput = function () {
    audioEl.volume = vol.value;
    targetVolumePlay = parseFloat(vol.value);
    audioEl.muted = audioEl.volume === 0;
    muteIcon.innerHTML = audioEl.muted
      ? '<i class="fi fi-rr-volume-mute" style="display: grid; justify-content: center;"></i>'
      : '<i class="fi fi-rr-volume" style="display: grid; justify-content: center;"></i>';
    localStorage.setItem("audioVolumeValue", vol.value);
  };

  const savedMax = localStorage.getItem("audioVolumeMax");
  if (savedMax !== null) {
    vol.max = savedMax;
  }
});

// ================== Toggle Speed Panel (V) ==================
if (toggleSpeedPanelBtn && speedPanel && toggleSpeedIcon) {
  speedPanel.classList.remove("open");
  toggleSpeedPanelBtn.addEventListener("click", () => {
    const isOpen = speedPanel.classList.toggle("open");
    if (isOpen) {
      toggleSpeedIcon.classList.remove("fi-rr-angle-small-up");
      toggleSpeedIcon.classList.add("fi-rr-angle-small-down");
    } else {
      toggleSpeedIcon.classList.remove("fi-rr-angle-small-down");
      toggleSpeedIcon.classList.add("fi-rr-angle-small-up");
    }
  });
}

window.addEventListener("beforeunload", function () {
  localStorage.removeItem("audioVolumeValue");
});

// ================== Media Session API ==================
if ('mediaSession' in navigator) {
  function updateMediaMetadata(lagu) {
    if (!lagu) return;
    const iconFile = lagu.icons || null;
    navigator.mediaSession.metadata = new MediaMetadata({
      title: lagu.judul || 'Goam',
      artist: lagu.artists ? lagu.artists.join(', ') : '',
      album: lagu.special || '',
      artwork: iconFile ? [
        { src: `icons/${iconFile}`, sizes: '96x96', type: 'image/png' },
        { src: `icons/${iconFile}`, sizes: '192x192', type: 'image/png' },
        { src: `icons/${iconFile}`, sizes: '512x512', type: 'image/png' }
      ] : []
    });
  }

  const _origPlaySong = playSong;
  playSong = function (lagu, autoplay) {
    _origPlaySong(lagu, autoplay);
    updateMediaMetadata(lagu);
    navigator.mediaSession.playbackState = audio.paused ? 'paused' : 'playing';
  };

  navigator.mediaSession.setActionHandler('play', () => {
    if (audio.paused) {
      fadeInForPlay(audio, 250);
      navigator.mediaSession.playbackState = 'playing';
    }
  });

  navigator.mediaSession.setActionHandler('pause', () => {
    if (!audio.paused) {
      fadeOutForPause(audio, 250);
      navigator.mediaSession.playbackState = 'paused';
    }
  });

  navigator.mediaSession.setActionHandler('previoustrack', () => {
    if (!daftarLagu.length) return;
    const randomIndex = getUniqueRandomIndex();
    if (randomIndex === -1) return;
    safePlaySongByIndex(randomIndex);
  });

  navigator.mediaSession.setActionHandler('nexttrack', () => {
    if (queue.length > 0) {
      const nextIndex = queue.shift();
      safePlaySongByIndex(nextIndex);
      return;
    }

    if (playMode === "playlist" && currentPlaylistName && playlists[currentPlaylistName]) {
      const list = playlists[currentPlaylistName];
      if (list.length === 0) return;

      if (currentPlaylistIndex === -1) {
        const currentSong = daftarLagu[currentSongIndex];
        if (currentSong) currentPlaylistIndex = list.indexOf(currentSong.id);
      }

      currentPlaylistIndex++;
      if (currentPlaylistIndex >= list.length) currentPlaylistIndex = 0;

      const nextId = list[currentPlaylistIndex];
      const nextSongIndex = daftarLagu.findIndex(l => l.id === nextId);
      if (nextSongIndex !== -1) {
        safePlaySongByIndex(nextSongIndex);
      }
      return;
    }

    const randomIndex = getUniqueRandomIndex();
    if (randomIndex === -1) return;
    safePlaySongByIndex(randomIndex);
  });

  navigator.mediaSession.setActionHandler('seekbackward', (details) => {
    const skip = details.seekOffset || 5;
    audio.currentTime = Math.max(audio.currentTime - skip, 0);
  });

  navigator.mediaSession.setActionHandler('seekforward', (details) => {
    const skip = details.seekOffset || 10;
    if (!isNaN(audio.duration)) {
      audio.currentTime = Math.min(audio.currentTime + skip, audio.duration);
    }
  });
}

// ================== Tombol + Playlist ==================
if (btnAddPlaylist) {
  btnAddPlaylist.addEventListener("click", () => {
    const name = prompt("Nama playlist baru? (contoh: sedih, senang)");
    if (!name) return;

    const trimmed = name.trim();
    if (!trimmed) return;

    ensurePlaylist(trimmed);
    currentPlaylistName = trimmed;
    playMode = "playlist";
    currentPlaylistIndex = -1;
    savePlaylists();
    updatePlaylistsListUI();
    updatePlaylistContentUI(currentPlaylistName);
  });
}

// ================== Load daftar lagu (offline-friendly) ==================
const isFileProtocol = location.protocol === "file:";
const laguJsonPath = isFileProtocol ? "./lagu.json" : "lagu.json";

fetch(laguJsonPath)
  .then(res => {
    if (!res.ok) {
      throw new Error("Gagal mengambil lagu.json: " + res.status);
    }
    return res.json();
  })
  .then(data => {
    if (!Array.isArray(data)) {
      console.error("Format lagu.json tidak valid, harus array.");
      resultDiv.textContent = "Format lagu.json tidak valid.";
      return;
    }

    daftarLagu = data.map(lagu => ({
      ...lagu,
      icons: lagu.icons || lagu.icon || null
    }));

    loadPlaylists();

    currentPlaylistName  = null;
    playMode             = "all";
    currentPlaylistIndex = -1;

    updateQueueDisplay();
    updatePlaylistsListUI();
    updatePlaylistContentUI(currentPlaylistName || null);
  })
  .catch(err => {
    console.error(err);
    resultDiv.textContent =
      "Gagal memuat daftar lagu. Pastikan file 'lagu.json' ada di folder yang sama dengan index.html.";
  });

// ================== CLEAR SEARCH RESULTS ON CLICK OUTSIDE ==================
document.addEventListener('click', function (e) {
  if (!searchInput.contains(e.target) && !resultDiv.contains(e.target)) {
    if (resultDiv.children.length > 0) {
      resultDiv.innerHTML = '<style>#result {background-color: transparent;}</style>';
    }
  }
});

// ================== Artist Links Helper ==================
function makeArtistLinks(lagu) {
  return lagu.artists
    .map(artist => {
      const q = encodeURIComponent(`${lagu.judul} ${artist}`);
      return `<a href="https://www.google.com/search?q=${q}" target="_blank" rel="noopener noreferrer" class="artists">${artist}</a>`;
    })
    .join("<i style='font-family: gotham-light;'>,</i> ");
}
