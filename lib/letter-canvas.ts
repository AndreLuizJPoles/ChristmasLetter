import { getThemeOption } from '@/lib/letter-schema'
import type { DownloadReplyImageParams } from '@/types/letter'

const CANVAS_WIDTH = 1200
const CANVAS_HEIGHT = 1500
const DEFAULT_FILE_NAME = 'resposta-papai-noel.png'
const INK_COLOR = '#000000'
const SURFACE_COLOR = '#FEFCFB'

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

function drawNorthPoleStamp(
  context: CanvasRenderingContext2D,
  rightX: number,
  topY: number,
  stampTitle: string,
  sentDateLabel: string,
  stampColor: string
): void {
  const boxWidth = 340
  const boxHeight = 112
  const left = rightX - boxWidth

  context.save()
  context.fillStyle = SURFACE_COLOR
  context.fillRect(left, topY, boxWidth, boxHeight)

  context.strokeStyle = stampColor
  context.lineWidth = 3
  context.strokeRect(left, topY, boxWidth, boxHeight)

  context.fillStyle = stampColor
  context.textAlign = 'center'
  context.textBaseline = 'middle'

  context.font = '700 16px "Helvetica Neue", Helvetica, Arial, sans-serif'
  context.fillText(stampTitle.toUpperCase(), left + boxWidth / 2, topY + 36)

  context.beginPath()
  context.moveTo(left + 24, topY + 58)
  context.lineTo(left + boxWidth - 24, topY + 58)
  context.lineWidth = 1.5
  context.stroke()

  context.fillStyle = INK_COLOR
  context.font = '600 20px "Helvetica Neue", Helvetica, Arial, sans-serif'
  context.fillText(sentDateLabel, left + boxWidth / 2, topY + 84)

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

  const cardMargin = 64
  const cardWidth = CANVAS_WIDTH - cardMargin * 2
  const cardHeight = CANVAS_HEIGHT - cardMargin * 2

  context.fillStyle = SURFACE_COLOR
  context.fillRect(cardMargin, cardMargin, cardWidth, cardHeight)

  context.fillStyle = palette.accent
  context.fillRect(cardMargin, cardMargin, cardWidth, 12)

  const contentLeft = cardMargin + 76
  const contentRight = cardMargin + cardWidth - 76
  const contentMaxWidth = contentRight - contentLeft

  const headerTop = cardMargin + 64

  context.fillStyle = palette.accent
  context.font = '700 18px "Helvetica Neue", Helvetica, Arial, sans-serif'
  context.textAlign = 'left'
  context.textBaseline = 'top'
  context.fillText(`TEMA ${theme.label.toUpperCase()}`, contentLeft, headerTop + 10)

  context.fillStyle = INK_COLOR
  context.font = '900 32px "Helvetica Neue", Helvetica, Arial, sans-serif'
  context.fillText(reply.stampSubtitle, contentLeft, headerTop + 42)

  drawNorthPoleStamp(
    context,
    contentRight,
    headerTop,
    reply.stampTitle,
    sentDateLabel,
    palette.stamp
  )

  const dividerY = headerTop + 148
  context.strokeStyle = 'rgba(0, 0, 0, 0.16)'
  context.lineWidth = 2
  context.beginPath()
  context.moveTo(contentLeft, dividerY)
  context.lineTo(contentRight, dividerY)
  context.stroke()

  let cursorY = dividerY + 84

  context.fillStyle = INK_COLOR
  context.font = '900 54px "Helvetica Neue", Helvetica, Arial, sans-serif'
  context.textBaseline = 'alphabetic'
  context.fillText(reply.greeting, contentLeft, cursorY)

  cursorY += 68

  context.fillStyle = '#1A1A1A'
  context.font = '400 30px Georgia, "Times New Roman", serif'
  const lineHeight = 48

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
    context.font = '700 26px "Helvetica Neue", Helvetica, Arial, sans-serif'
    const giftLines = wrapCanvasText(context, reply.giftsSummary, contentMaxWidth - 52)
    const boxHeight = 66 + giftLines.length * 36

    cursorY += 12

    context.fillStyle = palette.badgeBg
    context.fillRect(contentLeft, cursorY, contentMaxWidth, boxHeight)

    context.fillStyle = palette.accent
    context.fillRect(contentLeft, cursorY, 6, boxHeight)

    context.fillStyle = palette.mutedText
    context.font = '600 18px "Helvetica Neue", Helvetica, Arial, sans-serif'
    context.fillText(summaryLabel, contentLeft + 28, cursorY + 34)

    context.fillStyle = INK_COLOR
    context.font = '700 26px "Helvetica Neue", Helvetica, Arial, sans-serif'
    let giftY = cursorY + 72
    for (const giftLine of giftLines) {
      context.fillText(giftLine, contentLeft + 28, giftY)
      giftY += 36
    }

    cursorY += boxHeight + 50
  } else {
    cursorY += 24
  }

  const signatureY = Math.max(cursorY + 12, CANVAS_HEIGHT - cardMargin - 180)

  context.fillStyle = palette.mutedText
  context.font = 'italic 26px Georgia, "Times New Roman", serif'
  context.fillText(reply.closing, contentLeft, signatureY)

  context.fillStyle = INK_COLOR
  context.font = '900 44px "Helvetica Neue", Helvetica, Arial, sans-serif'
  context.fillText(reply.signature, contentLeft, signatureY + 54)

  context.fillStyle = palette.mutedText
  context.font = '500 17px "Helvetica Neue", Helvetica, Arial, sans-serif'
  context.fillText(
    'Carta gerada somente no seu navegador, sem envio para servidores.',
    contentLeft,
    CANVAS_HEIGHT - cardMargin - 38
  )

  context.strokeStyle = INK_COLOR
  context.lineWidth = 2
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
