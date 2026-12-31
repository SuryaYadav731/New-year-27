import { createStore } from './store'

interface SoundPrefs {
  effects: boolean
  volume: number
}

export const soundStore = createStore<SoundPrefs>(
  { effects: false, volume: 0.6 },
  {
    key: 'btc27:sound',
    parse: (raw) => {
      const p = raw as Partial<SoundPrefs> | null
      return p && typeof p.effects === 'boolean' && typeof p.volume === 'number'
        ? { effects: p.effects, volume: Math.min(1, Math.max(0, p.volume)) }
        : undefined
    },
  },
)
/** Music never starts on its own, so its state is not persisted. */
export const musicStore = createStore(false)

const midi = (n: number) => 440 * 2 ** ((n - 69) / 12)
const CHORDS = [
  [45, 57, 60, 64, 71],
  [41, 57, 60, 65, 67],
  [48, 55, 60, 64, 71],
  [43, 55, 59, 62, 69],
]
const STEP = 0.32
const STEPS_PER_CHORD = 16

/** All sound is synthesised with Web Audio, so there are no files to download. */
class AudioEngine {
  private ctx?: AudioContext
  private master!: GainNode
  private music!: GainNode
  private echo!: GainNode
  private timer = 0
  private step = 0
  private next = 0

  private ensure(): AudioContext {
    if (!this.ctx) {
      const ctx = new AudioContext()
      this.ctx = ctx
      this.master = ctx.createGain()
      this.master.gain.value = soundStore.get().volume
      this.master.connect(ctx.destination)
      this.music = ctx.createGain()
      this.music.gain.value = 0
      this.music.connect(this.master)
      this.echo = ctx.createGain()
      const delay = ctx.createDelay(1)
      delay.delayTime.value = STEP * 1.5
      const feedback = ctx.createGain()
      feedback.gain.value = 0.42
      this.echo.connect(delay)
      delay.connect(feedback).connect(delay)
      delay.connect(this.music)
    }
    if (this.ctx.state === 'suspended') void this.ctx.resume()
    return this.ctx
  }

  setVolume(volume: number) {
    soundStore.set((p) => ({ ...p, volume }))
    if (this.ctx) this.master.gain.setTargetAtTime(volume, this.ctx.currentTime, 0.05)
  }

  toggleMusic() {
    if (musicStore.get()) this.stopMusic()
    else this.startMusic()
  }

  private startMusic() {
    const ctx = this.ensure()
    musicStore.set(true)
    this.music.gain.cancelScheduledValues(ctx.currentTime)
    this.music.gain.setTargetAtTime(0.55, ctx.currentTime, 0.6)
    this.step = 0
    this.next = ctx.currentTime + 0.1
    window.clearInterval(this.timer)
    this.timer = window.setInterval(() => this.schedule(), 120)
  }

  private stopMusic() {
    musicStore.set(false)
    window.clearInterval(this.timer)
    if (!this.ctx) return
    this.music.gain.cancelScheduledValues(this.ctx.currentTime)
    this.music.gain.setTargetAtTime(0, this.ctx.currentTime, 0.35)
  }

  private schedule() {
    const ctx = this.ctx!
    // After a throttled background tab, skip ahead instead of playing a backlog.
    if (this.next < ctx.currentTime - 1) this.next = ctx.currentTime + 0.1
    while (this.next < ctx.currentTime + 1.3) {
      const chord = CHORDS[Math.floor(this.step / STEPS_PER_CHORD) % CHORDS.length]
      const pos = this.step % STEPS_PER_CHORD
      if (pos === 0) chord.forEach((n, i) => this.pad(n, this.next, i === 0 ? 0.13 : 0.055))
      const pattern = [1, 3, 4, 2, 3, 4, 3, 2]
      if (pos % 8 !== 7) this.pluck(chord[pattern[pos % 8]] + 12, this.next, pos % 4 === 0 ? 0.13 : 0.08)
      this.next += STEP
      this.step++
    }
  }

  private pad(note: number, at: number, level: number) {
    const ctx = this.ctx!
    const len = STEP * STEPS_PER_CHORD
    const env = ctx.createGain()
    env.gain.setValueAtTime(0, at)
    env.gain.linearRampToValueAtTime(level, at + 1.4)
    env.gain.setValueAtTime(level, at + len - 0.6)
    env.gain.linearRampToValueAtTime(0, at + len + 1.2)
    const lp = ctx.createBiquadFilter()
    lp.type = 'lowpass'
    lp.frequency.setValueAtTime(420, at)
    lp.frequency.linearRampToValueAtTime(1300, at + len / 2)
    lp.frequency.linearRampToValueAtTime(420, at + len)
    env.connect(lp).connect(this.music)
    for (const cents of [-7, 7]) {
      const osc = ctx.createOscillator()
      osc.type = 'sawtooth'
      osc.frequency.value = midi(note)
      osc.detune.value = cents
      osc.connect(env)
      osc.start(at)
      osc.stop(at + len + 1.3)
    }
  }

  private pluck(note: number, at: number, level: number) {
    const ctx = this.ctx!
    const env = ctx.createGain()
    env.gain.setValueAtTime(0, at)
    env.gain.linearRampToValueAtTime(level, at + 0.012)
    env.gain.exponentialRampToValueAtTime(0.0005, at + 1.1)
    const osc = ctx.createOscillator()
    osc.type = 'triangle'
    osc.frequency.value = midi(note)
    osc.connect(env)
    env.connect(this.music)
    env.connect(this.echo)
    osc.start(at)
    osc.stop(at + 1.2)
  }

  /** A firework: low thump plus a crackling noise tail. */
  boom(size = 1) {
    if (!soundStore.get().effects) return
    const ctx = this.ensure()
    const t = ctx.currentTime
    const osc = ctx.createOscillator()
    const og = ctx.createGain()
    osc.frequency.setValueAtTime(130, t)
    osc.frequency.exponentialRampToValueAtTime(38, t + 0.4)
    og.gain.setValueAtTime(0.5 * size, t)
    og.gain.exponentialRampToValueAtTime(0.001, t + 0.5)
    osc.connect(og).connect(this.master)
    osc.start(t)
    osc.stop(t + 0.55)

    const buffer = ctx.createBuffer(1, ctx.sampleRate * 1.1, ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < data.length; i++) {
      const k = i / data.length
      const crackle = k > 0.2 && Math.random() > 0.996 ? 3 : 0.35
      data[i] = (Math.random() * 2 - 1) * (1 - k) ** 3 * crackle
    }
    const noise = ctx.createBufferSource()
    noise.buffer = buffer
    const ng = ctx.createGain()
    ng.gain.value = 0.22 * size
    const lp = ctx.createBiquadFilter()
    lp.type = 'lowpass'
    lp.frequency.value = 2600
    noise.connect(lp).connect(ng).connect(this.master)
    noise.start(t)
  }
}

export const audio = new AudioEngine()
