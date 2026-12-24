export const size = 12

export function turn({ x, y, w, d }, angle) {
  for (let i = 0; i < angle; i++) [x, y, w, d] = [size - y - d, x, d, w]
  return { x, y, w, d }
}

function shade(color, amount) {
  const value = parseInt(color.slice(1), 16)
  const channels = [16, 8, 0].map(shift => ((value >> shift) & 255) * amount)
  return 'rgb(' + channels.join(',') + ')'
}

export function scene(canvas, scale, center, angle = 0) {
  const ctx = canvas.getContext('2d')
  ctx.resetTransform()
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  ctx.translate(canvas.width / 2, center)
  ctx.scale(scale, scale)
  ctx.lineJoin = 'round'
  ctx.lineWidth = .028

  function project(x, y, z) {
    return [.8 * (x - 6) - .6 * (y - 6), .3 * (x - 6) + .4 * (y - 6) - .82 * z]
  }

  function cell(px, py, z, w = 1, d = 1) {
    const u = (px - canvas.width / 2) / scale
    const v = ((py - center) / scale + .82 * z) * 2
    if (angle % 2) [w, d] = [d, w]
    const x = Math.round(6 + .8 * u + .6 * v - w / 2)
    const y = Math.round(6 - .6 * u + .8 * v - d / 2)
    return turn({ x, y, w, d }, 4 - angle)
  }

  function paint(color, line = '#112c494d') {
    ctx.fillStyle = color
    ctx.fill()
    ctx.strokeStyle = line
    ctx.stroke()
  }

  function face(points, color) {
    ctx.beginPath()
    for (const point of points) ctx.lineTo(...point)
    ctx.closePath()
    paint(color)
  }

  function oval(x, y, rx, ry, color, line) {
    ctx.beginPath()
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2)
    paint(color, line)
  }

  function wheel(x, y, z, across) {
    ctx.save()
    ctx.translate(...project(x, y, z + .59))
    ctx.transform(across ? -.6 : .8, across ? .4 : .3, 0, 1, 0, 0)
    oval(0, 0, .98, .73, '#17233b')
    oval(0, 0, .62, .43, '#344059')
    oval(0, 0, .45, .31, '#d3e2f0')
    oval(0, 0, .23, .16, '#617393')
    ctx.restore()
  }

  function brick(piece, ghost = false, highlight = false) {
    const { x, y, w, d } = turn(piece, angle)
    const { z, color } = piece
    const top = z + (piece.h ?? 1)
    const a = project(x, y, top)
    const b = project(x + w, y, top)
    const c = project(x + w, y + d, top)
    const e = project(x, y + d, top)
    const bottom = project(x + w, y + d, z)
    ctx.save()
    if (ghost) ctx.globalAlpha = .52
    face([e, c, bottom, project(x, y + d, z)], shade(color, .88))
    face([b, c, bottom, project(x + w, y, z)], shade(color, .68))
    face([a, b, c, e], color)
    ctx.strokeStyle = '#ffffff88'
    ctx.stroke()
    if (piece.window && (angle === 0 || angle === 3)) {
      ctx.save()
      ctx.translate(...(angle === 0 ? e : c))
      ctx.transform(angle === 0 ? .8 : .6, angle === 0 ? .3 : -.4, 0, 1, 0, 0)
      ctx.strokeStyle = '#fff'
      ctx.lineWidth = .09
      ctx.strokeRect(.1, .06, 1.8, .7)
      ctx.fillStyle = '#fff'
      ctx.fillRect(.95, .06, .1, .7)
      ctx.restore()
    }
    if (piece.police) {
      const across = d > w
      ctx.save()
      ctx.translate(...(across ? c : e))
      ctx.transform(across ? .6 : .8, across ? -.4 : .3, 0, 1, 0, 0)
      ctx.fillStyle = '#fff'
      ctx.font = '900 .53px Arial'
      ctx.textAlign = 'center'
      ctx.fillText('POLÍCIA', Math.max(w, d) / 2, .6)
      ctx.restore()
    }
    for (let i = 0; i < w; i++) {
      for (let j = 0; j < d; j++) {
        const [u, v] = project(x + i + .5, y + j + .5, top)
        oval(u, v, .3, .16, shade(color, .69))
        oval(u, v - .11, .3, .15, shade(color, 1.06), '#ffffff77')
      }
    }
    if (piece.axle) {
      if (w === 2) wheel(x + 1, y + d, z, false)
      else wheel(x + w, y + 1, z, true)
    }
    if (ghost || highlight) {
      if (ghost) ctx.setLineDash([.18, .1])
      ctx.globalAlpha = 1
      ctx.lineWidth = highlight ? .14 : .065
      ctx.strokeStyle = highlight ? '#b40066' : '#102957'
      ctx.beginPath()
      for (const p of [a,b,project(x+w,y,z),bottom,project(x,y+d,z),e]) ctx.lineTo(...p)
      ctx.closePath()
      ctx.stroke()
    }
    ctx.restore()
  }

  function build(pieces) {
    const blocks = pieces.map(piece => {
      const { x, y, w, d } = turn(piece, angle)
      return { piece, depth: .3 * (x + w / 2) + .4 * (y + d / 2) }
    })
    blocks.sort((a, b) => a.piece.z - b.piece.z || a.depth - b.depth)
    for (const { piece } of blocks) brick(piece)
  }

  return { brick, build, cell }
}
