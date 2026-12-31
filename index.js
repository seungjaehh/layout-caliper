function size(n) {
  if (!Number.isFinite(n) || n < 0 || n > 1e9) throw Error()
  return n
}
export function evaluate({viewport, minSide, boxes}) {
  if (!size(viewport) || !Array.isArray(boxes) || !boxes.length) throw Error()
  size(minSide)
  const issues = []
  boxes.forEach(({x,width,height},index)=>{
    size(width)
    size(height)
    size(Math.abs(x))
    if (!Number.isFinite(x)) throw Error()
    const left = Math.max(0,-x)
    const right = Math.max(0,x+width-viewport)
    const shortfall = Math.max(0,minSide-Math.min(width,height))
    if (left || right || shortfall) issues.push({index,left,right,shortfall})
  })
  return {pass:issues.length===0, checked:boxes.length, issues}
}

// Pass only the elements you intend to measure.
export function measure(elements, viewport, minSide) {
  const boxes = Array.from(elements, element=>{
    const {x,width,height} = element.getBoundingClientRect()
    return {x,width,height}
  })
  return evaluate({viewport,minSide,boxes})
}
