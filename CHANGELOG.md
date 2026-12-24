# Changelog

## 0.49.2 (bug fix) – 2026-12-24
- Scrolling in a side drawer or window no longer scrolls the page behind it.

## 0.49.1 (small tweak) – 2026-12-24
- File to fill in → Groups is made for your own groups: it has their names, only the columns their templates use, an example for each group, and says which columns to fill in for each one.
- The group window shows which columns its template needs.

## 0.49.0 (new feature) – 2026-12-24
- Groups in a list: managers, crews or any other group get their own template, and everyone else keeps the template of the list. Choose who is in a group from a list of names, or write it in a Group column.
- Files with groups: a Group column with a Groups sheet, one Excel sheet per group, several files at once, or a line such as "Group: Managers" and "Template: …" above each part. File to fill in has a Groups version.
- One label can get another template or group at any time, also under Projects → Edit.
- The list as it was imported is kept: see what changed since, restore it, or export it. Export gives the list as it is now, with its groups and templates.
- Excel files: all sheets can be imported, not only the first.

## 0.48.0 (new feature) – 2026-12-23
- People list can show each person's job title under the name.
- The people list shows {person 1}, {person 2} instead of sample names, so it is clear that your file fills them in.
- The field buttons are grouped: the room, everyone in the room, one person per label, and any other column. The separate People button is gone; templates that use {people} keep working.
- With several people on a label, {title} puts each job title on its own line.

## 0.47.0 (new feature) – 2026-12-23
- People list: choose Vertical (one below the other, with each name beside its QR code), Horizontal, or Automatic.

## 0.46.0 (new feature) – 2026-12-23
- New template, right in the template picker: opens an empty label in the editor, where you add {room}, {name} and other fields. Change this template works the same way, and your design on the main screen stays as it is.
- The list follows the template: every field gets its column, and empty columns it doesn't need go away.
- Project from a file (under Projects): one Excel or CSV file for a whole project, with floors, rooms, people, label addresses and a template for each room. In Excel the template is picked from a drop-down list.
- Send all: sends all saved designs of a project one after another, with progress, stop and retry. In Chrome each label needs one tap.
- Every label of a list can have its own template (Check, then tap a label).
- Imports are more forgiving: label addresses may be missing in some or all rows, an empty project, floor or room means the same as above, and one room can have several labels.
- QR codes are automatic by default: the link where there is one, otherwise a contact card.

## 0.45.0 (new feature) – 2026-12-23
- Labels from a list → List → File to fill in: an empty Excel or CSV file with the right columns for the chosen template, also for your own templates. It has two example rows and a sheet that explains each column. The example rows are left out when you import it.

## 0.44.0 (new feature) – 2026-12-23
- Labels from a list (menu, or Projects): one template and a list make many labels at once. Four ready-made templates for rooms and people, with or without QR codes, or your own.
- Fields in designs: add {room}, {name}, {people} or any name of your own in Text → Field, and {qr} in the QR tab. People list arranges any number of names, with a QR code each if you like.
- Lists: type, paste from Excel or Google Sheets, or import .xlsx and .csv. Several people of one room are joined, label addresses (MAC) are recognized, and QR codes can be links, text or contact cards made from the columns.
- Preview of every label with warnings, then save all designs to their rooms. Export to Excel, CSV, or the list with its template for another phone.
- About screen.

## 0.43.2 (bug fix) – 2026-12-23
- Tapping a preset now shows that it worked: the button reacts, the presets screen closes so you see the design, and a message names the preset. The preset on the canvas is marked in the list.
- Messages that were hidden behind an open screen (moving, deleting, importing, restoring…) now pop up at the bottom.

## 0.43.1 (bug fix) – 2026-12-23
- Emoji inside text are drawn properly. Before, they were filled with the text color, so ⛔ became a red dot.
- Web app: the bars at the top and bottom of the screen match the app instead of being blue.

## 0.43.0 (new feature) – 2026-12-23
- New pictures in Shapes: clean black outlines with red areas, sharp at any size and the same on every phone. They replace the phone's own emoji, which turned blotchy in three colors. Any emoji you type uses them too.
- Save shape: a button under the canvas in every tab. It saves whatever is selected, also several items together, to My shapes or another category. Emoji and built-in shapes stay sharp when you resize them later.
- Designs you already made keep their look.
- Fixed: shared shapes with yellow in them couldn't be imported.

## 0.42.0 (new feature) – 2026-12-22
- Restore a sent design: the last 3 designs sent to each label are kept, so you can go back even after a wrong design was sent. Pick one from small previews. The same design is never kept twice.
- The two older designs are stored compactly. Settings shows how much space they use, with a button to clear them.

## 0.41.0 (new feature) – 2026-12-22
- Restore last sent: when a label's design was changed, even if the changes were saved, one button brings back the design that was last sent. You see it first, and you can undo.
- The version number now says which app you are using: APK, Web or Play.

## 0.40.2 (small tweak) – 2026-12-22
- Wipe background: makes the background white again without touching layers, text or pictures. In Draw on background, in Clean (was "Erase drawing") and in the layer list.
- The layer list shows whether the background is plain white or has a drawing on it.

## 0.40.1 (small tweak) – 2026-12-22
- Drawing now goes on top of everything by default. Draw on background is the second choice.

## 0.40.0 (new feature) – 2026-12-22
- Draw → Line: choose Any angle, 90° (level or upright) or 45° (diagonals too).
- Draw → Pixel: draw freehand, or straight lines on the grid at any angle, 90° or 45°.
- Fixed: a line with a round tip came out square. Lines now have one size, and Pixel size is only for the Pixel tool.
- While you drag a line you see exactly what will be drawn.

## 0.39.3 (small tweak) – 2026-12-22
- Android app: a new version is easier to notice. The notice on the home screen is solid blue, the menu button gets a blue dot, and "New" in the menu is blue.

## 0.39.2 (small tweak) – 2026-12-22
- Android app: under Settings → How often, you see when the app last checked for updates and what it found.
- "Every time" now really checks each time the app starts.

## 0.39.1 (small tweak) – 2026-12-22
- Scan and Scan NFC are now the same size, side by side.

## 0.39.0 (new feature) – 2026-12-22
- Android app: battery-free NFC labels, Santek EZ Sign with four colors (2.13", 2.9" and 4.2"). Tap Scan NFC, hold the phone against it, and send. Not tested on a real label yet.
- Help and Supported labels explain which NFC labels work.

## 0.38.0 (new feature) – 2026-12-22
- Four-color Bluetooth labels of the WOLINK kind (Zhsunyco, 1.54" to 7.5"): find them, add them to rooms and send to them. Not tested on a real label yet.
- Yellow in the editor for text, shapes, drawing, QR codes, emoji and photos when the label has it. On three-color labels yellow is shown as red.
- Supported labels are now grouped by maker, with a filter for Bluetooth and NFC.

## 0.37.0 (new feature) – 2026-12-22
- Every label now keeps its own design. Switching room or label shows that label's design instead of the one you were editing.
- Save a design for a label without sending it. A line under the canvas shows if it was sent, saved but not sent, or not saved. Projects and the room list show it too.
- Switching labels with unsaved changes asks if you want to save them first.
- A label with nothing saved opens empty, with a button to use the previous design.
- Backups include the saved and the last sent design of every label. These are now kept in larger storage, so designs with photos no longer fail to be remembered without a warning.
- Automatic update checks: choose every time you open the app, every 6 hours, daily or weekly.

## 0.36.0 (new feature) – 2026-12-22
- Android app: Settings → Check for updates automatically (off at first). Once a day it looks for a new version and shows a notice on the home screen. You can update, be reminded in 3 days, or skip that version. Nothing downloads without your OK.
- The menu shows New next to Check for updates when a newer version is known.
- Supported labels: clearer text about four-color and NFC labels, which don't work with the app, and a way for owners to help.

## 0.35.1 (small tweak) – 2026-12-22
- Android app: before the first update, the app explains the install permission Android needs, opens the right settings screen and continues when you come back. If you already allowed it, nothing changes.

## 0.35.0 (new feature) – 2026-12-22
- The path above the label (project, floor, room) is now a quick switcher. Tap the room to go to another room on that floor, the floor to pick another floor and room, or the project to pick everything.
- The path has its own line above the label, and the name below it no longer repeats the room.
- Fixed: the top bar could slide under the phone's status bar when scrolling. It now stays in place.

## 0.34.0 (new feature) – 2026-12-22
- Android app: Menu → Check for updates. It says when you already have the latest version. If there is a new one, it shows what's new, downloads it and opens Android's install screen. Your data stays.
- The Android app is no longer marked experimental: new versions install over the old one.

## 0.33.1 (bug fix) – 2026-12-22
- HEIC photos and QR codes now work without internet. Their tools come with the app.
- Fixed: without internet, a QR code in a saved design could be left out without a warning, also when sending to a label.
- Tapping Download for a missing font while offline now says that you are offline.
- Help has a new section, What needs internet, under Problems.

## 0.33.0 (new feature) – 2026-12-22
- Import your own fonts (.ttf, .otf, .woff, .woff2) from the font list. They stay on the phone, work offline, and the app tells you if a font has no Hebrew letters.
- Designs always carry the names of their fonts. If a font is missing after an import, you can download it from Google Fonts, choose its file, or use another font.
- When sharing, you can choose to include your font files. Back up everything always includes them.
- Exports are now ZIP files with the design, photos and fonts inside. The share button in the web app still sends .txt, because Chrome doesn't share ZIP files. Older .json and .txt files can still be imported.

## 0.32.0 (new feature) – 2026-12-22
- All fonts now come with the app and work offline. Nothing is loaded from Google anymore.
- 41 fonts to choose from (was 14), 26 of them with Hebrew letters, including the handwritten Gveret Levin, Solitreo and Playpen.
- New font picker: type to search, see your own text in each font, star favorites, and find the fonts you used last at the top.

## 0.31.0 (new feature) – 2026-12-21
- Presets: a visible Share / export button. It offers sending as a message or to another app, saving as a file (web), or copying to another project.
- The Show list now lists projects only (no floors or rooms) and opens on the current project. A project view shows that project's presets, including its floors, plus the shared ones.
- Share, move, copy and delete from Select work the same as before.

## 0.30.0 (new feature) – 2026-12-20
- Saving a preset now opens a small window for the name and where it belongs: all projects, one project or one floor. It works the same in the web app and the Android app, and the editor has a Save as preset button too.
- Presets: Show picks which presets you see (everything, shared, a project or a floor).
- Select presets, then Move or copy them to another project or floor.
- Sharing a project includes its presets, and importing the project brings them back. Imported preset files go to the place shown under Show. Deleting a project or floor keeps its presets (they move up to shared or the project).

## 0.29.0 (new feature) – 2026-12-20
- Menu → Open-source licenses: lists the open-source parts the app uses, with their licenses and links, and the app's own MIT License.
- The project is now under the MIT License (LICENSE file), with a privacy policy page (privacy.html) for the app stores.
- Android builds with the signing key now also make an app bundle (LabelStudio.aab) for the Google Play Store.

## 0.28.0 (new feature) – 2026-12-19
- Project wizard: the list now updates as you change floors, rooms per floor, first floor or room names. Once you edit the list yourself, your changes are kept; "Start the list over from these settings" rebuilds it.
- Custom room names: choose Custom… and type a pattern, where # is the room number and @ the floor number (for example "Office @-#" gives Office 1-1, Office 1-2…), and the number to start at.
- The number boxes in the wizard now match the app's dark style.

## 0.27.0 (new feature) – 2026-12-19
- Project wizard: New now opens a page where you set the number of floors and rooms per floor, the first floor (ground, 1 or basement) and how rooms are named (Room 1…, 101 by floor, or A, B, C). Fill in the list, then rename, add or delete any floor or room before creating the project.
- Add several: adds more floors and rooms to the open project the same way. Adding or deleting one floor or room works as before.

## 0.26.0 (new feature) – 2026-12-19
- Shape tabs are back in one row that scrolls sideways; arrows and a fade at the edge show there are more tabs. Help tabs work the same way.
- Draw a new shape opens its own page with an empty canvas: set the width and height, draw with pen, line, box, circle, fill or eraser in black, red or white, undo and redo, then save it to a category. In Edit, select one of your shapes and tap Draw to redraw it.
- Your own shape categories: tap + in the tabs (or pick "+ New category…" when saving). In Edit you can rename or delete them; shared shape files keep their category.

## 0.25.3 (bug fix) – 2026-12-19
- Supported labels: the link on each label (now called Specs) opens the maker's official Good Display product page with specifications and downloads. The old shop links redirected and could open a blank page.

## 0.25.2 (small tweak) – 2026-12-19
- Help is now its own full page with topic tabs (Start, Editor, Shapes & QR, Projects, Labels, Android app, Settings, Problems) instead of a drawer.

## 0.25.1 (small tweak) – 2026-12-19
- Help updated for box and lasso selection, rotate and flip, and shape import and export.

## 0.25.0 (new feature) – 2026-12-19
- Move tab: choose how to select – Tap, Box or Lasso. Drag a box or draw around part of the background drawing and it becomes one piece; if there's only items inside, they're ticked in the layer list for deleting.
- Rotate a quarter turn and flip left-right or upside down, for shapes and pieces.
- Shapes: Import a picture (it's prepared like a photo, then saved as your own shape, with white see-through) or a shapes file someone shared. Export shares your own shapes, or the selected ones in Edit.
- All six shape tabs are shown at once in two rows, so none are hidden; the emoji box is always there.

## 0.24.0 (new feature) – 2026-12-19
- Help is split into 15 short sections that open one at a time (English and Hebrew), and is updated for everything new: pieces, select several, shape tabs and your own shapes, projects, the Android app and settings.
- New menu item Supported labels: every supported size with resolution, colors, model code and a link, marked Tested or Should work, and your current label highlighted. Four-color and NFC labels are listed as not supported yet.

## 0.23.0 (new feature) – 2026-12-19
- Shapes are sorted into tabs: Symbols, Holidays, Work, Sport, Emoji and My shapes, shown as picture tiles.
- 15 new holiday drawings, including non-Jewish holidays: Christmas tree, bell, gift, snowflake, crescent and star, lantern, diya lamp, Easter egg, pumpkin, balloons, fireworks, shamrock, birthday cake, pomegranate and shofar, plus many holiday emoji.
- Save your own shapes: select anything on the canvas (a drawing, a piece, text, a picture) and tap Move → Save as shape, choose a name and category. Draw a new shape starts a drawing layer for it.
- Edit shapes: rename, move to another category or delete several at once. Settings → Restore default shapes brings back built-in ones (your own stay).
- Editor: the selected item's controls are at the top of each tool panel, so Delete is right under the canvas. Move → Select several to delete many items at once, or Clear all.
- Android app icon: the Label Studio icon with a small Android head in the corner.

## 0.22.1 (small tweak) – 2026-12-19
- Android app: its own icon (the Label Studio icon with a Bluetooth badge) instead of the default one, so it's easy to tell apart from the web app.
- The web app installed from Chrome is now called "Label Web" on the home screen; the Android app is "Label Studio".
- Hebrew: "No label selected" on the home screen is translated again.

## 0.22.0 (new feature) – 2026-12-19
- Pick out parts of the background drawing: in the editor's Move tab, tap a line, logo or shape in the background and it becomes its own piece. Drag it, change its color, move it up or down between layers, copy or delete it, or put it back into the background. Undo works as usual.

## 0.21.1 (bug fix) – 2026-12-19
- Editor: the canvas no longer jumps when you select something or switch tools. It sits right under the top bar, and the tool panel below has a fixed height that scrolls inside. The same for the photo editor.

## 0.21.0 (new feature) – 2026-12-19
- The label row on the home screen shows where the label is: project › floor › room, above its name.
- Android app download is marked experimental: every download first explains to back up, uninstall the old app and restore after installing (with a Back up now button). In the app, the menu item is Get latest version.
- Android app: the layout no longer goes under the status bar and navigation bar (also on edge-to-edge phones in the browser).

## 0.20.0 (new feature) – 2026-12-18
- Label Studio for Android: the same app as an installable APK (Menu → Android app). It has Bluetooth built in, so it always shows real signal strength, sorts labels closest first, and sends straight to the label without Chrome's device list. Sharing presets, projects and backups uses the phone's share sheet.
- The web app keeps working as before; both are built from the same code. A new APK is built on GitHub for every update.

## 0.19.3 (bug fix) – 2026-12-18
- Swiping the menu open no longer makes it jump closed and slide in again; it stays where your finger leaves it and settles smoothly.

## 0.19.2 (small tweak) – 2026-12-18
- Swipe in from the left edge (right edge in Hebrew) to pull the menu open; it follows your finger.
- Menus and side panels slide out when closed (close button, swipe, tapping outside or the phone's Back button), not just in.
- Labels without a signal reading show a Bluetooth icon instead of empty signal bars.
- Sizes like 648×480 no longer flip next to Hebrew room names in the label list.

## 0.19.1 (small tweak) – 2026-12-18
- Help (English and Hebrew) shows the same line icons as the buttons instead of emoji.
- The Help close button no longer covers text, and tapping outside Help or What's new closes it.

## 0.19.0 (new feature) – 2026-12-18
- New "dark studio" look: dark surfaces, Inter and Space Grotesk type, and clean line icons instead of emoji on every button, tab and menu item.
- Home screen: one label row with signal strength (tap it to find labels), the design shown large, four tool tiles (Edit, Presets, Projects, New) and a full-width Send to label button.
- Settings are grouped into cards with segmented controls and switches; the scan list, projects, presets and editor use the same style.
- Dark is now the default. Settings → Theme → Light gives a light version of the same design; Phone setting follows the phone.

## 0.18.0 (new feature) – 2026-12-18
- ☰ Side menu: Find labels, Projects, Presets, Settings, Help and What's new. Find labels, Projects, Presets and Settings open as side panels (← goes back to the menu; swipe toward the edge or tap outside to close).
- ⚙️ Settings: default label size, language (English or Hebrew, right-to-left), theme (light, dark or phone setting), scan length, hide weak signals, only show labels in the current project, ask before replacing a screen (always or not for project labels), retry once if sending fails, starting look and clean-up for photos, default font and text size.
- Back up everything to one file, restore it (also on another phone), or reset the app.
- Presets moved from the main screen into the menu (⭐ Presets button next to Edit design).

## 0.17.0 (new feature) – 2026-12-18
- 📡 Find labels and 🏢 Projects now open as drawers from the bottom of the screen. Swipe down or tap outside to close; they close by themselves after you pick a label.
- Live scan picks up labels that send their name in only some signals, so the list now sorts closest first and shows signal strength reliably.
- When Chrome's live-scan setting is off, the scan drawer says so and walks you through turning it on (with a copy button).
- QR codes have their own ▦ QR tab in the editor, with size, color and delete there.

## 0.16.0 (new feature) – 2026-12-17
- QR code builder (Shapes → ▦ QR code): website, contact card (can include a website), Wi-Fi, phone call, email and plain text.
- Optional caption under the QR (name, address or network name).
- Tap a QR and press ✎ Edit QR to change it; a size note says whether phones can scan it at that size.

## 0.15.0 (feature): 2026-12-17
- 🏢 Projects: organise labels by project → floors → rooms or areas → labels, with names like "Door" or "Reception"; add, rename, move (⇄) and delete in ✎ Edit mode; tap a label in a project to select it for sending, and the bottom bar shows its room and name
- ＋ Label in a room opens a live list of nearby labels, closest first, showing where each one is already assigned
- Projects can be shared, exported and imported (one or all); importing the same project again replaces it or keeps both
- Scan: live list sorted closest first with signal bars, dBm and a "closest" badge, averaged over the last readings; labels no longer in range are dimmed; Scan becomes Stop while scanning
- Fix: tapping a label in the scan list, or picking one in Chrome's list, didn't select it (since 0.10.0)

## 0.14.6 (tweak): 2026-12-17
- App icon on Android home screens (which use the shaped "maskable" icon): artwork fills 88% instead of 80%, so it looks like the regular icon instead of a small label on a lot of blue

## 0.14.5 (tweak): 2026-12-17
- App icon: back to the first layout, with the label, "LS" and underline 15% bigger in the same proportions and place

## 0.14.4 (fix): 2026-12-17
- App icon: the pen no longer touches the right edge

## 0.14.3 (tweak): 2026-12-17
- App icon: bigger label with less blue around it, pen kept inside the edges

## 0.14.2 (tweak): 2026-12-17
- New app icon: blue background with wireless waves, an "LS" label with a red underline and a pen

## 0.14.1 (fix): 2026-12-17
- Presets: no more small share and delete icons on each preset. Tap a preset to load it; ☑ Select… lets you pick one or more, then ⤴ Share or 🗑 Delete (with a confirmation), plus Select all
- Sharing now opens Android's share sheet: presets are shared as a .txt file (Android doesn't accept .json there); Import reads .txt and .json

## 0.14.0 (feature): 2026-12-17
- Share presets: ⤴ on a preset shares just that one, ⤴ Share / export all shares every preset; on phones this opens the share sheet (WhatsApp, email…), elsewhere it downloads a .json file
- ⤵ Import adds presets from a shared file; photos inside are included, designs resize to your label, exact duplicates are skipped and same-name presets get a number
- Help: new "Sharing presets" section

## 0.13.0 (feature): 2026-12-17
- Bluetooth check under 📡 Label: shows whether the browser supports Bluetooth, whether Bluetooth is on and whether Location is on and allowed (Test location), with the exact steps for what a web page can't check (Nearby devices permission, label connected elsewhere) and the optional live-scan flag (copy button)
- Opens by itself when a scan or send finds no label
- Help: new "Label not found?" section with the same steps

## 0.12.1 (fix): 2026-12-17
- Emoji: each one is tested on your phone before it's offered, and only those your phone's font draws and that convert into a real shape are shown; typed emoji get the same check with a message if they don't work
- Emoji convert better: each gets its own dark/light split, so signs like 🅿️ ℹ️ ✅ ➡️ 🕎 ✡️ come out as clear black boxes with white symbols instead of blank squares
- 120+ emoji to choose from (was 41)

## 0.12.0 (feature): 2026-12-17
- Install as an app: 📲 Install button (or Chrome menu → Add to home screen), full screen, works offline for designing, updates itself
- Progress messages while photos open, HEIC converts, previews update and images are placed, and while QR codes are searched
- Crop view works like a photo editor: the photo turns live with Straighten while the crop box stays upright; area outside the crop is dimmed
- Locked crop ratios now keep the box's shape: corners resize from the opposite corner, edges from the opposite edge; drag inside the box to move it
- Draw on the background or on a drawing layer on top of text and images (movable)
- Layers list in Move with ⤒ Front, ↑ Up, ↓ Down, ⤓ Back, Copy and Delete
- − / + step buttons beside every slider; number boxes accept decimals with a dot or comma
- 16 new shapes (star, circle, box, four arrows, check, cross, warning, info, home, pin, Wi-Fi, clock, speech bubble) and any emoji as a shape (dark parts black, red parts red, black outline)

## 0.11.0 (feature): 2026-12-17
- QR codes in photos are found, decoded and redrawn perfectly sharp in the same place ("Make it sharp", on by default); works on blurry close-ups by trying several sizes and adaptive contrast
- QR code item in the Shapes tab: any text or link, always whole-pixel modules with a quiet zone so phones can scan it
- Crop ratios: Free, Original, 1:1, 4:3, 3:4, 16:9 and Label screen
- On the image: drag a corner (crop and keystone), a square on an edge (move that edge) or the red ⟳ knob (rotate, up to ±45°)
- Number boxes beside every slider for exact values
- Photos keep more detail (up to 2600 px) so small QR codes and text read better

## 0.10.0 (feature): 2026-12-17
- New mobile layout: compact header with Help and What's new, sections that fold away (Label, On this label, Presets), the main screen keeps just the design preview and Send
- One canvas editor for everything, starting with the current design: Move, Draw, Text, Image, Shapes and Clean tabs at the bottom, undo and redo, zoom
- Everything on the canvas is an item you can tap, move, resize with the corner square, bring to front, duplicate or delete
- Text: 14 fonts (Hebrew and English), bold, italic, size, alignment, color, box behind
- Image: camera or gallery, then a preparation screen (crop and straighten, colors) and Import; tap the image later to resize (re-converted sharply at the new size), clean or edit it again
- Colors: choose what happens to colors that aren't black or red (white, nearest, black or red)
- One-tap Clean background, in the image screen and in the Clean tab
- Shapes tab with the menorah, Star of David, candles, dreidel, heart, Bitbot and border as movable items (replaces the old Design section)
- Screen size from the label's name, for all 12 known easyTag sizes (1.54" to 10.2", including black/white models); the design is resized when the size changes, and the encoder now pads every size correctly (checked against the original)
- Help screen and in-app change log
- Older presets and the last design are carried over automatically

## 0.9.0 (feature): 2026-12-16
- Bitbot, an original pixel mascot for the dev team, as a design (drawn pixel-perfect) and as assets/bitbot.png
- Draw: Pixel tool on a grid with adjustable pixel size (screen pixels per drawn pixel), with grid overlay and gap-free pixel lines
- Draw: Line tool for straight lines (snaps to the pixel grid when pixel size is above 1)
- Image tab: insert pictures onto the canvas, move, resize, fit, actual pixels, white see-through, optional shading dots
- Shape: Keep proportions (on for pictures) so other aspect ratios aren't stretched; "Choose picture" starts in Fit whole
- Fix: the decorative border is no longer drawn over pictures, and pictures are no longer dithered again on the main preview (stray dotted lines)
- A note on the main page explains that design, text and border are ignored while a picture is showing

## 0.8.1 (tweak): 2026-12-16
- Edge smoothness slider (default 1.2) for label photos: rounds bumpy letter outlines before converting, so text looks less pixelated

## 0.8.0 (feature): 2026-12-16
- Cleaner label-photo conversion by default: even out lighting so the background comes out clean white, 3x3 sub-sampling for smooth (not jagged) edges, double edge smoothing, dark fringes along red lines join the red, outer edge cleared
- Remove specks slider (default 40 px) replaces the speckle checkbox
- Perfect straight lines: long thin horizontal or vertical lines become exact rectangles

## 0.7.1 (fix): 2026-12-16
- Fix: "Must be handling a user gesture" error when sending. The Bluetooth picker now opens straight from the Send tap, and the "Replace the screen?" question comes after you pick the label

## 0.7.0 (feature): 2026-12-16
- Draw on blank: a standalone 648x480 canvas with the pen, fill area, box select, zoom and text tools
- Draw on this design: start drawing on top of the current design (menorah, text and so on)
- Editable text: tap to select, drag to move, change wording, size, color and box, delete; still editable after reopening with Edit picture
- Undo now covers text changes too

## 0.6.0 (feature): 2026-12-16
- Shape: Straighten (rotate) and Keystone top/bottom and left/right sliders on top of corner dragging; areas outside the photo come out white
- Draw: tool choice of Pen, Fill area (recolor a connected shape), Box select (recolor ink inside a box, or fill the box) and Move
- Pen: size from 1 px, round or square (pixel) tip, colors black, red, white, or Original to restore
- Zoom up to 6x for pixel-precise edits
- Better red detection in label photos (default red sensitivity 22)

## 0.5.1 (fix): 2026-12-16
- HEIC photos (Samsung, iPhone) now open: they're converted to JPEG in the browser (heic2any, loaded only when needed)

## 0.5.0 (feature): 2026-12-16
- Picture editor for both "Choose picture" and "Photo of a label": corner dragging for keystone and crop with a magnifier, Rotate, Fill / Fit whole
- Adjust: sharp label mode (threshold, red sensitivity, speckle cleanup) or shaded picture mode (brightness, contrast, dithering, use red), swap black and white
- Draw: eraser, black and red pens, restore brush, brush size, undo, clear edits
- Text: place Hebrew or English text anywhere, in black, red or white, with an optional box behind it
- "Edit picture" reopens the editor with edits kept
- Fix: a picture that can't be opened now shows an error instead of nothing happening
- Labels you pick are remembered; sending to a remembered label shows only that label in Chrome's picker
- Warning banner and Brave instructions when the browser has no Bluetooth

## 0.4.0 (feature): 2026-12-16
- Copy from photo: photograph a label, drag four corners onto its screen, and the app straightens it and converts it to black/white/red for editing or re-sending
- Adjustable dark threshold and red sensitivity, Rotate for sideways photos
- A photo copy taken while a label is selected shows under "On this label"

## 0.3.0 (feature): 2026-12-16
- New modern layout that follows light/dark mode
- Designs: menorah, Star of David, Shabbat candles, dreidel, heart, decorative border
- Layouts: side by side or design above text; text fits automatically; Hebrew puts the design on the right
- Presets saved on the phone, with three starters
- Nearby label list (live scan with a Chrome flag, otherwise Chrome's picker)
- "On this label": last design sent from this phone, with Edit
- Battery voltage and temperature shown after sending

## 0.2.0 (feature)
- First Android version: text or picture, black/white/red preview, send over Bluetooth

## 0.1.0 (feature)
- Desktop Python scanner and inspector
