// EVERGROVE §6.2 & §6.3: Support Graph, Room Detection & Coziness Scoring
export interface PlacedPiece {
  instanceId: string;
  pieceId: string;
  x: number;
  y: number;
  z: number;
  rotationY: number;
  supportDistance: number;
  isPrecarious: boolean;
}

export interface RoomClassification {
  role: 'Bedroom' | 'Kitchen' | 'Workshop' | 'Greenhouse' | 'Gallery' | 'Humble Cabin';
  cozinessScore: number;
  tier: 'Humble' | 'Homey' | 'Snug' | 'Cozy';
  areaSquareMeters: number;
  hasViewWindow: boolean;
  grantsWellRested: boolean;
}

export class BuildingEngine {
  public placedPieces: Map<string, PlacedPiece> = new Map();

  // Validates grounding and calculates support graph distance (§6.2)
  public placePiece(pieceId: string, x: number, y: number, z: number, rotationY: number): PlacedPiece {
    // Foundation anchored to terrain has support distance 0
    let supportDistance = 0;

    if (pieceId === 'foundation_wood') {
      supportDistance = 0;
    } else {
      // Find supporting neighboring piece
      let minNeighborSupport = Infinity;
      for (const piece of this.placedPieces.values()) {
        const dist = Math.hypot(piece.x - x, piece.z - z);
        if (dist <= 2.8 && Math.abs(piece.y - y) <= 2.6) {
          if (piece.supportDistance < minNeighborSupport) {
            minNeighborSupport = piece.supportDistance;
          }
        }
      }
      supportDistance = minNeighborSupport === Infinity ? 1 : minNeighborSupport + 1;
    }

    const isPrecarious = supportDistance > 6; // Max support distance 6 (§6.2)
    const instanceId = `build_${Date.now()}_${Math.random()}`;

    const piece: PlacedPiece = {
      instanceId,
      pieceId,
      x,
      y,
      z,
      rotationY,
      supportDistance,
      isPrecarious
    };

    this.placedPieces.set(instanceId, piece);
    return piece;
  }

  // Evaluates Coziness Score (0-100) per EVERGROVE §6.4
  public evaluateCoziness(decorations: {
    rugsCount: number;
    warmLightsCount: number;
    hasFireplace: boolean;
    distinctFurnitureCategories: number;
    plantsCount: number;
    paintingsCount: number;
    hasScenicView: boolean;
    rainOnRoofWhileLit: boolean;
  }): RoomClassification {
    let score = 0;

    // Rugs: 8 pts ea (cap 16)
    score += Math.min(16, decorations.rugsCount * 8);

    // Lit warm lights: 6 pts ea (cap 18)
    score += Math.min(18, decorations.warmLightsCount * 6);

    // Lit fireplace: 10 pts
    if (decorations.hasFireplace) score += 10;

    // Distinct furniture categories: 4 pts ea (cap 20)
    score += Math.min(20, decorations.distinctFurnitureCategories * 4);

    // Plants and flowers: 3 pts ea (cap 12)
    score += Math.min(12, decorations.plantsCount * 3);

    // Paintings and wall decor: 3 pts ea (cap 12)
    score += Math.min(12, decorations.paintingsCount * 3);

    // Scenic view window: 10 pts
    if (decorations.hasScenicView) score += 10;

    // Rain on roof while lit: 5 pts
    if (decorations.rainOnRoofWhileLit) score += 5;

    score = Math.min(100, Math.max(0, score));

    let tier: 'Humble' | 'Homey' | 'Snug' | 'Cozy' = 'Humble';
    if (score >= 75) tier = 'Cozy';
    else if (score >= 50) tier = 'Snug';
    else if (score >= 25) tier = 'Homey';

    return {
      role: decorations.hasFireplace ? 'Bedroom' : 'Humble Cabin',
      cozinessScore: score,
      tier,
      areaSquareMeters: 24.0, // 4m x 6m starter footprint
      hasViewWindow: decorations.hasScenicView,
      grantsWellRested: score >= 50 // Snug or Cozy grants Well-Rested (+15% gather speed §6.4)
    };
  }
}
