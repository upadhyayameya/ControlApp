# Our Closet

A shared wardrobe app for two people: an inventory of every piece of clothing and every
accessory, an online trial room to see outfits on a mannequin (or on your own photo),
and saved looks for every occasion.

It is a static site: no build step, no server, no account. Everything (photos included)
is stored in the browser's IndexedDB on your own device.

## What it does

| Area | What you get |
| --- | --- |
| **Today** | Pick an occasion ("Date", "Party"…) and see your saved looks for it, ready ones first and least recently worn first. Also shows upcoming trips, what's at the laundry or dry cleaner, and pieces not worn in 6 months. |
| **Closet** | Every piece, for each of you plus a *Shared* section. Fields: category and type, colours, seasons, brand, size, price, date bought, how dressy, where it's kept, status, tags and notes. Search, filter and sort. **Add many** turns a batch of photos into draft pieces you name later. |
| **Status tracking** | Available, in the laundry, at the dry cleaner, lent out, needs repair, stored away, to donate. Looks warn you when a piece isn't in the closet. |
| **Background cut-out** | *Plain background* removes a bed-sheet or wall backdrop on the device, instantly and offline. *AI cut-out* handles busy backgrounds: it downloads an open-source model (about 40 MB, once) and still runs on the device. |
| **Trial room** | Dress one of you, or **both of you side by side** to check you coordinate. Tap pieces to put them on; drag to move; pinch, scroll or slide to resize; bring to front or back; mirror. Each side shows the outfit's colours. Add a full-length photo in Settings to use yourself as the mannequin. |
| **Looks** | Save outfits under occasions: Party, Date, Vacation, Themes, Festive, Weddings, Work, Active, Everyday, Others. Each occasion has ready-made events ("Sangeet", "Club night", "Beach") and planning tips. Add your own occasions in Settings. |
| **Wear log** | "We wore this" records the date, where and with whom, and can send the clothes to the laundry pile. Next time it shows when and where you last wore the look and each piece, so you don't repeat an outfit in front of the same people. |
| **Trips & events** | Pick the looks for a holiday or a wedding and get a packing checklist per person, with warnings for anything still at the laundry. |
| **Insights** | Pieces and value per person, by category and colour, cost per wear, best value, never worn, and the full wear log. |
| **Backup** | Download one JSON file holding everything including photos. Import merges, so you can also use it to copy your partner's closet onto your phone. |

There are **sample pieces** (drawn shapes) on the welcome screen to try things out. Delete
them when you add your own.

## Running it

```bash
cd wardrobe
python3 -m http.server 8000
# open http://localhost:8000
```

Opening `index.html` straight from disk may work in some browsers, but serving it is more reliable, and installing to the
home screen and offline use need it served over HTTPS (below).

## Putting it on your phones

Host the `wardrobe/` folder on any static HTTPS host, then open it on each phone and use
*Add to Home Screen* (Safari share menu, or Chrome's menu). It then opens full-screen like
an app and works offline.

- **Netlify Drop** (easiest): drag the `wardrobe` folder onto app.netlify.com/drop.
- **Cloudflare Pages**: create a project and upload the folder.

Each browser keeps its own copy of the data. Until there is sync (see below), one of you
keeps the main closet and sends the other a backup file now and then.

## Tips for good photos

- Lay the piece flat on a plain bed sheet, or hang it against a plain wall, in daylight.
- Fill the frame and keep the backdrop visible all round the edges: *Plain background*
  works inwards from the edges.
- For the trial-room mannequin: stand straight, facing the camera, in fitted clothes,
  against a plain wall, in a portrait photo taken from about waist height.

## Privacy

Nothing is uploaded anywhere. Body photos and jewellery details stay in the browser. The
only network request the app makes is the optional AI cut-out, which downloads the
model's code and weights from jsDelivr and IMG.LY's CDN; the photo itself is processed
on the device. That library (`@imgly/background-removal`) is AGPL-licensed, which is fine
for personal use.

## Files

```
index.html            page shell and navigation
app.js                everything else: storage, views, trial room, photo processing, backup
styles.css            styles
sw.js                 service worker (offline app shell; data is in IndexedDB, not here)
manifest.webmanifest  home-screen app details
icon.svg, icon-*.png  icons
```

## Ideas for later

- **Sync between your two phones**: a small Supabase or Firebase backend, so you both
  see the same closet live.
- **AI virtual try-on**: send a piece and your photo to a try-on model (IDM-VTON,
  Kolors, Fashn.ai) for a realistic picture of you wearing it.
- **Weather and calendar suggestions** for the Today screen.
- **"Before you buy"**: paste a product link to see what it goes with and whether you
  already own something similar.
- **Navratri planner**: nine looks in one go, one per day's colour.
