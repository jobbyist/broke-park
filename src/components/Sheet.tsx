import type { ReactNode } from 'react'
import { Drawer } from 'vaul'
import { useApp, type DrawerState } from '~/lib/app'

/** The Vaul bottom sheet every drawer on the page is built from. */
export function Sheet({
  kind,
  title,
  description,
  hideTitle,
  className = '',
  children,
}: {
  kind: DrawerState['kind']
  title: string
  description: string
  hideTitle?: boolean
  className?: string
  children: ReactNode
}) {
  const { drawer, close, returnFocus } = useApp()
  return (
    <Drawer.Root open={drawer?.kind === kind} onOpenChange={(open) => !open && close()} repositionInputs={false} autoFocus>
      <Drawer.Portal>
        <Drawer.Overlay className="overlay" />
        <Drawer.Content
          className={`sheet ${className}`}
          onCloseAutoFocus={(event) => {
            event.preventDefault()
            if (!drawer) returnFocus()
          }}
        >
          <Drawer.Handle className="handle" />
          <Drawer.Close className="sheet-close" aria-label="Close">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </Drawer.Close>
          <div className="sheet-scroll">
            <Drawer.Title className={hideTitle ? 'visually-hidden' : undefined}>{title}</Drawer.Title>
            <Drawer.Description className="visually-hidden">{description}</Drawer.Description>
            {children}
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  )
}
