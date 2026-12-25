import { updates } from '~/content/site'
import { useApp } from '~/lib/app'
import { useInstall, usePush, type PushStatus } from '~/lib/pwa'
import { Sheet } from './Sheet'

const explain: Record<PushStatus, string> = {
  checking: 'Checking this browser.',
  off: 'One message when pre-orders open, and one when a scene is finished.',
  on: 'Notifications are on for this browser.',
  blocked: 'Notifications are blocked for this site. Allow them in your browser’s site settings.',
  'needs-install':
    'On iPhone and iPad, tap Share, then Add to Home Screen. Open BROKE PARK from there to switch notifications on.',
  unsupported: 'This browser does not support notifications. Updates always appear here.',
  unavailable: 'Notifications are not switched on yet. Updates always appear here.',
}

export function PushToggle() {
  const { campaign } = useApp()
  const { status, busy, turnOn, turnOff } = usePush()
  return (
    <div className="push">
      <p>{status === 'off' && campaign.open ? 'One message each time a scene is finished. Nothing else.' : explain[status]}</p>
      {status === 'off' && (
        <button className="button small" disabled={busy} onClick={turnOn}>
          Turn on notifications
        </button>
      )}
      {status === 'on' && (
        <button className="link" disabled={busy} onClick={turnOff}>
          Turn off notifications
        </button>
      )}
    </div>
  )
}

export function UpdatesDrawer() {
  const install = useInstall()
  return (
    <Sheet kind="updates" title="Updates" description="Production news and notification settings">
      <div className="updates">
        <PushToggle />
        {install && (
          <button className="button small ghost" onClick={install}>
            Install the BROKE PARK app
          </button>
        )}
        <ul>
          {updates.map((update) => (
            <li key={update.id}>
              <time dateTime={update.date}>
                {new Date(`${update.date}T12:00:00Z`).toLocaleDateString('en-ZA', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </time>
              <h3>{update.title}</h3>
              <p>{update.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </Sheet>
  )
}
