'use client'

import { useEffect, useRef } from 'react'

interface RainData {
  id: number
  fromEmployeeName: string
  toEmployeeName: string
  eventType: string
  intensity: number
  description: string
  eventTime: string
  fromDepartment?: string
  toDepartment?: string
}

interface MatrixRainProps {
  data: RainData[]
  onDrop?: (data: RainData) => void
}

const MatrixRain: React.FC<MatrixRainProps> = ({ data, onDrop }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number>()
  const dropsRef = useRef<{ x: number; y: number; text: string; data: RainData; speed: number; opacity: number }[]>([])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    const characters = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    const fontSize = 16
    const columns = Math.floor(canvas.width / fontSize)

    const addDrop = (item: RainData) => {
      if (!item || dropsRef.current.length > 150) {
        return
      }

      const column = Math.floor(Math.random() * columns)
      dropsRef.current.push({
        x: column * fontSize,
        y: -fontSize,
        text: characters.charAt(Math.floor(Math.random() * characters.length)),
        data: item,
        speed: 3 + Math.random() * 4,
        opacity: 1
      })
    }

    const animate = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      ctx.font = `${fontSize}px monospace`

      const drops = dropsRef.current
      const newDrops: typeof drops = []

      for (let i = drops.length - 1; i >= 0; i--) {
        const drop = drops[i]
        drop.y += drop.speed

        const intensity = drop.data?.intensity || 50
        const intensityColor = Math.floor((intensity / 100) * 255)
        const color = `rgb(0, ${intensityColor}, ${Math.min(255, intensityColor + 100)})`
        ctx.fillStyle = color
        ctx.globalAlpha = drop.opacity
        ctx.fillText(drop.text, drop.x, drop.y)

        if (Math.random() > 0.95) {
          drop.text = characters.charAt(Math.floor(Math.random() * characters.length))
        }

        if (drop.y > canvas.height) {
          if (onDrop) {
            onDrop(drop.data)
          }
        } else {
          newDrops.push(drop)
        }
      }

      dropsRef.current = newDrops
      ctx.globalAlpha = 1
      animationRef.current = requestAnimationFrame(animate)
    }

    let lastAddTime = 0
    const addDataInterval = () => {
      const now = Date.now()
      if (now - lastAddTime > 200) {
        const randomIndex = Math.floor(Math.random() * data.length)
        addDrop(data[randomIndex])
        lastAddTime = now
      }
    }

    const dataInterval = setInterval(addDataInterval, 100)
    animationRef.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      clearInterval(dataInterval)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [data, onDrop])

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full bg-black"
    />
  )
}

export default MatrixRain
