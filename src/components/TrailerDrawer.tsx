import { useEffect, useRef, useState } from 'react'
import { trailer } from '~/content/site'
import { useApp } from '~/lib/app'
import { Sheet } from './Sheet'

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`

export function TrailerDrawer() {
  return (
    <Sheet kind="trailer" title="Official trailer" description="Trailer player with chapters" hideTitle className="sheet-trailer">
      <Player />
    </Sheet>
  )
}

/** Mounted only while the sheet is open, so closing it always stops the film. */
function Player() {
  const { open, campaign } = useApp()
  const video = useRef<HTMLVideoElement>(null)
  const frame = useRef<HTMLDivElement>(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [captions, setCaptions] = useState(true)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [ended, setEnded] = useState(false)
  const [failed, setFailed] = useState(false)
  const { src, chapters } = trailer
  const ready = !!src && !failed

  useEffect(() => {
    // Opening the sheet was a tap, so most browsers allow sound. If not, the play button is there.
    video.current?.play().catch(() => undefined)
  }, [])

  useEffect(() => {
    const track = video.current?.textTracks[0]
    if (track) track.mode = captions ? 'showing' : 'hidden'
  }, [captions])

  const toggle = () => {
    const el = video.current
    if (!el) return
    if (el.paused) el.play().catch(() => setFailed(true))
    else el.pause()
  }
  const jump = (at: number) => {
    const el = video.current
    if (!el) return
    el.currentTime = at
    el.play().catch(() => undefined)
  }
  const active = chapters.findLastIndex((chapter) => time >= chapter.at)

  return (
    <div className="player">
      <div className="player-main">
        <div className="player-frame" ref={frame}>
          {ready ? (
            <video
              ref={video}
              src={src}
              playsInline
              preload="metadata"
              muted={muted}
              onClick={toggle}
              onPlay={() => {
                setPlaying(true)
                setEnded(false)
              }}
              onPause={() => setPlaying(false)}
              onEnded={() => setEnded(true)}
              onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
              onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
              onError={() => setFailed(true)}
            >
              {trailer.captions && <track kind="captions" src={trailer.captions} srcLang="en" label="English" default />}
            </video>
          ) : (
            <div className="player-poster">
              <img src="/cast/skhathi.webp" alt="" />
              <p>
                <strong>{failed ? 'The trailer did not load' : 'Skhathi is still editing'}</strong>
                {failed
                  ? 'Check your connection, then close this and open it again.'
                  : 'The trailer plays here as soon as it is finished.'}
              </p>
            </div>
          )}
          {ready && ended && (
            <div className="player-end">
              <p>Want the rest?</p>
              <button className="button" onClick={() => open({ kind: 'checkout' })}>
                {campaign.supporter ? 'See my pre-order' : 'Pre-order for $9.99'}
              </button>
              <button className="link" onClick={() => jump(0)}>
                Watch again
              </button>
            </div>
          )}
        </div>
        {ready && (
          <div className="controls">
            <button className="icon-button" aria-label={playing ? 'Pause' : 'Play'} onClick={toggle}>
              <svg viewBox="0 0 24 24" className="solid" aria-hidden="true">
                {playing ? <path d="M6 5h4v14H6zM14 5h4v14h-4z" /> : <path d="M7 4l13 8-13 8z" />}
              </svg>
            </button>
            <input
              type="range"
              aria-label="Position"
              aria-valuetext={`${clock(time)} of ${clock(duration)}`}
              data-vaul-no-drag
              min={0}
              max={duration || 1}
              step={0.1}
              value={time}
              onChange={(event) => {
                if (video.current) video.current.currentTime = Number(event.target.value)
                setTime(Number(event.target.value))
              }}
            />
            <span className="clock">
              {clock(time)} / {clock(duration)}
            </span>
            {trailer.captions && (
              <button className="text-button" aria-pressed={captions} onClick={() => setCaptions(!captions)}>
                Captions
              </button>
            )}
            <button className="icon-button" aria-label={muted ? 'Unmute' : 'Mute'} onClick={() => setMuted(!muted)}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 9v6h4l5 4V5L8 9z" />
                {muted ? <path d="M17 9l5 6M22 9l-5 6" /> : <path d="M17 8q3 4 0 8" />}
              </svg>
            </button>
            <button
              className="icon-button"
              aria-label="Full screen"
              onClick={() => {
                const el = video.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null
                if (document.fullscreenElement) void document.exitFullscreen()
                else if (el?.requestFullscreen) el.requestFullscreen().catch(() => undefined)
                else el?.webkitEnterFullscreen?.()
              }}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" />
              </svg>
            </button>
          </div>
        )}
      </div>
      <div className="player-side">
        <h3>{ready ? 'Chapters' : 'What’s in it'}</h3>
        <ol className="chapters">
          {chapters.map((chapter, i) => (
            <li key={chapter.title}>
              {ready ? (
                <button aria-current={i === active ? 'true' : undefined} onClick={() => jump(chapter.at)}>
                  <span className="clock">{clock(chapter.at)}</span>
                  <span>
                    <strong>{chapter.title}</strong>
                    {chapter.summary}
                  </span>
                </button>
              ) : (
                <p>
                  <strong>{chapter.title}</strong>
                  {chapter.summary}
                </p>
              )}
            </li>
          ))}
        </ol>
        <div className="upsell">
          <p>The trailer is the polite version. A pre-order unlocks the extended scenes and pays for Season One.</p>
          <button className="button" onClick={() => open({ kind: 'checkout' })}>
            {campaign.supporter ? 'See my pre-order' : 'Unlock for $9.99'}
          </button>
        </div>
      </div>
    </div>
  )
}
