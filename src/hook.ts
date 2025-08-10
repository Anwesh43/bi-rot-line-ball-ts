import { CSSProperties, useEffect, useState } from 'react'

export interface UseAnimatedScaleProps {
    scale: number,
    start: () => void
}

export interface UseDimensionProps {
    w: number,
    h: number
}

export interface UseStyleProps {
    parentStyle(): CSSProperties
    circleStyle(): CSSProperties
    lineParentStyle(i: number): CSSProperties
    lineStyle(): CSSProperties
}

export const useAnimatedScale = (scGap: number = 0.01, delay: number = 20): UseAnimatedScaleProps => {
    const [scale, setScale] = useState<number>(0)
    const [animated, setAnimated] = useState<boolean>(false)
    return {
        scale,
        start() {
            if (!animated) {
                setAnimated(true)
                const interval = setInterval(() => {
                    setScale((prev: number) => {
                        if (prev > 1) {
                            clearInterval(interval)
                            setAnimated(false)
                            return 0
                        }
                        return prev + scGap
                    })
                }, delay)
            }
        }
    }
}

export const useDimension = (): UseDimensionProps => {
    const [w, setW] = useState<number>(window.innerWidth)
    const [h, setH] = useState<number>(window.innerHeight)
    useEffect(() => {
        const resizeListener = () => {
            setW(window.innerWidth)
            setH(window.innerHeight)
        }
        window.addEventListener('resize', resizeListener, false)
        return () => {
            window.removeEventListener('resize', resizeListener)
        }
    }, [])
    return {
        w, h
    }
}

export const useStyle = (w: number, h: number, scale: number): UseStyleProps => {
    const sf: number = Math.sin(scale * Math.PI)
    const circleSizeFactor: number = 25
    const lineSizeFactor: number = 8
    const lineWidthFactor: number = 90
    const lineHeight: number = Math.min(w, h) / lineSizeFactor
    const lineWidth: number = Math.min(w, h) / lineWidthFactor
    const circleSize: number = Math.min(w, h) / circleSizeFactor
    const background: string = "indigo"
    return {
        parentStyle(): CSSProperties {
            return {
                position: 'absolute',
                left: `${w / 2}px`,
                top: `${h / 2}px`
            }
        },
        circleStyle(): CSSProperties {
            return {
                position: 'absolute',
                top: `${-circleSize + (h / 2 - circleSize) * sf}px`,
                left: `${-circleSize}px`,
                width: `${2 * circleSize}px`,
                height: `${2 * circleSize}px`,
                background,
                borderRadius: '50%'
            }
        },
        lineParentStyle(i: number): CSSProperties {
            return {
                position: 'absolute',
                left: `${w * 0.25 * (2 * i - 1)}px`,
                top: `${0}px`,
                transform: `rotate(${180 * sf}deg)`
            }
        },
        lineStyle(): CSSProperties {
            return {
                position: 'absolute',
                top: `${-lineHeight}px`,
                left: `${-lineWidth / 2}px`,
                width: `${lineWidth}px`,
                height: `${lineHeight}px`,
                background
            }
        }
    }
}