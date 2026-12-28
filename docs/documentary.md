# Documentary overlays

In the gallery, choose Documentary or open #SpeakerProfile, #DistanceScale or #JourneyPath. These are live entries alongside the original 96 styles. They use installed serif and CJK fonts and do not need bundled footage.

Choose a browser-decodable local clip, preferably H.264 MP4. Preview and export start at the first frame and hold on the last frame if the clip ends early. Speed retimes the graphics, not the footage. Speaker position chooses the opposite text column in landscape; Center uses a lower third. Square and portrait use a bottom layout. Source face X is the horizontal location of the face in the **original** clip, measured from the left edge. Check all three crops in Compare.

- SpeakerProfile: one or two lines of name, optional role and note. Insert a newline to override the automatic split. Choose an orbit, waveform or compass.
- DistanceScale: distances use one unit and one zero-based scale. The white interval spans low to high. The marker travels to the interval midpoint and then the limit. Use low < high <= limit.
- JourneyPath: from and to name the endpoints; arc changes the height of the path. The path illustrates direction, not geographic position or distance.

MP4 (H.264, 30 fps) and GIF (half dimensions, 15 fps) include the local picture. WebM (VP9 with alpha, 30 fps) excludes the clip but retains the shade. Set shade to zero for lettering and graphics alone. These downloads are silent. Retain original audio in the edit. JSON, links, CLI and the Remotion project carry settings only. Import JSON in the matching editor and select the local clip separately. Use Chrome or Edge on localhost or HTTPS for video encoding.

After building the local Remotion package, use the existing Agent host with the current checkout, for example:

```sh
node shot.mjs describe SpeakerProfile
node shot.mjs SpeakerProfile --patch edit.json --save guest.json --tsx src/guest.tsx
```

Example edit.json:

```json
{"params":{"name":"Elena\nMarin","role":"Biologist","note":"Tidal wetlands","position":1,"motif":2},"format":"9:16","accent":"#75D9FF"}
```

For timed narration, see script-to-motion/examples/documentary-en.srt and documentary-zh.srt. Run npm run build in script-to-motion after updating the catalog, then run:

```sh
node cli.mjs plan examples/documentary-en.srt output/plan.json
```

Each cue is evaluated independently. Include the full range and limit in one cue, or both endpoints and a travel verb. The planner handles explicit patterns, not speech recognition, fact checking or tracking. Its timeline uses 16:9; open an individual preset in the gallery to change framing or add video.
