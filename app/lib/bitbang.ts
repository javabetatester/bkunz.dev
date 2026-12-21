export type Level = 0 | 1;
export type SpiFrame = { cs: Level[]; sck: Level[]; mosi: Level[]; bytes: { char: string; hex: string; from: number; to: number }[] };

/** SPI mode 0, MSB first, two samples per bit: MOSI changes while SCK is low and is read on the rising edge. */
export function spi(text: string): SpiFrame {
  const cs: Level[] = [1, 1, 0];
  const sck: Level[] = [0, 0, 0];
  const mosi: Level[] = [0, 0, 0];
  const bytes = [...new TextEncoder().encode(text)].map((byte) => {
    const from = sck.length;
    for (let bit = 7; bit >= 0; bit--) {
      const level = ((byte >> bit) & 1) as Level;
      sck.push(0, 1);
      mosi.push(level, level);
      cs.push(0, 0);
    }
    return { char: String.fromCharCode(byte), hex: byte.toString(16).padStart(2, "0"), from, to: sck.length };
  });
  cs.push(0, 1, 1);
  sck.push(0, 0, 0);
  mosi.push(0, 0, 0);
  return { cs, sck, mosi, bytes };
}

/** UART 8N1 line levels, LSB first, one sample per bit: idle high, start low, eight data bits, stop high. */
export function uart(text: string): Level[] {
  const line: Level[] = [1];
  for (const byte of new TextEncoder().encode(text)) {
    line.push(0);
    for (let bit = 0; bit < 8; bit++) line.push(((byte >> bit) & 1) as Level);
    line.push(1);
  }
  line.push(1);
  return line;
}

/** SVG path of a digital trace, `step` wide per sample, high at 0 and low at `height`. */
export function tracePath(levels: Level[], step: number, height: number): string {
  return levels.reduce((d, v, i) => {
    const y = v ? 0 : height;
    return d + (i ? `V${y}H${(i + 1) * step}` : `M0 ${y}H${step}`);
  }, "");
}
