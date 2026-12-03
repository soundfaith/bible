# SoundFaith

## Listening

The mobile Browse tab brings Scripture, prayer, formation, saints, and journeys
together. Use a collection's play button or start narration from a reading or
prayer to open the player. Expand Transcript in the player to read along; close
the player to continue browsing with the mini-player above the bottom navigation.
Listening position is saved locally on the device and restored paused after a
reload. Bible chapters, Bible Timeline stories, Rosary clips, Breviary segments,
No-Worry days, Catechism lessons, and Summa articles continue in order. Listening
to a No-Worry day does not mark it complete. At the end of a collection or a
standalone reading, Up Next offers a recommendation that plays when selected;
it does not automatically start unrelated content. If a recording becomes
unavailable, playback continues using device speech at approximately the same
relative position. Device speech timings are estimates.

## Adding a guided journey

When journey content is supplied separately (for example, as
`src/features/journeys/adventJourney.ts`), leave that content file unchanged.
Treat this list as the integration checklist; adding a data file alone does not
register a journey across the app. Follow the existing guided journey pattern
used by Freedom from Attachment, No-Worry, and Advent. Bible Timeline is a
separate multi-period feature, so do not use it as the template for a daily
guided journey.

### Registration checklist

- [ ] **Content and identity:** Confirm the supplied data exports the existing
  guided-day shape. Add the journey ID and data import to
  `src/features/journeys/guidedJourneys.ts`, including its ID type, day map,
  and `isGuidedJourneyId` check. Do not invent or rewrite journey content.
- [ ] **Catalog and artwork:** Add its title, description, artwork key,
  availability, and cadence to `src/features/journeys/journeyCatalog.ts`.
  Add artwork to `CardArtKey` and the `CardArt` renderer in
  `src/shared/ui/LandingSmallCard.tsx` if it needs a distinct illustration.
  Catalog order also determines which newest available, incomplete journey is
  featured when there is no active journey; preserve that ordering intentionally.
- [ ] **Progress persistence:** Add a distinct started flag and completed-day
  list in `src/features/journeys/journeyProgressStore.ts`. Update its empty
  defaults, read/normalize logic, and `getGuidedSlot` / `withGuidedSlot`
  mappings. Hydrate and synchronize it in
  `src/app/journeys/useJourneyAppState.ts`. Keep existing storage keys and
  progress intact; validate day numbers against the new content length.
- [ ] **Route and page:** Verify `src/app/routing/routes.ts` parses the journey
  slug and valid day number using `guidedJourneyDays`; verify
  `src/app/router/AppRoutes.tsx` passes the selected ID, progress, start, and
  completion handlers to the guided journey page. Check the navigation helpers
  in `src/app/navigation/useAppNavigation.ts` and all links for the canonical
  `#/journeys/<id>` route. Update explicit journey lists or page labels where
  needed; the route parser alone does not add the journey everywhere.
- [ ] **Journeys page:** Check both the in-progress list and the explore list in
  `src/features/journeys/JourneysPage.tsx`. Update any explicit guided-ID arrays,
  active journey filters, labels, and actions. Confirm the journey appears once
  in the Journeys page and opens the correct journey and day.
- [ ] **Home page:** Update `src/features/home/HomePage.tsx` for both the mobile
  Current Journey card and desktop current journey card, plus Recommended and
  Explore Journeys where appropriate. Check card artwork, title, progress,
  click destination, and filtering so the current journey is not recommended
  again. Update `src/features/journeys/journeyOverview.ts` so completed
  journeys are not selected as current and the intended active/newest-incomplete
  selection order is applied consistently. Do not leave a hard-coded journey
  ID as the featured default.
- [ ] **Browse page:** Add the journey to the Journeys section in
  `src/features/browse/BrowsePage.tsx` for desktop and mobile. Check its title,
  detail, artwork, route, play action, and any Recently Added list. Browse cards
  are separate from the catalog and are not populated automatically.
- [ ] **Daily recommendation and streaks:** Decide whether the journey belongs
  in daily recommendations. If so, update `DailyItem` and valid stored items in
  `src/features/daily/dailyStreak.ts`, the guided journey mapping in
  `src/app/daily/guidedDailyItem.ts`, recommendation priority and cadence logic
  in `src/features/daily/dailyRecommendations.ts`, card rendering in
  `src/features/daily/DailyNextStep.tsx` / `src/app/daily/renderDailyRecommendation.tsx`,
  and navigation in `src/app/navigation/useAppNavigation.ts`. Update the streak
  completion/session actions in `src/app/daily/useJourneyStreakActions.ts` as
  needed. Do not add a recommendation if the journey should only be browsable.
- [ ] **Listening and narration:** If the journey is playable, add its
  `PlayKind`, home/browse play actions, loading/duration entry in
  `src/app/listen/listenDurations.ts`, launch handling in
  `src/app/listen/useListenLaunch.ts`, playlist title and item sequencing in
  `src/platform/audio/audioPlaylists.ts`, and introduction/narration text in
  `src/app/audio/` or `src/features/journeys/journeyNarration.ts` as appropriate.
  Check next-item navigation, transcript text, artwork, and that playing a day
  does not accidentally mark it complete.
- [ ] **Exports and other explicit lists:** Search for the new ID and existing
  journey IDs across `src/` (especially navigation, progress, player, home,
  browse, daily recommendations, and journey pages). Update exports in
  `src/features/journeys/index.ts` only when a new public component or helper
  needs exporting. Check the mobile bottom navigation's active route behavior.

### Verification checklist

- [ ] The journey appears on the Journeys page, Browse page, and both mobile
  and desktop Home surfaces that are intended to show it.
- [ ] Every card opens the correct journey, and direct links to the journey and
  a valid day load correctly; invalid day numbers fall back safely.
- [ ] Starting and completing a day persists across reloads and another tab,
  updates the right journey only, and preserves existing journey progress.
- [ ] Completion removes it from the current-journey recommendation; the next
  active or newest available incomplete journey is selected according to the
  documented overview/catalog order.
- [ ] Narration intro, day audio, transcript, artwork, duration, and next-day
  playback behave correctly when playback is supported.
- [ ] Run `npm run build` and manually check desktop and mobile Home, Browse,
  Journeys, journey route, progress, and playback.

## Build an Android APK

The web app can be packaged as a native Android app with Capacitor. Install
Android Studio with its Android SDK, then open PowerShell at the repository
root and run:

```powershell
npm run android:build
```

The script finds a local JDK or downloads and verifies JDK 21, builds the web
app, generates Android launcher icons from `assets/logo.svg`, syncs Capacitor,
and builds a debug APK. The previous download is temporarily excluded so the
APK does not contain its own previous build. It writes the APK to
`artifacts\android\soundfaith-debug.apk` and updates the site's downloadable
copy at `public\downloads\soundfaith.apk` and the built site's copy in
`dist\downloads\soundfaith.apk`. Copy the artifact to your
phone, open it, and allow installation from that source when Android asks.
Repeat the same command whenever you want to package newer site changes. This
debug build is intended for direct installation; a Play Store release needs a
separately signed release build.

Every build gets a new version code and name, and the script writes
`public\downloads\soundfaith-apk.json` with them. Commit that file together with
the APK: visitors who downloaded an earlier build see an **Update** badge on the
landing page's Android button until they download the new one. The button is
hidden inside the installed app and only shows in a browser.

Android only installs an update over an existing app when both builds are signed
with the same key. The script keeps its debug key at
`%USERPROFILE%\.soundfaith\android\debug.keystore`, so back that file up and
rebuild on the same machine (or copy the file to a new one) to keep updates
installable. If you ever lose the key, uninstall the old app once before
installing a build signed with a new key.

The app runs edge-to-edge: the web content draws behind the transparent status
and navigation bars, and the header, bottom navigation, and chat sheet pad
themselves with `env(safe-area-inset-*)`. This relies on `viewport-fit=cover` in
`index.html` and the `SystemBars` settings in `capacitor.config.json`. Android's
build strips the `.gz` extension from bundled assets, so the Summa loader falls
back to the plain `.json` files when a `.json.gz` file is missing.

## Baltimore Catechism

The app includes Baltimore Catechism Nos. 1–3 as a searchable, offline reader
and as a local reference source for Sofi. Source coverage, import details, and
the implementation decisions are documented in the
[Baltimore Catechism implementation plan](docs/baltimore-catechism-implementation-plan.md).
Rebuild the normalized text with `python scripts/content/catechism/build_data.py`, then
rebuild Sofi's search vectors with `npm run chat:catechism-index`.

## Summa Theologiae

The Summa reader at `#/summa` follows the Torch & Lily data structure through
all five parts, 611 questions, and 3,076 articles. It presents each article's
objections, *sed contra*, *respondeo*, and replies, with links to individual
questions and articles. The source snapshots are the compressed JSON files in
`public/data/summa/` from the
[Torch & Lily open data repository](https://github.com/joshx2415/torch-data).
The reader loads and decompresses those files when opened, keeping them out of
the app's initial bundle. Rebuild Sofi's local semantic search index with
`node scripts/chat-index/build-summa-index.mjs`.

## Saints of the day

The offline saints catalogue in `src/data/saints.json` is sourced from the
[Torch & Lily saints dataset](https://github.com/joshx2415/torch-data). It
includes feast days, biographies, ranks, patronage, and source quotations. The
app uses those records for the daily saint, searchable grouped catalogue, and
individual saint pages; it does not generate biographies. Torch & Lily asks
projects to link back to its site when practical; the Saints pages include
source and project links.

Saint narration is one MP3 per saint slug. The script uses the app's male
`am_michael` and female `af_heart` voices, skips existing local MP3s, and
uploads each voice to its own `saints-narration-<voice>` GitHub Release. To
generate and upload the full catalogue:

```powershell
python scripts/narration/saint_narration.py --voice am_michael --upload-github --execute
python scripts/narration/saint_narration.py --voice af_heart --upload-github --execute
```

Generation requires Kokoro, SoundFile, NumPy, and FFmpeg. Uploading also
requires GitHub CLI authenticated for `soundfaith/bible`.
Install the Python packages with `python -m pip install kokoro soundfile numpy`,
make FFmpeg available on PATH, and run `gh auth login` before uploading.

The uploader asks for `UPLOAD SAINTS` before publishing. To process one saint,
pass a slug prefix with `--only`, for example:

```powershell
python scripts/narration/saint_narration.py --voice am_michael --only st-john-cantius --upload-github --execute
```

List available slugs or preview the number of files without generating audio:

```powershell
python scripts/narration/saint_narration.py --list
python scripts/narration/saint_narration.py --voice af_heart --plan
```

## Bible Timeline period narrations

The 12 narration scripts live in `scripts/narration/period_narrations.json`; their
selected passages are resolved from the same local Bible text used by the app.
One runner generates story WAV files with Kokoro, converts them to MP3 with
FFmpeg, uploads them to GitHub Releases, and checks that remote MP3 responses
contain playable MPEG audio frames. Playback uses GitHub MP3s when available,
then falls back to device text-to-speech. On a period page, Listen plays its
story MP3s in order. Choose a story with its play button on desktop or mobile,
or use the vertical story dots on mobile.

## Bible chapter narrations

Use the voice preference in the navigation menu to choose male or female
narration. Playback tries the preferred voice's GitHub MP3 first, then the
other available voice, and finally browser text-to-speech. Existing
`narration-<book>` releases contain the `am_michael` recordings.
`generate_bible_narration.py` writes `af_heart` MP3s to separate
`narration-<book>-af_heart` releases, so the male releases are not replaced.
The generator can target specific chapters from
`scripts/narration/audio_regeneration_plan.json`, regenerate either voice, and replace
same-named GitHub assets even when the new MP3 happens to have the same size:

```powershell
python scripts/narration/generate_bible_narration.py --chapter-plan scripts/narration/audio_regeneration_plan.json --voice am_michael --plan
python scripts/narration/generate_bible_narration.py --chapter-plan scripts/narration/audio_regeneration_plan.json --voice am_michael --overwrite --upload-github --replace-existing --execute
python scripts/narration/generate_bible_narration.py --chapter-plan scripts/narration/audio_regeneration_plan.json --voice af_heart --overwrite --upload-github --replace-existing --execute
```

The checked-in plan lists all 437 affected book chapters and 35 affected
Journey stories. `--overwrite` regenerates the selected WAV and MP3 files from
the corrected JSON. With `--upload-github`, each chapter is uploaded to the
selected voice's book release and remotely checked after local validation.
The runner asks for a confirmation phrase before generation and publishing,
validates local MP3 frames, and verifies each uploaded asset.

Journey passage text is resolved from the same `src/data/<book>.json` files as
the Bible reader; `src/features/timeline/bibleTimeline.ts` stores story summaries and Bible
references, not a second copy of the verses. Timeline stories also have their
own MP3s. Regenerate and replace the 35 affected story assets for both voices
after the chapter audio upload is finished:

```powershell
python scripts/narration/regenerate_journey_audio.py --plan
python scripts/narration/regenerate_journey_audio.py --execute
```

The Journey script rebuilds only affected stories from the updated verse JSON,
replaces the selected assets in both `journey-narration-am_michael` and
`journey-narration-af_heart`, and verifies each remote MP3. It prompts for
`REGENERATE JOURNEY AUDIO AM_MICHAEL AF_HEART` before generating or uploading.

List the periods, available voices, and validate all citations without creating
audio:

```powershell
python scripts/narration/period_narration.py --list
python scripts/narration/period_narration.py --plan
```

Install Kokoro and SoundFile for generation, and make FFmpeg available on PATH
(or place `ffmpeg.exe` in the project root). Generate and convert all periods
with the selected voice, or choose any voice listed by `generate_narration.py`:

```powershell
python -m pip install kokoro soundfile
python scripts/narration/period_narration.py --voice am_michael
python scripts/narration/period_narration.py --voice af_heart --period love-given-to-the-end
```

Audio is stored at `narration/periods/<voice>/period-NN-story-NN.wav` and
`.mp3`. Existing files are skipped unless `--overwrite` is supplied. To upload
selected MP3s to GitHub Releases, install `requirements-upload.txt`, authenticate
GitHub CLI with `gh auth login`, and use:

```powershell
python -m pip install -r requirements-upload.txt
python scripts/narration/period_narration.py --voice af_heart --upload-github --validate-remote github --execute
```

The runner creates or updates one GitHub Release per voice. A remote validation
failure returns a non-zero exit code. Use `--skip-generate --skip-convert` to
upload already prepared MP3s. Check existing GitHub uploads without generating
audio or requiring local files with:

```powershell
python scripts/narration/period_narration.py --voice af_heart --validate-only --validate-remote github
```

## Upload narration to Internet Archive

The backup upload script creates one Archive.org item per book folder under
`narration/male`. It uses each book's `archiveItemId` from
`src/data/index.json` (for example, `sf_ezra`). Every book with a local folder
of MP3 files is considered for upload. Books without local MP3 files are
skipped automatically.

Install the uploader dependency and preview the upload list:

```powershell
python -m pip install -r requirements-upload.txt
python scripts/release/upload_to_archive.py --dry-run
```

To upload one book first, use Ezra as a small sample:

```powershell
python scripts/release/upload_to_archive.py --only ezra
```

After that, omit `--only` to upload all books with local MP3 files.

When prompted, enter your Internet Archive S3 access and secret keys. The
prompts hide the keys, and they are not written to a file. Alternatively, set
`IA_ACCESS_KEY` and `IA_SECRET_KEY` in your current PowerShell session before
running the script; the script reads them from the environment. Review the listed
items and type `UPLOAD` to begin. Before each book, the script checks its
Archive.org file list and skips chapter filenames already present. It also
records each successful upload in `.archive_upload_state.json` after every
file. If a run stops, rerunning it checks both the remote item and that local
checkpoint, then sends only the remaining chapter files. The checkpoint is
ignored by Git and contains filenames and item IDs, not credentials.

To delete the 15 manually uploaded Archive.org items, preview the item IDs
first:

```powershell
python scripts/delete_manual_uploads.py
```

The script uses the explicit Archive.org IDs in its deletion list (for
example, Genesis is `1_20261001`) and does not look them up in the project
index. When the list is correct, run with `--execute`. The script asks for your
Internet Archive S3 keys and requires typing `DELETE 15 ITEMS`.
For each successful deletion, it removes that item's entry from the local
upload checkpoint so the uploader can send its chapters again. Deletion
removes the files from the Archive.org items; Archive.org system metadata may
remain.

A frontend-only React and Vite template for building thoughtful, consistent digital products. It keeps a warm editorial visual language, reusable cards, buttons, tabs, forms, upload boxes, modals, responsive navigation, and reference pages without a required backend.

## Run locally

```bash
npm install
npm run dev
```

## Customize the identity

Update the CSS variables at the top of `src/styles.css` to change the palette, fonts, corner radius, and shadows. Replace the sample content in `src/features/projects/template.ts` and the brand in `src/shared/ui/Brand.tsx`.

## Included reference screens

- Landing page with hero, featured cards, process section, and footer
- Searchable project library with category tabs
- Project detail page with progress and support modal
- Multi-section create form with upload box and confirmation state
- Profile page with preference controls
- Reference page with reusable list and upload patterns

The app uses hash routes so each screen can be opened directly while remaining easy to adapt to a router later.



$env:PATH = 'C:\Program Files\GitHub CLI;C:\Users\rmosi\AppData\Local\Microsoft\WinGet\Packages\Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe\ffmpeg-9.0.2-full_build\bin;' + $env:PATH
$env:HF_HUB_OFFLINE = '1'
'UPLOAD BIBLE AF_HEART' | & 'C:\Users\rmosi\AppData\Local\bible-narration-venv\Scripts\python.exe' -u 'D:\projects\bible\scripts\narration\generate_bible_narration.py' --upload-github --execute






-- regenerate missing verses with smart resume

python scripts/narration/generate_bible_narration.py --chapter-plan scripts/narration/audio_regeneration_plan.json --voice am_michael --plan
python scripts/narration/generate_bible_narration.py --chapter-plan scripts/narration/audio_regeneration_plan.json --voice am_michael --overwrite --upload-github --replace-existing --execute
python scripts/narration/generate_bible_narration.py --chapter-plan scripts/narration/audio_regeneration_plan.json --voice af_heart --overwrite --upload-github --replace-existing --execute


-- regenerate journey
python scripts/narration/regenerate_journey_audio.py --plan
python scripts/narration/regenerate_journey_audio.py --execute


## Breviary

Lauds, Vespers and Compline are assembled in `src/features/breviary/breviary.ts` from `src/data/breviary.json` (imported once from the breviary project with `python scripts/content/build_breviary_data.py`). Psalms use this app's own text and audio.

Narration clips for the repeating prayers (460 per voice) are generated once and joined at playback:

```powershell
python scripts/narration/breviary_narration.py --list
python scripts/narration/breviary_narration.py --voice am_michael
python scripts/narration/breviary_narration.py --voice af_heart
python scripts/narration/breviary_narration.py --voice am_michael --upload-github --execute
python scripts/narration/breviary_narration.py --voice af_heart --upload-github --execute
```

Clips upload to the `breviary-narration-<voice>` releases. Until they exist, playback falls back to browser speech.

Hour introductions use the same releases and voice fallback:

```powershell
python scripts/narration/breviary_intro_narration.py --list
python scripts/narration/breviary_intro_narration.py --voice am_michael --upload-github --execute
python scripts/narration/breviary_intro_narration.py --voice af_heart --upload-github --execute
```


## Rosary

The Rosary is available from the home page and `#/rosary`. It includes the four
mystery sets, a guided prayer, and Traditional and Gospel modes. The audio
progress bar has seven selectable parts: the opening, five mysteries, and the
ending. Each prayer plays from its own MP3, with repeated prayers reusing the
same track; Gospel mode adds one reading before each decade. Playback tries the
selected voice's GitHub release, then the other supported voice, and falls back
to browser speech.

Generate the eight shared prayer recordings, twenty mystery announcements, and
twenty Gospel readings per voice with Kokoro and FFmpeg, then upload each voice
to its own GitHub Release. Existing local WAV/MP3 files are reused by default.
Uploads require `--execute` and a typed confirmation:

```powershell
python scripts/narration/rosary_narration.py --list
python scripts/narration/rosary_narration.py --voice am_michael
python scripts/narration/rosary_narration.py --voice af_heart
python scripts/narration/rosary_narration.py --voice am_michael --upload-github --execute
python scripts/narration/rosary_narration.py --voice af_heart --upload-github --execute
```

If a narration run for the original clips is already in progress, let it finish,
then add just the new mystery announcements without revisiting the existing
clips:

```powershell
python scripts/narration/rosary_narration.py --voice am_michael --only mystery- --upload-github --execute
python scripts/narration/rosary_narration.py --voice af_heart --only mystery- --upload-github --execute
```

Install `kokoro`, `soundfile`, and `numpy`, make FFmpeg available on PATH, and
authenticate GitHub CLI with `gh auth login` before uploading. Recordings are
stored under `narration/rosary/<voice>` and uploaded to
`rosary-narration-<voice>` releases.

## Journey intro
python scripts/narration/period_intro_narration.py --voice am_michael --upload-github --execute
python scripts/narration/period_intro_narration.py --voice af_heart --upload-github --execute



- complete bible m/f, and journey
- regenerate fixed chapters
- generate and upload breviary

prompts
- fix all mp3s for ios
- fix artwork in pages, zoomed


python scripts/narration/saint_narration.py --voice am_michael --upload-github --execute
python scripts/narration/saint_narration.py --voice af_heart --upload-github --execute


python -m pip install --upgrade torch-directml
python -c "import torch_directml; print(torch_directml.device())"
