import { Button } from './ui/Button'

/** Shown if a page fails to load, for example when the connection drops. */
export function RouteError() {
  return (
    <main className="grid min-h-svh place-content-center gap-6 p-6 text-center">
      <h1 className="display text-3xl">This page did not load.</h1>
      <p className="text-muted">Check your connection, then try again.</p>
      <Button className="mx-auto" onClick={() => window.location.reload()}>Try again</Button>
    </main>
  )
}
