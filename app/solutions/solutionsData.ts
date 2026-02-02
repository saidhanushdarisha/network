import type React from 'react';
import { Network, Signal, Route, Waves, Shield, Bolt, Wind, Layers, Server, Settings } from 'lucide-react';

export type SolutionNavItem = {
  id: string;
  navLabel: string;
  navShortText: string;
  pageH1: string;
  headIntro: string;
  datasheet?: string;
  icon: React.ElementType;
  image: string;
  impactBullets?: string[];
};

export const slugifyNavLabel = (label: string) => label.toLowerCase().replace(/[^a-z0-9]+/g, '-');

export const solutions: SolutionNavItem[] = [
  {
    id: slugifyNavLabel('Mission Criticals'),
    navLabel: 'Mission Criticals',
    navShortText: 'High-capacity wireless links that extend connectivity across rural and remote regions.',
    pageH1: 'Mission-Critical Wireless Connectivity',
    headIntro:
      'Network Orbiter provides long-range rural connectivity using high-performance point-to-point and point-to-multipoint radios designed for extended distances. With high-gain antennas and advanced radio features, our systems provide stable links over many kilometers.',
    icon: Route,
    image: '/assets/mission-critical.jpg',
    impactBullets: [
      'Eliminates rural connectivity gaps without trenching fiber',
      'Supports SCADA, video, and voice on a single resilient link',
      'Designed for 24/7 operation in harsh environments',
    ],
  },
  {
    id: slugifyNavLabel('High-Capacity Last-Mile Access'),
    navLabel: 'High-Capacity Last-Mile Access',
    navShortText: 'Deliver high-speed last-mile connectivity with carrier-grade wireless.',
    pageH1: 'High-Capacity Last-Mile Access Infrastructure',
    headIntro:
      'Carrier-grade Network Orbiter radios consist with shelf-speed high-speed last-mile connectivity with advanced QoS and low latency.',
    icon: Network,
    image: '/assets/last-mile.jpg',
    impactBullets: [
      'Delivers carrier-grade access where fiber is cost-prohibitive',
      'Enables premium service tiers with QoS and low latency',
      'Scales from dozens to hundreds of subscribers per sector',
    ],
  },
  {
    id: slugifyNavLabel('Wi-Fi Backhaul for Public Areas & Parks'),
    navLabel: 'Wi-Fi Backhaul for Public Areas & Parks',
    navShortText: 'Wireless backhaul to support public Wi-Fi in open spaces.',
    pageH1: 'Wi-Fi Backhaul for Public Areas and Parks',
    headIntro:
      'Robust wireless backhaul Orbiter and enable public Wi-Fi in density locations, parks, and distribution networks, including the XB Series.',
    icon: Waves,
    image: '/assets/public-wifi.jpg',
    impactBullets: [
      'Backhauls dense public Wi‑Fi without congesting municipal fiber',
      'Maintains performance during high footfall and peak hours',
      'Supports CCTV, public safety, and guest Wi‑Fi from one backbone',
    ],
  },
  {
    id: slugifyNavLabel('Video Surveillance & Public Safety'),
    navLabel: 'Video Surveillance & Public Safety',
    navShortText: 'Wireless infrastructure for surveillance, traffic systems, and public safety networks.',
    pageH1: 'Video Surveillance, Traffic Management and Public Safety Infrastructure',
    headIntro:
      'Wireless solutions for video surveillance, traffic monitoring, and public safety networks.',
    icon: Shield,
    image: '/assets/surveillance.jpg',
    impactBullets: [
      'Streams high‑definition video with low latency and minimal jitter',
      'Connects distributed cameras without tearing up roads for fiber',
      'Keeps traffic and safety operations online during infrastructure outages',
    ],
  },
  {
    id: slugifyNavLabel('WISP Access Infrastructure'),
    navLabel: 'WISP Access Infrastructure',
    navShortText: 'End-to-end wireless access infrastructure for service providers.',
    pageH1: 'WISP Access Infrastructure',
    headIntro:
      'Scalable access networks for WISPs supporting both PTP and PTMP architectures.',
    icon: Signal,
    image: '/assets/wisp-infra.jpg',
    impactBullets: [
      'Shortens time‑to‑revenue for new WISP coverage zones',
      'Reduces churn with stable, predictable subscriber experience',
      'Integrates easily with existing OSS/BSS and core platforms',
    ],
  },
  {
    id: slugifyNavLabel('Outdoor Wireless Backhaul'),
    navLabel: 'Outdoor Wireless Backhaul',
    navShortText: 'Rugged wireless links built for demanding outdoor conditions.',
    pageH1: 'Outdoor Wireless Backhaul',
    headIntro:
      'High throughput backhaul solutions capable of harsh outdoor conditions.',
    icon: Wind,
    image: '/assets/outdoor-backhaul.jpg',
    impactBullets: [
      'Extends core network into non‑fiberable terrain and rights‑of‑way',
      'Provides redundant paths for critical links and data centers',
      'Handles temperature swings, wind loading, and heavy precipitation',
    ],
  },
  {
    id: slugifyNavLabel('Multi-Sector Point-to-Multipoint'),
    navLabel: 'Multi-Sector Point-to-Multipoint',
    navShortText: 'Sector-based PTMP solutions for serving multiple remote sites.',
    pageH1: 'Multi-Sector Point-to-Multipoint Wireless Networks',
    headIntro:
      'Register-based PTMP solutions for connecting multiple remote sites.',
    icon: Layers,
    image: '/assets/multi-sector.jpg',
    impactBullets: [
      'Serves multiple sectors from a single tower footprint',
      'Optimizes spectrum reuse while maintaining service quality',
      'Ideal for campus, industrial park, and suburban clusters',
    ],
  },
  {
    id: slugifyNavLabel('LAN & Multi-Radio Aggregation'),
    navLabel: 'LAN & Multi-Radio Aggregation',
    navShortText: 'Aggregation platforms for multiple wireless units and LAN segments.',
    pageH1: 'LAN and Multi-Radio Aggregation',
    headIntro:
      'Aggregation solution framework for multi-radio and LAN connectivity.',
    icon: Server,
    image: '/assets/lan-aggregation.jpg',
    impactBullets: [
      'Aggregates multiple radios into a single managed LAN edge',
      'Simplifies handoff between fixed, mobile, and wireless domains',
      'Provides a central control point for monitoring and security',
    ],
  },
  {
    id: slugifyNavLabel('Managed Wireless Networks'),
    navLabel: 'Managed Wireless Networks',
    navShortText: 'Umbrella category for centralized, enterprise-managed wireless operations.',
    pageH1: 'Managed Wireless Networks',
    headIntro:
      'Enterprise-managed framework unifying access, backhaul, and aggregation.',
    icon: Settings,
    image: '/assets/managed-network.jpg',
    impactBullets: [
      'Centralizes management across access, backhaul, and aggregation',
      'Delivers policy-based control for multi-site enterprises',
      'Supports continuous optimization with telemetry-driven insights',
    ],
  },
];
