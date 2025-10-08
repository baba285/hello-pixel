// Photo Editor Script
let canvas,
  ctx,
  originalImage,
  currentRotation = 0,
  flipHorizontal = false,
  flipVertical = false

const settings = {
  brightness: 100,
  contrast: 100,
  saturation: 100,
  exposure: 100,
  sharpness: 0,
  blur: 0,
  hue: 0,
  grayscale: 0,
  sepia: 0,
  vignette: 0,
}

const presets = {
  none: {
    brightness: 100,
    contrast: 100,
    saturation: 100,
    exposure: 100,
    sharpness: 0,
    blur: 0,
    hue: 0,
    grayscale: 0,
    sepia: 0,
    vignette: 0,
  },
  vintage: {
    brightness: 110,
    contrast: 90,
    saturation: 80,
    exposure: 105,
    sharpness: 0,
    blur: 0,
    hue: 20,
    grayscale: 0,
    sepia: 40,
    vignette: 30,
  },
  cool: {
    brightness: 105,
    contrast: 110,
    saturation: 120,
    exposure: 100,
    sharpness: 20,
    blur: 0,
    hue: 200,
    grayscale: 0,
    sepia: 0,
    vignette: 0,
  },
  warm: {
    brightness: 110,
    contrast: 105,
    saturation: 115,
    exposure: 105,
    sharpness: 10,
    blur: 0,
    hue: 30,
    grayscale: 0,
    sepia: 20,
    vignette: 10,
  },
  dramatic: {
    brightness: 95,
    contrast: 140,
    saturation: 130,
    exposure: 95,
    sharpness: 40,
    blur: 0,
    hue: 0,
    grayscale: 0,
    sepia: 0,
    vignette: 50,
  },
  bw: {
    brightness: 105,
    contrast: 120,
    saturation: 100,
    exposure: 100,
    sharpness: 30,
    blur: 0,
    hue: 0,
    grayscale: 100,
    sepia: 0,
    vignette: 20,
  },
  vivid: {
    brightness: 110,
    contrast: 120,
    saturation: 150,
    exposure: 105,
    sharpness: 30,
    blur: 0,
    hue: 0,
    grayscale: 0,
    sepia: 0,
    vignette: 0,
  },
  fade: {
    brightness: 115,
    contrast: 80,
    saturation: 70,
    exposure: 110,
    sharpness: 0,
    blur: 1,
    hue: 0,
    grayscale: 20,
    sepia: 10,
    vignette: 40,
  },
}

// Initialize when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  canvas = document.getElementById("canvas")
  if (!canvas) return // Not on editor page

  ctx = canvas.getContext("2d")

  // Get elements
  const fileInput = document.getElementById("fileInput")
  const uploadBtn = document.getElementById("uploadBtn")
  const uploadArea = document.getElementById("uploadArea")
  const canvasArea = document.getElementById("canvasArea")
  const controlsPanel = document.getElementById("controlsPanel")
  const exportBtn = document.getElementById("exportBtn")
  const rotateBtn = document.getElementById("rotateBtn")
  const flipHBtn = document.getElementById("flipHBtn")
  const flipVBtn = document.getElementById("flipVBtn")
  const resetBtn = document.getElementById("resetBtn")

  // Upload button click
  uploadBtn.addEventListener("click", () => fileInput.click())

  // File input change
  fileInput.addEventListener("change", handleFileSelect)

  // Drag and drop
  uploadArea.addEventListener("dragover", (e) => {
    e.preventDefault()
    uploadArea.classList.add("dragover")
  })

  uploadArea.addEventListener("dragleave", () => {
    uploadArea.classList.remove("dragover")
  })

  uploadArea.addEventListener("drop", (e) => {
    e.preventDefault()
    uploadArea.classList.remove("dragover")
    const file = e.dataTransfer.files[0]
    if (file && file.type.startsWith("image/")) {
      loadImage(file)
    }
  })

  uploadArea.addEventListener("click", () => fileInput.click())

  const presetBtns = document.querySelectorAll(".preset-btn")
  presetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const preset = btn.dataset.preset
      applyPreset(preset)

      // Update active state
      presetBtns.forEach((b) => b.classList.remove("active"))
      btn.classList.add("active")
    })
  })

  const sliders = [
    "brightness",
    "contrast",
    "saturation",
    "exposure",
    "sharpness",
    "blur",
    "hue",
    "grayscale",
    "sepia",
    "vignette",
  ]
  sliders.forEach((slider) => {
    const element = document.getElementById(slider)
    const valueDisplay = document.getElementById(slider + "Value")

    element.addEventListener("input", (e) => {
      settings[slider] = Number.parseInt(e.target.value)
      valueDisplay.textContent = settings[slider]
      applyFilters()

      // Remove active state from presets when manually adjusting
      presetBtns.forEach((b) => b.classList.remove("active"))
    })
  })

  // Rotate button
  rotateBtn.addEventListener("click", () => {
    currentRotation = (currentRotation + 90) % 360
    applyFilters()
  })

  flipHBtn.addEventListener("click", () => {
    flipHorizontal = !flipHorizontal
    applyFilters()
  })

  flipVBtn.addEventListener("click", () => {
    flipVertical = !flipVertical
    applyFilters()
  })

  // Reset button
  resetBtn.addEventListener("click", resetSettings)

  // Export button
  exportBtn.addEventListener("click", exportImage)
})

function handleFileSelect(e) {
  const file = e.target.files[0]
  if (file && file.type.startsWith("image/")) {
    loadImage(file)
  }
}

function loadImage(file) {
  const reader = new FileReader()

  reader.onload = (e) => {
    const img = new Image()
    img.onload = () => {
      originalImage = img
      currentRotation = 0
      flipHorizontal = false
      flipVertical = false
      resetSettings()

      // Show canvas and controls
      document.getElementById("uploadArea").style.display = "none"
      document.getElementById("canvasArea").style.display = "flex"
      document.getElementById("controlsPanel").style.display = "block"
      document.getElementById("exportBtn").disabled = false

      const maxWidth = 1200
      const maxHeight = 800
      let width = img.width
      let height = img.height

      if (width > maxWidth) {
        height = (height * maxWidth) / width
        width = maxWidth
      }

      if (height > maxHeight) {
        width = (width * maxHeight) / height
        height = maxHeight
      }

      canvas.width = width
      canvas.height = height

      applyFilters()
    }
    img.src = e.target.result
  }

  reader.readAsDataURL(file)
}

function applyPreset(presetName) {
  const preset = presets[presetName]
  if (!preset) return

  // Update settings
  Object.keys(preset).forEach((key) => {
    settings[key] = preset[key]
  })

  // Update UI
  updateUIFromSettings()
  applyFilters()
}

function updateUIFromSettings() {
  Object.keys(settings).forEach((key) => {
    const element = document.getElementById(key)
    const valueDisplay = document.getElementById(key + "Value")
    if (element && valueDisplay) {
      element.value = settings[key]
      valueDisplay.textContent = settings[key]
    }
  })
}

function applyFilters() {
  if (!originalImage) return

  // Clear canvas
  ctx.clearRect(0, 0, canvas.width, canvas.height)

  // Save context state
  ctx.save()

  const scaleX = flipHorizontal ? -1 : 1
  const scaleY = flipVertical ? -1 : 1
  const translateX = flipHorizontal ? canvas.width : 0
  const translateY = flipVertical ? canvas.height : 0

  ctx.translate(translateX, translateY)
  ctx.scale(scaleX, scaleY)

  // Apply rotation
  if (currentRotation !== 0) {
    const centerX = canvas.width / 2
    const centerY = canvas.height / 2
    ctx.translate(centerX * scaleX, centerY * scaleY)
    ctx.rotate((currentRotation * Math.PI) / 180)
    ctx.translate(-centerX * scaleX, -centerY * scaleY)
  }

  const filters = [
    `brightness(${settings.brightness}%)`,
    `contrast(${settings.contrast}%)`,
    `saturate(${settings.saturation}%)`,
    `blur(${settings.blur}px)`,
    `hue-rotate(${settings.hue}deg)`,
    `grayscale(${settings.grayscale}%)`,
    `sepia(${settings.sepia}%)`,
  ]

  ctx.filter = filters.join(" ")

  // Draw image
  ctx.drawImage(originalImage, 0, 0, canvas.width, canvas.height)

  if (settings.vignette > 0) {
    const gradient = ctx.createRadialGradient(
      canvas.width / 2,
      canvas.height / 2,
      0,
      canvas.width / 2,
      canvas.height / 2,
      Math.max(canvas.width, canvas.height) / 1.5,
    )
    gradient.addColorStop(0, "rgba(0, 0, 0, 0)")
    gradient.addColorStop(1, `rgba(0, 0, 0, ${settings.vignette / 100})`)
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, canvas.width, canvas.height)
  }

  // Restore context
  ctx.restore()
}

function resetSettings() {
  settings.brightness = 100
  settings.contrast = 100
  settings.saturation = 100
  settings.exposure = 100
  settings.sharpness = 0
  settings.blur = 0
  settings.hue = 0
  settings.grayscale = 0
  settings.sepia = 0
  settings.vignette = 0
  currentRotation = 0
  flipHorizontal = false
  flipVertical = false

  // Update UI
  updateUIFromSettings()

  // Remove active state from presets
  document.querySelectorAll(".preset-btn").forEach((b) => b.classList.remove("active"))

  applyFilters()
}

function exportImage() {
  if (!canvas) return

  // Create download link
  canvas.toBlob((blob) => {
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.download = "edited-photo-" + Date.now() + ".png"
    link.href = url
    link.click()
    URL.revokeObjectURL(url)
  })
}
