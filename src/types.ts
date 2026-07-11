/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ClusterInfo {
  id: number;
  name: string;
  userCount: number;
  avgSpend: number;
  lastSeenDays: number;
  description: string;
  color: string;
  badgeClass: string;
}

export interface AssociationRule {
  id: string;
  antecedents: string[];
  consequent: string;
  confidence: number; // percentage, e.g., 42.8
  lift: number; // e.g., 2.06
  support: number; // percentage, e.g., 8.4
  category: string; // cosmetics, skincare, accessories
}

export interface Point3D {
  id: number;
  x: number; // Recency normalized or raw
  y: number; // Frequency normalized or raw
  z: number; // Monetary normalized or raw
  clusterId: number;
  label: string;
  rawRecency: number;
  rawFrequency: number;
  rawSpend: number;
}

export interface BubblePoint {
  id: string;
  x: number; // Support (%)
  y: number; // Confidence (%)
  size: number; // Lift
  rule: AssociationRule;
}
