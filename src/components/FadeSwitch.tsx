import { useEffect, useRef, useState, type ReactNode } from 'react'

interface FadeSwitchProps {
  contentKey: string
  children: ReactNode
}

const FADE_MS = 200

// Crossfades between screens instead of swapping instantly: fades the
// current content out, then swaps in the new content and fades it in.
export default function FadeSwitch({ contentKey, children }: FadeSwitchProps) {
  const [renderedKey, setRenderedKey] = useState(contentKey)
  const [content, setContent] = useState(children)
  const [visible, setVisible] = useState(true)
  const timeoutRef = useRef<number | null>(null)

  useEffect(() => {
    if (contentKey === renderedKey) {
      setContent(children)
      return
    }
    setVisible(false)
    timeoutRef.current = window.setTimeout(() => {
      setContent(children)
      setRenderedKey(contentKey)
      setVisible(true)
    }, FADE_MS)

    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contentKey])

  return (
    <div className={`flex-1 min-h-0 flex flex-col transition-opacity duration-200 ${visible ? 'opacity-100' : 'opacity-0'}`}>
      {content}
    </div>
  )
}
