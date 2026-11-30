import React, { useEffect, useState } from 'react'

interface LiveTimecodeProps {
  prefix?: string
  className?: string
  showRec?: boolean
}

export default function LiveTimecode({
  prefix = 'TC',
  className = '',
  showRec = true,
}: LiveTimecodeProps) {
  const [frame, setFrame] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setFrame((prev) => (prev + 1) % (24 * 60 * 60))
    }, 1000 / 12)
    return () => clearInterval(timer)
  }, [])

  const totalSeconds = Math.floor(frame / 12)
  const mins = String(Math.floor(totalSeconds / 60) % 60).padStart(2, '0')
  const secs = String(totalSeconds % 60).padStart(2, '0')
  const ff = String((frame * 2) % 24).padStart(2, '0')

  return (
    <span className={`inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] ${className}`}>
      {showRec && (
        <span className="inline-flex items-center gap-1.5 text-[#e6323a]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#e6323a] animate-pulse" />
          REC
        </span>
      )}
      <span className="text-[#989aa3]">
        {prefix} 01:{mins}:{secs}:{ff}
      </span>
    </span>
  )
}
