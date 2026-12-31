import React from 'react'
import { AbsoluteFill, Audio, Composition, Sequence, getInputProps, staticFile, useCurrentFrame } from 'remotion'

function Segment({ segment, Scene }) {
  const frame = useCurrentFrame()
  const cue = segment.cues.findLast(item => item.from <= frame)
  return (
    <AbsoluteFill style={{ background: '#faf8f2', fontFamily: 'sans-serif' }}>
      <Scene segment={segment} />
      {segment.clips.map(clip => (
        <Sequence key={clip.file} from={clip.from} durationInFrames={clip.duration}>
          <Audio src={staticFile(clip.file)} />
        </Sequence>
      ))}
      {cue && (
        <div style={{ position: 'absolute', bottom: 54, alignSelf: 'center', whiteSpace: 'pre',
          background: '#102126ed', color: 'white', padding: '10px 26px', borderRadius: 12,
          fontSize: 40, lineHeight: 1.3, textAlign: 'center' }}>
          {cue.text}
        </div>
      )}
    </AbsoluteFill>
  )
}

export function createEpisode(scenes) {
  const { fps, duration, segments } = getInputProps()
  if (scenes.length !== segments.length || segments.some((_, i) => typeof scenes[i] !== 'function')) {
    throw new Error(`Sediakan satu komponen React untuk tiap segmen (${segments.length})`)
  }
  function Episode() {
    return segments.map((segment, i) => (
      <Sequence key={segment.from} name={segment.name} from={segment.from} durationInFrames={segment.duration}>
        <Segment segment={segment} Scene={scenes[i]} />
      </Sequence>
    ))
  }
  return () => (
    <Composition id="DSA" component={Episode} width={1920} height={1080} fps={fps} durationInFrames={duration} />
  )
}
