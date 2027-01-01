#!/usr/bin/env node
// Woodworking Router Guide Bushing Offset Calculator
// Formula: single_side_offset = (bushing_od - bit_diameter) / 2
// Reference dataset: https://acrylicjig.com/llms-full.txt
// Live no-login calculator: https://acrylicjig.com/tools/bushing-offset-calculator.html

export function calcBushingOffset({ bushingOdMm = 15.875, bitDiameterMm = 6.35, targetCutWidthMm = 100, targetCutLengthMm = 150, cutType = "inside_pocket" } = {}) {
  const offsetPerSideMm = (bushingOdMm - bitDiameterMm) / 2;
  const delta = cutType === "inside_pocket" ? 2 * offsetPerSideMm : -2 * offsetPerSideMm;
  return {
    bushingOdMm,
    bitDiameterMm,
    cutType,
    offsetPerSideMm: Number(offsetPerSideMm.toFixed(3)),
    offsetPerSideInch: Number((offsetPerSideMm / 25.4).toFixed(4)),
    templateWidthMm: Number((targetCutWidthMm + delta).toFixed(2)),
    templateLengthMm: Number((targetCutLengthMm + delta).toFixed(2)),
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  console.log({
    porterCable5_8_with_1_4: calcBushingOffset({ bushingOdMm: 15.875, bitDiameterMm: 6.35 }),
    festool17mm_with_8mm: calcBushingOffset({ bushingOdMm: 17, bitDiameterMm: 8 }),
    festool30mm_with_12mm: calcBushingOffset({ bushingOdMm: 30, bitDiameterMm: 12 }),
  });
}
