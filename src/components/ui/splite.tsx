'use client'

import { Suspense, lazy, useEffect, useRef } from 'react'
const Spline = lazy(() => import('@splinetool/react-spline'))

interface SplineSceneProps {
  scene: string
  className?: string
  enableZoom?: boolean
  onLoad?: (splineApp: any) => void
}

export function SplineScene({ scene, className, enableZoom = false, onLoad }: SplineSceneProps) {
  const splineAppRef = useRef<any>(null)
  const zoomRef = useRef(1)
  const containerRef = useRef<HTMLDivElement>(null)

  const handleLoad = (splineApp: any) => {
    splineAppRef.current = splineApp
    onLoad?.(splineApp)
    
    if (enableZoom) {
      setupZoomControls(splineApp)
    }
  }

  const setupZoomControls = (splineApp: any) => {
    if (!containerRef.current) return

    const handleWheel = (event: WheelEvent) => {
      event.preventDefault()
      
      const zoomFactor = 0.001
      const minZoom = 0.3
      const maxZoom = 3
      
      // Update zoom level
      const deltaZoom = event.deltaY * zoomFactor
      zoomRef.current = Math.max(minZoom, Math.min(maxZoom, zoomRef.current + deltaZoom))
      
      // Apply zoom to camera
      try {
        const camera = splineApp.findObjectByName('Camera')
        if (camera) {
          // Adjust camera position based on zoom
          const baseDistance = 5 // Base camera distance
          const newDistance = baseDistance / zoomRef.current
          
          // Maintain camera direction but adjust distance
          const direction = camera.position.clone().normalize()
          camera.position.copy(direction.multiplyScalar(newDistance))
        }
      } catch (error) {
        console.warn('Camera control not available:', error)
      }
    }

    const handleDoubleClick = () => {
      // Reset zoom to default
      zoomRef.current = 1
      try {
        const camera = splineApp.findObjectByName('Camera')
        if (camera) {
          // Reset camera to original position
          camera.position.set(0, 0, 5)
        }
      } catch (error) {
        console.warn('Camera reset not available:', error)
      }
    }

    containerRef.current.addEventListener('wheel', handleWheel, { passive: false })
    containerRef.current.addEventListener('dblclick', handleDoubleClick)

    // Cleanup function
    return () => {
      if (containerRef.current) {
        containerRef.current.removeEventListener('wheel', handleWheel)
        containerRef.current.removeEventListener('dblclick', handleDoubleClick)
      }
    }
  }

  return (
    <div ref={containerRef} className={className}>
      <Suspense 
        fallback={
          <div className="w-full h-full flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
          </div>
        }
      >
        <Spline
          scene={scene}
          onLoad={handleLoad}
          className="w-full h-full"
        />
      </Suspense>
    </div>
  )
}