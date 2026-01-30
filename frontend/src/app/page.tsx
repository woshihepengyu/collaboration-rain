'use client'

import { useEffect, useState } from 'react'
import MatrixRain from '@/components/MatrixRain'
import axios from 'axios'
import { Activity, Clock, Users, Zap } from 'lucide-react'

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

export default function Home() {
  const [rainData, setRainData] = useState<RainData[]>([])
  const [recentDrops, setRecentDrops] = useState<RainData[]>([])
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const response = await axios.get('http://localhost:8082/api/rain/events')
      console.log('API Response:', response.data)
      if (response.data && response.data.data) {
        setRainData(response.data.data)
      }
    } catch (error) {
      console.error('Failed to fetch data:', error)
    }
  }

  const generateMockData = async () => {
    try {
      await axios.post('http://localhost:8082/api/rain/events/generate-mock')
      alert('Mock data generated!')
      fetchData()
    } catch (error) {
      console.error('Failed to generate mock data:', error)
    }
  }

  const handleDrop = (data: RainData) => {
    setRecentDrops(prev => [data, ...prev].slice(0, 10))
  }

  const getEventTypeColor = (eventType: string) => {
    const colors: Record<string, string> = {
      '审批': 'bg-blue-500',
      '协作': 'bg-green-500',
      '消息': 'bg-purple-500',
      '会议': 'bg-yellow-500',
      '文档共享': 'bg-pink-500',
      '任务分配': 'bg-orange-500'
    }
    return colors[eventType] || 'bg-gray-500'
  }

  const getIntensityColor = (intensity: number) => {
    if (intensity >= 80) return 'text-red-400'
    if (intensity >= 60) return 'text-orange-400'
    if (intensity >= 40) return 'text-yellow-400'
    return 'text-green-400'
  }

  return (
    <div className="relative w-full h-screen overflow-hidden">
      <MatrixRain data={rainData} onDrop={handleDrop} />

      <div className="absolute top-0 left-0 w-full bg-black/80 backdrop-blur-sm z-10 p-6 border-b border-green-500/30">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-green-400 mb-2 flex items-center gap-3">
                <Activity className="w-10 h-10" />
                协作数字雨
              </h1>
              <p className="text-green-300/70">实时可视化组织协作数据流</p>
            </div>
            <div className="flex gap-4">
              <button
                onClick={generateMockData}
                className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-bold rounded-lg transition-all hover:scale-105 border-2 border-green-400"
              >
                生成模拟数据
              </button>
              <button
                onClick={() => setIsPaused(!isPaused)}
                className="px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white font-bold rounded-lg transition-all border-2 border-gray-500"
              >
                {isPaused ? '▶ 恢复' : '⏸ 暂停'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-4 mt-6">
            <div className="bg-black/50 border border-green-500/50 rounded-lg p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-500/20 rounded-lg">
                  <Users className="text-green-400 w-6 h-6" />
                </div>
                <div>
                  <p className="text-green-300/70 text-sm">总事件数</p>
                  <p className="text-2xl font-bold text-green-400">{rainData.length}</p>
                </div>
              </div>
            </div>

            <div className="bg-black/50 border border-blue-500/50 rounded-lg p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-500/20 rounded-lg">
                  <Zap className="text-blue-400 w-6 h-6" />
                </div>
                <div>
                  <p className="text-blue-300/70 text-sm">平均强度</p>
                  <p className="text-2xl font-bold text-blue-400">
                    {rainData.length > 0
                      ? (rainData.reduce((acc, d) => acc + d.intensity, 0) / rainData.length).toFixed(1)
                      : 0}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-black/50 border border-purple-500/50 rounded-lg p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-500/20 rounded-lg">
                  <Activity className="text-purple-400 w-6 h-6" />
                </div>
                <div>
                  <p className="text-purple-300/70 text-sm">事件类型</p>
                  <p className="text-2xl font-bold text-purple-400">
                    {new Set(rainData.map(d => d.eventType)).size}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-black/50 border border-yellow-500/50 rounded-lg p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-yellow-500/20 rounded-lg">
                  <Clock className="text-yellow-400 w-6 h-6" />
                </div>
                <div>
                  <p className="text-yellow-300/70 text-sm">最近落地</p>
                  <p className="text-2xl font-bold text-yellow-400">{recentDrops.length}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full bg-black/80 backdrop-blur-sm z-10 border-t border-green-500/30 p-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-xl font-bold text-green-400 mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5" />
            最近落地的事件
          </h2>
          <div className="grid grid-cols-5 gap-3">
            {recentDrops.map((drop, index) => (
              <div
                key={`${drop.id}-${index}`}
                className="bg-black/50 border border-green-500/30 rounded-lg p-3 hover:border-green-400 transition-all hover:scale-105 cursor-pointer"
                style={{ animation: 'pulse 2s ease-in-out' }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className={`w-2 h-2 rounded-full ${getEventTypeColor(drop.eventType)}`}></div>
                  <span className="text-xs text-green-300">{drop.eventType}</span>
                </div>
                <p className="text-white text-sm font-semibold truncate">{drop.fromEmployeeName}</p>
                <p className="text-green-400 text-xs">↓</p>
                <p className="text-white text-sm font-semibold truncate">{drop.toEmployeeName}</p>
                <p className={`text-xs mt-2 font-bold ${getIntensityColor(drop.intensity)}`}>
                  强度: {drop.intensity.toFixed(0)}
                </p>
                <p className="text-xs text-gray-400 mt-1">{drop.description}</p>
              </div>
            ))}
          </div>
          {recentDrops.length === 0 && (
            <p className="text-green-300/50 text-center py-8">等待事件落地...</p>
          )}
        </div>
      </div>
    </div>
  )
}
