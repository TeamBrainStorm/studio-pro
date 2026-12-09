# Studio Pro User Guide

This guide walks you from opening Studio Pro for the first time to a finished, exported song.
Every shortcut below uses **Ctrl**, which works on macOS, Windows and Linux alike (on macOS,
Cmd works too unless you turn that off in **Preferences > Shortcuts**). Press
<kbd>Ctrl+/</kbd> at any time to see every shortcut, or <kbd>Ctrl+Shift+P</kbd> to search
for any command by name.

1. [Getting started](#1-getting-started) (including audio interfaces and MIDI keyboards)
2. [Recording your first song](#2-recording-your-first-song)
3. [Using plug-ins](#3-using-plug-ins)
4. [Mixing](#4-mixing)
5. [Exporting](#5-exporting)
6. [Tips](#6-tips)

---

## 1. Getting started

### Opening it the first time on a Mac

There are two Mac downloads: one for Macs with **Apple silicon** (M1 and later) and one for
**Intel** Macs. To check, choose **Apple menu > About This Mac**: a Mac with Apple silicon shows a
**Chip** (such as Apple M2), an Intel Mac a **Processor** (Intel). The Apple silicon one also
runs faster on an Apple silicon Mac than the Intel one would under Rosetta.

Open the `.dmg` and drag **Studio Pro** into **Applications**. The app isn't notarized by Apple,
so the first time you open it macOS says it can't check it. Click **Done**, open
**System Settings > Privacy & Security**, scroll down and click **Open Anyway**. After that it
opens normally. (Or, in Terminal: `xattr -cr "/Applications/Studio Pro.app"`.)

### The start screen

![Start screen](screenshots/start-screen.png)

When Studio Pro opens you can pick a template, open a recent project, or open one from disk:

| Template | What you get |
|---|---|
| **Empty Project** | Nothing yet — add exactly the tracks you need. |
| **Songwriter** | Vocal and guitar inputs plus a piano, with a shared reverb. |
| **Beat Maker** | Drum machine, bass and synth with a 4-bar loop at 90 BPM. |
| **Podcast** | Two voice tracks with cleanup effects and a music bed. |
| **Band Recording** | Drums, bass, guitar, vocals and keys on separate inputs. |

Templates open with a track already armed, so you can press <kbd>R</kbd> and start recording
straight away.

### Setting up audio

Open **Preferences** (<kbd>Ctrl+,</kbd>) and choose the **Audio** tab:

- **Driver** — CoreAudio on macOS; WASAPI (or ASIO, if built with it) on Windows; ALSA, PulseAudio
  or JACK on Linux.
- **Output** and **Input** — your audio interface or the built-in speakers and microphone. Each
  device shows how many channels it has. **Refresh devices** looks again after you plug
  something in (Studio Pro also notices on its own).
- **Sample rate** — 44.1 kHz to 192 kHz. 48 kHz is a good default. If your device can't run at
  the rate you pick, Studio Pro uses the nearest one it supports and tells you.
- **Buffer size** — smaller buffers (64–128) mean less delay when you play live; bigger buffers
  (512–1024) give plug-in-heavy projects more headroom. The CPU meter in the control bar tells
  you how hard the computer is working, and the Audio page counts any dropouts.

Below the settings, Studio Pro shows what is actually running: device, channels, sample format,
latency, and how far recordings are moved to make up for that latency.

**Make recordings line up exactly (once per setup).** Devices report most of their latency,
but not always all of it. Built-in laptop speakers and microphones, for example, hide tens of
milliseconds of processing. Click **Recording latency > Measure…**: Studio Pro plays a few
clicks and listens for them. Turn your speakers up so the microphone hears them, or connect one
of your interface's outputs to one of its inputs with a cable, and keep the room quiet for
four seconds. The result is remembered for that output/input pair, and from then on recordings
land where you played them. Studio Pro suggests this after your first recording on a new
setup. **Recording delay adjustment** is there if you want to fine-tune by ear.

Studio Pro only opens your audio input when a track needs it (when you arm a track or turn on
input monitoring), so on macOS you are asked for microphone permission at that moment. If you
use a microphone and headphones that are separate devices (say, a USB microphone), that's fine.
Studio Pro keeps them in sync.

**Unplugged your interface?** Studio Pro keeps what you were recording, switches to the
computer's built-in output, and switches back as soon as you plug the interface in again.

### Connecting a MIDI keyboard

Plug it in. That's all: Studio Pro connects every MIDI keyboard and controller automatically,
even ones you plug in while it's running, and shows a short message when it does. Whatever you
play goes to the selected instrument track, including the sustain pedal, pitch bend and mod
wheel (these also work with VST3 and CLAP instruments). Your timing is recorded exactly as you
played it, whatever the buffer size.

To ignore a device (for example a second controller), untick it in **Preferences > MIDI**; it
stays off even after you plug it in again. No keyboard? Press <kbd>Ctrl+K</kbd> for **Musical
Typing**: the row A S D F G H J K plays white keys, W E T Y U plays black keys, Z and X change
the octave.

To control a fader or plug-in knob from your controller, right-click it, choose **MIDI Learn**
and move a knob or fader. Endless encoders (knobs that turn forever) are recognised
automatically and move the setting step by step from where it is.

To switch a plug-in setting from your computer keyboard, right-click its knob, choose **Map to
Key** and press a key: that key now switches the setting between its lowest and highest
value (a filter open and shut, an effect's mix all in or all out). **Remove Key Mapping** in
the same menu takes it off. Mapped keys are saved with the song.

### Headphones on a second output (cue)

If your audio interface has more than two outputs, **Transport > Cue Output** can send a
second stereo mix to outputs 3-4, 5-6 or 7-8 for headphones. It carries the mix, and Library
previews go there instead of the main outputs, so you can audition a sample without the room
hearing it. With **Solo to Cue**, soloing a track sends it to the headphones alone while the
main outputs keep playing everything, the way DJs and live performers line up the next part.
Studio Pro opens enough of the interface's outputs for it; it is kept with your preferences.

### Play in time with other apps (Ableton Link)

**Transport > Ableton Link** joins the Link session on your network (or on this computer):
apps that use Link, on computers, phones and tablets, then share one tempo and one beat.
Change the tempo in any of them and the others follow; start the song and it starts on the
same beat of the bar the others are on; start or stop in one and the others start or stop
too. The menu shows how many other apps are linked. Everything Link changes in the song is
one undo step; click it again to leave.

### Mackie Control surfaces

Many control surfaces (from Icon, Behringer, PreSonus, Avid and others) speak the Mackie
Control language, often in a "Mackie" or "MCU" mode. Choose yours in **Transport > Control
Surface**. Its eight channel strips then follow eight tracks: the faders set their volume,
the knobs their pan (push a knob to centre it), and the buttons mute, solo, record-arm and
select them; **Bank** buttons move the strips eight tracks along, **Channel** buttons one.
The master fader sets the master volume, and Play, Stop, Record, Rewind, Fast Forward, Cycle
and Click work the transport. Motorised faders, button lights and the display follow the
song (a fader you are touching is left alone). The device's own notes don't play
instruments while it is the surface. Your choice is remembered and the surface reconnects
when it is plugged in.

### Ableton Push 2

Plug in a Push 2 and choose **Ableton Push 2: Ableton Push 2 Live Port** in **Transport >
Control Surface** (on Windows, the port named just "Ableton Push 2"). Its screen stays blank
(it needs a USB connection Studio Pro can't drive), but everything else works:

- **Note** turns the pads into a keyboard for the selected instrument track: each pad is a
  semitone to the right of the one before, and each row a fourth above the row below. The
  song's key is lit (its root notes blue, the other notes of the scale white); **Octave Up**
  and **Down** move the pads by an octave. The touch strip bends the pitch and pressing
  harder sends aftertouch. What you play records and can be captured like any keyboard.
- **Session** turns the pads into the Session grid: eight tracks across, eight scenes down,
  each clip in its track's colour, green while it plays and blinking while it waits to start.
  Press a pad to launch its clip, or an empty one to stop the track; the buttons on the right
  launch scenes. The arrows move the grid a track or a scene at a time, **Page Left/Right**
  eight tracks.
- **Mix** gives the eight knobs the volume of the eight tracks shown (the first button above
  the screen) or their pan (the second). **Device** gives them the first eight controls of a
  device on the selected track; the buttons above the screen choose the device (instrument
  first, then the effects).
- The buttons below the screen select tracks. The master knob sets the master volume and the
  tempo knob the tempo (hold **Shift** for tenths of a BPM). **Play**, **Record**,
  **Metronome**, **Tap Tempo** and **Undo** (Shift: Redo) work as on the computer; **Mute**,
  **Solo** and **Stop Clip** act on the selected track (Shift + Stop Clip stops every clip).

To use the Push's User port instead (for example while another app uses the Live port),
choose that port; Studio Pro switches the Push to User mode.

### MPE controllers

MPE controllers (Roli Seaboard, Linnstrument, Expressive E Osmose, Sensel and others) send
each note on its own MIDI channel with its own pitch bend, pressure and slide, so every
finger shapes its own note. Studio Pro records them that way: each note keeps its channel
and the bend, pressure (aftertouch) and slide (controller 74) on it, and plays them back as
played. The **Studio Meld** synth follows them note by note (set its **Bend Range** to 48,
the MPE standard): slide a finger and only that note bends, press harder and it gets louder
and brighter. Ordinary keyboards' pitch bend and aftertouch are recorded too. To soften or
strengthen the pressure, slide or bend, or play an instrument with a different bend range,
put **MIDI MPE Control** in front of it.

**Edit each note's expression.** In the Piano Roll, select a note and pick **Note Pitch
Bend**, **Note Slide** or **Note Pressure** from the **Lane** menu: the strip under the notes
shows that note's values over its length. Click or drag to draw them (a bend from the middle
line up or down, a swell of pressure); Alt-click (Option-click) removes the value under the
pointer; **Clear** in the toolbar removes the lane's values for that note. Drawing gives the
note a MIDI channel of its own if it shared one with notes sounding at the same time, so only
that note bends, even in a chord played on an ordinary keyboard. Each stroke is one undo step.

### Checking your hardware

If something doesn't sound right, run `studio-app --hardware-check` from a terminal (or
`cargo run --release -p studio-app -- --hardware-check` from the source folder). It tests your
output, input, recording alignment and MIDI, and tells you in plain words what works and what
doesn't.

### A tour of the window

![Arrangement](screenshots/arrangement.png)

- **Control bar** (top): play, stop, record, go to start, cycle, metronome, count-in, the
  position display (bars/beats and time), tempo, time signature, CPU meter and master volume.
- **Library** (left, <kbd>Y</kbd>): sounds and loops, instruments, effects, plug-ins and your
  files. Type in the search field (<kbd>Ctrl+F</kbd>) to filter by name or tag.
  - **Tags** say what a sound is (Bass, Keys, Pad, Drums…), what it's like (Bright, Dark,
    Warm…) and what an effect does (Reverb, Delay, Dynamics…). Click **⏵ Tags** under the
    tabs and pick tags to see only what has all of them; **Clear** shows everything again.
    Right-click anything > **Edit Tags…** to give it different tags or your own (type one in
    **New tag** and click **Add**: it appears under **My Tags**). **Studio Pro's Tags** in
    that window goes back to the ones it came with.
  - **Collections** are the seven coloured dots next to **Tags**: right-click anything (an
    instrument, preset, effect, plug-in, loop, channel strip or file) > **Collections** to put
    it in one, for example your favourite basses in **Favorites** and the effects you use on
    vocals in **Blue**. Click a dot to see everything in that collection together, from every
    tab; click it again or **Show All** to go back. Things in a collection show its dot after
    their name. Right-click a dot to rename the collection.
  - Tags and collections are yours, not a song's: they are kept with Studio Pro's settings and
    are there in every song.
  In **Files**, right-click a sound > **Find Similar Sounds** to list the sounds in that folder
  (and the folders inside it) that sound most like it, nearest first: another kick for a
  kick, a softer snare for a snare. **Clear** takes the list away.
- **Inspector** (<kbd>I</kbd>): settings for the selected track and region — volume, pan,
  inputs, monitoring, region gain, fades and more.
- **Tracks area** (center): one lane per track with its regions. The ruler above shows bars,
  the cycle range (yellow) and markers.
- **Bottom area**: the Mixer (<kbd>X</kbd>), the editors (<kbd>E</kbd>, or <kbd>P</kbd> for
  the Piano Roll) and Smart Controls (<kbd>B</kbd>).

### Simple and Advanced mode

New users start in **Simple mode**, which hides routing, sends, automation modes, latency
readouts and the sample-level Audio Editor. Switch with <kbd>Ctrl+Shift+M</kbd> or the **Simple/Advanced**
button at the right end of the menu bar. Nothing you made is lost when you switch; it is only hidden.

### Help is always nearby

- Hover over anything for a tooltip that includes its shortcut.
- **Quick Help** (<kbd>Ctrl+Shift+H</kbd>) shows a longer explanation of whatever is under the
  mouse.
- Error messages tell you what happened and what to do next.
- **Help > Check for Updates** asks the Studio Pro website whether a newer version is out and,
  if so, opens the download page. Install the new version over the old one: your songs and
  settings stay. Studio Pro only checks when you choose this.
- Every command and its shortcut is listed, with a search box, on the website's
  [Key Commands](https://teambrainstorm.github.io/studio-pro/commands.html) page.
- To report a bug, suggest an idea or ask a question, use
  [Report an Issue](https://teambrainstorm.github.io/studio-pro/report.html) on the website.
  It opens your report on Studio Pro's GitHub page, ready for you to check and submit (you need
  a free GitHub account).

---

## 2. Recording your first song

The steps below use the **Songwriter** template, but they work the same in any project.

### Set the tempo and click

1. Drag the tempo in the control bar up or down, or double-click it and type a new value.
   Or **tap** it: click **TAP** beside the tempo (or press <kbd>Alt+T</kbd>) in time with the
   music, at least twice. The tempo follows the average of your last eight taps; stop for two
   seconds and the next tap starts over. Each run of taps is one undo step, and with tempo
   changes in the song it sets the tempo where the playhead is.
2. Turn on the metronome with <kbd>K</kbd>. <kbd>Shift+K</kbd> toggles a one-bar count-in
   before recording starts.

### Record audio (vocals, guitar)

1. Select the **Vocal** track (<kbd>Up</kbd>/<kbd>Down</kbd> move between tracks).
2. In the Inspector, pick the **Input** your microphone is connected to.
3. Click the track's **R** (record enable) button. Turn on **Input Monitoring** if you want to
   hear yourself through Studio Pro (use headphones to avoid feedback).
4. Press <kbd>R</kbd> to record and <kbd>Space</kbd> to stop. The new region appears on the
   track and the file is saved in the project's `Audio Files` folder.

**Record several takes:** turn on the cycle (<kbd>C</kbd>) and drag the yellow cycle range in
the ruler over the part you want. Each pass around the cycle records a new take, and the takes
collect in a take folder (see below).

**Fix one part:** set **Punch In** and **Punch Out** points (right-click the ruler) and turn on
punch recording. Studio Pro plays before and after the punch range and only records inside it.

### Record another track or the whole mix (resampling)

An audio track can record from inside the song instead of from your interface. In its
Inspector, open **Input** and choose:

- **From** a track's name: that track's sound after its instrument and effects, before its
  fader, pan and mute. Record a synth while you play with its knobs, a drum bus, or a return's
  reverb, then edit it as audio.
- **Resampling**: everything you hear from the master, after its effects and volume, without
  the metronome. Record a performance in the Session view, a live filter sweep, or the song
  through a master chain, onto a track of its own.

Arm the track and record as usual (<kbd>R</kbd>, or right-click a Session slot and **Record into
Slot**). The recording lines up exactly with the song, even through plug-ins that add delay.
The recording track doesn't play its input while it records (you already hear the source), so
nothing feeds back, and it needs no audio interface input. A track can't record itself.

### Record several takes and keep the best (take folders)

Turn on the cycle (the yellow bar in the ruler) around the part you want to sing or play, and
record: every time the cycle starts again, Studio Pro starts a new take. When you stop, all the
takes are in one **take folder** on the track, playing the last one.

- Right-click the folder > **Takes** to choose a whole take.
- Double-click it (or **Open Takes Editor**) to see every take in its own lane. Click a take to
  use all of it, or **drag across** part of a take to use just that part — the comp lane at the
  top shows which take plays where, and the parts are cross-faded so the joins don't click.
- **Flatten Takes** turns the folder into ordinary regions playing your comp.

Everything is undoable. A take shorter than half a second (stopping just after the cycle
restarted) is left out.

### Record a software instrument

1. Select the **Keys** track, or add a new one with <kbd>Ctrl+Alt+S</kbd>.
2. Choose a sound: open the Library's **Instruments** tab and double-click an instrument or
   preset (Piano, Synth, Sampler, Drum Machine, or a VST3/CLAP plug-in).
3. Arm the track, press <kbd>R</kbd> and play your MIDI keyboard (or Musical Typing).

### Make a beat

1. Add a drums track: **New track** (<kbd>Ctrl+Alt+N</kbd>) > **Drums**.
2. Double-click an empty spot on the track lane to create a one-bar MIDI region, then press
   <kbd>E</kbd> to open it in the editor.
3. In the **Step Sequencer**, click steps to turn them on; each row is one drum pad.

![Step Sequencer](screenshots/step-sequencer.png)

You can also drag a ready-made loop from **Sounds & Loops** in the Library onto a track.

### Studio Pro's sounds and loops

The Library's **Sounds & Loops** tab has a starter library made with Studio Pro's own
instruments and effects:

- **Sounds**: 39 ready-made sounds, each an instrument with its effects: drum kits for house,
  hip hop, trap, rock, funk, pop and lo-fi, basses (sub, acid, wobble, FM, upright), keys and
  organ, pads and strings, leads, brass, plucks, mallets, bells, guitars, and a solo violin, a
  cello and pizzicato strings. Double-click one
  to put it on the selected instrument track (its instrument and effects replace the track's),
  or to make a new track of it; or drag it onto a track or onto empty space.
- **MIDI Loops**: drum grooves in each style (with and without a fill), chord parts and bass
  lines, each with a sound that suits it. Drag a loop onto empty space and it arrives on a new
  track with that sound, ready to play; onto an instrument track, it just adds the notes, to
  play with the sound already there.
- **Audio Loops**, **Drum Hits** and **One-Shots**: the same loops as audio, every drum of
  each drum kit, and one note (C3) of each other sound, as WAV files. Studio Pro records them
  from its own sounds the first time you open the tab (it takes a few seconds and about 80 MB
  in its data folder; the tab shows how far it has got). Click one to hear it. Drag a loop
  onto a track or empty space: its tempo is in its name, so it follows your song's tempo, and
  you can slice it or change its warp mode like any audio. Drag a drum hit onto a **Drum
  Rack** pad, or a one-shot onto the **Sampler**, to play it from the keyboard.

To find a style, click **⏵ Tags** and pick one under **Styles** (House, Hip Hop, Trap, Funk…;
**Lo-fi** is under **Character**): its kits, sounds and loops are listed together.

### Edit what you recorded

- **Move** a region by dragging it (also onto another track). **Trim** by dragging its left or
  right edge.
- **Split** at the playhead with <kbd>Ctrl+T</kbd>; **join** selected regions with
  <kbd>Ctrl+J</kbd>.
- **Loop** a region: drag the top of its right edge (the pointer changes) to the right; the
  region repeats up to where you let go, the last repeat cut short. The bottom of the edge
  still trims. Or right-click > **Repeat** for 2, 4 or 8 times in all, or **Until Next
  Region**. Repeats are ordinary copies you can edit on their own.
- **Duplicate** with <kbd>Ctrl+D</kbd>; **copy/paste** with <kbd>Ctrl+C</kbd>/<kbd>Ctrl+V</kbd>.
- **Fades**: point at an audio region and drag the small square at its top-left corner to the
  right for a fade-in, or the one at its top-right corner to the left for a fade-out. Exact
  values (and the region gain) are in the Inspector under **Region**.
- **Crossfade**: select audio regions that meet (for example after splitting or comping by
  hand), right-click > **Crossfade** and pick Short (10 ms), Medium (50 ms) or Long (250 ms).
  The regions are made to overlap around the cut, using audio the files have there, and one
  fades into the other, so there's no click or jump. Regions that already overlap cross-fade
  over the whole overlap.
- **Transpose** (right-click audio regions): shift the pitch up or down by semitones without
  changing the length, for example to fit a sample or a loop to your song's key. Studio Pro
  writes a new file (the original stays as it was); small steps sound most natural.
- **Reverse** and **Normalize** (right-click audio regions): Reverse plays the audio backwards
  (Studio Pro writes a reversed copy, so the original file stays as it was); Normalize sets the
  region gain so its loudest peak is just below 0 dB.
- **Strip Silence** (right-click audio regions > **Strip Silence…**): splits a region into the
  parts that sound and leaves out the quiet between them, for example the pauses in a vocal or
  the bleed between tom hits. Set the **Threshold** (anything quieter is silence), the
  **Shortest gap** (shorter pauses, like a breath between words, stay in), the **Shortest
  part** (shorter sounds, like a click, are left out), and the **Lead-in** and **Tail** kept
  around each part. The window shows how many parts you'll get as you move the sliders. Nothing
  is rewritten: each part is an ordinary region you can trim back out.
- **Slice to Sampler Track** (right-click an audio region > **Slice to Sampler Track…**): cuts
  a drum loop or a phrase at each hit (**Transients**, with a **Sensitivity** for softer hits)
  or every 1/2, 1/4, 1/8 or 1/16 note, and puts the slices on the keys of a new **Sampler**
  track, from C1 up. Its MIDI region plays them where they were, so it sounds as before; now
  move, delete, repeat or re-pitch the notes to make a new pattern, or play the slices from a
  keyboard. The audio region is muted (unmute it to compare); Undo takes it all back.
- **Make Sampler Instrument** (right-click an audio region): turns one sound (a sung note,
  a pluck, a synth hit, a door slam) into an instrument on a new **Sampler** track. Studio Pro
  finds the note it was recorded at, so that key plays it as recorded and every other key
  plays it higher or lower; a sound with no clear pitch goes on C3. Select the new track and
  play it from your keyboard or the Piano Roll. The recording itself is left as it is.
- **Snap** to the grid is on by default (<kbd>Ctrl+4</kbd> toggles it); choose the grid value in
  the control bar.

For MIDI, open the **Piano Roll** (<kbd>P</kbd>):

![Piano Roll](screenshots/piano-roll.png)

- Click to draw a note, drag to move it, drag its right edge to change its length. Zoomed in, notes show
  their names.
- To draw whole chords, set the menu beside the note lengths from **Single notes** to a chord:
  **Chords: In Key** adds the song key's chord on the note you click (in C major, a click on
  D adds D minor), or pick **Major**, **Minor**, **7th**, **Major 7th**, **Minor 7th**,
  **Sus4** or **Power**. Each chord is one undo.
- Drag the bars in the velocity lane at the bottom to make notes louder or softer.
- **Several regions at once.** Select more than one MIDI region (<kbd>Shift</kbd>-click them
  in the arrangement, on any tracks) and the Piano Roll shows all their notes where they are
  in the song, the others dimmed with their names at their starts ("+ 2 more regions" beside
  the editor's title). Click or drag one of their notes to edit that region: the view stays
  put, so you can line up a bass line with the drums or a verse with its chorus.
- **Lane** (in the toolbar) switches that strip to a controller: **Mod Wheel**, **Sustain
  Pedal**, **Expression**, **Volume** or **Pan**. Click or drag to draw values on the grid
  (the sustain pedal is simply down or up); Alt-click (Option-click) a point to remove it.
  The same menu has the selected note's **pitch bend**, **slide** and **pressure** (MPE, see
  "MPE controllers") and the region's **clip envelopes** (see below).
  Controllers you played while recording show up here too.
- Select notes and press <kbd>Q</kbd> to quantize them to the grid (with no notes selected,
  <kbd>Q</kbd> quantizes the selected regions).
- **Event List** (**List** in the toolbar, or <kbd>Ctrl+Alt+E</kbd>): every note and
  controller of the region as rows in time order, for exact values. Click a value and type
  (a position as bar beat sixteenth tick, such as `2 3 1 0`, or just `2 3`; a note as `G3` or
  a number; a length as beats sixteenths ticks, such as `0 2` for half a beat), or drag it.
  Click a row's **Note** to select that note (in the Piano Roll too; <kbd>Ctrl</kbd>/
  <kbd>Shift</kbd>-click adds to the selection), then **Delete**. **Add Note** and **Add
  Controller** put a new event at the playhead. **All / Notes / Controllers** filters the list.

**Play settings.** Select a MIDI region and look under **Play Settings** in the Inspector:
**Transpose** (semitones), **Velocity** (harder or softer), **Quantize** (a grid the notes are
played on), **Swing** (with Quantize on 1/8 or 1/16, every second step comes later: 50 % is
straight, around 58 % a light shuffle, 66 % a triplet feel) and **Delay** (milliseconds later,
or earlier with a negative value, for a laid-back or pushed feel) change how the region plays
without touching its notes, so you can try a
part an octave down or tighter in time and change your mind later. The region's name shows
what is set ("Bass • -12 st, quantize 1/16") and the Piano Roll says "Plays …". Exported MIDI
files have them applied. **Apply to Notes** writes them into the notes as you hear them;
**Reset** turns them off.

**Chord Trigger.** Select an instrument track and click **Add Chord Trigger** in the
Inspector: every key you play (or every note in a region) becomes a chord. **In Key** plays
the chord of the song's key on that note (in C major, C plays C major, D plays D minor), so
any white key sounds right; or pick Major, Minor, 7th, Major 7th, Minor 7th, Sus4 or Power.
With an arpeggiator too, the chord's notes are arpeggiated: one finger plays a whole
pattern.

**Arpeggiator.** Select an instrument track and click **Add Arpeggiator** in the
Inspector. Held notes and chords then play one note at a time, in time with the song:

- **Mode**: Up, Down, Up and Down, As Played (the order you pressed the keys) or Random.
  **Chord (repeat)** plays all the held keys together on every step instead: rhythmic chord
  stabs from a held chord, or note repeat (drum rolls) on a drum pad; with more than one
  octave each step jumps an octave higher.
- **Rate**: how fast (quarter notes to 32nd notes, with triplets). **Octaves**: how many
  octaves the pattern climbs. **Gate**: how long each note sounds.
- **Latch**: keeps playing the last chord after you let go, until you play new notes.

It works on notes in regions and on what you play live (when the song is stopped it starts
with the first key you press). Untick **Arpeggiator** to hear the notes as they are, or
remove it with ×. Recording a track records the notes you play, not the arpeggio.

**Step input.** Turn on **Step Input** in the Piano Roll's toolbar and, with the song
stopped, play notes on your MIDI keyboard (or click the Piano Roll's keys, or use musical
typing): each one is written at the orange cursor with the **Note length** chosen in the
toolbar, and the cursor moves on when you let go. Keys held together make a chord. **Rest**
skips a step, **Back** goes back one and removes its notes. The region grows if you write
past its end. Each step is one undo.

**Scale guides.** Turn on **Scale** in the Piano Roll's toolbar (it shows the project key):
notes outside the key are shaded, the key's root notes are highlighted, and notes you draw or
move up and down land on the nearest note in the key.

**Transform notes.** The **Transform** menu in the Piano Roll changes the selected notes (or
all of them when none are selected); right-click MIDI regions > **Transform** changes every
note in them. Each is one undo step.

- **Humanize**: moves notes a little earlier or later and changes their velocities a little,
  at random, up to the amounts you set (960 ticks is one beat).
- **Legato**: each note lasts until the next one. **Fixed Length**: every note the grid value
  or a note value.
- **Velocity**: set every note to one value, scale them (120 % makes everything louder), or
  **Ramp** from one value to another for a crescendo.
- **Snap to Key**: notes outside the project key move to the nearest note in it.
- **Double Speed / Half Speed** (a region grows to hold its slower notes) and **Reverse**.
- **Note Chance**: how likely each note is to play each time it comes round (50 %: about
  every other time), for hi-hats and fills that never repeat exactly.
- **Velocity Range**: each time a note plays, its velocity varies by up to this much either
  way, for a more human feel.

Below them, the **MIDI Tools**:

- **Strum** starts each chord's notes one after another (up or down, a 64th or 32nd apart),
  like a strummed guitar.
- **Ornament** adds a **Flam** (a softer copy just before each note) or a **Grace Note**
  a step of the key above or below.
- **Arpeggiate** turns each chord into a run of sixteenths or eighths over its length (up,
  down, up and down, or random).
- **Chop** cuts each note into 2, 3, 4 or 8 repeats; **Glue** joins notes of the same pitch
  that touch or overlap.
- **Connect** fills the gaps between notes with passing notes of the key, a sixteenth apart.
- **Recombine** shuffles, reverses or rotates the pitches while the rhythm stays.
- **Span**: **Staccato** (every note half as long) or **Tenuto** (each until just before the
  next). **Time Warp** makes the notes speed up or slow down towards the end. **Accent
  Beats** makes notes on the beat louder and the others softer.
- **Generate** writes new notes into the region: a **Euclidean** rhythm (so many hits spread
  as evenly as they go over so many steps: 3 in 8 is the tresillo, 5 in 16 a bossa feel), a
  random **Rhythm** on one note, a **Seed** of random notes of the key between two notes, or a
  **Shape**: a melody of the key that rises, falls, arches or waves across the region.
- **Velocity Shaper** draws the velocities between **Softest** and **Loudest** across the
  notes: a **Crescendo**, a **Diminuendo**, a **Swell** (loudest in the middle), a **Dip**
  (softest in the middle) or a **Beat Pulse** (loudest on each beat, softer until the next).
- **Stacks** turns each note into a chord built up from it: **Chords in** the song's key
  (each note gets the key's own chord: in C major, D gets D minor and G gets G major), or a
  **Major**, **Minor**, **Sus4**, **Seventh**, **Major Seventh**, **Minor Seventh**,
  **Power** (fifth and octave) or **Octave**. A melody becomes a line of chords in one click.

**Quantize with feel.** The **Feel** button beside Quantize (in the Piano Roll and the
Inspector, and **Edit > Quantize Options**) sets how notes move:

- **Strength**: 100 % puts notes on the grid; less moves them only part of the way, so some of
  the playing stays.
- **Swing**: pushes every second grid step later. 50 % is straight, 66 % a triplet shuffle,
  75 % a dotted feel. Set the grid to eighths for an eighth-note swing, sixteenths for a
  sixteenth-note one.
- **Quantize note ends**: moves the ends of notes to the grid too.
- **Groove**: quantize to the feel of another part instead of a straight grid. Right-click a
  MIDI region, or an audio region with drums or another rhythmic part, and choose **Make
  Groove Template**: Studio Pro finds where its hits fall (up to four bars, repeats averaged)
  and Quantize then moves notes to those places. Grid steps where the groove has no hit stay
  straight. Grooves are saved with the project; delete one with its × in the Feel menu.

For audio, the **Audio Editor** (Advanced mode) shows the waveform at sample level for precise
trimming and fades, and the warp markers of audio that follows the tempo (see below).

**Bounce in Place** turns a track (right-click its header) or some of its regions
(right-click them) into audio: Studio Pro renders them with the instrument and effects onto a
new audio track right below, with the same fader, pan and sends, and mutes what it bounced.
Use it to commit to a sound, to edit a synth part as audio (Reverse, Crossfade…), or to free
up processing for good.

On an **aux track** (a bus), **Bounce in Place** renders everything playing into it (through
its outputs, sends and other buses) with the bus's own effects, before its fader, onto a new
audio track with the bus's fader, pan and sends, and mutes the bus: one stem for a drum bus or
a reverb return.

**Bounce and Replace** (right-click a track's header) turns the track itself into an audio
track playing its render: it keeps its name, fader, pan, sends, output and group, and loses
its instrument, effects, notes and MIDI clips. Undo brings them back. Aux tracks can't be
replaced, because other tracks still play into them; bounce them to a new track instead.

### Tune your instrument

Add the **Tuner** effect (Library > Effects) to the track your guitar, bass or microphone
comes in on, and open it: play one string or sing one note and it shows the note and how far
off it is, from -50 to +50 cents (green when you're within 3 cents). **Reference A** sets the
pitch you tune to (440 Hz is standard); **Mute While Tuning** silences the track while it's
on. Remove it, or bypass it, when you're done.

### Copy tracks, keep notes

- **Duplicate Track** (right-click a track header, or <kbd>Ctrl+Shift+D</kbd>) puts a copy of
  the track — its sound, settings, automation and regions — right below it. **New Track with
  Same Sound** makes the copy without the regions, ready for a new part.
- **View > Project notes** (<kbd>Ctrl+Alt+J</kbd>) opens a notepad for lyrics, chords and
  ideas. It's saved with the song.
- **Hide tracks** you've finished with to make room: **Track > Hide track**
  (<kbd>Ctrl+Alt+H</kbd>, or right-click a header > **Hide Track**). A hidden track leaves the
  arrangement but still plays and stays in the mixer; a **1 hidden** switch appears above the
  track headers. Click it (or press <kbd>H</kbd>, **View > Show hidden tracks**) to see hidden
  tracks again, dimmed and marked **Hidden**, and right-click one > **Unhide Track** to bring
  it back for good.

**Crop to Cycle.** Set the cycle range around the part you want, select regions and
right-click > **Crop to Cycle**: everything outside the range is removed and what's inside
stays exactly where it was.

**Time edits.** **Edit > Time** works on the cycle range across the whole song, every track
at once (regions are split at its edges, automation, markers, sections and tempo changes
move along): **Insert Silence** opens a gap as long as the range at its start (room for an
extra bar), **Delete Time** takes the range out and closes the gap, **Duplicate Time** plays
it twice, **Cut Time** and **Copy Time** remember it and **Paste Time** opens a gap at the
playhead and puts it there. Each is one undo step.

### Tempo changes, time signatures and markers

Right-click the ruler for **Add Tempo Change Here**, **Add Time Signature Here** and **Add
Marker Here**. **View > Tempo, signatures and markers** (<kbd>Ctrl+Alt+L</kbd>) lists them
all in a side panel:

- **Tempo**: the song's starting tempo and every change, with its bar and beat; drag or type
  a value, move a change to another bar, or delete it with ×.
- **Time Signature**: the starting signature and every change (on a bar line).
- **Markers**: rename a marker by typing its name, move it, jump to it with **Go**, or delete
  it.

Once a song has tempo or signature changes, the ruler shows them. <kbd>Alt+M</kbd> adds a
marker at the playhead; <kbd>Alt+,</kbd> and <kbd>Alt+.</kbd> jump to the previous and next
marker. To jump to a bar, press <kbd>/</kbd> (**Transport > Go to Position…**), type the bar
(and the beat if you like: `49`, or `49 3`) and press Enter.

### Tunings

Studio Pro normally tunes every note in twelve equal steps to the octave with A4 at 440 Hz.
**Edit > Tuning** plays the whole song in another tuning; the built-in pitched instruments
(piano, synths, plucked string, mallet, strings, sampler, granulator) follow it:

- **Just Intonation** (pure thirds and fifths: chords ring without beating, best in one key),
  **Pythagorean** (pure fifths), **Quarter-Comma Meantone** and **Werckmeister III** (tunings
  of Bach's time) keep twelve notes to the octave.
- **Quarter Tones** (24 to the octave), **19** and **31 per Octave**, **Slendro** and **Pelog**
  (Javanese gamelan) and **Bohlen-Pierce** (13 steps to an octave and a fifth) have more or
  fewer notes: each key plays the next step, so the octave is further along the keyboard (24
  keys up with quarter tones).
- **Load Scala File…** uses any tuning in the Scala (.scl) format, the standard for tuning
  files (thousands are free to download).

**Root** chooses the note whose key keeps its pitch (and that the tuning is built on: just
intonation in A for a song in A), and **Reference Pitch** sets A4 (A = 432 Hz, or 415 Hz for
baroque pitch). The tuning is saved with the song; undo puts it back.

To retune just one track, put a **MIDI Microtuner** in its effects (find it in the Library
by typing *MIDI*): choose **Tuning**, **Root** and **Reference** there, or drop a Scala file
on its window. On that track it takes over from the song's tuning; bypass it and the song's
tuning applies again.

### Capture Recording

Played something great while just listening? While the song plays (without recording),
Studio Pro keeps the notes you play on your MIDI keyboard. Press <kbd>Shift+R</kbd> (or
**Transport > Capture as recording**) and they become a region on the track you played,
exactly as if you had been recording. With the cycle on, the last time round is captured.
Starting playback again starts a new capture.

### Beat Generator

Need drums fast? Click **Beat Generator…** at the top of the Library's **Sounds & Loops** tab
(or right-click a Drum Machine track's header > **Generate Beat…**):

- **Style**: Rock, Pop, Hip Hop, House, Funk or Trap.
- **Bars**, and **Complexity**: low plays the bare groove; high adds ghost notes, extra kicks,
  busier hi-hats and longer fills.
- **Fills** every 4 or 8 bars (with a crash after each), **Swing**, and a crash at the start.

**Create** puts the beat at the playhead's bar on the Drum Machine track (or a new one).
Don't like it? **New Variation** replaces it with another take on the same settings. The beat
is an ordinary MIDI region: edit it in the Piano Roll or Step Sequencer like any other.

### Chord Progressions

Stuck for chords? Choose **Track > Chord Progression…** (or **Chord Progressions…** in the
Library's **Sounds & Loops** tab, or right-click an instrument track's header > **Add Chord
Progression…**). It opens in the song's key; change the **Key** and **Major/Minor** if you
like, and the list shows well-known progressions with their chords named in that key (for
example **Pop** in C major is C – G – Am – F, **Epic** in A minor is Am – F – C – G):

- **Each chord** lasts half a bar, one bar or two bars, and the whole progression plays one
  to eight times.
- **Rhythm**: held chords, quarter or eighth notes, off-beat stabs, an arpeggio or broken
  chords (root, fifth, third, fifth).
- **Voicing**: **Smooth** puts each chord in the inversion nearest the one before, so the
  notes move as little as possible, as a pianist would; **Root position** stacks every chord
  from its root.
- **Sevenths** make the chords richer (Cmaj7, G7, Am7); **Bass note** adds each chord's root
  down low.

**Create** puts the chords at the playhead's bar on the selected instrument track (or a new
Piano track called "Chords"). The region is named after its chords and is ordinary MIDI:
change notes in the Piano Roll, or put another instrument on the track. Tick **Bass line on a
new track** and pick a style to get a bass part with them (see below).

### Bass Line

Have chords and want a bass part? Right-click a MIDI region with chords in it (played or
written, held or stabbed) and choose **Create Bass Line…**. The window shows the chords it
found (for example **Follows: Am – F – C – G**); pick a style:

- **Roots**: each chord's root, held. **Driving Eighths**: the root on every eighth note.
- **Root and Fifth**: root, then fifth, every two beats. **Octaves**: eighth notes jumping
  between the root and its octave.
- **Walking**: a note every beat, up through the chord and into the next one from a
  semitone away. **Syncopated**: a pushed, funky rhythm with octave pops.

**Create** writes it on a new **Bass** track (the synth's Deep Bass sound) under the chords,
lined up with the region. It's ordinary MIDI, so change any note you like.

### Save your sounds (channel strips)

Made a sound you like? Right-click the track's header and choose **Save Channel Strip…**,
then name it. Studio Pro keeps the instrument with all its settings, the effects and the
arpeggiator. Your strips are at the top of the Library's **Sounds & Loops** tab:
double-click one to put it on the selected track, or drag it onto empty space for a new
track. Right-click a track header > **Load Channel Strip** works too. Loading replaces the
track's instrument and effects but keeps its fader, pan and sends.

### Freeze heavy tracks

If a big synth or a stack of plug-ins makes playback stutter, right-click the track's header
and choose **Freeze Track**. Studio Pro renders the track's instrument and effects to a file
and plays that instead, so they use no processing; the header shows **Frozen**. Volume, pan,
mute, solo, sends and their automation still work. If you change the track afterwards (a
note, an effect setting, the tempo), it plays live again and the header says **Frozen
(changed)**: choose **Refreeze Track** to render it again, or **Unfreeze Track** to go back to
playing it live for good.

### Shape the song with sections (arrangement)

The thin strip above the ruler is the **arrangement**: label the parts of your song and move
them around as blocks.

- Right-click the strip (or double-click it) and choose **Add Section Here**. Sections start
  on a bar and are 8 bars long (or up to the next section); drag a section's right edge to
  change its length. New sections are named in a typical song order (Intro, Verse, Chorus…);
  double-click one, or right-click > **Name**, to rename it.
- **Duplicate** plays a section twice: everything in it, on every track, is copied right after
  it and the rest of the song moves later.
- **Drag** a section before or after another one to swap the music around, or use **Move
  Earlier** / **Move Later**.
- **Delete Section** removes the section and everything in it; the rest of the song moves up.
- Click a section to select all its regions; **Set Cycle to Section** loops it.

Automation, markers and tempo changes move with the music. Every change is one undo step.

### Change the tempo later

Recorded audio follows the song's tempo: if you speed the song up or slow it down after
recording, your takes are stretched to stay on the same bars and beats, and their pitch doesn't
change. Loops whose file name includes their tempo (for example "Funky Drums 96bpm.wav") do the
same as soon as you import them, and fill exactly their bars. To play a region at its original
speed instead, select it and untick **Follow tempo** in the Inspector. If Studio Pro guessed
a loop's tempo wrong, correct **Original tempo** there. Drum hits and other attacks stay
exactly on their beats; for very large tempo changes (more than about a third), sustained
sounds can start to sound grainy, and re-recording sounds best.

### Match the tempo of a song or loop (Smart Tempo)

Studio Pro listens for the beat of audio you import:

- **The first audio in a new project** sets the project tempo, and its key when the music
  has clear notes. Drop a song or a beat into an empty project and the tempo and key in the
  control bar change to match it; the bars and beats of the grid line up with the music, so
  anything you record or program on top is in time.
- **A loop** (a whole number of bars, such as a 4-bar drum loop) follows the project tempo and
  fills exactly its bars, wherever you drop it.
- **Anything else** keeps its own speed, and a message tells you its tempo.

To match a region later, right-click it and choose **Detect Tempo and Key…**. The window shows
the key it found (with **Set Project Key**) and the tempo; choose **Set Project Tempo** to make the project follow the audio, or
**Follow Project Tempo** to stretch the audio to the project (its pitch stays the same). Leave
**Line up its beats with the grid** ticked to nudge the region (by less than a beat) so its
beats fall on the grid. Some music can be counted two ways (a half-time hip-hop beat at 70 or
140, drum and bass at 87 or 174): use **Half** or **Double** if the tempo is counted the other
way from how you hear it. Audio without a steady beat, such as speech, a pad or a free-time
performance, is left alone.

Audio that follows the tempo is stretched so its pitch stays the same. To have it play faster
and higher (or slower and lower) like a record or tape instead, right-click it and choose
**Tempo Follow Mode > Re-Pitch (Like Tape)**.

The same menu has warp modes for particular sounds, all keeping the pitch:

- **Keep Pitch (Stretch)** (the standard) matches the waveform from moment to moment and
  places every attack exactly: right for most sounds.
- **Beats (Drums)** plays each sixteenth note at its own speed and puts it back on the beat
  when its time comes, so drum hits keep all their punch. Slowed down, each slice stops (with a
  short fade) until the next; sped up, it is cut where the next one starts.
- **Tones (Pitched Sounds)** stretches with a longer window, smoother on voices, bass, pads and
  strings.
- **Texture (Pads & Noise)** lays long grains scattered a little at random: a smooth, cloudy
  stretch for pads, noise, ambiences and textures, where matching waveforms would warble.
- **Complex (Full Mixes)** is a phase vocoder: it keeps every frequency moving smoothly, for
  whole songs and dense material. Sudden attacks restart it so they stay crisp.

Each choice is one undo step and is saved with the region; **Keep Pitch** goes back to the
standard stretch.

**Warp markers** put a moment of the audio exactly on a beat: a drum hit played a little late,
a vocal phrase that drifts, a live recording without a click. Open the region in the **Audio
Editor**: for audio that follows the tempo, thin lines show where the song's beats fall in
the waveform (bars brighter).

- **Double-click** the waveform to put a warp marker on the nearest sixteenth-note line. It
  changes nothing yet.
- **Drag the marker** onto the sound that belongs on that beat. The audio between the marker
  and its neighbours is stretched (or squeezed) to fit; everything beyond the markers either
  side plays as before. Put markers on the hits either side first to hold them in place, then
  drag the one in between.
- **Double-click** or **right-click** a marker to remove it; **Clear Warp Markers** above the
  waveform removes them all.

Adding a marker to audio that doesn't follow the tempo turns **Follow tempo** on at the
song's tempo. Markers are saved with the region, work with every warp mode and with Re-Pitch,
and each change (a whole drag) is one undo step.

**Follow a live player.** **Transport > Tempo Follower** listens to inputs 1 and 2 and, while
the song plays, keeps its tempo with what is played into them: a drummer, a turntable, a
band. It works out the tempo every second from the last eight seconds and glides the song
towards it; of that tempo, its half and its double it takes the one nearest the song's, so
it never jumps to double time, and it ignores anything without a steady pulse. Everything
it changes is one undo step. Click it again to stop following.

### Your song's audio files (Project Audio)

**File > Project Audio…** lists every audio file in the project: its length, format, size on
disk and how many regions use it. **Select** selects the regions playing a file. Files marked
**Unused** (left over from deleted takes or regions) can be taken out of the project with
**Remove Unused**; they stay in the project folder, and Undo brings them back. A file marked
**Missing** (moved or deleted outside Studio Pro) can be found again with **Locate…**: pick
the file and a copy goes into the project folder, so its regions play again.

### Undo anything

<kbd>Ctrl+Z</kbd> undoes and <kbd>Ctrl+Shift+Z</kbd> redoes — there is no limit. **Undo
history** (<kbd>Ctrl+Alt+Z</kbd>) lists every step; click one to jump back to it.

### Save

Press <kbd>Ctrl+S</kbd>. A project is a folder ending in `.studiopro` that contains everything
the song needs. Studio Pro also autosaves every two minutes, and if the app or computer
crashes, it offers to recover your work the next time it starts.

### Jam in the Session view

Press <kbd>Tab</kbd> to switch to the **Session view**:

![Session view](screenshots/session-view.png)

Each track has a column of clip slots and each row is a **scene**. Click a clip to launch it —
it starts on the next bar so everything stays in time. Launch a whole row with the scene button
on the right, and **Stop All Clips** to stop. Turn on **Record to Arrangement** to capture your
performance as regions in the Arrangement. Right-click a region in the Arrangement and choose
**Copy to Session Clip** to use it here.

**Record straight into a slot.** Right-click an empty slot on an audio or software instrument
track and choose **Record into Slot**. An audio track records its input (it's armed for you);
an instrument track records what you play on your MIDI keyboard. While the song plays,
recording starts at the next launch point (the next bar, unless you changed **Clip Launch
Quantization**); while it's stopped, the song starts from the beginning of the bar the playhead
is in, after the count-in if it's on. The slot turns red while it records. Click it (or
right-click > **Stop Recording**) to stop at the next bar: the new clip starts playing in a loop
right away, so you can keep layering parts on other tracks. **Recording Length** in the same
menu makes recordings stop by themselves after 1, 2, 4, 8 or 16 bars (or **Until Stopped**, the
usual). A clip playing on that track stops when the recording starts. Turn **Cycle** off first:
it would loop the recording. One **Undo** takes the new clip away.

**Add notes to a playing clip.** Right-click a MIDI clip and turn on **Overdub Notes**: while it
plays, every note you play on its track is added where you played it in the loop and is heard
from the next pass on, so you can build up a beat or a part a layer at a time. The clip gets a
red outline while overdubbing. Turn it off in the same menu (stopping the clip turns it off
too); **Undo** takes back what you added.

Right-click a clip for more:

- **Launch Mode**: **Toggle** (click to start, click again to stop), **Trigger** (clicking a
  playing clip starts it again), **Gate** (it plays while you hold the mouse button on it) or
  **Repeat** (while held, it starts again every bar: a stutter).
- **Legato**: a clip launched while another plays on its track carries on from where that one
  had got to instead of starting at its beginning (switch between variations of a part
  without losing your place).
- **Follow Action**: what happens once the clip has played: stop, play again, or move to the
  previous, next, first, last, any or any other clip of the track. **Sometimes Instead** and
  **How Often Instead** pick a second action taken some of the time, and **After** sets when
  (the clip's length, or 1 to 8 bars). Chains of clips with follow actions make a song that
  plays itself and never repeats exactly.

Right-click a scene's launch button to give it its own **tempo** (**Set Tempo on Launch**, then
drag the BPM) or **time signature**: launching the scene changes the song to it, so a set can
move from a 90 BPM verse to a 128 BPM drop with one click.

**When clips start.** Launched clips start on the next bar. **Transport > Clip Launch
Quantization** changes that for the whole song: right away, every 2, 4 or 8 bars, or on the
next half, quarter, eighth or sixteenth note. A clip can have its own (right-click it >
**Launch Quantization**; **Song's Setting** goes back to the song's).

**Scenes that move on by themselves.** Right-click a scene's launch button > **Follow
Action** to have it launch the **Next Scene** (or the previous, first, last, any or any other
scene, play again, or stop) once it has played, and **After** for how long (its longest clip,
or 1 to 16 bars). Chain scenes this way and the song arranges itself.

**Keys for clips, scenes and the mixer.** Right-click a clip, a scene's launch button, a
track's stop button (■) or a mixer channel's **M**, **S** or **R** and choose **Map to Key**,
then press a key: it then launches that clip (a playing one stops, as a click would),
launches the scene, stops the track, or switches mute, solo or record. **Remove Key Mapping**
in the same menu takes it off.

**MIDI pads and buttons for them.** The same menus have **Map to MIDI**: choose it, then hit a
pad, press a key or push a button on your MIDI controller (Esc cancels). From then on that
note or button does it, from any connected controller. A mapped note no longer plays the
instrument, so the pads you use for launching stay silent. A button that sends a controller
works on the press (any value above 0); the release does nothing. A clip, scene or button can
have a computer key and a MIDI mapping at the same time; **Remove MIDI Mapping** takes the
MIDI one off. Both are saved with the song.

---

## 3. Using plug-ins

### Built-in instruments and effects

Studio Pro includes everything you need for a complete song:

- **Instruments**: Piano, Electric Piano, Subtractive Synth, FM Synth, Wavetable, Meld, Plucked String, Mallet, Strings (bowed, hammered or plucked), Sampler (drag your own sample files onto
  it), Granulator (drop a sound on it), a 16-pad Drum Machine and a 16-pad Drum Rack (drop your own
  samples on its pads).
- **Effects**: Channel EQ, EQ Three, Compressor, Glue Compressor, Multiband Compressor, Drum Buss, Limiter, Color Limiter, Noise Gate, Transient Shaper, Re-Enveloper, Reverb, Shimmer Reverb, Hybrid Reverb, Delay
  (synced to the tempo), Echo, Grain Delay, Filter Delay, Gated Delay, De-esser, Noise Reduction, Exciter, Chorus, Ensemble, Phaser, Flanger, Tremolo, Pattern Gate, Beat Repeat, Looper, Spectral Freeze, Spectral Delay, Spectral Resonator, Spectral Blur, Auto Filter, Frequency Shifter, Vocoder, Resonators, Corpus, Pitch Shifter, PitchLoop89, Distortion, Amp, Dynamic Tube, Tape, Vinyl Distortion, Erosion, Roar, Bitcrusher, Pitch Correction, Tuner, Analyzer, Utility and Stereo Imager and Align Delay, the Audio Effect Rack, and the modulators LFO,
  Envelope Follower, Shaper and MIDI Expression Control.
- **MIDI effects** (for instrument tracks): MIDI Pitch, MIDI Scale, MIDI Velocity, MIDI Random, MIDI Note
  Length, MIDI Note Echo, MIDI CC Control, MIDI MPE Control, MIDI Microtuner, MIDI Melodic Steps
  and MIDI Rhythmic Steps.

**Modulation effects** move the sound over time. **Phaser** sweeps notches through it (more
**Stages** for a deeper, more vocal sweep; **Feedback** makes it sharper); **Flanger** is the
"jet plane" sweep of a very short delay (negative **Feedback** sounds hollow and metallic);
**Tremolo** pulses the level with a Sine, Triangle or Square shape, free or with **Sync** set
to a note value so it pulses in time with the song. Set Tremolo's **Stereo** to 180° (or pick
the **Auto-Pan** preset) and it moves the sound from side to side instead. On Phaser and
Flanger, **Stereo** sweeps the two sides apart for width.

**Pattern Gate** chops the sound on and off in a rhythm locked to the song, the "trance
gate" on pads and synths. Its window shows 16 steps: click a step to turn it on (the sound
plays) or off (silenced). **Rate** is the length of a step (1/16 by default; triplets too),
**Steps** how many of the 16 make the pattern, **Gate** how much of an "on" step sounds
(lower it for choppier steps), **Depth** how far "off" steps go down (100 % is silent), and
**Attack** and **Release** soften the edges. Try **Trance Gate**, **Offbeat Pump** or
**Stutter**.

**Beat Repeat** catches a slice of the sound on the beat and repeats it: the stutters, rolls
and glitches of electronic music. Every **Interval** (a bar by default), **Offset**
sixteenths into it, it takes one **Grid** of what's playing and repeats it until **Gate**
sixteenths have passed. **Chance** makes it happen only sometimes, **Variation** picks a
different grid each time, **Decay** makes each repeat quieter, and **Mode** either replaces
the sound while it repeats (**Insert**) or plays over it (**Mix**). Try **End of Bar Roll**
on drums, or **Build-Up Roll** before a drop.

**Ensemble** is a richer chorus: **Classic** is two gently detuned copies, **Ensemble**
three swept a third of a cycle apart (the lush sound of vintage string machines), and
**Vibrato** one copy heard on its own so the pitch itself wavers (set Mix to 100 %). **Rate**
and **Amount** set the movement, **Width** how differently the two sides move, and
**Warmth** takes the edge off. Try **String Ensemble** on a pad or **Vibrato** on a keyboard.

**Looper** works like a looper pedal. Put it on a track you're playing into (turn on the
track's monitoring), open its window and press **Record**, play a phrase, then **Play** to
loop it or **Overdub** to keep looping while you add layers on top; **Stop** stops the loop
(it's kept) and **Clear** empties it. With the song playing and **Bar Lock** on, the loop is
rounded to whole bars so it stays in time. **Feedback** below 100 % lets older layers fade on
each overdub pass, **Speed** plays it slower or faster (lower or higher), **Reverse**
backwards, **Level** is the loop's volume and **Monitor** lets what you play through. You can
also map its Mode to a foot switch or MIDI controller with MIDI Learn.

**Spectral Freeze** holds a moment of sound and keeps it sounding: turn on **Freeze** while
a chord, a sung note or a hit plays and that instant goes on as a sustained, shimmering
texture (every note in it at its own pitch) until you turn Freeze off. **Fade** glides into
and out of the frozen sound, **Smear** blurs it, **Level** sets its volume and **Mix**
blends it with what's playing. Automate Freeze, or map it to a pedal with MIDI Learn, to
catch moments while you perform. It delays the sound by 4096 samples, compensated
automatically.

**Spectral Delay** is an echo that works on each frequency separately. Set the echo with
**Time** (or **Sync** it to the song) and **Feedback**, then shape it: **Tilt** delays the highs
more than the lows (or the reverse, turned left), so each echo smears into a rising or
falling sweep; **Spray** scatters the frequencies' times for a diffuse, granular echo;
**Shift** moves each repeat up or down in frequency so the feedback climbs or falls; **Low Cut**
and **High Cut** choose which frequencies echo. It adds no delay to the dry sound.

**Spectral Resonator** makes any sound ring at a note: drums, voices or noise become tuned,
sustained tones. Pick the note with **Pitch** (and **Fine**), how many partials ring with
**Harmonics**, and how long with **Decay**. **Stretch** pulls the partials apart or together
(bell-like and metallic), **Brightness** favours the high or low ones, **Spread** lets each
partial gather more of the sound around it (more ring from noisy sounds), **Stereo** spreads
alternate partials to the sides. Automate Pitch to play a melody with a drum loop.

**Spectral Blur** smears the frequencies between **Low** and **High** into a cloud, a reverb
made of the sound's own spectrum: vocals get a glowing halo, a piano becomes a pad.
**Halo** is how long the cloud takes to fade; **Residual** keeps some of the clear sound in
that range; **Freeze** holds the cloud as it is for as long as you like; **Width** gives each
side a different cloud. Frequencies outside the range pass untouched. It delays the sound by
1024 samples, compensated automatically.

**Auto Filter** sweeps a filter up and down: choose **Low-pass** (darker), **Band-pass**
(wah) or **High-pass** (thinner), set the **Cutoff** and **Resonance** (a ringing peak at the
cutoff), and **LFO Depth** for how many octaves it moves. Set **Sync** to a note value to lock
the sweep to the song (a **Saw Up** synced to 1/1 rises over every bar, ready for a build-up);
**Random** jumps to a new cutoff each step. **Envelope** opens the filter as the sound gets
louder (negative values close it), the classic auto-wah: try the **Envelope Funk** preset on a
clavinet or a funky guitar, **Wobble Bass** on a synth bass.

**Frequency Shifter** moves every frequency in the sound up (**Shift Up**) or down (**Shift
Down**) by the same number of Hz. A shift of a few Hz mixed with the dry sound (**Mix** at
50 %) gives a slow, swirling phase; set **Right Side** to **Opposite** for width (**Wide
Shimmer**). Larger shifts make notes clangorous and bell-like, because the harmonics no longer
line up. **Ring Mod** produces both directions at once, the classic ring modulator: around
30-100 Hz on a voice it is the **Robot Voice**.

**Vocoder** makes another sound talk: put it on a vocal and the voice's vowels and consonants
are imposed on the **Carrier**. **Robot** is a built-in buzz on **Note** (the classic robot
voice; a lower note sounds bigger), **Noise** gives a whisper, and **Sidechain** uses another
track (a synth playing chords) as the carrier: in Advanced mode, right-click the Vocoder's
slot > **Sidechain** and pick an aux bus the synth is sent to, for the vocoded-synth choir.
**Formant** makes the "mouth" smaller (up) or bigger (down), **Unvoiced** lets the "s" and
"t" sounds through, **Attack** and **Release** set how quickly it follows the voice.

**Resonators** are five tuned resonators, like strings that ring along with whatever passes
through: a drum loop, noise or a voice turns into a pitched, chord-like texture. **Note** is
the first one's pitch and **II** to **V** are the others, in semitones from it (a chord);
**Decay** is how long they ring, **Color** how bright, **Width** spreads them across the
stereo field. Try **Major Chord** or **Sus Shimmer** on a drum loop, **Dark Drone** on noise.

**Corpus** sends the sound through a resonant physical object that rings in sympathy:
**Body** picks a **Beam**, **Marimba** bar, **String**, drum **Membrane**, **Plate**, closed
**Pipe** or open **Tube**, and **Note** tunes it. Drums become tuned percussion, noise turns
to metal, a voice sounds struck. **Decay** is how long it rings, **Brightness** how strong its
upper modes are, **Inharmonics** stretches them (more metallic) or squeezes them,
**Position** is where it's struck, and **Width** detunes the two sides for space.

**Pitch Shifter** plays the sound higher or lower without changing its speed: set
**Semitones** (up to two octaves either way) and **Fine** in cents. With **Mix** at 50 % it
adds a harmony to the original (**Fifth Above**, **Fourth Below**); **Octave Down** and
**Monster** thicken or darken; **Doubler** shifts the two sides a few cents apart (**Stereo
Spread**) for a wide, double-tracked sound. A longer **Window** suits low and sustained
sounds, a shorter one quick, percussive ones. It delays the sound by 50 ms, which Studio Pro
compensates for automatically.

**PitchLoop89** is two pitch-shifting delays in the spirit of the 1980s digital
harmonisers. Voice **A** (on the left) and **B** (on the right; **Spread** sets how far apart)
each delay the sound by their **Delay** and move it by their **Pitch**; with **Feedback** each
repeat goes round again, so echoes climb or fall in steps (**Climbing Octaves**, **Falling
Fourths**). **Jitter** wanders the delay times, **Flutter** wobbles the pitch like an old
machine and **Crush** gives the grain of early converters. **Freeze** stops listening and loops
the last **Loop** of each voice's memory: change Pitch while it loops to play it like a
sampler.

Each has presets. Open a plug-in's window by clicking its slot in the Inspector or mixer. To
take an effect off a track, click the **×** beside it (or **Remove** in its window); Undo
brings it back. **Bypass** turns it off without removing it.

### Real spaces (Hybrid Reverb)

**Hybrid Reverb** puts a sound in a real-sounding space. **Space** picks it: **Small
Room**, **Wood Room**, **Chamber**, **Plate**, **Concert Hall** or **Cathedral**, each an
impulse response (the space's own echo pattern) that Studio Pro builds itself, with early
reflections and a tail whose highs fade before its lows. **Blend** mixes in an algorithmic
reverb for a longer or adjustable tail (**Decay**, **Damping**); **Pre-Delay** separates the
sound from its reverb; **Low Cut** and **High Cut** keep the reverb out of the bass and the
harsh top. Use it on an aux (send) track with Mix at 100 %, or straight on a track. It delays
the sound by 256 samples, which Studio Pro compensates for automatically.

### Shimmering tails (Shimmer Reverb)

**Shimmer Reverb** is a reverb whose tail rises in pitch, the glowing, choir-like wash of
ambient guitars, pads and vocals. **Shimmer** sets how much of the tail is shifted and fed back
(more makes higher layers bloom), **Pitch** chooses an octave up, a fifth up, two octaves up
or an octave down (darker), **Tone** how bright those layers are, **Size** the room, and
**Mix** how much of it you hear. Put it on an aux (send) track with Mix at 100 % to share it,
or straight on a pad. Try **Ethereal**, **Ambient Wash** or **Fifths Cathedral**.

### Clean up noisy recordings (Noise Reduction)

**Noise Reduction** turns down steady background noise (hiss, hum, a fan, the room) under a
voice or an instrument, which is ideal for podcasts and home recordings. There's nothing to
teach it: it listens for the quietest level in each frequency band over the last second and
a half (the pauses between words) and treats that as the noise. **Reduction** is how far the
noise is turned down (12 dB is natural; much more can sound watery), **Sensitivity** how much
above the noise a sound must be to be kept (raise it if noise still comes through, lower it
if quiet word endings get lost). Turn on **Listen to Noise** to hear only what is being taken
out: it should be noise, not voice. It delays the sound by 2048 samples, which Studio Pro
compensates for automatically. Give it a second or so of audio to learn the noise.

### Electric Piano

The **Electric Piano** models the classic electric pianos: a hammer strikes a **Tine** (round
and bell-like) or a **Reed** (more nasal and biting), heard through a pickup. **Bell** is the
bright metallic ping at the start of each note, **Bark** how much harder playing makes it
growl, **Decay** how long notes ring (low notes ring longer, as on the real thing), and the
built-in **Tremolo** wobbles the level (turn on **Auto Pan** to swing it from side to side, as
in a suitcase model). Try **Tine Piano**, **Suitcase Tremolo**, **Barking Tines** or **Reed
Piano**.

### FM Synth

The **FM Synth** makes the glassy, bell-like and percussive sounds of classic FM keyboards:
electric pianos, bells, punchy basses, brass and organs. It has four **operators** (simple
sine-wave oscillators). Some are heard (carriers); others bend the pitch of the ones they
feed so fast that it turns into brightness (modulators). The **Algorithm** decides which is
which: **Stack** has 4 feed 3 feed 2 feed 1, **Two Pairs** two separate pairs, **Organ** all
four heard side by side. Each operator's **Ratio** is its pitch as a multiple of the note's
(whole numbers sound harmonic, others like bells), **Level** how loud or how bright it is,
and its own envelope, so a modulator that decays quickly gives a bright attack that mellows,
just like a struck note. **Feedback** makes operator 4 buzzier. Start from a preset:
**Electric Piano**, **Bell**, **FM Bass**, **Brass**, **Organ**, **Glass Pad** or **Pluck**.

### Wavetable synth

The **Wavetable** synth plays through wavetables: sets of waveforms you sweep through with
**Position**, so the tone can move while a note plays. **Basic Shapes** goes from a sine
through a triangle and a saw to a square; **Harmonic Sweep** from pure to bright; **Vowels**
through "ah", "eh", "ee", "oh", "oo"; **Pulse Width** from a hollow square to a thin pulse;
**Digital** through harsh, stepped spectra. **Position Env** moves Position as each note
plays (the Mod envelope), and **LFO to Position** sweeps it slowly for pads that evolve.
**Unison** stacks up to four detuned copies of each oscillator (**Unison Spread**), spread
across the stereo field, for big leads and pads. Then a filter with its own envelope amount,
and the volume envelope. Try **Supersaw Lead**, **Evolving Pad**, **Talking Bass** or **PWM
Strings**.

**Your own wavetables.** Right-click **Osc 1 Table** (or **Osc 2 Table**) and choose **Load
Your Own Wavetable…**, then pick any sound: Studio Pro takes eight of its cycles of 2048
samples (a wavetable file, made of such cycles back to back, keeps its own) and that
oscillator plays them, swept by **Position** like the built-in tables. The window says which
oscillator plays your own; it's saved with the song, and **Use the Built-in Tables Again** in
the same menu takes it off.

### Meld

**Studio Meld** plays two engines, **A** and **B**, at once. Each has an oscillator **Type**
with two macros, **Shape** and **Tone**, that mean what suits it: **Basic** (Shape sweeps sine,
triangle, saw and square; Tone adds a sub-octave), **Swarm** (seven saws: Shape spreads them,
Tone brings in all but the middle one), **Harmonic FM** (Shape picks the ratio, Tone the
amount), **Fold** (a wavefolder: Shape is the drive, Tone makes it uneven), **Noise** (noise
tuned to the note: Shape from breathy to pitched), **Bitgrunge** (crushed and held) and
**Shepard** (octaves that seem to rise for ever as Shape moves). Each engine has its own
**Pitch**, **Level**, low-pass filter and envelope, so one can be a slow pad under the other's
plucky attack. The **LFO** moves both Shapes. Each note bends and slides on its own MIDI
channel, so with an MPE controller (set **Bend Range** to 48) every finger shapes its own
note; slide (controller 74) moves Shape.

### Plucked String

**Plucked String** is a modelled string rather than a recording: every note is a fresh pluck
that rings and fades like the real thing, so repeated notes never sound identical. **Decay**
is how long it rings, **Brightness** how much top end it keeps as it fades, **Pick Position**
where along the string it's plucked (near the end: thin and twangy; towards the middle:
round), **Hardness** how sharp the pick is, and **Body** adds the warmth of a wooden
instrument. Presets: **Acoustic Guitar**, **Harp**, **Koto**, **Plucked Bass**, **Muted
Pluck** and **Bright Steel**.

### DJ-style EQ (EQ Three)

**EQ Three** splits the sound into **Low**, **Mid** and **High** at two crossover
frequencies (**Low/Mid** and **Mid/High**) and gives each band a gain from +6 dB down to
nothing, plus an on/off switch (**Low On**, **Mid On**, **High On**) that kills the band
outright, for DJ-style mixing and quick cuts: kill the bass of one track while another's
comes in, or keep only the mids for a telephone sound. With every band at 0 dB it leaves the
sound exactly as it was.

### Characterful echoes (Echo)

**Echo** is a delay with the character of tape and analog echo units. Set the time with
**Sync** (a note value) or **Time** (milliseconds, with Sync off) and how many repeats with
**Feedback**. **Modulation** makes the repeats waver like tape, **Drive** makes each repeat
warmer and grittier, **High Cut** and **Low Cut** darken or thin them as they fade, **Stereo
Offset** sets the right side's time a little apart for width, and **Reverb** smears the echoes
into a space. **Ducking** keeps the echoes down while you sing or play and lets them swell in
the gaps, so a vocal stays clear: try **Ducked Vocal Echo**, or **Dub Delay** for long,
darkening repeats.

### Make drums hit harder (Drum Buss)

Put **Drum Buss** on a drum track or a drum group. **Drive** pushes it into gentle
saturation, **Crunch** distorts only the highs for snap and sizzle, **Damp** rounds off the
top, **Transients** makes hits punchier (up) or softer (down), **Boom** adds a tuned low-end
resonance at **Freq** that the kick sets ringing for **Decay** (tune Freq to the kick's
note), and **Comp** glues it all together. Try **Punchy Drums**, **Big Boom Kick** or
**Crunchy Breaks**.

### Glue a mix together (Glue Compressor)

The **Glue Compressor** is a bus compressor in the style of classic mixing consoles: put it on
the master, a drum group or a band bus to make the parts sit together. **Threshold** sets
where it starts, **Ratio** is 2:1 (gentle), 4:1 or 10:1, **Attack** and **Release** come in
fixed steps, and **Auto** release recovers quickly after short peaks and slowly after long
loud passages. **Range** limits how far it can ever turn down, **Mix** blends in the
uncompressed sound (parallel compression), **Makeup** brings the level back up and **Soft
Clip** rounds off any peaks instead of letting them clip. A gentle 1-3 dB of reduction is
usually plenty. Try **Mix Glue**, **Drum Bus Smack** or **Loud and Safe**.

### Granular echoes (Grain Delay)

**Grain Delay** makes its echo out of short grains of sound, each of which can be pitched and
scattered in time. **Pitch** moves the echo up or down (an octave up gives shimmering
trails), **Random Pitch** detunes each grain by a random amount, **Spray** scatters the grains
up to half a second around the delay time for clouds and smears, **Frequency** is how many
grains a second (low: grainy and stuttery, high: smooth), and **Feedback** sends the grains
round again. Set the time with **Sync** or **Time**. Try **Octave Trails**, **Cloud** or
**Glitch Shower**.

### Three echoes at once (Filter Delay)

**Filter Delay** is three delays in one: **Left** (fed by the left side), **Center** (both)
and **Right** (the right side). Each has its own **Time** (or **Sync** to a note value),
**Feedback**, a band-pass **Filter** and **Width** that colour its repeats (narrow and high
for a telephone echo, low for dark dub echoes) and a **Level** (all the way down turns it
off). **Dry** is the level of the untouched sound. Try **Stereo Bounce**, **Dub Sides** or
**Telephone Echo**.

### Echoes in a rhythm (Gated Delay)

**Gated Delay** only echoes what plays on the steps of its pattern that are on, so the
echoes fall in a rhythm of their own while the dry sound plays on untouched: rolling
offbeat echoes, a throw on the last step of every bar (**End of Bar Throw**), echoes only on
the beats. Click the numbered steps to turn them on or off; **Steps** sets the pattern's
length and **Rate** a step's. **Sync** (or **Time**) and **Feedback** set the echo, **Tone**
darkens the repeats and **Ping Pong** bounces them between the sides. The pattern lines up
with the bars while the song plays.

### Granulator

The **Granulator** plays a sound as a cloud of tiny overlapping grains, so any recording (a
voice, a field recording, a single note) becomes a pad, a texture or a frozen moment you can
play on the keyboard. Drop an audio file on its window (until you do, it plays a built-in
chord). **Position** picks where in the sound the grains come from; **Scan** moves through it
while you hold a key (100 % plays it at its own speed, slower stretches it out, negative goes
backwards). **Spray** scatters the grains around that point for a softer, blurred cloud;
**Grain Size** and **Density** set how long the grains are and how many start each second
(short and many: buzzy and glittering; long and few: smooth). **Variation** detunes each
grain a little, **Stereo** spreads them across the sides. Notes play the sound at its own
pitch on C3; **Transpose** moves everything. **Use Built-in** goes back to the built-in chord.

### Modulators

A modulator moves a setting of another device on the same track, over and over. Add one from
the Library's effects, then in its window click **Choose Setting** and pick a device and one
of its settings; **Stop Moving It** lets it go. The setting then moves between **Min** and
**Max** (parts of its own range; Min above Max turns it upside down), and its own knob no
longer sets it.

- **LFO** sweeps it with a wave (**Sine**, **Triangle**, **Saw Up** or **Down**, **Square**,
  **Random Steps** or **Smooth Random**), at a **Rate** in Hz or in time with the song
  (**Sync**: a note value or a few bars, lined up with the bars). **Phase** shifts the wave:
  two LFOs half a cycle apart move two settings in turn.
- **Envelope Follower** moves it with the track's level: a filter that opens on every drum
  hit, or (upside down) something that ducks when the sound gets loud. **Gain** sets how
  much it reacts, **Rise** and **Fall** how fast.
- **Shaper** steps it through eight **Points** of your own in time with the song, gliding
  between them with **Smooth**: a gate pattern, a rising staircase over two bars.
- **MIDI Expression Control** (for instrument tracks) moves it with how you play: the
  **Velocity** of the last note, the **Mod Wheel**, **Pitch Bend**, **Expression**, **Slide**,
  the **Key** played, or a **Random** value for each note. **Curve** bends the response.

### Racks

A rack holds chains of built-in devices side by side. Find **Audio Effect Rack** and **MIDI
Effect Rack** among the effects and **Instrument Rack** among the instruments. In its window:

- **+ Chain** adds a chain. Every chain gets the same sound (or notes) and the rack mixes
  them: a heavily compressed chain beside an untouched one is parallel compression; a
  reverb-only chain beside a dry one is a send in a box. Each chain has its own **Volume**,
  **Pan**, **Mute** and **Solo**.
- **+ Device** adds a device to the end of a chain (◀ ▶ move it, × removes it, **On** switches
  it off). Its settings are below it; they automate, MIDI-learn and map to keys like any
  knob.
- In an **Instrument Rack** each chain plays its own instrument (with MIDI effects before it
  and audio effects after), over its own **Keys** and **Velocity** range: two chains over the
  same keys layer two sounds; side by side they split the keyboard (bass on the left hand,
  piano on the right); velocity ranges switch sounds when you play harder.
- A **MIDI Effect Rack** runs chains of MIDI effects side by side and plays what they all
  play: a chain as played beside a chain an octave up doubles every note.
- **Macros**: right-click any device setting > **Map to Macro** and the macro moves it (its
  knob then shows which macro). One macro can move many settings at once: a single "Build"
  knob opening a filter, adding drive and reverb. **Store Variation** remembers all eight
  macros; click a variation to go back to it (right-click to delete).

Chains with latency (a Color Limiter, a Pitch Shifter) are delayed to line up, and the rack
reports the difference. Racks don't hold plug-ins or other racks.

### Drum Rack

The **Drum Rack** is a 16-pad drum instrument for your own samples. Drop an audio file on a
pad in its window to make that pad play it (drop several and they fill the pads after it),
or select a pad and use **Choose Sound…**. Drum hits from the Library's **Sounds & Loops**
tab (under **Drum Hits**) can be dragged straight onto a pad. Pads you haven't filled play the Drum Machine's
built-in kit, so a beat plays from the start. Pads are on the same notes as the Drum
Machine (C1 to D#2), so beats move between the two. Click a pad to hear it and edit it:
**Level**, **Pan**, **Tune**, **Decay** (fades the sound out over that time; all the way
up plays it to the end), **Start** (skips into the sound) and **Choke** (pads in the same
group cut each other off, like an open and a closed hi-hat; the hats start in group A).
**Clear Pad** takes your sound off a pad.

**Pad effects.** Right-click a pad > **Pad Effects** > **Add Effect** to put an effect on that
pad alone: reverb on the snare only, drive on the kick, a bitcrusher on the hats. Select the
pad to see its effects' settings under its own (switch one **Off**, or × to remove it); they
automate like any knob. If a pad effect delays the sound (a limiter looking ahead), every pad
is delayed to match so the kit stays together.

### Mallet

**Mallet** is struck, tuned percussion made by physical modelling: each note strikes a
resonant **Body** (a marimba bar, a metal beam, a plate, a drum membrane, a pipe, a tube or a
string) tuned to the note. **Hardness** is the mallet (soft and round, or a bright click),
**Noise** adds a scraped, breathy part to the strike, and **Decay**, **Brightness**,
**Inharmonics** and **Position** shape how the body rings. Play harder for a brighter strike.
**Release** damps a note when you let go (turn it all the way up to let notes ring on). Try
**Marimba**, **Vibraphone**, **Glockenspiel**, **Steel Drum**, **Kalimba**, **Tubular
Bells**, **Wood Block** or **Gong**.

### Strings

**Strings** is a string played with a bow, a hammer or a plectrum, made by physical modelling:
each note is a string tuned to the note, heard through an instrument **Body** (**Violin**,
**Cello**, **Guitar**, **Piano** or **None**; **Body Amount** is how much). Choose how it is
played with **Exciter**:

- **Bow** keeps the note sounding for as long as you hold the key, as a violin does.
  **Pressure** is how hard the bow presses (light: airy and thin; heavy: gritty), **Bow
  Speed** how fast it moves (louder), and **Attack** how long the bow takes to get going
  (turn it up for slow, swelling notes).
- **Hammer** (a dulcimer) and **Plectrum** (pizzicato, a harpsichord) set the string ringing
  once. **Hardness** is the hammer or plectrum: soft and round, or bright.

**Position** is where along the string it is played: near the bridge sounds thin and bright,
towards the middle round and soft. **Damping** makes the higher overtones die away sooner (a
darker sound), **Decay** is how long the string rings once it's left alone, and **Stiffness**
stretches the overtones apart as a piano's thick strings do (a metallic edge). **Vibrato**
sways the pitch at **Vibrato Rate**, coming in just after the note starts; the mod wheel adds
more, and the pitch-bend wheel bends up to two semitones. **Release** damps the string when
you let go (turn it all the way up to let notes ring on). Play harder to bow faster or strike
harder. Try **Violin**, **Fiddle**, **Cello**, **Double Bass**, **Slow Strings**,
**Pizzicato**, **Dulcimer** or **Harpsichord**, or the **Solo Violin**, **Warm Cello** and
**Pizzicato Strings** sounds in **Sounds & Loops**.

### Tame harsh "s" sounds (De-esser)

Put the **De-esser** on a vocal track, after any EQ that brightens it. Lower the
**Threshold** until the **GR** meter moves on the "s", "sh" and "t" sounds but not on the rest
of the voice; **Range** is the most it turns them down. Turn on **Listen** to hear only the
highs it reacts to, and move **Frequency** to where the hiss is harshest (around 5 kHz for
deeper voices, 7-8 kHz for brighter ones), then turn Listen off. **Split** (the default) turns
down only those highs; **Wideband** turns the whole voice down for a moment, which can sound
more natural on some voices. With nothing to turn down it leaves the sound untouched.

### Punchier or softer drums (Transient Shaper)

The **Transient Shaper** changes the shape of each hit rather than its level, so it needs no
threshold: it works the same on a quiet ghost note and a loud accent. Turn **Attack** up for
more punch and snap at the start of each hit, down to soften it (a harsh pick or a clicky
kick). Turn **Sustain** down to shorten what rings on after the hit (tighter drums, less room)
or up to bring out the room and the ring. **Attack Length** is how long the start counts as
the start (shorter for clicks, longer for a fuller thump); **Sustain Length** is how long the
tail is followed. A steady sound such as a held pad passes through unchanged. Try **Punchy
Drums** on a drum bus, **Tight Drums** on a roomy kit or **Snappy Snare** on a snare.

### Reshape lows, mids and highs (Re-Enveloper)

**Re-Enveloper** is like a Transient Shaper for three bands at once. It splits the sound at
**Low/Mid** and **Mid/High**; each band's **Amount** pushes its envelope one way or the
other. Up exaggerates it: attacks jump out and tails fall away (a punchier kick, tighter
hi-hats, drier drums). Down flattens it: attacks tucked in and tails brought up (smoother
plucks, more room). Each band has a **Gain** too; **Attack** and **Release** set how fast it
follows the music. With the Amounts at zero it changes nothing.

### Guitar and bass amps (Amp)

Plug a guitar or bass straight into your audio interface, record it on an audio track and put
**Amp** on it. **Type** picks the amp: **Clean**, **Crunch**, **Lead** (two gain stages) or
**Bass**; **Gain** is how hard it's driven; **Bass**, **Middle** and **Treble** are its tone
controls and **Presence** its top end; **Cabinet** is the speaker box it plays through (a
1x12 combo, a 2x12, a 4x12 stack or a bass 4x10), or **Off** for the bare amp. Turn on the
track's monitoring to play through it as you record. Try **Sparkling Clean**, **Classic
Rock**, **Searing Lead** or **Bass Amp**.

### Valve warmth (Dynamic Tube)

**Dynamic Tube** saturates a sound like a valve (vacuum tube) circuit. **Tube** picks the
character (**A** gentle and clean, **B** warmer, **C** hard and gritty), **Drive** how hard
it's pushed and **Bias** how uneven (more fat, even harmonics). **Envelope** makes the
character follow the music: turned up, louder notes get grittier; turned down, they get
cleaner (**Attack** and **Release** set how quickly it follows). **Tone** tilts it darker or
brighter, **Mix** blends it with the clean sound.

### Warmth and wobble (Tape)

**Tape** gives a track or a whole mix the sound of a tape machine. **Drive** saturates it
softly (a little goes a long way: louder peaks are rounded off first, adding warmth); **Wow**
and **Flutter** make the pitch waver slowly and quickly, as an old or worn machine does;
**Low Bump** lifts the lows around 90 Hz; **Roll-off** takes off the highest highs (lower it
for a duller, older tape); **Hiss** adds tape noise. **Subtle Glue** or **Hot Master** suit a
mix bus; **Cassette**, **Lo-fi Keys** and **Worn Out** are for character. It delays the sound
by 3.5 ms, which Studio Pro compensates for automatically.

### Presence and air (Exciter)

The **Exciter** makes a sound brighter and clearer by adding new harmonics to its highs, so it
can bring life to a dull recording that an EQ boost would only make hissy. Only what is above
**Frequency** is used (3 kHz for presence on a voice, 6 kHz or more for "air"), so the lows
and the body are left alone. **Harmonics** is how hard those highs are driven (more makes
more harmonics), **Amount** how much of them is added, and **Color** picks **Warm** (smoother,
even harmonics) or **Bright** (edgier, odd harmonics). A little goes a long way: start with
**Vocal Presence** or **Gentle Air**.

### The sound of a record (Vinyl Distortion)

**Vinyl Distortion** makes a track sound like it's playing from a record. **Crackle** adds
the clicks and pops of dust on the groove and **Density** sets how many a second (with now
and then a bigger pop); **Wear** adds the soft distortion and dulled top of a worn needle;
**Rumble** the low drone of a turntable motor; **Noise** the steady surface hiss. Try **Light
Dust** for a hint, **Well Loved** for an old favourite or **78 RPM Shellac** for something
ancient. With all four at zero it leaves the sound untouched.

### Digital grit (Erosion)

**Erosion** degrades a sound with the gritty, airy and metallic artifacts of a damaged
signal. **Mode** picks the character: **Sine** adds metallic tones around **Frequency**,
**Noise** a hiss-like grit (the same on both sides), **Wide Noise** a different grit on each
side for width. **Width** is how wide the noise band is and **Amount** how strong. Subtle
amounts add edge to drums and vocals; more breaks the sound up.

### Loud with character (Color Limiter)

**Color Limiter** makes a mix or a track louder the way a hardware limiter pushed hard does.
**Loudness** drives the sound into it and **Ceiling** is the highest any peak can reach (it
never goes over). **Saturation** rounds peaks off before the limiter (louder for the same
peaks, with some grit), **Color** decides what saturates first (up: the highs, brighter and
edgier; down: the lows, warmer and thicker) and **Release** how fast it lets go (short is
louder and pumps more). It looks 3 ms ahead, so it never lets a peak through.

### Saturation in stages (Roar)

**Roar** drives the sound through two saturation stages. Each has a **Shape** (**Soft Sine**
and **Tube** are smooth and warm, **Diode** is uneven like a fuzz pedal, **Hard Clip** is
harsh, **Fold** and **Fractal** fold the wave back for metallic, synth-like tones, **Bit Crush**
is digital), a **Drive**, a **Bias** (uneven, fatter distortion) and a **Filter** after it.
**Routing** decides how the two work together: **Single** uses stage 1 only, **Serial** runs
them one after the other, **Parallel** side by side, **Mid/Side** puts stage 1 on the middle
and stage 2 on the sides (distorted width while the centre stays clean), and **Multiband**
puts stage 1 on the lows and stage 2 on the highs, split at **Crossover** (heavy distortion
that keeps a bass tight). **Feedback** sends the result back in through a short delay and a
band-pass (**Feedback Time**, **Feedback Tone**) for ringing and screaming; the **LFO** moves
the drive; **Compress** glues the result. Each stage keeps the level about the same, so
Drive mostly changes the character.

### Change the notes, not the sound (MIDI effects)

The **MIDI effects** sit in an instrument track's effect slots like any effect (find them in
the Library's effects by typing *MIDI*), but they change the notes on their way to the
instrument instead of the sound coming out of it. Several work one after another, top to
bottom, and bypassing one lets the notes through as played.

- **MIDI Pitch** moves every note up or down (**Pitch** in semitones; try **Octave Up** to
  double a part). **Lowest** and **Range** pick which notes it lets through; **Out of Range**
  blocks the rest or folds them by octaves into the range (good for keeping a bass line low).
- **MIDI Scale** keeps every note in a key: choose the **Base** note and **Scale**, and notes
  outside it move to the nearest one inside (or up or down, with **Direction**). **Degrees**
  moves notes along the scale: 2 turns each note into the third above it, in key.
- **MIDI Velocity** reshapes how hard notes are played: **Out Low** and **Out High** set the
  softest and loudest, **Drive** makes everything louder or softer, **Compand** evens notes out
  (left) or exaggerates the differences (right), **Random** adds a human wobble. **Mode Gate**
  drops notes outside **Range Low**-**High** (try **Drop Ghost Notes**); **Fixed** plays every
  note at Out High.
- **MIDI Random** moves some notes elsewhere: **Chance** is how often, by 1 up to **Choices**
  steps of **Interval** semitones, up, down or both (**Sign**). **Alternate** steps through
  the choices in turn instead of by chance.
- **MIDI Note Length** gives every note the same length however long it was held: **Time** in
  milliseconds or **Sync** to a note value, scaled by **Gate**. With **Trigger** set to **Note
  Off** a note sounds when you let go of the key.
- **MIDI Note Echo** plays every note again and again, like a delay for notes: **Sync** (a
  note value) or **Time** sets how far apart the echoes are, **Echoes** how many, **Decay**
  how much quieter each one is and **Pitch** how far each moves up or down (try **Rising
  Fifths** or **Octave Cascade**). **Input Mute** plays only the echoes. Unlike an audio delay
  the echoes are new notes, so they go through the instrument's own sound.
- **MIDI CC Control** sends controller moves to the instrument from knobs of its own: **Mod
  Wheel**, **Pitch Bend**, **Expression**, **Sustain** and eight more (**CC A** to **CC H**:
  choose the controller number, then set its **Value**), on the **Channel** you pick. Right-click
  a knob > **Show Automation** to draw a bend or a filter sweep for a plug-in that listens to
  that controller, or map it to your controller or a key. The built-in instruments follow
  Pitch Bend and Sustain; other controllers are for plug-ins and external instruments.
- **MIDI MPE Control** shapes what an MPE controller sends, note by note, before the
  instrument hears it. **Pressure**, **Slide** and **Bend** set how much of each gets through
  (up to double); the **Curves** make the first part of a press or slide do less (turned up)
  or more (turned down). **Pressure To** sends pressure as the mod wheel, breath, expression
  or slide instead, for instruments that don't follow pressure. **Bend Range In** and **Out**
  rescale the bend: an MPE controller bends 48 semitones from end to end, so with **Out** at
  2 (the preset **MPE to a 2-Semitone Synth**) an instrument set to 2 semitones still bends
  exactly as far as your finger moved.

**Step sequencers.** Two MIDI effects play patterns of their own while the song plays, with
no notes needed in the song:

- **MIDI Rhythmic Steps** has four rows of sixteen steps, one row per drum (kick, snare,
  closed and open hi-hat to begin with: put it on a Drum Machine or Drum Rack track). Click a
  step to play that row's **Note** there; each row has its own **Velocity**. **Steps** sets
  how long the pattern is (fewer than 16 makes it shift against the bar), **Rate** how long a
  step is, **Swing** pushes every second step late and **Gate** sets how long each hit is held.
- **MIDI Melodic Steps** plays a melody: each of its sixteen steps has a **Pitch** (in steps
  of the **Scale** above or below the **Root**, so it always stays in key), a **Velocity**, a
  **Length** (0 % makes it a rest) and a **Chance** (try **Generative (Chance)**: a melody that
  never repeats exactly).

With **Play While Held** a sequencer plays only while you hold a key, still in time with the
song, and Melodic Steps uses the key you hold as its root, so the melody follows what you
play. **Input Mute** keeps the keys you play from sounding themselves.

### Lo-fi grit (Bitcrusher)

The **Bitcrusher** makes a sound older and rougher. Fewer **Bits** make the level move in
coarse steps (8 bits is the sound of early computers and game consoles; 24 leaves it alone),
and a lower **Sample Rate** holds each sample longer, so high sounds fold back down as metallic
tones (8 kHz is telephone-like, under 2 kHz is destroyed). **Drive** pushes it harder first,
**Tone** darkens the result, and **Mix** blends it with the clean sound, which works well on
drums (try **Crushed Drums**).

### Control the lows, mids and highs separately (Multiband Compressor)

The **Multiband Compressor** splits the sound into three bands, Low, Mid and High, and
compresses each on its own, so a booming bass note is held down without the vocal ducking
with it. **Low/Mid** and **Mid/High** set where the bands meet (200 Hz and 3 kHz to start).
Each band has its own **Threshold** (lower it until the band's meter moves), **Ratio** (how
hard it turns down what goes over) and **Gain** (turn the band up or down afterwards, like a
broad EQ). **Attack** and **Release** are shared by all three. Set **Listen** to one band to
hear only it while you move the crossovers, then back to **All Bands**. With every Ratio at 1
and the Gains at 0 dB it leaves the sound as it was. Try **Tame the Lows** on a boomy bass or
mix, **Vocal Control** on a voice, or **Mastering Polish** on the master.

### See your mix (Analyzer)

The **Analyzer** doesn't change the sound; it shows it. Put it last on a track, a bus or the
master and open its window while the song plays: the **spectrum** shows how loud each
frequency is (look for build-ups in the lows or harshness around 2-5 kHz), the bars show each
side's peak and average (RMS) level, **Correlation** shows how alike the two sides are (+1 is
mono, around 0 wide; below 0 means parts are out of phase and will thin out or disappear on a
mono speaker), and the **vectorscope** draws the stereo picture: a vertical line is mono, a
wide cloud is wide stereo. **Spectrum Of** can show one side or only the difference between
them.

### Wider or narrower (Stereo Imager)

The **Stereo Imager** changes how wide a sound is. **Width** below 100 % narrows it (0 % is
mono), above widens it (up to 200 %). **Bass Mono** keeps everything below the frequency you
set in the middle, which tightens the low end and is what clubs and vinyl need (100-150 Hz
is typical on a mix). **Spread** makes a mono recording stereo by sending a slightly delayed
copy to one side and taking it from the other, so it still sounds the same when played in
mono. Check the result with the **Analyzer**: correlation should stay above 0.

### Line up microphones (Align Delay)

**Align Delay** delays each side by an exact amount, to line up microphones at different
distances from a source (a close and a room mic on a guitar amp, or inside and outside a
kick drum) so they don't thin each other out. Set **Unit** to **Milliseconds**,
**Samples** or **Metres** (the distance between the mics: Studio Pro works out the time
sound takes to travel it), then **Left** and **Right** (**Link** makes the right follow the
left). A small delay on one side (**Haas Widen**) also widens a mono sound.

### Tune a vocal (Pitch Correction)

Add **Pitch Correction** to a vocal track (or any single-note part such as a bass or a lead
line) and set **Key** and **Scale** to the song's key, for example E and Minor. Leave Scale on
**Chromatic** to pull every note to the nearest semitone. **Response** sets how quickly a note
is pulled in: around 40 ms (the **Natural** preset) corrects the pitch but keeps vibrato and
slides; 0 ms (**Robot**) snaps instantly for the hard, stepped effect. **Amount** corrects only
part of the way. It works on one note at a time, so put it on a lead vocal rather than a choir
or a chord instrument. It delays the sound by 30 ms, which Studio Pro compensates for
automatically, so the track stays in time with the others. **Use Project Key** in its window
sets Key and Scale to the project's key in one click.

### VST3, CLAP and Audio Unit plug-ins

Install plug-ins with their own installers — they go into the standard folders, which Studio
Pro scans automatically:

| OS | VST3 | CLAP |
|---|---|---|
| macOS | `/Library/Audio/Plug-Ins/VST3` and `~/Library/Audio/Plug-Ins/VST3` | `/Library/Audio/Plug-Ins/CLAP` and `~/Library/Audio/Plug-Ins/CLAP` |
| Windows | `C:\Program Files\Common Files\VST3` | `C:\Program Files\Common Files\CLAP` |
| Linux | `~/.vst3`, `/usr/lib/vst3`, `/usr/local/lib/vst3` | `~/.clap`, `/usr/lib/clap` |

If you keep plug-ins elsewhere, go to **Preferences > Plug-ins**, click **Add Folder…** and
pick the folder. Click **Scan Now** after installing new plug-ins.

**Audio Units (Mac).** Studio Pro also uses the Audio Unit instruments and effects installed on
your Mac, including the ones that come with macOS (AUDelay, AUGraphicEQ, the DLS synth and
others) and AUv3 units from the App Store. macOS keeps the list, so there is nothing to set
up: they appear after a scan, in the Library under **Audio Unit Instruments** and **Audio Unit
Effects**, and in the mixer's slot menu under **Audio Units**. They work like any other
plug-in: crash protection, their own windows (or the generic one), automation, saved settings
and tempo sync. A song that uses an Audio Unit opened on Windows or Linux, or on a Mac without
that unit, keeps playing with the plug-in bypassed and a notice.

Plug-ins then appear in the Library's **Plug-ins** tab, sorted into instruments and effects.
To use one:

- **Double-click** it to add it to the selected track, or
- **drag** it onto a track, onto empty space below the tracks (a new track is created), or onto
  an insert slot in the mixer.

![Smart Controls and a plug-in window](screenshots/smart-controls-and-plugin.png)

Click the plug-in's insert slot to open its window (VST3, CLAP and Audio Units). Plug-ins without their own
window get a generic editor with one slider per parameter. Knob moves you make in a plug-in's
window can be undone and recorded as automation. The plug-in's
settings are saved with your project.

**Smart Controls** (<kbd>B</kbd>) show big knobs for the most important parameters of the
selected track's instrument and effects — a quick way to shape a sound without opening every
window.

### Outboard gear in a track's effects (External Audio Effect)

Have a hardware compressor, a guitar pedal or a spring reverb? Put an **External Audio
Effect** in a track's effects (Library > Effects) and connect the gear between your audio
interface's spare outputs and inputs. The track's sound goes out of the **Output** pair
(3-4, 5-6 or 7-8; **Send** sets the level) and what comes back into the **Input** pair is
played instead (**Gain**; **Mix** blends it with the sound as it was for parallel
processing; **Invert** if the gear flips the signal over). The trip out and back takes a
little time: set **Latency** to it (start with your interface's round trip, a few
milliseconds, and adjust until a drum hit lines up) and Studio Pro delays the rest of the
song to match once you let go of the knob.

### Hardware synths and drum machines (External MIDI)

To play a hardware synthesizer from Studio Pro:

1. Connect the synth's MIDI input to your computer (USB, or a MIDI interface).
2. Add **External MIDI** from **Library > Instruments** (it makes no sound of its own).
3. In the Inspector, set **MIDI Out** to the synth's port and choose the **channel** it
   listens on.
4. Record or draw MIDI on the track as usual. Studio Pro sends each note at the moment the
   matching audio leaves your speakers, so the synth plays in time with everything else.
   Notes you play live on the track go straight through.
5. To hear and record the synth, connect its audio outputs to your interface and use an audio
   track with that input (monitoring on).

Any instrument track can also send its notes to a MIDI port, for example to layer a hardware
synth with a software one.

To keep a drum machine or hardware sequencer in tempo, choose it under **Preferences > MIDI >
Send MIDI clock to**. It starts, stops and follows the tempo and position of Studio Pro.

### When a plug-in misbehaves

Each plug-in is tested in a separate scanner process before Studio Pro uses it. If a plug-in
crashes or hangs during that scan, it is **blocked** instead of crashing Studio Pro. Open
**File > Plug-in Manager** to see blocked plug-ins; after updating one, click **Rescan** next to
it.

If a plug-in starts producing errors or broken audio during playback, Studio Pro bypasses it and
tells you, so the rest of the song keeps playing.

**Crash protection** (on by default, **Preferences > Plug-ins**) runs every VST3 and CLAP
plug-in in its own small helper program. If a plug-in crashes or freezes, only that plug-in
stops. Studio Pro keeps running, switches the plug-in off and tells you. Turn it back on in the
mixer to restart it with its last settings. With crash protection on, a plug-in's own window
opens as a separate window that stays above Studio Pro.

### Plug-in latency

Some plug-ins (look-ahead limiters, linear-phase EQs) delay their audio. Studio Pro compensates
automatically so every track stays in time. In Advanced mode, the mixer shows how much latency
each channel reports.

---

## 4. Mixing

Press <kbd>X</kbd> to open the **Mixer**:

![Mixer](screenshots/mixer.png)

Each channel strip has, from top to bottom:

- **Inserts** — effects processed in order. Drag an effect up or down to reorder it, or onto
  another channel to move it.
- **Sends** (Advanced mode) — send part of the signal to an aux bus, for example a shared reverb.
- **Pan** — position in the stereo field. Right-click it and choose **Split Stereo Pan Mode**
  for two pan controls instead, one for the left channel and one for the right: narrow a wide
  stereo recording, move it to one side while keeping some width, or swap its sides. They
  start hard left and hard right, which sounds just like the pan in the centre; double-click
  one to put it back there. Choose **Split Stereo Pan Mode** again for the single pan as it
  was. While it's on, a track's automation lanes offer **Left Pan** and **Right Pan**, and a
  control surface's pan knob (Mackie Control, Push 2) moves both channels together, keeping
  the width; pushing the knob centres them.
- **Fader** — volume in dB. Double-click to reset to 0 dB.
- **Meter** — peak and average level. The strip at the top turns red when the channel clips.
- **Mute (M)**, **Solo (S)** and **Record (R)** buttons.

**Crossfader.** **View > Crossfader** adds a DJ-style A/B crossfader under the master fader
and **A** and **B** buttons to each channel. Put channels on side A or B (click again to take
one off), then drag the crossfader: in the middle both sides play fully; towards A, the B
channels fade out (smoothly, without a dip in level), and the other way round. Channels on
neither side aren't affected. Double-click the crossfader to put it back in the middle. Its
position and each channel's side are saved with the song, and a whole drag is one undo step.

### A simple mixing workflow

1. **Balance** — set the faders so the most important part (often the vocal) is clearly heard.
   Keep the master meter out of the red.
2. **Pan** — spread instruments left and right to give each one room.
3. **EQ** — add **Channel EQ** to tracks that sound muddy or harsh. Its analyzer shows where the
   energy is; cut a little in that range rather than boosting everything else.
4. **Compression** — add a **Compressor** to vocals and bass to even out loud and quiet parts.
5. **Space** — use one **Reverb** on an aux bus and send each track to it with a send
   (Songwriter and Beat Maker already have one).
6. **Finish** — a **Limiter** on the master channel keeps the final level from clipping.

### Groups and routing (Advanced mode)

- Select several tracks and press <kbd>Ctrl+G</kbd> to **group** them: their faders, mutes and
  solos move together.
- Each channel's **output** can go to the master or to a bus, and aux tracks
  (**New track > Aux**) collect several tracks for shared processing.
- **Solo Safe** keeps a channel (usually a reverb bus) audible when other tracks are soloed.

### Duck one track under another

To make music turn down while a voice speaks (a podcast or a voice-over), or a bass or pad
"pump" under the kick, right-click the header of the track that should turn down and choose
**Duck Under** and the track it should make room for. Studio Pro sets up the sidechain for
you in one step (one Undo takes it back): a **Compressor** on that track listening to the
other, fed by a send into a hidden, muted **Duck Key** bus. Music under a voice gets the
smooth **Duck Under Voice** setting; under drums it gets **Sidechain Pump**. Lower the
Compressor's **Threshold** to duck more, raise it to duck less; **Release** sets how quickly
it comes back up.

### Automation

Press <kbd>A</kbd> to show automation for the selected track. Choose what to automate —
volume, pan, mute, a send, or any plug-in parameter — and click in the lane to add points;
drag points to change them. Right-click a point to remove it.

**Clip envelopes** are automation that belongs to a region instead of the track: a filter
sweep inside a riff, a volume swell on one clip. They move and are copied with the region
(Duplicate, Repeat, Copy and Paste), keep their place when you split or trim it, and go along
when you capture the region into a Session clip. Choose one from the **Lane** menu under the
Piano Roll's notes, or the **Envelope** menu above the Audio Editor's waveform: the region's
volume, pan, sends or any plug-in setting (those with points have a dot). Click to add a
point, drag points to move them, right-click a point to remove it.

- While the region (or clip) plays, its envelope sets that control, over the track's own
  automation and setting; when it ends, the control goes back to what it was (a fader or knob
  you moved meanwhile included).
- **Envelope loop** gives an envelope its own loop length, from half a beat to four bars,
  whatever the region's length or the clip's loop: a one-bar wobble repeating through an
  eight-bar clip, or a three-beat pattern drifting against a four-beat loop. **With the clip**
  runs it once along the region (and with each pass of a looping clip).
- **Clear Envelope** removes it. Every change is one undo step.

**Curves.** Hold <kbd>Alt</kbd> (<kbd>Option</kbd> on a Mac) and drag the line between two
points up or down to bend it: a fade that starts slowly and speeds up, a swell that rises
quickly and then settles. Alt-double-click a curved line to make it straight again. Moving a
point keeps its curve; a new point starts straight.

The automation mode (Advanced mode) decides what happens during
playback: **Read** plays the lane back, **Touch** and **Latch** record the fader and knob
moves you make while the song plays (the lane takes over again when you let go), and **Off**
ignores the lane.

### Turn audio into MIDI

Right-click an audio track's header (or a single audio region) and choose **Convert to MIDI**.

For a recording of one instrument on its own:

- **Melody** for a single-note part: a voice, a lead line, a guitar melody.
- **Bass** for a bass line.
- **Chords** for keys, a pad or a strummed guitar: several notes at once.
- **Drums** for kick, snare and hi-hat.

For a full song, use the choices under **From a full song**: **Vocal Melody**, **Bass Line**,
**Drum Beat** or **Chords and Keys** first separate that part with the Stem Splitter (which needs its model; Studio
Pro asks the first time), then convert it. Converting a full mix directly mostly picks up the
other instruments.

Studio Pro listens to the audio and puts the notes on a new instrument track right below it
(piano for melodies, a synth for bass, the drum machine for drums), in time with the audio, so
you can change the sound, fix notes in the Piano Roll or double the part. It works best on one
instrument at a time (use **Chords** for parts with several notes at once). Lines that slide
smoothly between notes, slowly swelling pads and synth basses with a sub-oscillator come out
less exactly. For a whole song, use **Split into Stems and
MIDI**: the song is split into stems first, then the vocals, bass and drums become MIDI tracks.

### Split a song into stems

Right-click an audio track's header and choose **Split into Stems**. Studio Pro separates the
audio on the track into **Vocals**, **Drums**, **Bass** and **Other**, puts each on a new track
right below it (with the same regions, so everything stays in time) and mutes the original, so
the song sounds the same until you start changing the stems. Undo removes the stems again.

To split just one part, right-click a single audio region and choose **Split into Stems**:
only that region is separated, and only it is muted.

The separation runs on your computer with an AI model (HT-Demucs). It isn't available on Intel
Macs, where the AI library it runs on doesn't exist; there Studio Pro says so instead. The first time, Studio Pro
asks to download the model (166 MB); after that it works offline. Only the part of each file
your regions play is processed, at about a sixth of real time on a recent Mac (a 3-minute song
in about 30 seconds). Long recordings are processed in pieces, but the model itself needs about
5 GB of memory while it works. A small window shows the progress and lets you cancel; closing
or moving the project stops it.

---

## 5. Exporting

### Bounce the mix

Press <kbd>Ctrl+B</kbd> (**File > Bounce**) and choose:

**Loudness.** Under the master fader in the mixer, **LUFS** shows how loud the mix is: the
last 3 seconds / the whole playback so far (click it to start over). Streaming services play
songs at about −14 LUFS and turn louder ones down. When you bounce, **Level > Streaming
loudness (−14 LUFS)** brings the whole song to −14 LUFS, as far as its loudest peak allows
(−1 dBFS); if the mix can't get there without clipping, Studio Pro says how loud it got —
a Limiter on the master lets it go further.

**Mastering Assistant.** When the mix is done, click **Mastering…** under the master fader
(or **File > Mastering Assistant**), pick a **Loudness** (Streaming −14 LUFS, Dynamic −16 LUFS
or Loud −10 LUFS) and a **Character** (Balanced, Warm or Bright), and click **Master the
Song**. Studio Pro listens to the whole song and puts three effects on the master: a Channel
EQ that moves the tonal balance part of the way toward a balanced sound (**EQ amount** sets
how far, at most 4 dB in any band), a gentle Compressor that glues the loud parts by a few dB,
and a Limiter that brings the song to the loudness you picked with its peaks at −1 dBFS. The
window then shows the loudness and peaks before and after, the tonal balance it heard and
what it changed. **Compare (Bypass)** lets you hear the song without them; **Master Again**
(after changing the mix or the settings) replaces them; **Remove** takes them off. The
master fader is set to 0 dB, since the limiter now sets the final level. The three effects
are ordinary ones you can open and adjust, and it's all one undo step.


- **Format** — WAV 16-bit, WAV 24-bit, WAV 32-bit float, FLAC 16-bit or FLAC 24-bit (and MP3
  320 kbit/s if your build includes MP3).
  - Use **WAV 16-bit** or **FLAC 16-bit** for CDs and most streaming services, **WAV 24-bit** for
    sending to a mastering engineer.
- **Range** — the whole project or just the cycle area.
- **Tail** — extra time after the end so reverb and delay can ring out.
- **Normalize** — raise the loudest peak to −1 dBFS.

The bounce renders faster than real time and sounds exactly like playback, including plug-in
latency compensation.

### Export stems

**File > Export Stems** writes every track as its own file, all of the same length, so they line
up perfectly when imported into another program. Each stem is everything that track adds to the
mix, including its share of reverbs and buses it sends to, so the stems played together sound
exactly like the bounce. Aux tracks, muted tracks and empty tracks don't get a stem, solo is
ignored, and **Normalize** raises all stems by the same amount so their balance stays as you
mixed it. Very long exports that would pass 4 GB in WAV ask you to choose FLAC instead; long
recordings simply continue in a new file, which shows up as the next region.

### Export MIDI

**File > Export MIDI** saves the project's MIDI regions as a Standard MIDI File (one track per
Studio Pro track, with the tempo map). **File > Import** (<kbd>Ctrl+Shift+I</kbd>) brings in
MIDI files and audio files (WAV, AIFF, FLAC, MP3, OGG and more); you can also simply drag
files onto the tracks area.

---

## 6. Tips

- **Zoom**: <kbd>=</kbd> and <kbd>-</kbd> zoom horizontally (on macOS these always work, even if
  Mission Control uses Ctrl+Arrow); <kbd>Z</kbd> zooms to fit the selection.
- **Zoom like on a tablet**: pinch on the trackpad (or <kbd>Cmd</kbd> + scroll) to zoom the
  timeline around the pointer. Hold <kbd>Option</kbd> while pinching to make just the track under
  the pointer taller or shorter, and <kbd>Shift</kbd> to zoom into the waveforms' height. Drag the
  bottom edge of a track's header to resize it, and double-click a header below its name to zoom
  that track in (again to zoom back out; double-clicking the name renames the track).
- **Navigate**: <kbd>,</kbd> and <kbd>.</kbd> move one bar; <kbd>Enter</kbd> goes to the start.
- **Change any shortcut** in **Help > Key Commands** (<kbd>Ctrl+Alt+K</kbd>). See the README for
  details.
- **Bigger or smaller UI**: **View > UI Scale** (75 % to 200 %). At large sizes a menu that is
  taller than the window scrolls: use the scroll wheel or trackpad, or drag its scroll bar.
  **View > Toggle light / dark theme** switches between the two themes.
- **Panic**: if a note keeps hanging, **Transport > Panic** silences all notes.
