export function vwToPx(vw: number): number {
  return (window.innerWidth * vw) / 100
}

export function vhToPx(vh: number): number {
  return (window.innerHeight * vh) / 100
}
