export type PetSpecies = 'dog' | 'cat';

export interface SpeciesProfile {
  id: PetSpecies;
  label: string;
  petName: string;
  breed: string;
  modelName: string;
  weight: string;
  claspNote: string;
  image: string;
  headline: string;
  description: string;
  metrics: {
    label: string;
    value: string;
    delta: string;
  }[];
  alertBanner: string;
  sparkline: number[];
}

export const SPECIES_PROFILES: Record<PetSpecies, SpeciesProfile> = {
  dog: {
    id: 'dog',
    label: 'Dogs',
    petName: 'Milo',
    breed: 'Golden Retriever · 28 kg',
    modelName: 'Felt One',
    weight: '24 g',
    claspNote: 'Reinforced anodized aluminum loop',
    image: '/images/felt-dog.jpg',
    headline: 'Spot subtle lethargy before it slows them down.',
    description:
      'Dogs hide joint discomfort and early infections well. Felt tracks resting heart rate, respiratory cadence, and gait consistency 24/7—flagging deviations days before visible symptoms.',
    metrics: [
      { label: 'RESTING HR', value: '73 BPM', delta: 'BASELINE 70–76' },
      { label: 'RECOVERY HRV', value: '82%', delta: '+4% VS 7D AVG' },
      { label: 'DAILY DISTANCE', value: '4.6 km', delta: '68 MIN ACTIVE' },
      { label: 'SLEEP QUALITY', value: '91%', delta: '9H 40M DEEP' },
    ],
    alertBanner: 'Resting respiratory rate steady at 18 br/min · No anomalies detected',
    sparkline: [76, 75, 74, 72, 73, 71, 73, 74, 72, 73, 73, 73],
  },
  cat: {
    id: 'cat',
    label: 'Cats',
    petName: 'Nori',
    breed: 'British Shorthair · 4.3 kg',
    modelName: 'Felt Lite',
    weight: '16 g',
    claspNote: 'Quick-release safety breakaway clasp',
    image: '/images/felt-cat.jpg',
    headline: 'Built for quiet naps, sudden zoomies, and feline instincts.',
    description:
      'Cats mask pain almost completely. Felt Lite trims down to a whisper-light 16g pod with a safety breakaway strap—monitoring hydration rest cycles, litter-box pacing, and scratching.',
    metrics: [
      { label: 'RESTING HR', value: '148 BPM', delta: 'BASELINE 140–160' },
      { label: 'RECOVERY HRV', value: '88%', delta: 'CALM AUTONOMIC' },
      { label: 'PLAY BURSTS', value: '1.2 km', delta: '14 MIN SPRINT' },
      { label: 'REST CYCLES', value: '14.2 h', delta: 'STEADY PATTERN' },
    ],
    alertBanner: 'Nighttime restlessness down 12% this week · Hydration cycles normal',
    sparkline: [152, 150, 149, 151, 147, 148, 146, 149, 148, 147, 148, 148],
  },
};

export interface HardwareLayer {
  code: string;
  shortLabel: string;
  title: string;
  summary: string;
  metric: string;
  image: string;
  imageCaption: string;
}

export const HARDWARE_LAYERS: HardwareLayer[] = [
  {
    code: '01 / SENSING',
    shortLabel: 'Sensor Hub',
    title: 'Skin-flush circular sensor hub',
    summary:
      'A raised matte biometric pad coupled with acoustic micro-perforations reads resting heart rate, respiratory cadence, and bark/vocalization patterns without irritating sensitive skin.',
    metric: '100 Hz sampling',
    image: '/images/felt-inside-ppg.jpg',
    imageCaption: 'CIRCULAR SENSOR PAD · ACOUSTIC PORT',
  },
  {
    code: '02 / MOTION',
    shortLabel: '6-Axis IMU',
    title: '6-axis behavioral IMU',
    summary:
      'Distinguishes deep REM rest from scratching, excessive licking, stair hesitation, and play sprints with on-collar edge filtering.',
    metric: 'Scratch & gait AI',
    image: '/images/felt-inside-imu.jpg',
    imageCaption: '6-AXIS MEMS IMU · ON-COLLAR PCB',
  },
  {
    code: '03 / POWER',
    shortLabel: 'Magnetic Pogo',
    title: 'Gold pogo-pin magnetic charge',
    summary:
      'Flush twin gold pogo contacts seal cleanly against mud and water while snapping onto the magnetic USB-C charger for up to 14 days of continuous tracking.',
    metric: '14 days / charge',
    image: '/images/felt-inside-power.jpg',
    imageCaption: 'GOLD POGO CONTACTS · SEALED BATTERY',
  },
  {
    code: '04 / SHELL',
    shortLabel: 'Reflective Strap',
    title: 'Curved shell & night-safe strap',
    summary:
      'Ergonomic curved glossy shell with tactile orange power button, paired with a quick-release buckle and neon-chartreuse reflective woven strap.',
    metric: 'IP68 · Quick-release',
    image: '/images/felt-hero-collar-studio.jpg',
    imageCaption: 'QUICK-RELEASE BUCKLE · REFLECTIVE WEAVE',
  },
];

export const TECH_SPECS: { label: string; value: string }[] = [
  { label: 'Pod Geometry', value: 'Contoured curved shell · Tactile power button' },
  { label: 'Module Weight', value: '16 g (Cat) / 24 g (Dog)' },
  { label: 'Biometric Sensors', value: 'Circular skin-flush PPG, Acoustic port, 6-axis IMU' },
  { label: 'Ingress Protection', value: 'IP68 (Submersible to 1.5m for 30 min)' },
  { label: 'Connectivity', value: 'Bluetooth 5.3 Low Energy · Offline 7-day buffer' },
  { label: 'Battery & Charging', value: 'Up to 14 days · Twin gold magnetic pogo pins' },
  { label: 'Collar Strap', value: 'Reflective chartreuse-striped nylon · Quick-release buckle' },
  { label: 'Companion App', value: 'iOS & Android (In beta · Included with hardware)' },
];
