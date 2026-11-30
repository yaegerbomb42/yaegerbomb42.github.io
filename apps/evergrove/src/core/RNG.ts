// PCG32: Deterministic 32-bit PRNG compliant with EVERGROVE §14.3
export class PCG32 {
  private state: bigint;
  private inc: bigint;

  constructor(seed: number = 42, seq: number = 54) {
    this.state = 0n;
    this.inc = (BigInt(seq) << 1n) | 1n;
    this.nextUint32();
    this.state = (this.state + BigInt(seed)) & 0xffffffffffffffffn;
    this.nextUint32();
  }

  public nextUint32(): number {
    const oldstate = this.state;
    this.state = (oldstate * 6364136223846793005n + this.inc) & 0xffffffffffffffffn;
    const xorshifted = Number(((oldstate >> 18n) ^ oldstate) >> 27n) >>> 0;
    const rot = Number(oldstate >> 59n);
    return ((xorshifted >>> rot) | (xorshifted << ((-rot) & 31))) >>> 0;
  }

  public nextFloat(): number {
    return this.nextUint32() / 4294967296.0;
  }

  public nextRange(min: number, max: number): number {
    return min + this.nextFloat() * (max - min);
  }
}
