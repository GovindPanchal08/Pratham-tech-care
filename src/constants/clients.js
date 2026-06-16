export const CLIENTS = [
  // 01 — Manufacturing & Industrial
  {
    id: 1,
    name: 'Kristron Controls & Systems Pvt. Ltd.',
    industry: 'Manufacturing & Industrial',
    abbr: 'KCS',
  },
  { id: 2, name: 'M R Fabrications', industry: 'Manufacturing & Industrial', abbr: 'MRF' },
  { id: 3, name: 'Raina Industries Pvt. Ltd.', industry: 'Manufacturing & Industrial', abbr: 'RI' },
  {
    id: 4,
    name: 'Stacklift Equipment Pvt. Ltd.',
    industry: 'Manufacturing & Industrial',
    abbr: 'SE',
  },
  {
    id: 5,
    name: 'Total Tools and Equipments Pvt. Ltd.',
    industry: 'Manufacturing & Industrial',
    abbr: 'TTE',
  },
  { id: 25, name: 'Asif Engineering', industry: 'Manufacturing & Industrial', abbr: 'AE' },

  // 02 — Technology & IT Services
  {
    id: 6,
    name: 'Sahyadri Tech India Pvt. Ltd.',
    industry: 'Technology & IT Services',
    abbr: 'STI',
  },
  {
    id: 7,
    name: 'Proteus Technologies Pvt. Ltd.',
    industry: 'Technology & IT Services',
    abbr: 'PT',
  },
  {
    id: 8,
    name: 'ActivePay Management Services Pvt. Ltd.',
    industry: 'Technology & IT Services',
    abbr: 'APM',
  },

  // 03 — Healthcare & Pharmaceuticals
  {
    id: 9,
    name: 'Otto Bock Healthcare India Pvt. Ltd.',
    industry: 'Healthcare & Pharmaceuticals',
    abbr: 'OBH',
  },
  {
    id: 10,
    name: 'Orthosquare Multispeciality Dental Pvt. Ltd.',
    industry: 'Healthcare & Pharmaceuticals',
    abbr: 'OMD',
  },
  {
    id: 11,
    name: 'Naxpar Health Concepts Pvt. Ltd.',
    industry: 'Healthcare & Pharmaceuticals',
    abbr: 'NHC',
  },
  {
    id: 12,
    name: 'Aplus Blackberry Pharmaceutical',
    industry: 'Healthcare & Pharmaceuticals',
    abbr: 'ABP',
  },

  // 04 — Banking, Finance & Fintech
  {
    id: 13,
    name: 'Receivable Exchange of India Limited',
    industry: 'Banking, Finance & Fintech',
    abbr: 'RXIL',
  },
  { id: 14, name: 'Spire Venture LLP', industry: 'Banking, Finance & Fintech', abbr: 'SV' },

  // 05 — Engineering, Energy & Utilities
  {
    id: 15,
    name: 'Wärtsilä Voyage Limited',
    industry: 'Engineering, Energy & Utilities',
    abbr: 'WV',
  },
  {
    id: 16,
    name: 'Marine Electricals India Limited',
    industry: 'Engineering, Energy & Utilities',
    abbr: 'MEI',
  },
  { id: 24, name: 'B.S. Electrical', industry: 'Engineering, Energy & Utilities', abbr: 'BSE' },

  // 06 — Logistics & Supply Chain
  {
    id: 17,
    name: 'Celsius Logistics Solutions Pvt. Ltd.',
    industry: 'Logistics & Supply Chain',
    abbr: 'CLS',
  },

  // 07 — Real Estate & Infrastructure
  { id: 18, name: 'Shivalik Ventures', industry: 'Real Estate & Infrastructure', abbr: 'SV2' },
  { id: 19, name: 'Lumos Cowork', industry: 'Real Estate & Infrastructure', abbr: 'LC' },

  // 08 — Business Services & Consulting
  {
    id: 20,
    name: 'SCOT Integrated Facilities',
    industry: 'Business Services & Consulting',
    abbr: 'SIF',
  },
  {
    id: 21,
    name: 'Global Talent Acquisition Partners',
    industry: 'Business Services & Consulting',
    abbr: 'GTAP',
  },
  { id: 22, name: 'CATKing', industry: 'Business Services & Consulting', abbr: 'CK' },
  {
    id: 23,
    name: 'CITOC Ventures Pvt. Ltd.',
    industry: 'Business Services & Consulting',
    abbr: 'CV',
  },

  // 09 — Fashion & Retail
  { id: 26, name: 'VB Fashions', industry: 'Fashion & Retail', abbr: 'VBF' },
];

/**
 * Industry verticals with enriched showcase data:
 *  - kpi: Hero metric badge shown in the showcase pane
 *  - services: Targeted IT solutions we deliver for this vertical
 */
export const INDUSTRIES = [
  {
    name: 'Manufacturing & Industrial',
    icon: 'Factory',
    kpi: { label: 'Production Uptime', value: '99.9%' },
    services: [
      'Industrial Network Design & Cabling',
      'SCADA/PLC System Connectivity',
      'Ruggedised Hardware Deployment',
      'ERP Infrastructure & Server Setup',
      'Endpoint Security for Shop Floors',
    ],
  },
  {
    name: 'Technology & IT Services',
    icon: 'Network',
    kpi: { label: 'Deployment SLA', value: '<4 hrs' },
    services: [
      'Cloud Infrastructure & DevOps',
      'Managed IT Operations (NOC)',
      'Software License Management',
      'Cybersecurity & Vulnerability Audits',
      'SaaS & Platform Hosting',
    ],
  },
  {
    name: 'Healthcare & Pharmaceuticals',
    icon: 'Heart',
    kpi: { label: 'System Availability', value: '99.99%' },
    services: [
      'HIPAA-Aligned Infrastructure',
      'Medical Imaging Network Setup',
      'Pharmacy Management System Support',
      'Patient Data Backup & DR',
      'Access Control & CCTV for Facilities',
    ],
  },
  {
    name: 'Banking, Finance & Fintech',
    icon: 'Wallet',
    kpi: { label: 'Security Compliance', value: '100%' },
    services: [
      'PCI-DSS Compliant Architecture',
      'High-Availability Database Clusters',
      'Network Segmentation & Firewalling',
      'Secure Transaction Infrastructure',
      'Regulatory Audit Support',
    ],
  },
  {
    name: 'Engineering, Energy & Utilities',
    icon: 'Settings',
    kpi: { label: 'AMC Coverage', value: '24/7/365' },
    services: [
      'Marine & Industrial IT Systems',
      'Power-Protected Server Rooms',
      'Remote Site Connectivity (VSAT/MPLS)',
      'Preventive Maintenance Contracts',
      'Electrical & Structured Cabling',
    ],
  },
  {
    name: 'Logistics & Supply Chain',
    icon: 'Truck',
    kpi: { label: 'Network Reliability', value: '99.5%' },
    services: [
      'Warehouse Management System Infra',
      'Fleet GPS & Tracking Integration',
      'Cold-Chain Monitoring Sensors',
      'Multi-Branch WAN Connectivity',
      'Barcode & RFID Solutions',
    ],
  },
  {
    name: 'Real Estate & Infrastructure',
    icon: 'Building2',
    kpi: { label: 'Smart Building', value: 'Enabled' },
    services: [
      'Smart Office Network Design',
      'EPABX & Intercom Systems',
      'Coworking IT Infrastructure',
      'Visitor Management & Access',
      'AV & Conference Room Solutions',
    ],
  },
  {
    name: 'Business Services & Consulting',
    icon: 'Briefcase',
    kpi: { label: 'Onboarding Speed', value: '<48 hrs' },
    services: [
      'End-to-End Office IT Setup',
      'Cloud Email & Collaboration Tools',
      'Data Protection & Compliance',
      'IT Asset Procurement & Lifecycle',
      'Help-Desk & Remote Support',
    ],
  },
];

export const CASE_STUDIES = [
  {
    id: 1,
    client: 'Innovate Financial Services',
    industry: 'BFSI',
    challenge:
      'Legacy infrastructure causing 4+ hours of downtime monthly, failing audit requirements.',
    solution:
      'Complete data center modernization with VMware virtualization, redundant network fabric, and 24×7 managed monitoring.',
    results: [
      '85% reduction in downtime',
      '30% infrastructure cost savings',
      'ISO 27001 compliance achieved',
      'RTO reduced to 2 hours',
    ],
    duration: '90 days',
    color: 'brand',
  },
  {
    id: 2,
    client: 'MedCore Diagnostics',
    industry: 'Healthcare',
    challenge:
      'Siloed clinical systems, slow application performance, and no disaster recovery plan.',
    solution:
      'Hybrid cloud migration to Azure with HIPAA-compliant architecture, high-availability SQL clusters, and automated backup.',
    results: [
      '40% performance improvement',
      'Zero data loss migration',
      'DR RTO of 4 hours',
      '₹18L annual savings',
    ],
    duration: '120 days',
    color: 'blue',
  },
  {
    id: 3,
    client: 'LogiSwift Logistics',
    industry: 'Logistics',
    challenge:
      'Active ransomware attack encrypting business-critical systems across 8 branch locations.',
    solution:
      'Emergency incident response, threat containment, forensic analysis, and full environment rebuild with hardened security baseline.',
    results: [
      '48hr full recovery',
      'Zero data ransom paid',
      'EDR deployed across all endpoints',
      'Security policy overhaul',
    ],
    duration: '48 hours critical / 30 days full hardening',
    color: 'red',
  },
];
