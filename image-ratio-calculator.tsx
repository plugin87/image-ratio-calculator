"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calculator, ImageIcon, Smartphone, Monitor, Camera, ArrowUpDown, RotateCcw } from "lucide-react"

export default function Component() {
  const [width, setWidth] = useState<string>("1920")
  const [height, setHeight] = useState<string>("1080")
  const [fixedDimension, setFixedDimension] = useState<"width" | "height">("width")
  const [ratio, setRatio] = useState<{ decimal: number; fraction: string; common: string | null }>({
    decimal: 0,
    fraction: "",
    common: null,
  })

  // Common aspect ratios
  const commonRatios = [
    { ratio: 16 / 9, name: "16:9", description: "Widescreen, HD Video" },
    { ratio: 4 / 3, name: "4:3", description: "Traditional TV, iPad" },
    { ratio: 3 / 2, name: "3:2", description: "35mm Film, DSLR" },
    { ratio: 1 / 1, name: "1:1", description: "Square, Instagram" },
    { ratio: 21 / 9, name: "21:9", description: "Ultra-wide" },
    { ratio: 5 / 4, name: "5:4", description: "Large Format" },
    { ratio: 9 / 16, name: "9:16", description: "Vertical, Stories" },
    { ratio: 2 / 3, name: "2:3", description: "Portrait" },
  ]

  // Calculate GCD for fraction simplification
  const gcd = (a: number, b: number): number => {
    return b === 0 ? a : gcd(b, a % b)
  }

  // Calculate aspect ratio
  useEffect(() => {
    const w = Number.parseFloat(width)
    const h = Number.parseFloat(height)

    if (w > 0 && h > 0) {
      const decimalRatio = w / h
      const gcdValue = gcd(w, h)
      const simplifiedWidth = w / gcdValue
      const simplifiedHeight = h / gcdValue

      // Find common ratio match (with tolerance)
      const commonMatch = commonRatios.find((cr) => Math.abs(cr.ratio - decimalRatio) < 0.01)

      setRatio({
        decimal: decimalRatio,
        fraction: `${simplifiedWidth}:${simplifiedHeight}`,
        common: commonMatch ? commonMatch.name : null,
      })
    } else {
      setRatio({ decimal: 0, fraction: "", common: null })
    }
  }, [width, height])

  const handleWidthChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    if (value === "" || /^\d*\.?\d*$/.test(value)) {
      setWidth(value)
    }
  }

  const handleHeightChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    if (value === "" || /^\d*\.?\d*$/.test(value)) {
      setHeight(value)
    }
  }

  const setCommonRatio = (targetRatio: number, name: string) => {
    if (fixedDimension === "width") {
      const w = Number.parseFloat(width) || 1920
      const newHeight = Math.round(w / targetRatio)
      setHeight(newHeight.toString())
    } else {
      const h = Number.parseFloat(height) || 1080
      const newWidth = Math.round(h * targetRatio)
      setWidth(newWidth.toString())
    }
  }

  const switchDimensions = () => {
    const tempWidth = width
    setWidth(height)
    setHeight(tempWidth)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 p-4 pt-20">
      <div className="mx-auto max-w-4xl space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Calculator className="h-8 w-8 text-blue-600" />
            <h1 className="text-3xl font-bold text-white">Image Ratio Calculator</h1>
          </div>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Calculate aspect ratios for your images and find common ratio matches for different devices and platforms.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Input Section */}
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <ImageIcon className="h-5 w-5" />
                Image Dimensions
              </CardTitle>
              <CardDescription className="text-gray-400">
                Enter the width and height of your image in pixels
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="width" className="text-gray-300">
                      Width (px)
                    </Label>
                    <Input
                      id="width"
                      type="text"
                      value={width}
                      onChange={handleWidthChange}
                      placeholder="1920"
                      className="text-lg bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="height" className="text-gray-300">
                      Height (px)
                    </Label>
                    <Input
                      id="height"
                      type="text"
                      value={height}
                      onChange={handleHeightChange}
                      placeholder="1080"
                      className="text-lg bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                    />
                  </div>
                </div>
                
                {/* Controls */}
                <div className="flex items-center gap-3">
                  <Button
                    onClick={switchDimensions}
                    variant="outline"
                    size="sm"
                    className="flex items-center gap-2 bg-gray-700 border-gray-600 text-gray-300 hover:bg-gray-600 hover:text-white"
                  >
                    <ArrowUpDown className="h-4 w-4" />
                    Switch
                  </Button>
                  
                  <div className="flex items-center gap-2">
                    <Label className="text-sm text-gray-400">Fix:</Label>
                    <Select value={fixedDimension} onValueChange={(value: "width" | "height") => setFixedDimension(value)}>
                      <SelectTrigger className="w-24 h-8 bg-gray-700 border-gray-600 text-gray-300 [&>span]:text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-700 border-gray-600">
                        <SelectItem value="width" className="text-gray-300 hover:bg-gray-600">Width</SelectItem>
                        <SelectItem value="height" className="text-gray-300 hover:bg-gray-600">Height</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {ratio.decimal > 0 && (
                <div className="mt-6 p-4 bg-gray-700 rounded-lg">
                  <h3 className="font-semibold text-blue-300 mb-3">Calculated Ratio</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-blue-200">Decimal:</span>
                      <Badge variant="secondary" className="font-mono bg-gray-600 text-gray-200">
                        {ratio.decimal.toFixed(3)}
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-blue-200">Fraction:</span>
                      <Badge variant="secondary" className="font-mono bg-gray-600 text-gray-200">
                        {ratio.fraction}
                      </Badge>
                    </div>
                    {ratio.common && (
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-blue-200">Common Ratio:</span>
                        <Badge className="bg-green-700 text-green-200 hover:bg-green-600">{ratio.common}</Badge>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Common Ratios Section */}
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">Common Aspect Ratios</CardTitle>
              <CardDescription className="text-gray-400">
                Click on a ratio to apply it based on your fixed dimension
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3">
                {commonRatios.map((cr, index) => (
                  <div key={index}>
                    <button
                      onClick={() => setCommonRatio(cr.ratio, cr.name)}
                      className="w-full p-3 text-left rounded-lg border border-gray-600 hover:border-blue-400 hover:bg-gray-700 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-semibold text-white">{cr.name}</div>
                          <div className="text-sm text-gray-400">{cr.description}</div>
                        </div>
                        <div className="flex items-center gap-2">
                          {cr.name === "16:9" && <Monitor className="h-4 w-4 text-gray-500" />}
                          {cr.name === "9:16" && <Smartphone className="h-4 w-4 text-gray-500" />}
                          {cr.name === "3:2" && <Camera className="h-4 w-4 text-gray-500" />}
                          <Badge variant="outline" className="font-mono text-xs border-gray-600 text-gray-300">
                            {cr.ratio.toFixed(3)}
                          </Badge>
                        </div>
                      </div>
                    </button>
                    {index < commonRatios.length - 1 && <Separator className="mt-3 bg-gray-600" />}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Visual Representation */}
        {ratio.decimal > 0 && (
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Visual Representation</CardTitle>
              <CardDescription className="text-gray-400">Preview of your aspect ratio</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex justify-center">
                <div className="relative max-w-md w-full">
                  <div
                    className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg shadow-lg flex items-center justify-center text-white font-semibold"
                    style={{
                      aspectRatio: ratio.decimal,
                      minHeight: "120px",
                    }}
                  >
                    <div className="text-center">
                      <div className="text-lg">
                        {width} × {height}
                      </div>
                      <div className="text-sm opacity-90">{ratio.fraction}</div>
                      {ratio.common && (
                        <Badge className="mt-2 bg-white/20 text-white hover:bg-white/30">{ratio.common}</Badge>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Footer */}
        <footer className="mt-12 pt-8 border-t border-gray-700">
          <div className="text-center">
            <p className="text-gray-400 text-sm">© 2024 designlazyyy. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </div>
  )
}
