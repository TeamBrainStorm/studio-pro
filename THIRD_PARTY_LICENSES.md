# Third-party licenses

Studio Pro is MIT-licensed. It depends on the following notable third-party components.
All Rust crate dependencies are permissively licensed (MIT, Apache-2.0, BSD, Zlib, MPL-2.0 for
`symphonia`); run `cargo tree` for the complete list.

## Stem Splitter: HT-Demucs and ONNX Runtime

- **HT-Demucs v4** (Meta Platforms, Inc.), MIT license: <https://github.com/facebookresearch/demucs>.
  The ONNX export used (`htdemucs_fp16weights.onnx`, SHA-256
  `d05c269d0178d2a72ad484b10b11dd370193fc923201c3b27a99f848745db70a`) is published under MIT
  at <https://huggingface.co/StemSplitio/htdemucs-onnx>. It is downloaded the first time the
  Stem Splitter is used and is not part of the app or this repository.
- **ONNX Runtime** (Microsoft), MIT license: <https://github.com/microsoft/onnxruntime>, linked
  through the `ort` crate (MIT/Apache-2.0, pyke.io).
- **DirectML** (Microsoft), shipped with the Windows build as `DirectML.dll` under the
  DirectML redistributable license: <https://www.nuget.org/packages/Microsoft.AI.DirectML>.

## VST3 SDK (Steinberg Media Technologies GmbH)

Studio Pro hosts VST3 plug-ins through the `vst3` crate (coupler-rs), whose bindings are
generated from the Steinberg VST3 SDK headers. The VST3 SDK is licensed under the MIT license
since version 3.8:

```
MIT License

Copyright (c) 2025, Steinberg Media Technologies GmbH

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

VST is a registered trademark of Steinberg Media Technologies GmbH. Studio Pro does not use the
VST logo.

## vst3 crate (coupler-rs/vst3-rs)

Dual-licensed MIT OR Apache-2.0. Copyright (c) Micah Johnston.

## Other notable crates

| Crate | License | Use |
|---|---|---|
| egui / eframe | MIT OR Apache-2.0 | User interface |
| wgpu | MIT OR Apache-2.0 | GPU rendering |
| cpal | Apache-2.0 | Audio device I/O |
| midir | MIT | MIDI device I/O |
| midly | Unlicense | MIDI file parsing/writing |
| symphonia | MPL-2.0 | Audio decoding (used unmodified as a library) |
| hound | Apache-2.0 | WAV writing |
| flacenc | Apache-2.0 | FLAC encoding |
| rtrb | MIT OR Apache-2.0 | Lock-free ring buffers |
| assert_no_alloc | BSD-2-Clause | Real-time allocation checks (debug) |
| rfd | MIT | Native file dialogs |
| serde / ron / serde_json | MIT OR Apache-2.0 | Serialization |
| libloading | ISC | Plug-in module loading |

## Bundled sounds

All built-in sounds (drum kit, piano, metronome) are synthesized by Studio Pro's own code at
runtime. No third-party samples are bundled.
