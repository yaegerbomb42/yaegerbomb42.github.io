// Building pieces & Socket specifications compliant with EVERGROVE §6 & Starter Cabin §2.2
export interface BuildingPieceDef {
  id: string;
  name: string;
  module: [number, number, number]; // width, height, depth in meters
  cost: Record<string, number>;
  health: number;
}

export const STARTER_CATALOG: Record<string, BuildingPieceDef> = {
  foundation_wood: {
    id: 'foundation_wood',
    name: 'Wood Foundation',
    module: [2, 0.4, 2],
    cost: { plank: 6 },
    health: 250
  },
  wall_solid: {
    id: 'wall_solid',
    name: 'Solid Wood Wall',
    module: [2, 2.5, 0.2],
    cost: { plank: 4 },
    health: 200
  },
  wall_window: {
    id: 'wall_window',
    name: 'Shuttered Window Wall',
    module: [2, 2.5, 0.2],
    cost: { plank: 5 },
    health: 180
  },
  door_frame: {
    id: 'door_frame',
    name: 'Door Frame',
    module: [2, 2.5, 0.2],
    cost: { plank: 4 },
    health: 180
  },
  door: {
    id: 'door',
    name: 'Hinged Wood Door',
    module: [1.2, 2.3, 0.1],
    cost: { plank: 6, rope: 2 },
    health: 150
  },
  roof_panel_30: {
    id: 'roof_panel_30',
    name: 'Roof Panel (30°)',
    module: [2, 1.5, 0.2],
    cost: { plank: 5 },
    health: 160
  },
  ridge_cap: {
    id: 'ridge_cap',
    name: 'Ridge Cap',
    module: [2, 0.3, 0.4],
    cost: { plank: 3 },
    health: 120
  },
  gable_end: {
    id: 'gable_end',
    name: 'Gable End',
    module: [2, 1.2, 0.2],
    cost: { plank: 4 },
    health: 150
  }
};

// Bill of Materials for the Starter Cabin (§2.2)
export const STARTER_CABIN_BOM: Record<string, number> = {
  foundation_wood: 6,
  wall_solid: 7,
  wall_window: 2,
  door_frame: 1,
  door: 1,
  roof_panel_30: 6,
  ridge_cap: 3,
  gable_end: 2
};

export function calculateTotalBOMCost(): Record<string, number> {
  const totals: Record<string, number> = {};
  for (const [pieceId, count] of Object.entries(STARTER_CABIN_BOM)) {
    const piece = STARTER_CATALOG[pieceId];
    if (!piece) throw new Error(`Missing piece in catalog: ${pieceId}`);
    for (const [mat, cost] of Object.entries(piece.cost)) {
      totals[mat] = (totals[mat] || 0) + cost * count;
    }
  }
  return totals;
}
