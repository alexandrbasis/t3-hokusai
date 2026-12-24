<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/cover-night.png">
  <img width="100%" src="docs/images/cover-day.png" alt="Hokusai Wave for T3 Code. A wave, Mount Fuji and a small sailboat.">
</picture>

<p align="center">
  <a href="https://github.com/alexandrbasis/t3-hokusai/releases/latest/download/hokusai-wave.json"><b>Download Hokusai Wave</b></a>
</p>

While your agent works, cranes fly over the wave and a boat crosses the bay. The scene pauses when the agent finishes or waits for your reply. When work resumes, the animation continues from the same frame.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/studio-night.png">
  <img width="100%" src="docs/images/studio-day.png" alt="A cherry tree reaches from the T3 Code sidebar over the wave. The prompt box and sidebar share a paper texture and a pattern of small waves.">
</picture>

<p align="center">
  <a href="docs/images/studio-day.png">Wave by day</a> &nbsp; · &nbsp;
  <a href="docs/images/studio-night.png">Autumn at night</a>
</p>

<details>
<summary>Watch the spring scene in motion</summary>
<br>
<img src="docs/images/motion.gif" width="100%" alt="Cranes fly past the cherry tree as petals fall over the moving sea.">
</details>

## Install or update Hokusai Wave

1. Download [Hokusai Wave](https://github.com/alexandrbasis/t3-hokusai/releases/latest/download/hokusai-wave.json).
2. In T3 Code, open `Settings → Appearance → Add theme`.
3. Drop the JSON file into the dialog. If T3 shows a preview, select `Add theme`.
4. If T3 shows `Already installed`, select `Update existing` to replace the old version. To keep your own edits in a separate copy, select `Keep both`.
5. In `Appearance`, select `Hokusai Wave`.

The JSON file includes the artwork and both color palettes. T3 draws the scene with CSS and SVG. You can use it offline.

## The four seasons

Hokusai Wave starts in spring. Each season lasts about two minutes of work, so a full cycle takes eight minutes. Time on pause does not count. The four scenes below are part of the same theme.

<table>
  <tr>
    <td width="50%" align="center">
      <a href="docs/images/spring.png"><img src="docs/images/spring.png" width="100%" alt="Cherry blossoms and falling petals"></a><br>
      <b>Spring</b><br>
      <sub>Cherry blossoms and falling petals</sub>
    </td>
    <td width="50%" align="center">
      <a href="docs/images/summer.png"><img src="docs/images/summer.png" width="100%" alt="Rain over the bay and green leaves"></a><br>
      <b>Summer</b><br>
      <sub>Rain over the bay and green leaves</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <a href="docs/images/autumn.png"><img src="docs/images/autumn.png" width="100%" alt="Red maple leaves at sunset"></a><br>
      <b>Autumn</b><br>
      <sub>Red maple leaves at sunset</sub>
    </td>
    <td width="50%" align="center">
      <a href="docs/images/winter.png"><img src="docs/images/winter.png" width="100%" alt="Snow under a pale moon"></a><br>
      <b>Winter</b><br>
      <sub>Snow under a pale moon</sub>
    </td>
  </tr>
</table>

## Inside the theme

On the start screen, the prompt box matches the paper and wave pattern in the sidebar. A folded crane marks the send button. In a conversation, the waves show faintly through the paper behind the messages.

Small ink stamps mark projects in the sidebar. In the usage panel, the boat on each wave shows how much of the limit you used. It moves toward the right even when T3 displays the amount left.

If you prefer a still scene, turn on Reduce Motion in your system settings. T3 keeps the illustration when the agent works.

We tested the theme with T3 Code Beta 0.1.17 on macOS. The previews use sample projects. If an update changes T3's controls, some icons or motion cues can change too.

<details>
<summary>Build the JSON file from source</summary>

Use Node.js 22.18 or later. Run these commands in the repository root.

```sh
npm ci --ignore-scripts
npm run build
npm test
```

Edit [the palettes](src/palette.json), [the seasonal artwork](src/art.ts) or [the interface styles](src/css). The build writes [hokusai-wave.json](themes/hokusai-wave.json). The test compares it with a fresh build and checks the CSS size, embedded images and motion settings.

</details>

---

This independent theme takes inspiration from Katsushika Hokusai’s *Under the Wave off Kanagawa*. The sea and base palette come from the Hokusai Wave mod for Claude Code, version 0.3.1. The T3 edition adds the seasonal scenes, interface artwork and motion controls.
