import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { solutions } from '../solutionsData';

const Box = ({ x, y, w, h, label }: { x: number; y: number; w: number; h: number; label: string }) => (
  <>
    <rect x={x} y={y} width={w} height={h} rx="10" fill="none" stroke="url(#g1)" strokeWidth="2" />
    <text x={x + w / 2} y={y + h / 2 + 5} textAnchor="middle" fill="#cbd5e1" fontSize="12">{label}</text>
  </>
);

const Dot = ({ cx, cy, label }: { cx: number; cy: number; label?: string }) => (
  <>
    <circle cx={cx} cy={cy} r="10" fill="none" stroke="#22c55e" strokeDasharray="4 3" />
    {label ? <text x={cx} y={cy + 4} textAnchor="middle" fill="#cbd5e1" fontSize="11">{label}</text> : null}
  </>
);

const Line = ({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) => (
  <path d={`M${x1} ${y1} L${x2} ${y2}`} stroke="#22c55e" strokeWidth="2" />
);

const SchematicSwitcher = ({ id }: { id: string }) => {
  const commonDefs = (
    <defs>
      <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#22c55e" stopOpacity="0.7" />
        <stop offset="1" stopColor="#14b8a6" stopOpacity="0.7" />
      </linearGradient>
    </defs>
  );

  const base = id;

  if (base.includes('mission-criticals') || base.includes('outdoor-wireless-backhaul')) {
    return (
      <svg viewBox="0 0 600 240" className="w-full h-48">
        {commonDefs}
        <Box x={30} y={90} w={120} h={60} label="Base Station" />
        <Box x={450} y={90} w={120} h={60} label="Remote Site" />
        <Dot cx={300} cy={120} label="Link" />
        <Line x1={150} y1={120} x2={290} y2={120} />
        <Line x1={310} y1={120} x2={450} y2={120} />
      </svg>
    );
  }

  if (base.includes('high-capacity-last-mile-access') || base.includes('multi-sector-point-to-multipoint')) {
    return (
      <svg viewBox="0 0 600 240" className="w-full h-48">
        {commonDefs}
        <Box x={40} y={40} w={140} h={60} label="Sector AP" />
        <Box x={420} y={40} w={140} h={60} label="Aggregation" />
        <Dot cx={180} cy={170} label="CPE A" />
        <Dot cx={260} cy={170} label="CPE B" />
        <Dot cx={340} cy={170} label="CPE C" />
        <Line x1={180} y1={130} x2={110} y2={80} />
        <Line x1={260} y1={130} x2={110} y2={80} />
        <Line x1={340} y1={130} x2={110} y2={80} />
        <Line x1={180} y1={170} x2={420} y2={70} />
        <Line x1={260} y1={170} x2={420} y2={70} />
        <Line x1={340} y1={170} x2={420} y2={70} />
      </svg>
    );
  }

  if (base.includes('wi-fi-backhaul-for-public-areas-parks')) {
    return (
      <svg viewBox="0 0 600 240" className="w-full h-48">
        {commonDefs}
        <Box x={40} y={90} w={140} h={60} label="Backhaul" />
        <Dot cx={260} cy={120} label="AP 1" />
        <Dot cx={340} cy={120} label="AP 2" />
        <Dot cx={420} cy={120} label="AP 3" />
        <Line x1={180} y1={120} x2={260} y2={120} />
        <Line x1={180} y1={120} x2={340} y2={120} />
        <Line x1={180} y1={120} x2={420} y2={120} />
      </svg>
    );
  }

  if (base.includes('video-surveillance-public-safety')) {
    return (
      <svg viewBox="0 0 600 240" className="w-full h-48">
        {commonDefs}
        <Box x={40} y={40} w={140} h={60} label="NVR" />
        <Dot cx={250} cy={70} label="Cam A" />
        <Dot cx={330} cy={70} label="Cam B" />
        <Dot cx={410} cy={70} label="Cam C" />
        <Box x={420} y={140} w={140} h={60} label="Operations" />
        <Line x1={180} y1={70} x2={250} y2={70} />
        <Line x1={180} y1={70} x2={330} y2={70} />
        <Line x1={180} y1={70} x2={410} y2={70} />
        <Line x1={410} y1={170} x2={330} y2={90} />
      </svg>
    );
  }

  if (base.includes('lan-multi-radio-aggregation') || base.includes('managed-wireless-networks')) {
    return (
      <svg viewBox="0 0 600 240" className="w-full h-48">
        {commonDefs}
        <Box x={60} y={90} w={140} h={60} label="Controllers" />
        <Box x={420} y={90} w={140} h={60} label="Switch" />
        <Dot cx={260} cy={70} label="Radio A" />
        <Dot cx={260} cy={170} label="Radio B" />
        <Line x1={200} y1={120} x2={260} y2={70} />
        <Line x1={200} y1={120} x2={260} y2={170} />
        <Line x1={260} y1={70} x2={420} y2={120} />
        <Line x1={260} y1={170} x2={420} y2={120} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 600 240" className="w-full h-48">
      {commonDefs}
      <Box x={30} y={90} w={120} h={60} label="Node A" />
      <Box x={450} y={90} w={120} h={60} label="Node B" />
      <Dot cx={300} cy={120} label="Link" />
      <Line x1={150} y1={120} x2={290} y2={120} />
      <Line x1={310} y1={120} x2={450} y2={120} />
    </svg>
  );
};

export default async function SolutionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = solutions.find(s => s.id === id);
  if (!item) return notFound();

  const Icon = item.icon as any;

  return (
    <div className="min-h-screen bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-6 text-sm text-gray-400">
          <Link href="/">HOME</Link> / <Link href="/solutions" className="text-green-500">SOLUTIONS</Link>
        </div>

        <div className="relative rounded-2xl overflow-hidden mb-10">
          <img src={item.image || '/assets/mission-critical.jpg'} alt={item.pageH1} className="w-full h-64 md:h-80 object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-green-500/20 text-green-400 backdrop-blur-sm border border-green-500/30 mb-3">
              <Icon className="w-6 h-6" />
            </div>
            <h1 className="text-white text-3xl md:text-4xl font-bold">{item.pageH1}</h1>
            <p className="text-gray-300 mt-2 max-w-3xl">{item.headIntro}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-8">
            <div className="relative rounded-2xl border border-white/10 bg-gradient-to-b from-black via-neutral-900 to-black p-6">
              <SchematicSwitcher id={item.id} />
              <div className="mt-4 text-sm text-gray-300">
                Diagram is illustrative for this solution and can be replaced later.
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 p-6 bg-[#0a0a0a]">
              <h2 className="text-white text-xl font-semibold mb-4">Key Points</h2>
              <ul className="space-y-2 text-gray-300">
                <li>Deployment scenario: {item.navShortText}</li>
                <li>Design focus: reliability, throughput, and secure operations</li>
                <li>Integration: compatible with PTP and PTMP systems</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-white/10 p-6 bg-[#0a0a0a]">
              <h2 className="text-white text-xl font-semibold mb-3">Unlocking Connectivity: The Network Orbiter Advantage</h2>
              <p className="text-gray-300">
                Geographical isolation should never be a barrier. Network Orbiter delivers mission‑critical wireless connectivity built for challenging environments—bringing “Wireless Fiber” performance where glass cannot reach.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 p-6 bg-[#0a0a0a]">
              <h3 className="text-white font-semibold mb-3">The Architecture of Resilience</h3>
              <div className="space-y-4 text-gray-300">
                <div>
                  <h4 className="text-white font-semibold">1) High‑Capacity Core Backhaul</h4>
                  <ul className="list-disc pl-5">
                    <li>Throughput: 2+ Gbps with ultra‑high‑order modulation</li>
                    <li>Distance: Stable, low‑latency links 50+ km per hop</li>
                    <li>Reliability: Automated failover and space diversity</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-white font-semibold">2) Intelligent Distribution (PtMP)</h4>
                  <ul className="list-disc pl-5">
                    <li>Scalability: Connect hundreds of endpoints per tower</li>
                    <li>Beamforming: Focused energy, reduced noise, longer range</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-white font-semibold">Engineering for the Extreme</h4>
                  <ul className="list-disc pl-5">
                    <li>Adaptive Modulation & Coding maintains uptime during storms</li>
                    <li>Mission‑critical traffic prioritized (VoIP, safety sensors)</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-white font-semibold">Security Without Compromise</h4>
                  <ul className="list-disc pl-5">
                    <li>AES‑256 encryption for data in transit</li>
                    <li>Proprietary TDMA protocol, non‑discoverable by standard tools</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 p-6 bg-[#0a0a0a]">
              <h3 className="text-white font-semibold mb-3">Industry‑Specific Impact</h3>
              <ul className="list-disc pl-5 text-gray-300 space-y-2">
                {(item as any).impactBullets?.map((b: string, i: number) => (
                  <li key={i}>{b}</li>
                )) || (
                  <>
                    <li>Rapid deployment without trenching fiber</li>
                    <li>Enterprise‑grade reliability for mission‑critical workloads</li>
                    <li>Scalable architecture from single links to multi‑sector networks</li>
                  </>
                )}
              </ul>
            </div>

            <div className="rounded-2xl border border-white/10 p-6 bg-[#0a0a0a]">
              <h3 className="text-white font-semibold mb-3">Fiber vs. Wireless: Practical Comparison</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-300">
                <div>
                  <h4 className="text-white font-semibold">Fiber</h4>
                  <ul className="list-disc pl-5">
                    <li>Best‑in‑class throughput and latency</li>
                    <li>High trenching and right‑of‑way costs, long deployment timelines</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-white font-semibold">Wireless</h4>
                  <ul className="list-disc pl-5">
                    <li>“Wireless Fiber” performance where terrain blocks glass</li>
                    <li>Rapid deployment, scalable sectors, lower TCO</li>
                  </ul>
                </div>
              </div>
              <p className="text-gray-300 mt-3">
                Result: Wireless delivers enterprise‑grade connectivity faster, eliminating geographic barriers while preserving future fiber options.
              </p>
            </div>
          </div>

          <div className="space-y-8">
            <div className="rounded-2xl border border-white/10 p-6 bg-[#0a0a0a]">
              <h3 className="text-white font-semibold mb-3">Solution Overview</h3>
              <p className="text-gray-300">{item.headIntro}</p>
              <p className="text-gray-300 mt-2">Built for reliability, scalability, and removing geographic barriers.</p>
            </div>

            <div className="rounded-2xl border border-white/10 p-6 bg-[#0a0a0a]">
              <h3 className="text-white font-semibold mb-3">More Solutions</h3>
              <div className="space-y-2">
                {solutions.filter(s => s.id !== item.id).slice(0, 6).map(s => (
                  <Link key={s.id} href={`/solutions/${s.id}`} className="block text-gray-300 hover:text-green-400">
                    {s.navLabel}
                  </Link>
                ))}
              </div>
            </div>
            <Link href="/solutions" className="block text-center rounded-lg border border-white/10 py-3 text-gray-300 hover:text-white hover:border-white/30">
              Back to Solutions
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
