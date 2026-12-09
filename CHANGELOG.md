# What's new in Studio Pro

## 0.2.6

- **Record another track, or the whole mix (resampling).** An audio track's **Input** menu now
  lists **Resampling** (everything you hear from the master) and every other track (its sound
  after its instrument and effects). Arm it and record as usual, in the arrangement or into a
  Session clip: the recording lines up exactly with the song, and needs no audio interface.
- **Bounce a bus.** Right-click an aux track's header and choose **Bounce in Place** to render
  everything playing into it, through its effects, onto a new audio track.
- **Bounce and Replace.** Turns a track into an audio track playing its own render, with the
  same name, mixer and routing; undo brings its instrument and effects back.

## 0.2.5

- **Record straight into Session clips.** Right-click an empty clip slot and choose **Record
  into Slot**: an audio track records its input, an instrument track what you play. It
  starts on the next bar and stops on the bar after you click the slot, or by itself after
  the **Recording Length** you pick (1 to 16 bars), and the new clip then plays in a loop, so
  you can layer a song part by part.
- **Overdub notes.** Turn on **Overdub Notes** for a playing MIDI clip and everything you play
  on its track is added to it, where you played it in the loop.
- **Audio Units on a Mac.** The Audio Unit instruments and effects installed on your Mac,
  Apple's own included, now appear in the Library and the mixer, with their own windows, crash
  protection, automation, saved settings and tempo sync.

## 0.2.4

- **Strings, a new instrument.** A modelled string you can bow, strike with a hammer or
  pluck, heard through a violin, cello, guitar or piano body. Bow pressure, speed and attack
  shape bowed notes that swell and sustain; vibrato comes in after the note starts (the mod
  wheel adds more). Presets include Violin, Cello, Double Bass, Slow Strings, Pizzicato,
  Dulcimer and Harpsichord, and the Library has Solo Violin, Warm Cello and Pizzicato Strings
  sounds.
- **Audio loops, drum hits and one-shots.** The first time you open the Library's Sounds &
  Loops tab, Studio Pro records 184 samples from its own sounds: every MIDI loop as audio
  (it follows your song's tempo), every drum of each kit, and a note of each sound. Slice
  them, warp them, or drag them onto the Sampler or a Drum Rack pad; audio files from the
  Library can now be dropped there.

## 0.2.3

- **Automate Split Stereo.** With Split Stereo panning on, a track's automation lanes offer
  Left Pan and Right Pan, and both can be learned by a MIDI controller.
- **Control surfaces and Split Stereo.** A Mackie Control or Push 2 pan knob moves both
  channels together, keeping the stereo width; pushing the knob centres them.
- Downloads now come from Studio Pro's releases on GitHub.

## 0.2.2

- **Plug-ins with several outputs work.** Synths with more than one output, such as Serum 2,
  crashed as soon as they played (crash protection kept Studio Pro running and switched them
  off). Studio Pro now gives a plug-in somewhere to send every output it has; you hear its main
  output.
- **On Windows, a plug-in that crashes is noticed at once**, with no "stopped working" box.

## 0.2.1

- **No more crash on Macs without a microphone.** On a Mac with no audio input (a Mac mini or
  Mac Studio with nothing plugged in, for example), making an audio track closed Studio Pro.
  Now it says no audio input was found; connect a microphone or audio interface to record.

## 0.2.0

- **A starter sound library.** The Library's Sounds & Loops tab has 36 ready-made sounds (drum
  kits for seven styles, basses, keys and organ, pads and strings, leads, brass, plucks,
  mallets, bells and guitars, each an instrument with its effects) and 40 MIDI loops: grooves,
  chord parts and bass lines. Drag a loop onto empty space and it arrives on a new track with a
  sound that suits it.
- **Tags and collections in the Library.** Everything is tagged with what it is and what it's
  like (Bass, Pad, Dark, House, Reverb…): pick tags to see only what has them, or search them.
  Give anything your own tags, and gather favourites from every tab in seven coloured
  collections.
- **Split Stereo panning.** Right-click a channel's pan for a pan for each of its left and right
  channels: narrow a wide recording, move it to one side, or swap its sides.

## 0.1.1

- **Menus fit the window at any UI scale.** At large sizes (View > UI Scale, up to 200 %) a menu
  taller than the window used to run off the bottom, so its last items, UI Scale itself among
  them, couldn't be reached. Long menus now stay inside the window and scroll.
- **Help > Check for Updates** asks the Studio Pro website whether a newer version is out and
  opens the download page if so. It only checks when you choose it and sends nothing about you.
- **Installers for Windows and Linux.** Windows gets a setup program (.exe) and an .msi as well
  as the portable .zip; Linux gets an AppImage and a .deb.
- The website has a page of what's new in each version (this one).

## 0.1.0

The first public release, for macOS (Apple silicon and Intel) and Windows: recording,
arranging, the Session view for launching clips, mixing and mastering, the Piano Roll and Step
Sequencer, Studio Pro's own instruments and effects, VST3 and CLAP plug-ins (each in its own
crash-protected process), MIDI keyboards, MPE, Ableton Link, Mackie Control and Ableton Push 2
control surfaces, and the AI Stem Splitter (Apple silicon, Windows and Linux).
