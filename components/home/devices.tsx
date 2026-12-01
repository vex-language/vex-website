import Link from 'next/link';
import { Code } from './code';
import { Reveal } from './reveal';
import { Section } from './section';
import { CodeCard, StatusList, type StatusItem } from './status-list';

const facts = [
  ['~85 KB', 'a typical Vex program, with its runtime'],
  ['No VM', 'one native executable, nothing to install on the board'],
  ['C inside', 'vendor SDKs and drivers are C, called directly'],
  ['ARM64', 'the runtime already runs on 64-bit ARM'],
];

const steps: StatusItem[] = [
  { title: 'Raspberry Pi and Linux boards', detail: 'Cross builds for arm64 and armv7 from your Mac or PC, and an SDK for the board', status: 'Available' },
  { title: 'Pins, buses and serial', detail: 'GPIO with edge events as streams, PWM, I²C, SPI and serial ports', status: 'Available' },
  { title: 'Talk to the network', detail: 'TCP, UDP and TLS sockets, and an MQTT client with reconnects', status: 'Available' },
  { title: 'Deploy to the board', detail: 'vex deploy copies a build over SSH, runs it and streams its output', status: 'Available' },
  {
    title: 'Microcontrollers',
    detail: (
      <>
        The whole runtime on a Raspberry Pi Pico&apos;s RP2040 with no operating system, in about 30 KB of flash, so far tried in emulators only.{' '}
        <Link href="/docs/tools/microcontrollers" className="text-ocean underline-offset-4 hover:underline dark:text-blue-400">
          Try it
        </Link>
      </>
    ),
    status: 'Experimental',
  },
  {
    title: 'Flash and drive the chip',
    detail: (
      <>
        vex flash copies a program to the board over USB and vex monitor shows its console; pins, the ADC, PWM, console input and interrupts are driven from Vex.{' '}
        <Link href="/docs/stdlib/rp2040" className="text-ocean underline-offset-4 hover:underline dark:text-blue-400">
          vex:rp2040
        </Link>
      </>
    ),
    status: 'Experimental',
  },
];

const sample = `import "vex:gpio"
import "vex:mqtt"

async fn main() throws {
    let door = try gpio.inputPin(17, bias: .pullUp)
    let broker = mqtt.Client(host: "home.local", tls: true, clientId: "door")
    try await broker.connect()

    for await edge in try door.edges() {
        let open = edge.edge == .rising
        try await broker.publish("house/door/open", "{open}".toBytes(), qos: 1)
        println("door open: {open}")
    }
}`;

/// Where Vex goes after phones: single-board computers, sensors and microcontrollers.
export function Devices() {
  return (
    <Section
      eyebrow="Devices and IoT"
      title="From the phone to the sensor"
      sub="Native code with no VM and binaries under 100 KB suits small boards. Vex already runs on the Raspberry Pi with its pins, buses and networks, and an experimental build runs it on the Pico's microcontroller, flashed from vex, with its pins, analog inputs, PWM and interrupts."
      action={{ label: 'See Phase 9 on the roadmap', href: '/roadmap#phase-9' }}
    >
      <Reveal className="mb-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {facts.map(([value, note]) => (
          <div key={value} className="rounded-xl border border-fd-border bg-fd-card px-5 py-4">
            <p className="font-display text-[28px] text-fd-foreground">{value}</p>
            <p className="mt-1 text-sm text-fd-muted-foreground">{note}</p>
          </div>
        ))}
      </Reveal>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <Reveal className="min-w-0">
          <CodeCard file="door.vx" label="Linux boards">
            <Code code={sample} className="px-5 py-4 text-[13px] leading-[23px]" />
          </CodeCard>
          <p className="mt-3 text-sm leading-relaxed text-fd-muted-foreground">
            A door sensor on pin 17 that reports to an MQTT broker, using the gpio and mqtt modules. Build it for the board with vex build --target linux-arm64, or copy and run it with vex deploy.
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <StatusList items={steps} numbered />
          <p className="mt-4 text-sm leading-relaxed text-fd-muted-foreground">
            Built on the C interop steps: board vendors ship their SDKs as C, and Vex calls C directly.
          </p>
        </Reveal>
      </div>
    </Section>
  );
}
