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

export function scene(canvas, scale, center, angle = 0, spin = 0, unit = .82) {
  const ctx = canvas.getContext('2d')
  ctx.resetTransform()
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  ctx.translate(canvas.width / 2, center)
  ctx.scale(scale, scale)
  ctx.lineJoin = 'round'
  ctx.lineWidth = .028

  function project(x, y, z) {
    return [.8 * (x - 6) - .6 * (y - 6), .3 * (x - 6) + .4 * (y - 6) - unit * z]
  }

  function cell(px, py, z, w = 1, d = 1) {
    const u = (px - canvas.width / 2) / scale
    const v = ((py - center) / scale + unit * z) * 2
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

  function face(points, color, line) {
    ctx.beginPath()
    for (const point of points) ctx.lineTo(...point)
    ctx.closePath()
    paint(color, line)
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

  function tailRotor(x, y, z) {
    ctx.save()
    ctx.translate(...project(x, y, z))
    ctx.transform(angle % 2 ? -.6 : .8, angle % 2 ? .4 : .3, 0, 1, 0, 0)
    ctx.rotate(.55 + spin * 1.65)
    for (let i = 0; i < 3; i++) {
      ctx.rotate(Math.PI * 2 / 3)
      ctx.fillStyle = '#17233b'
      ctx.fillRect(-.12, 0, .24, 1.04)
      ctx.fillStyle = '#ffda36'
      ctx.fillRect(-.12, .8, .24, .18)
    }
    oval(0, 0, .24, .24, '#ffda36')
    ctx.restore()
  }

  function blade(x, y, z, across) {
    const theta = spin + (across ? Math.PI / 2 : 0)
    function point(u, v, h) {
      return project(x + u * Math.cos(theta) - v * Math.sin(theta),
        y + u * Math.sin(theta) + v * Math.cos(theta), z + h)
    }
    function strip(start, end, height, color) {
      face([point(start, -.36, height), point(end, -.36, height),
        point(end, .36, height), point(start, .36, height)], color)
    }
    strip(-4.5, 4.5, 0, '#142333')
    strip(-4.5, 4.5, .25, '#34425b')
    strip(-4.5, -4, .25, '#ffda36')
    strip(4, 4.5, .25, '#ffda36')
  }

  function brick(piece, ghost = false, highlight = false) {
    const { x, y, w, d } = turn(piece, angle)
    const { z, color, kind } = piece
    const top = z + (piece.h ?? 1)
    const slope = kind === 'canopy' ? 1.75 : 0
    const left = x + (angle === 2 ? slope : 0)
    const right = x + w - (angle === 0 ? slope : 0)
    const back = y + (angle === 3 ? slope : 0)
    const front = y + d - (angle === 1 ? slope : 0)
    const a = project(left, back, top)
    const b = project(right, back, top)
    const c = project(right, front, top)
    const e = project(left, front, top)
    const bottom = project(x + w, y + d, z)
    ctx.save()
    if (ghost) ctx.globalAlpha = .52
    if (kind === 'blade') {
      blade(x + w/2, y + d/2, z, d > w)
    } else {
      face([e, c, bottom, project(x, y + d, z)], shade(color, .88))
      face([b, c, bottom, project(x + w, y, z)], shade(color, .68))
      face([a, b, c, e], color)
      ctx.strokeStyle = '#ffffff88'
      ctx.stroke()
      if (kind === 'window' && (angle === 0 || angle === 3)) {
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
      if (kind === 'police' || kind === 'rescue' || kind === 'glass') {
        const across = kind === 'police' ? d > w : w > d
        ctx.save()
        ctx.translate(...(across ? c : e))
        ctx.transform(across ? .6 : .8, across ? -.4 : .3, 0, 1, 0, 0)
        ctx.fillStyle = '#fff'
        if (kind === 'police') {
          ctx.font = '900 .53px Arial'
          ctx.textAlign = 'center'
          ctx.fillText('POLÍCIA', Math.max(w, d) / 2, .6)
        } else if (kind === 'glass') {
          ctx.strokeStyle = '#154364'
          ctx.lineWidth = .075
          ctx.strokeRect(.04, .02, 1.92, unit - .04)
          ctx.fillStyle = '#154364'
          ctx.fillRect(.94, 0, .12, unit)
        } else {
          ctx.fillRect(.53, .2, .94, .16)
          ctx.fillRect(.86, .04, .28, .48)
        }
        ctx.restore()
      }
      if (slope) {
        ctx.save()
        ctx.lineWidth = .075
        ctx.strokeStyle = '#154364'
        ctx.beginPath()
        ctx.moveTo(...e)
        ctx.lineTo(...c)
        ctx.lineTo(...b)
        ctx.moveTo(...c)
        ctx.lineTo(...bottom)
        ctx.stroke()
        if (angle < 2) {
          const mid = (p, q) => [(p[0] + q[0])/2, (p[1] + q[1])/2]
          ctx.beginPath()
          ctx.moveTo(...mid(c, angle === 0 ? b : e))
          ctx.lineTo(...mid(bottom, angle === 0 ? project(x+w,y,z) : project(x,y+d,z)))
          ctx.stroke()
          const start = angle === 0 ? b : e
          const end = angle === 0 ? project(x+w,y,z) : project(x,y+d,z)
          const glare = ctx.createLinearGradient(...start, ...end)
          glare.addColorStop(0, '#ffffff44')
          glare.addColorStop(.28, '#fff8')
          glare.addColorStop(.3, '#ffffff11')
          glare.addColorStop(1, '#00487744')
          face([start, c, bottom, end], glare, '#154364')
        }
        ctx.restore()
      }
      for (let i = 0; i < w; i++) {
        for (let j = 0; j < d; j++) {
          if (x+i+.5 < left || x+i+.5 > right || y+j+.5 < back || y+j+.5 > front) continue
          const [u, v] = project(x + i + .5, y + j + .5, top)
          oval(u, v, .3, .16, shade(color, .69))
          oval(u, v - .11, .3, .15, shade(color, 1.06), '#ffffff77')
        }
      }
      if (kind === 'axle') {
        if (w === 2) wheel(x + 1, y + d, z, false)
        else wheel(x + w, y + 1, z, true)
      }
      if (kind === 'fan') tailRotor(x + (angle % 2 ? 1 : .5), y + (angle % 2 ? .5 : 1), z + .5)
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
