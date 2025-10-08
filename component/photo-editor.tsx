"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Upload, Download, RotateCw, RotateCcw, Sparkles } from "lucide-react"

interface ImageFilters {
  brightness: number
  contrast: number
  saturation: number
  blur: number
  grayscale: number
  sepia: number
  hueRotate: number
}

export default function PhotoEditor() {
  const [image, setImage] = useState<HTMLImageElement | null>(null)
  const [filters, setFilters] = useState<ImageFilters>({
    brightness: 100,
    contrast: 100,
    saturation: 100,
    blur: 0,
    grayscale: 0,
    sepia: 0,
    hueRotate: 0,
  })
  const [rotation, setRotation] = useState(0)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        const img = new Image()
        img.crossOrigin = "anonymous"
        img.onload = () => {
          setImage(img)
          setRotation(0)
          setFilters({
            brightness: 100,
            contrast: 100,
            saturation: 100,
            blur: 0,
            grayscale: 0,
            sepia: 0,
            hueRotate: 0,
          })
        }
        img.src = event.target?.result as string
      }
      reader.readAsDataURL(file)
    }
  }

  const applyFilters = () => {
    if (!image || !canvasRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Calculate canvas size based on rotation
    const angle = (rotation * Math.PI) / 180
    const cos = Math.abs(Math.cos(angle))
    const sin = Math.abs(Math.sin(angle))
    const width = image.width * cos + image.height * sin
    const height = image.width * sin + image.height * cos

    canvas.width = width
    canvas.height = height

    // Clear canvas
    ctx.clearRect(0, 0, width, height)

    // Apply filters
    ctx.filter = `
      brightness(${filters.brightness}%)
      contrast(${filters.contrast}%)
      saturate(${filters.saturation}%)
      blur(${filters.blur}px)
      grayscale(${filters.grayscale}%)
      sepia(${filters.sepia}%)
      hue-rotate(${filters.hueRotate}deg)
    `

    // Rotate and draw image
    ctx.save()
    ctx.translate(width / 2, height / 2)
    ctx.rotate(angle)
    ctx.drawImage(image, -image.width / 2, -image.height / 2)
    ctx.restore()
  }

  useEffect(() => {
    applyFilters()
  }, [image, filters, rotation])

  const handleFilterChange = (key: keyof ImageFilters, value: number[]) => {
    setFilters((prev) => ({ ...prev, [key]: value[0] }))
  }

  const handleRotate = (direction: "left" | "right") => {
    setRotation((prev) => prev + (direction === "right" ? 90 : -90))
  }

  const handleReset = () => {
    setFilters({
      brightness: 100,
      contrast: 100,
      saturation: 100,
      blur: 0,
      grayscale: 0,
      sepia: 0,
      hueRotate: 0,
    })
    setRotation(0)
  }

  const handleExport = () => {
    if (!canvasRef.current) return

    canvasRef.current.toBlob((blob) => {
      if (blob) {
        const url = URL.createObjectURL(blob)
        const a = document.createElement("a")
        a.href = url
        a.download = `edited-photo-${Date.now()}.png`
        a.click()
        URL.revokeObjectURL(url)
      }
    })
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      {/* Canvas Area */}
      <Card className="p-6">
        <div className="flex flex-col items-center justify-center min-h-[500px] bg-muted/30 rounded-lg">
          {!image ? (
            <div className="text-center space-y-4">
              <div className="w-20 h-20 mx-auto bg-primary/10 rounded-full flex items-center justify-center">
                <Upload className="w-10 h-10 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Upload a photo to get started</h3>
                <p className="text-sm text-muted-foreground mb-4">Supports JPG, PNG, and other image formats</p>
                <Button onClick={() => fileInputRef.current?.click()}>Choose File</Button>
              </div>
              <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
            </div>
          ) : (
            <div className="w-full h-full flex items-center justify-center p-4">
              <canvas ref={canvasRef} className="max-w-full max-h-[600px] object-contain rounded-lg shadow-lg" />
            </div>
          )}
        </div>

        {image && (
          <div className="flex items-center justify-between mt-6 gap-4">
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => handleRotate("left")}>
                <RotateCcw className="w-4 h-4 mr-2" />
                Rotate Left
              </Button>
              <Button variant="outline" size="sm" onClick={() => handleRotate("right")}>
                <RotateCw className="w-4 h-4 mr-2" />
                Rotate Right
              </Button>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={handleReset}>
                <Sparkles className="w-4 h-4 mr-2" />
                Reset
              </Button>
              <Button size="sm" onClick={handleExport}>
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        )}
      </Card>

      {/* Controls Panel */}
      <Card className="p-6">
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-4">Edit Controls</h3>
            {!image && <p className="text-sm text-muted-foreground">Upload an image to start editing</p>}
          </div>

          {image && (
            <>
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label className="text-sm font-medium">Brightness</Label>
                    <span className="text-xs text-muted-foreground">{filters.brightness}%</span>
                  </div>
                  <Slider
                    value={[filters.brightness]}
                    onValueChange={(value) => handleFilterChange("brightness", value)}
                    min={0}
                    max={200}
                    step={1}
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label className="text-sm font-medium">Contrast</Label>
                    <span className="text-xs text-muted-foreground">{filters.contrast}%</span>
                  </div>
                  <Slider
                    value={[filters.contrast]}
                    onValueChange={(value) => handleFilterChange("contrast", value)}
                    min={0}
                    max={200}
                    step={1}
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label className="text-sm font-medium">Saturation</Label>
                    <span className="text-xs text-muted-foreground">{filters.saturation}%</span>
                  </div>
                  <Slider
                    value={[filters.saturation]}
                    onValueChange={(value) => handleFilterChange("saturation", value)}
                    min={0}
                    max={200}
                    step={1}
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label className="text-sm font-medium">Blur</Label>
                    <span className="text-xs text-muted-foreground">{filters.blur}px</span>
                  </div>
                  <Slider
                    value={[filters.blur]}
                    onValueChange={(value) => handleFilterChange("blur", value)}
                    min={0}
                    max={10}
                    step={0.1}
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label className="text-sm font-medium">Grayscale</Label>
                    <span className="text-xs text-muted-foreground">{filters.grayscale}%</span>
                  </div>
                  <Slider
                    value={[filters.grayscale]}
                    onValueChange={(value) => handleFilterChange("grayscale", value)}
                    min={0}
                    max={100}
                    step={1}
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label className="text-sm font-medium">Sepia</Label>
                    <span className="text-xs text-muted-foreground">{filters.sepia}%</span>
                  </div>
                  <Slider
                    value={[filters.sepia]}
                    onValueChange={(value) => handleFilterChange("sepia", value)}
                    min={0}
                    max={100}
                    step={1}
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label className="text-sm font-medium">Hue Rotate</Label>
                    <span className="text-xs text-muted-foreground">{filters.hueRotate}°</span>
                  </div>
                  <Slider
                    value={[filters.hueRotate]}
                    onValueChange={(value) => handleFilterChange("hueRotate", value)}
                    min={0}
                    max={360}
                    step={1}
                  />
                </div>
              </div>

              <div className="pt-4 border-t">
                <Button
                  variant="outline"
                  className="w-full bg-transparent"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload className="w-4 h-4 mr-2" />
                  Upload New Photo
                </Button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </div>
            </>
          )}
        </div>
      </Card>
    </div>
  )
}
