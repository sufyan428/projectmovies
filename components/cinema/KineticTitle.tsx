import React from 'react'
import { motion } from 'framer-motion'

interface KineticTitleProps {
  children: React.ReactNode
  as?: 'h1' | 'h2' | 'h3'
  className?: string
  delay?: number
}

export default function KineticTitle({
  children,
  as = 'h1',
  className = '',
  delay = 0,
}: KineticTitleProps) {
  const Tag = motion[as]

  return (
    <span className="block overflow-hidden">
      <Tag
        initial={{ y: '105%', opacity: 0 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{
          duration: 0.72,
          delay,
          ease: [0.16, 1, 0.3, 1],
        }}
        className={className}
      >
        {children}
      </Tag>
    </span>
  )
}
