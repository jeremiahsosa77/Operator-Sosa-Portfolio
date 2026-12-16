# Character authoring and scene handoff

The shipped artwork uses three original stills in `public/images` called `front.webp`, `wrist.webp` and `rear.webp`. They show separate poses. The rig, animation clips and published Spline scene remain artist deliverables. Leave `NEXT_PUBLIC_SPLINE_SCENE_URL` empty to keep the inspector entirely local.

## Model and motion

1. Use the stills as proportion, material and lighting references. Model an original character in Blender or obtain a rigged character with a license permitting web distribution. Retain its license and credit with the source. Keep the hands empty and relaxed. Match the graphite armor, layered fabric, amber visor, left armband, round left wrist display, pack, gloves and boots.
2. Put the root at ground level between the feet. Use one consistent skeleton with separate controls for the head, spine, clavicles, forearms, wrists and fingers. Bind the armor to the appropriate joints. Test the dial and gloves for intersections during the wrist motion. Bake constraints to bones for export.
3. Save the working `.blend`. Export a glTF 2.0 binary `operator.glb` containing the mesh, armature, textures and a loop named `Idle`. Animate slow chest movement with planted feet. Bake a second clip `CheckWrist` that raises the left forearm, tips the visor down, taps the dial with the right hand and holds. Ease back into `Idle` on exit. Keep the body turn outside the clips so it can reverse from any angle.
4. [Import the animated model into Spline](https://docs.spline.design/importing-content/import-animated-objects). If the clips arrive separately, attach the extra animation to the imported model. Preview both poses and check the skinning there. Start with shared materials, downsampled textures and a decimated mesh. Recheck the [Spline performance panel](https://docs.spline.design/exporting-your-scene/how-to-optimize-your-scene) before export.

## Scene contract

Use a transparent scene with a single camera `InspectionCamera`, an `OperatorRoot` group around the rig and a `WristGlow` emissive element attached to the dial. These names help the artist organize transitions. The web adapter looks up only the **control objects** below. Create each as a uniquely named object outside the camera frame. Keep it in the exported scene with an enabled **Mouse Down** event. Wire each event to absolute target states on the camera and root plus the appropriate animation and glow actions. Disable orbit, scroll capture, global input and scene audio. The website handles all selection and text.

| Control object, exact case | Camera target | Pose and movement |
| --- | --- | --- |
| `idle` | Full body, crown and soles visible | Front angle, loop `Idle`, low wrist glow |
| `helmet-inspection` | Visor center, include collar | Front angle, subtle head tilt |
| `chest-inspection` | Breastplate and harness | Front angle, level shoulders |
| `shoulder-inspection` | Left shoulder and orange armband | Turn the left side slightly toward camera |
| `gauntlet-inspection` | Forearm armor and glove | Front angle, relaxed hands |
| `wrist-inspection` | Raised wrist, leave room for the visor | Play `CheckWrist` and brighten `WristGlow` on contact |
| `backpack-inspection` | Utility storage and belt | Three-quarter angle showing the pouches |
| `rear-loadout-inspection` | Pack, antenna and vents | Rotate the root approximately 165° to expose the back |
| `boots-inspection` | Lower legs through soles | Restore the front angle, keep the feet planted |
| `return-to-overview` | Full body, same framing as `idle` | Reset the root and dial, blend to `Idle` |

Start with 400 ms camera moves and allow up to 650 ms for the turn. Transition from the current pose, interrupt the previous action on each new event and avoid toggle actions. A new selection can arrive during any transition. Repeated events should leave the same region in view. Match the full-body projection to the HTML hotspots over the stills. Check alignment on both narrow and wide screens.

## Connect and test

1. Export **Code → Vanilla JS** from Spline. Use a trusted public `.splinecode` URL that permits cross-origin reads or host the exported file under `public/models` and use `/models/operator.splinecode`. Keep the Blender source and raw model outside the public web root. A direct GLB renderer would require a separate adapter.
2. Set `NEXT_PUBLIC_SPLINE_SCENE_URL` in `.env.local`, restart the development server and rebuild before publishing. The URL is public. The adapter requests it without credentials and disables embedded scene HTML.
3. Open `/loadout` in full mode. Verify every row above, rapid changes, overview reset, browser resizing, tab switching and keyboard navigation. Check the rear turn and wrist motion on the actual export. The adapter validates the named controls and events. Visual alignment and authored actions still need this check.
4. Test with the URL blocked and WebGL disabled. The stills stay available while the runtime imports and loads. A missing control or event, a failed load, a 12-second initialization timeout or a lost WebGL context returns to the stills. Verify Lite mode bypasses the scene.

The implementation lives in [SplineScene.tsx](../src/components/character/SplineScene.tsx). It accepts the current `state` and reports readiness through `onReady`. Its canvas is presentational. Portfolio text, buttons and keyboard behavior remain in the surrounding inspector.
