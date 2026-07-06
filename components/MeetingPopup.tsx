'use client'

import { useState, useEffect } from 'react'

export default function MeetingPopup() {
  const [show, setShow] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    const alreadyShown = sessionStorage.getItem('alltidsvar_popup_shown')
    if (alreadyShown) return

    const timer = setTimeout(() => {
      setShow(true)
      sessionStorage.setItem('alltidsvar_popup_shown', 'true')
    }, 14000)

    return () => clearTimeout(timer)
  }, [])

  const close = () => {
    setShow(false)
    setDismissed(true)
  }

  if (!show || dismissed) return null

  return (
    <div className="popup-overlay" onClick={close}>
      <div className="popup-card" onClick={(e) => e.stopPropagation()}>
        <button onClick={close} className="popup-close" aria-label="Stäng">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M1 1L13 13M13 1L1 13" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </button>

        <div className="popup-avatar">D</div>

        <h3>Innan du går: 15 minuter med mig?</h3>
        <p className="popup-text">
          Jag är David, grundare av Alltid Svar. Boka ett kort samtal så visar jag exakt hur en
          AI-telefonsvarare skulle låta för din verksamhet. Live, ingen powerpoint.
        </p>

        <div className="popup-actions">
          <button
            data-cal-link="david-nuay-0jcatd/15min"
            data-cal-namespace="15min"
            data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'
            onClick={close}
            className="btn btn-clay"
          >
            Boka 15 minuter med David →
          </button>
          <button onClick={close} className="popup-secondary">
            Inte nu, tack
          </button>
        </div>
      </div>
    </div>
  )
}
