import { getThemeOption } from '@/lib/letter-schema'
import type { DownloadReplyImageParams } from '@/types/letter'

const CANVAS_WIDTH = 1200
const CANVAS_HEIGHT = 1500
const DEFAULT_FILE_NAME = 'resposta-papai-noel.png'
const INK_COLOR = '#141210'
const PAPER_COLOR = '#FFFCF5'

function wrapCanvasText(
  context: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(/\s+/).filter(Boolean)
  if (words.length === 0) return []

  const lines: string[] = []
  let currentLine = words[0]

  for (let index = 1; index < words.length; index += 1) {
    const candidateLine = `${currentLine} ${words[index]}`
    if (context.measureText(candidateLine).width <= maxWidth) {
      currentLine = candidateLine
      continue
    }

    lines.push(currentLine)
    currentLine = words[index]
  }

  lines.push(currentLine)
  return lines
}

function drawDotBackdrop(
  context: CanvasRenderingContext2D,
  width: number,
  height: number
): void {
  context.save()
  context.fillStyle = 'rgba(20, 18, 16, 0.14)'
  const step = 30
  for (let y = 15; y < height; y += step) {
    for (let x = 15; x < width; x += step) {
      context.beginPath()
      context.arc(x, y, 2.2, 0, Math.PI * 2)
      context.fill()
    }
  }
  context.restore()
}

function drawFestiveStripe(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number
): void {
  context.save()
  context.beginPath()
  context.rect(x, y, width, height)
  context.clip()

  context.fillStyle = PAPER_COLOR
  context.fillRect(x, y, width, height)

  const stripeStep = 56
  for (let offset = -height; offset < width + height; offset += stripeStep) {
    context.fillStyle = '#E02E24'
    context.beginPath()
    context.moveTo(x + offset, y + height)
    context.lineTo(x + offset + 18, y + height)
    context.lineTo(x + offset + 18 + height, y)
    context.lineTo(x + offset + height, y)
    context.closePath()
    context.fill()

    context.fillStyle = '#2EC46B'
    context.beginPath()
    context.moveTo(x + offset + 28, y + height)
    context.lineTo(x + offset + 46, y + height)
    context.lineTo(x + offset + 46 + height, y)
    context.lineTo(x + offset + 28 + height, y)
    context.closePath()
    context.fill()
  }

  context.restore()
}

function drawNorthPoleStamp(
  context: CanvasRenderingContext2D,
  centerX: number,
  centerY: number,
  stampTitle: string,
  sentDateLabel: string,
  stampColor: string
): void {
  context.save()
  context.translate(centerX, centerY)
  context.rotate(-0.06)

  const boxWidth = 348
  const boxHeight = 128
  const left = -boxWidth / 2
  const top = -boxHeight / 2

  context.fillStyle = INK_COLOR
  context.fillRect(left + 7, top + 7, boxWidth, boxHeight)

  context.fillStyle = PAPER_COLOR
  context.fillRect(left, top, boxWidth, boxHeight)

  context.strokeStyle = stampColor
  context.lineWidth = 4.5
  context.strokeRect(left, top, boxWidth, boxHeight)

  context.setLineDash([7, 5])
  context.lineWidth = 2
  context.strokeRect(left + 10, top + 10, boxWidth - 20, boxHeight - 20)
  context.setLineDash([])

  context.fillStyle = stampColor
  context.textAlign = 'center'
  context.textBaseline = 'middle'

  context.font = '800 17px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
  context.fillText(stampTitle.toUpperCase(), 0, -20)

  context.beginPath()
  context.moveTo(left + 26, 2)
  context.lineTo(left + boxWidth - 26, 2)
  context.lineWidth = 2
  context.stroke()

  context.fillStyle = INK_COLOR
  context.font = '700 20px Georgia, "Times New Roman", serif'
  context.fillText(sentDateLabel, 0, 28)

  context.restore()
}

function triggerDownload(url: string, fileName: string, shouldRevoke: boolean): void {
  const link = document.createElement('a')
  link.href = url
  link.download = fileName
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)

  if (shouldRevoke) {
    window.setTimeout(() => {
      URL.revokeObjectURL(url)
    }, 1000)
  }
}

export function downloadReplyAsImage(params: DownloadReplyImageParams): void {
  if (typeof document === 'undefined') return

  const { reply, sentDateLabel, fileName = DEFAULT_FILE_NAME } = params
  const theme = getThemeOption(reply.theme)
  const { palette } = theme

  const canvas = document.createElement('canvas')
  canvas.width = CANVAS_WIDTH
  canvas.height = CANVAS_HEIGHT

  const context = canvas.getContext('2d')
  if (!context) return

  context.fillStyle = palette.background
  context.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT)
  drawDotBackdrop(context, CANVAS_WIDTH, CANVAS_HEIGHT)

  const cardMargin = 62
  const cardWidth = CANVAS_WIDTH - cardMargin * 2
  const cardHeight = CANVAS_HEIGHT - cardMargin * 2
  const shadowOffset = 16

  context.fillStyle = INK_COLOR
  context.fillRect(
    cardMargin + shadowOffset,
    cardMargin + shadowOffset,
    cardWidth,
    cardHeight
  )

  context.fillStyle = PAPER_COLOR
  context.fillRect(cardMargin, cardMargin, cardWidth, cardHeight)

  const stripeHeight = 22
  drawFestiveStripe(context, cardMargin, cardMargin, cardWidth, stripeHeight)

  const headerTop = cardMargin + stripeHeight
  const headerHeight = 198
  context.fillStyle = palette.badgeBg
  context.fillRect(cardMargin, headerTop, cardWidth, headerHeight)

  context.strokeStyle = INK_COLOR
  context.lineWidth = 4.5
  context.beginPath()
  context.moveTo(cardMargin, headerTop)
  context.lineTo(cardMargin + cardWidth, headerTop)
  context.moveTo(cardMargin, headerTop + headerHeight)
  context.lineTo(cardMargin + cardWidth, headerTop + headerHeight)
  context.stroke()

  const contentLeft = cardMargin + 72
  const contentMaxWidth = cardWidth - 144

  const badgeWidth = 236
  const badgeHeight = 44
  const badgeY = headerTop + 42

  context.fillStyle = INK_COLOR
  context.fillRect(contentLeft + 5, badgeY + 5, badgeWidth, badgeHeight)
  context.fillStyle = PAPER_COLOR
  context.fillRect(contentLeft, badgeY, badgeWidth, badgeHeight)
  context.strokeStyle = INK_COLOR
  context.lineWidth = 3.5
  context.strokeRect(contentLeft, badgeY, badgeWidth, badgeHeight)

  context.fillStyle = INK_COLOR
  context.font = '800 19px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
  context.textAlign = 'left'
  context.textBaseline = 'middle'
  context.fillText(`Tema: ${theme.label}`, contentLeft + 20, badgeY + 22)

  context.fillStyle = INK_COLOR
  context.font = '700 26px Georgia, "Times New Roman", serif'
  context.fillText(reply.stampSubtitle, contentLeft, badgeY + 86)

  drawNorthPoleStamp(
    context,
    CANVAS_WIDTH - cardMargin - 236,
    headerTop + headerHeight / 2,
    reply.stampTitle,
    sentDateLabel,
    palette.stamp
  )

  let cursorY = headerTop + headerHeight + 84

  context.fillStyle = palette.accent
  context.font = '800 50px Georgia, "Times New Roman", serif'
  context.textBaseline = 'alphabetic'
  context.fillText(reply.greeting, contentLeft, cursorY)

  cursorY += 68

  context.fillStyle = INK_COLOR
  context.font = '400 30px Georgia, "Times New Roman", serif'
  const lineHeight = 46

  for (const paragraph of reply.paragraphs) {
    const wrappedLines = wrapCanvasText(context, paragraph, contentMaxWidth)
    for (const line of wrappedLines) {
      context.fillText(line, contentLeft, cursorY)
      cursorY += lineHeight
    }
    cursorY += 26
  }

  if (reply.giftsSummary) {
    const summaryLabel = 'Pedidos anotados na oficina'
    context.font = '700 26px Georgia, "Times New Roman", serif'
    const giftLines = wrapCanvasText(context, reply.giftsSummary, contentMaxWidth - 56)
    const boxHeight = 68 + giftLines.length * 36

    cursorY += 10

    context.fillStyle = INK_COLOR
    context.fillRect(contentLeft + 8, cursorY + 8, contentMaxWidth, boxHeight)

    context.fillStyle = palette.badgeBg
    context.fillRect(contentLeft, cursorY, contentMaxWidth, boxHeight)

    context.strokeStyle = INK_COLOR
    context.lineWidth = 4
    context.strokeRect(contentLeft, cursorY, contentMaxWidth, boxHeight)

    context.fillStyle = palette.mutedText
    context.font = '800 17px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    context.fillText(summaryLabel, contentLeft + 26, cursorY + 34)

    context.fillStyle = INK_COLOR
    context.font = '700 26px Georgia, "Times New Roman", serif'
    let giftY = cursorY + 72
    for (const giftLine of giftLines) {
      context.fillText(giftLine, contentLeft + 26, giftY)
      giftY += 36
    }

    cursorY += boxHeight + 50
  } else {
    cursorY += 24
  }

  const signatureY = Math.max(cursorY + 12, CANVAS_HEIGHT - cardMargin - 180)

  context.fillStyle = palette.mutedText
  context.font = 'italic 27px Georgia, "Times New Roman", serif'
  context.fillText(reply.closing, contentLeft, signatureY)

  context.fillStyle = palette.accent
  context.font = '800 46px Georgia, "Times New Roman", serif'
  context.fillText(reply.signature, contentLeft, signatureY + 56)

  context.fillStyle = palette.mutedText
  context.font = '600 17px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
  context.fillText(
    'Carta gerada somente no seu navegador, sem envio para servidores.',
    contentLeft,
    CANVAS_HEIGHT - cardMargin - 36
  )

  context.strokeStyle = INK_COLOR
  context.lineWidth = 5.5
  context.strokeRect(cardMargin, cardMargin, cardWidth, cardHeight)

  if (typeof canvas.toBlob === 'function') {
    canvas.toBlob((blob) => {
      if (!blob) {
        triggerDownload(canvas.toDataURL('image/png'), fileName, false)
        return
      }
      const objectUrl = URL.createObjectURL(blob)
      triggerDownload(objectUrl, fileName, true)
    }, 'image/png')
    return
  }

  triggerDownload(canvas.toDataURL('image/png'), fileName, false)
}
