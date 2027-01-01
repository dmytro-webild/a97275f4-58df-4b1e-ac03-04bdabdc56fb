/* eslint-disable */
import React, { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { useTexture } from '@react-three/drei';

const CLIENT_IMAGE_URL =
  'https://storage.googleapis.com/webild/users/user_3NdPxEtZ2hEMUp9VxodqhAtbwvo/uploaded-1798786216457-snh75t2z.png';

interface TinConfig {
  id: string;
  materialName: string;
  positionX: number;
  nominalCenterX: number;
  accentHex: string;
  goldHex: string;
}

const TIN_CONFIGS: TinConfig[] = [
  {
    id: 'lal_agni',
    materialName: 'lal_agni_label_paper',
    positionX: -0.99,
    nominalCenterX: 162.2,
    accentHex: '#981D16',
    goldHex: '#B28B49',
  },
  {
    id: 'swarna',
    materialName: 'swarna_label_paper',
    positionX: 0,
    nominalCenterX: 384.0,
    accentHex: '#C27B0E',
    goldHex: '#B28B49',
  },
  {
    id: 'dhuni',
    materialName: 'dhuni_label_paper',
    positionX: 0.99,
    nominalCenterX: 605.8,
    accentHex: '#3B5420',
    goldHex: '#B28B49',
  },
];

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = THREE.MathUtils.clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function sampleBilinear(
  data: Uint8ClampedArray,
  w: number,
  h: number,
  x: number,
  y: number,
  out: [number, number, number]
): void {
  const cx = THREE.MathUtils.clamp(x, 0, w - 1.001);
  const cy = THREE.MathUtils.clamp(y, 0, h - 1.001);
  const x0 = Math.floor(cx);
  const y0 = Math.floor(cy);
  const x1 = Math.min(w - 1, x0 + 1);
  const y1 = Math.min(h - 1, y0 + 1);
  const fx = cx - x0;
  const fy = cy - y0;

  const i00 = (y0 * w + x0) * 4;
  const i10 = (y0 * w + x1) * 4;
  const i01 = (y1 * w + x0) * 4;
  const i11 = (y1 * w + x1) * 4;

  const w00 = (1 - fx) * (1 - fy);
  const w10 = fx * (1 - fy);
  const w01 = (1 - fx) * fy;
  const w11 = fx * fy;

  out[0] = data[i00] * w00 + data[i10] * w10 + data[i01] * w01 + data[i11] * w11;
  out[1] = data[i00 + 1] * w00 + data[i10 + 1] * w10 + data[i01 + 1] * w01 + data[i11 + 1] * w11;
  out[2] = data[i00 + 2] * w00 + data[i10 + 2] * w10 + data[i01 + 2] * w01 + data[i11 + 2] * w11;
}

function drawCuspedArchPath(
  ctx: CanvasRenderingContext2D,
  cx: number,
  topY: number,
  botY: number,
  halfW: number
): void {
  const archSpringY = topY + halfW * 0.82;
  ctx.beginPath();
  ctx.moveTo(cx - halfW, botY);
  ctx.lineTo(cx - halfW, archSpringY);
  ctx.bezierCurveTo(
    cx - halfW,
    archSpringY - halfW * 0.36,
    cx - halfW * 0.72,
    topY + halfW * 0.36,
    cx - halfW * 0.52,
    topY + halfW * 0.34
  );
  ctx.bezierCurveTo(
    cx - halfW * 0.34,
    topY + halfW * 0.14,
    cx - halfW * 0.12,
    topY + halfW * 0.12,
    cx,
    topY
  );
  ctx.bezierCurveTo(
    cx + halfW * 0.12,
    topY + halfW * 0.12,
    cx + halfW * 0.34,
    topY + halfW * 0.14,
    cx + halfW * 0.52,
    topY + halfW * 0.34
  );
  ctx.bezierCurveTo(
    cx + halfW * 0.72,
    topY + halfW * 0.36,
    cx + halfW,
    archSpringY - halfW * 0.36,
    cx + halfW,
    archSpringY
  );
  ctx.lineTo(cx + halfW, botY);
  ctx.closePath();
}

function drawBackHeritageMotif(
  ctx: CanvasRenderingContext2D,
  cw: number,
  ch: number,
  accentHex: string,
  goldHex: string
): void {
  const drawInstance = (cx: number) => {
    ctx.save();

    const topY = ch * 0.25;
    const botY = ch * 0.81;
    const halfW = cw * 0.072;

    // Outer jharokha cusped arch frame
    ctx.globalAlpha = 0.72;
    ctx.strokeStyle = goldHex;
    ctx.lineWidth = 2.0;
    drawCuspedArchPath(ctx, cx, topY, botY, halfW);
    ctx.stroke();

    // Inner fine hairline arch
    ctx.globalAlpha = 0.42;
    ctx.lineWidth = 1.1;
    drawCuspedArchPath(ctx, cx, topY + 8, botY - 6, halfW - 6);
    ctx.stroke();

    // Small lotus crown emblem above arch apex
    const crownY = ch * 0.175;
    ctx.globalAlpha = 0.75;
    ctx.strokeStyle = accentHex;
    ctx.fillStyle = accentHex;
    ctx.lineWidth = 1.6;
    const petalAngles = [-0.85, -0.42, 0, 0.42, 0.85];
    for (let i = 0; i < petalAngles.length; i++) {
      const a = petalAngles[i];
      const len = i === 2 ? 17 : i === 1 || i === 3 ? 14.5 : 11.5;
      ctx.save();
      ctx.translate(cx, crownY + 8);
      ctx.rotate(a);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(-4.5, -len * 0.55, 0, -len);
      ctx.quadraticCurveTo(4.5, -len * 0.55, 0, 0);
      ctx.stroke();
      ctx.restore();
    }

    // Horizontal decorative gold rules flanking crown
    ctx.globalAlpha = 0.55;
    ctx.strokeStyle = goldHex;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(cx - 58, crownY + 2);
    ctx.lineTo(cx - 24, crownY + 2);
    ctx.moveTo(cx + 24, crownY + 2);
    ctx.lineTo(cx + 58, crownY + 2);
    ctx.stroke();

    // Central Indian mandala & 8-petal lotus medallion
    const medY = ch * 0.535;
    const rOuter = 44;
    const rMid = 30;
    const rInner = 11;

    ctx.globalAlpha = 0.55;
    ctx.strokeStyle = goldHex;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.arc(cx, medY, rOuter, 0, Math.PI * 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx, medY, rOuter + 5, 0, Math.PI * 2);
    ctx.setLineDash([3, 4]);
    ctx.stroke();
    ctx.setLineDash([]);

    // 8 main lotus petals
    ctx.globalAlpha = 0.68;
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 1.6;
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx.save();
      ctx.translate(cx, medY);
      ctx.rotate(a);
      ctx.beginPath();
      ctx.moveTo(0, -rInner);
      ctx.bezierCurveTo(-8.5, -rInner - 6, -7.5, -rMid + 3, 0, -rMid - 5);
      ctx.bezierCurveTo(7.5, -rMid + 3, 8.5, -rInner - 6, 0, -rInner);
      ctx.stroke();
      ctx.restore();
    }

    // Secondary interstitial gold petals
    ctx.globalAlpha = 0.55;
    ctx.strokeStyle = goldHex;
    ctx.lineWidth = 1.2;
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4 + Math.PI / 8;
      ctx.save();
      ctx.translate(cx, medY);
      ctx.rotate(a);
      ctx.beginPath();
      ctx.moveTo(0, -rMid + 6);
      ctx.quadraticCurveTo(-4.5, -rOuter + 8, 0, -rOuter + 2);
      ctx.quadraticCurveTo(4.5, -rOuter + 8, 0, -rMid + 6);
      ctx.stroke();
      ctx.restore();
    }

    ctx.globalAlpha = 0.7;
    ctx.fillStyle = goldHex;
    ctx.beginPath();
    ctx.arc(cx, medY, 4.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.arc(cx, medY, rInner, 0, Math.PI * 2);
    ctx.stroke();

    // Upper & lower diamond botanical dividers inside arch
    const drawDivider = (dy: number) => {
      ctx.globalAlpha = 0.62;
      ctx.fillStyle = accentHex;
      ctx.beginPath();
      ctx.moveTo(cx, dy - 4.5);
      ctx.lineTo(cx + 4.5, dy);
      ctx.lineTo(cx, dy + 4.5);
      ctx.lineTo(cx - 4.5, dy);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = goldHex;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(cx - 46, dy);
      ctx.lineTo(cx - 10, dy);
      ctx.moveTo(cx + 10, dy);
      ctx.lineTo(cx + 46, dy);
      ctx.stroke();
    };

    drawDivider(ch * 0.385);
    drawDivider(ch * 0.695);

    ctx.restore();
  };

  drawInstance(0);
  drawInstance(cw);
}

function buildTinLabelTexture(
  img: HTMLImageElement,
  srcData: Uint8ClampedArray | null,
  srcW: number,
  srcH: number,
  cfg: TinConfig
): THREE.CanvasTexture {
  const CW = 1536;
  const CH = 768;
  const canvas = document.createElement('canvas');
  canvas.width = CW;
  canvas.height = CH;
  const ctx = canvas.getContext('2d')!;

  const sxScale = srcW / 768;
  const syScale = srcH / 512;

  let cx = cfg.nominalCenterX * sxScale;
  let rx = 101.8 * sxScale;

  if (srcData) {
    // Auto-detect exact silhouette edges of this tin at mid-height
    const midY = Math.min(srcH - 1, Math.max(0, Math.round(250 * syScale)));
    const scanMinX = Math.max(0, Math.round((cfg.nominalCenterX - 116) * sxScale));
    const scanMaxX = Math.min(srcW - 1, Math.round((cfg.nominalCenterX + 116) * sxScale));

    let foundLeft = -1;
    for (let x = scanMinX; x <= scanMaxX; x++) {
      const idx = (midY * srcW + x) * 4;
      const lum = (srcData[idx] + srcData[idx + 1] + srcData[idx + 2]) / 3;
      if (lum < 244) {
        foundLeft = x;
        break;
      }
    }

    let foundRight = -1;
    for (let x = scanMaxX; x >= scanMinX; x--) {
      const idx = (midY * srcW + x) * 4;
      const lum = (srcData[idx] + srcData[idx + 1] + srcData[idx + 2]) / 3;
      if (lum < 244) {
        foundRight = x;
        break;
      }
    }

    if (foundLeft >= 0 && foundRight > foundLeft) {
      const detectedWidthNorm = (foundRight - foundLeft) / sxScale;
      if (detectedWidthNorm >= 190 && detectedWidthNorm <= 216) {
        cx = 0.5 * (foundLeft + foundRight);
        rx = 0.5 * (foundRight - foundLeft);
      }
    }

    const ySpanAtCos = (cosPhi: number): [number, number] => {
      const yTop = (79.0 - 7.2 * cosPhi) * syScale;
      const yBot = (459.2 + 8.3 * cosPhi) * syScale;
      return [yTop, yBot];
    };

    const tmp: [number, number, number] = [0, 0, 0];

    // 1. Sample true center unshaded heritage ivory background
    let creamR = 0;
    let creamG = 0;
    let creamB = 0;
    let creamCount = 0;
    const calVs = [0.062, 0.065, 0.068];
    for (let deg = -12; deg <= 12; deg += 2) {
      const phi = (deg * Math.PI) / 180;
      const sx = cx + rx * Math.sin(phi);
      const [yTop, yBot] = ySpanAtCos(Math.cos(phi));
      for (let k = 0; k < calVs.length; k++) {
        const sy = yTop + calVs[k] * (yBot - yTop);
        sampleBilinear(srcData, srcW, srcH, sx, sy, tmp);
        creamR += tmp[0];
        creamG += tmp[1];
        creamB += tmp[2];
        creamCount++;
      }
    }
    creamR /= creamCount;
    creamG /= creamCount;
    creamB /= creamCount;

    // 2. Measure per-column studio illumination across front cylinder face
    const rawColR = new Float32Array(CW);
    const rawColG = new Float32Array(CW);
    const rawColB = new Float32Array(CW);
    const outerCalVs = [0.064, 0.067, 0.12, 0.17, 0.22];

    for (let u = 0; u < CW; u++) {
      const phi = ((u + 0.5) / CW - 0.5) * Math.PI * 2;
      const absDeg = (Math.abs(phi) * 180) / Math.PI;
      if (absDeg <= 76) {
        const sx = cx + rx * Math.sin(phi);
        const [yTop, yBot] = ySpanAtCos(Math.cos(phi));
        const vs = absDeg > 52 ? outerCalVs : calVs;
        let sr = 0;
        let sg = 0;
        let sb = 0;
        for (let k = 0; k < vs.length; k++) {
          sampleBilinear(srcData, srcW, srcH, sx, yTop + vs[k] * (yBot - yTop), tmp);
          sr += tmp[0];
          sg += tmp[1];
          sb += tmp[2];
        }
        rawColR[u] = sr / vs.length;
        rawColG[u] = sg / vs.length;
        rawColB[u] = sb / vs.length;
      } else {
        rawColR[u] = creamR;
        rawColG[u] = creamG;
        rawColB[u] = creamB;
      }
    }

    const gainR = new Float32Array(CW);
    const gainG = new Float32Array(CW);
    const gainB = new Float32Array(CW);
    const blurHalf = 12;

    for (let u = 0; u < CW; u++) {
      const phi = ((u + 0.5) / CW - 0.5) * Math.PI * 2;
      const absDeg = (Math.abs(phi) * 180) / Math.PI;
      if (absDeg <= 76) {
        let sr = 0;
        let sg = 0;
        let sb = 0;
        let cnt = 0;
        for (let d = -blurHalf; d <= blurHalf; d++) {
          const uu = THREE.MathUtils.clamp(u + d, 0, CW - 1);
          const phi2 = ((uu + 0.5) / CW - 0.5) * Math.PI * 2;
          if ((Math.abs(phi2) * 180) / Math.PI <= 76) {
            sr += rawColR[uu];
            sg += rawColG[uu];
            sb += rawColB[uu];
            cnt++;
          }
        }
        const mr = cnt > 0 ? sr / cnt : creamR;
        const mg = cnt > 0 ? sg / cnt : creamG;
        const mb = cnt > 0 ? sb / cnt : creamB;
        gainR[u] = THREE.MathUtils.clamp(creamR / Math.max(120, mr), 0.94, 1.3);
        gainG[u] = THREE.MathUtils.clamp(creamG / Math.max(110, mg), 0.94, 1.3);
        gainB[u] = THREE.MathUtils.clamp(creamB / Math.max(100, mb), 0.94, 1.32);
      } else {
        gainR[u] = 1;
        gainG[u] = 1;
        gainB[u] = 1;
      }
    }

    const sampleDelit = (
      phi: number,
      v: number,
      outRGB: [number, number, number]
    ): void => {
      const sx = cx + rx * Math.sin(phi);
      const [yTop, yBot] = ySpanAtCos(Math.cos(phi));
      const sy = yTop + v * (yBot - yTop);
      sampleBilinear(srcData, srcW, srcH, sx, sy, outRGB);
      const uIdx = THREE.MathUtils.clamp(
        Math.floor((phi / (Math.PI * 2) + 0.5) * CW),
        0,
        CW - 1
      );
      outRGB[0] = Math.min(255, outRGB[0] * gainR[uIdx]);
      outRGB[1] = Math.min(255, outRGB[1] * gainG[uIdx]);
      outRGB[2] = Math.min(255, outRGB[2] * gainB[uIdx]);
    };

    // 3. Precompute clean top band row profile near the 56..62 degree transition
    const topBandEndRow = Math.ceil(CH * 0.064);
    const topProfileR = new Float32Array(topBandEndRow + 1);
    const topProfileG = new Float32Array(topBandEndRow + 1);
    const topProfileB = new Float32Array(topBandEndRow + 1);
    const topSampleDegs = [-60, -57, -54, -50, 50, 54, 57, 60];

    for (let py = 0; py <= topBandEndRow; py++) {
      const v = (py + 0.5) / CH;
      let tr = 0;
      let tg = 0;
      let tb = 0;
      for (let k = 0; k < topSampleDegs.length; k++) {
        sampleDelit((topSampleDegs[k] * Math.PI) / 180, v, tmp);
        tr += tmp[0];
        tg += tmp[1];
        tb += tmp[2];
      }
      topProfileR[py] = tr / topSampleDegs.length;
      topProfileG[py] = tg / topSampleDegs.length;
      topProfileB[py] = tb / topSampleDegs.length;
    }

    // 4. Synthesize full 360-degree unwrapped cylindrical label
    const outImg = ctx.createImageData(CW, CH);
    const dst = outImg.data;
    const frontPix: [number, number, number] = [0, 0, 0];
    const backPix: [number, number, number] = [0, 0, 0];

    const botStartV = 0.884;
    const periodDeg = (180 - 64) / 3; // 38.6667 deg mirror-tile period

    for (let py = 0; py < CH; py++) {
      const v = (py + 0.5) / CH;
      const topRowBlend = py <= topBandEndRow ? 1 - smoothstep(0.056, 0.063, v) : 0;
      const botRowBlend = v >= botStartV ? smoothstep(0.884, 0.892, v) : 0;

      for (let u = 0; u < CW; u++) {
        const phi = ((u + 0.5) / CW - 0.5) * Math.PI * 2;
        const absDeg = (Math.abs(phi) * 180) / Math.PI;
        const backMix = smoothstep(63.5, 71.5, absDeg);

        // Subtle deterministic handmade paper grain on back panel
        const grainHash = Math.sin(u * 12.9898 + py * 78.233) * 43758.5453;
        const grain = ((grainHash - Math.floor(grainHash)) - 0.5) * 3.2;

        let r = creamR + grain;
        let g = creamG + grain * 0.95;
        let b = creamB + grain * 0.88;

        if (backMix > 0) {
          if (topRowBlend > 0) {
            r = r * (1 - topRowBlend) + topProfileR[py] * topRowBlend;
            g = g * (1 - topRowBlend) + topProfileG[py] * topRowBlend;
            b = b * (1 - topRowBlend) + topProfileB[py] * topRowBlend;
          } else if (botRowBlend > 0) {
            const clampedDeg = Math.max(64, absDeg);
            const phase = (clampedDeg - 64) / periodDeg;
            const seg = Math.floor(phase);
            const frac = phase - seg;
            const refDeg =
              seg % 2 === 0
                ? 64 - frac * periodDeg
                : 64 - (1 - frac) * periodDeg;
            const refPhi = ((phi >= 0 ? 1 : -1) * refDeg * Math.PI) / 180;
            sampleDelit(refPhi, v, backPix);
            r = r * (1 - botRowBlend) + backPix[0] * botRowBlend;
            g = g * (1 - botRowBlend) + backPix[1] * botRowBlend;
            b = b * (1 - botRowBlend) + backPix[2] * botRowBlend;
          }
        }

        if (backMix < 1) {
          sampleDelit(phi, v, frontPix);
          r = frontPix[0] * (1 - backMix) + r * backMix;
          g = frontPix[1] * (1 - backMix) + g * backMix;
          b = frontPix[2] * (1 - backMix) + b * backMix;
        }

        const outIdx = (py * CW + u) * 4;
        dst[outIdx] = THREE.MathUtils.clamp(Math.round(r), 0, 255);
        dst[outIdx + 1] = THREE.MathUtils.clamp(Math.round(g), 0, 255);
        dst[outIdx + 2] = THREE.MathUtils.clamp(Math.round(b), 0, 255);
        dst[outIdx + 3] = 255;
      }
    }

    ctx.putImageData(outImg, 0, 0);
  } else {
    // Fallback strip unwrapping if canvas pixel reads are unavailable
    ctx.fillStyle = '#F4E8D3';
    ctx.fillRect(0, 0, CW, CH);
    ctx.fillStyle = cfg.accentHex;
    ctx.fillRect(0, 0, CW, CH * 0.05);
    ctx.fillRect(0, CH * 0.896, CW, CH * 0.104);

    const strips = 320;
    const frontStartU = Math.floor(CW * 0.305);
    const frontEndU = Math.ceil(CW * 0.695);
    const stripW = (frontEndU - frontStartU) / strips;
    const syTop = 73 * syScale;
    const syH = 394 * syScale;

    for (let i = 0; i < strips; i++) {
      const dstX = frontStartU + i * stripW;
      const phi = ((dstX + stripW * 0.5) / CW - 0.5) * Math.PI * 2;
      const sx = cx + rx * Math.sin(phi) - 0.75 * sxScale;
      ctx.drawImage(img, sx, syTop, 1.5 * sxScale, syH, dstX, 0, stripW + 0.6, CH);
    }
  }

  // Draw classical Indian miniature arch & lotus mandala on back center
  drawBackHeritageMotif(ctx, CW, CH, cfg.accentHex, cfg.goldHex);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.anisotropy = 16;
  tex.needsUpdate = true;
  return tex;
}

function createBrushedMetalMaps(): {
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
} {
  const w = 512;
  const h = 256;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = w;
  bumpCanvas.height = h;
  const bCtx = bumpCanvas.getContext('2d')!;
  const bImg = bCtx.createImageData(w, h);

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = w;
  roughCanvas.height = h;
  const rCtx = roughCanvas.getContext('2d')!;
  const rImg = rCtx.createImageData(w, h);

  // Deterministic brushed line values per row
  const rowBase = new Float32Array(h);
  for (let y = 0; y < h; y++) {
    const s1 = Math.sin(y * 1.73 + 0.4) * 0.4;
    const s2 = Math.sin(y * 5.17 + 1.9) * 0.35;
    const s3 = Math.sin(y * 13.31 + 3.1) * 0.25;
    rowBase[y] = s1 + s2 + s3;
  }

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      // Seamless horizontal harmonics along circumference
      const theta = (x / w) * Math.PI * 2;
      const wave =
        Math.sin(theta * 3 + y * 0.7) * 0.25 +
        Math.sin(theta * 7 - y * 1.3) * 0.18 +
        Math.cos(theta * 13 + y * 2.9) * 0.12;

      const streak = rowBase[y] * 0.7 + wave;
      const bVal = THREE.MathUtils.clamp(Math.round(128 + streak * 46), 0, 255);
      // Roughness centered around 0.27 (69/255)
      const rVal = THREE.MathUtils.clamp(Math.round(70 - streak * 16), 38, 115);

      const idx = (y * w + x) * 4;
      bImg.data[idx] = bVal;
      bImg.data[idx + 1] = bVal;
      bImg.data[idx + 2] = bVal;
      bImg.data[idx + 3] = 255;

      rImg.data[idx] = rVal;
      rImg.data[idx + 1] = rVal;
      rImg.data[idx + 2] = rVal;
      rImg.data[idx + 3] = 255;
    }
  }

  bCtx.putImageData(bImg, 0, 0);
  rCtx.putImageData(rImg, 0, 0);

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(3, 2);
  bumpMap.needsUpdate = true;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(3, 2);
  roughnessMap.needsUpdate = true;

  return { bumpMap, roughnessMap };
}

function createHandmadePaperBumpMap(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const img = ctx.createImageData(size, size);

  for (let y = 0; y < size; y++) {
    const ty = (y / size) * Math.PI * 2;
    for (let x = 0; x < size; x++) {
      const tx = (x / size) * Math.PI * 2;
      const weave =
        Math.sin(tx * 29) * Math.cos(ty * 23) * 0.3 +
        Math.sin(tx * 61 + ty * 47) * 0.22 +
        Math.cos(tx * 17 - ty * 53) * 0.22;
      const hash = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
      const micro = (hash - Math.floor(hash) - 0.5) * 0.45;

      const val = THREE.MathUtils.clamp(Math.round(128 + (weave + micro) * 34), 0, 255);
      const idx = (y * size + x) * 4;
      img.data[idx] = val;
      img.data[idx + 1] = val;
      img.data[idx + 2] = val;
      img.data[idx + 3] = 255;
    }
  }

  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 3);
  tex.needsUpdate = true;
  return tex;
}

function createSlipLidGeometry(): THREE.LatheGeometry {
  // Profile ordered so normals face outward (+Z on outer wall, +Y on top deck, -Y on lower lip)
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(0.454, 0.833),
    new THREE.Vector2(0.458, 0.822),
    new THREE.Vector2(0.466, 0.819),
    new THREE.Vector2(0.4715, 0.826),
    new THREE.Vector2(0.468, 0.834),
    new THREE.Vector2(0.464, 0.839),
    new THREE.Vector2(0.464, 0.985),
    new THREE.Vector2(0.4625, 0.994),
    new THREE.Vector2(0.4575, 0.999),
    new THREE.Vector2(0.450, 1.0),
    new THREE.Vector2(0.443, 0.997),
    new THREE.Vector2(0.438, 0.991),
    new THREE.Vector2(0.388, 0.991),
    new THREE.Vector2(0.381, 0.9935),
    new THREE.Vector2(0.371, 0.9935),
    new THREE.Vector2(0.364, 0.991),
    new THREE.Vector2(0.0, 0.9918),
  ];
  const geo = new THREE.LatheGeometry(pts, 96);
  geo.computeVertexNormals();
  return geo;
}

function createBaseRimGeometry(): THREE.LatheGeometry {
  // Profile ordered from bottom center outward (-Y normals) then up outer double-seamed chime (+Z normals)
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(0.0, -0.984),
    new THREE.Vector2(0.255, -0.984),
    new THREE.Vector2(0.266, -0.9875),
    new THREE.Vector2(0.28, -0.9875),
    new THREE.Vector2(0.291, -0.984),
    new THREE.Vector2(0.425, -0.984),
    new THREE.Vector2(0.437, -0.996),
    new THREE.Vector2(0.446, -1.0),
    new THREE.Vector2(0.455, -0.999),
    new THREE.Vector2(0.4615, -0.992),
    new THREE.Vector2(0.457, -0.983),
    new THREE.Vector2(0.4585, -0.974),
    new THREE.Vector2(0.4555, -0.964),
    new THREE.Vector2(0.452, -0.961),
  ];
  const geo = new THREE.LatheGeometry(pts, 96);
  geo.computeVertexNormals();
  return geo;
}

export function Custom3d(): React.ReactElement {
  const uploadedTexture = useTexture(CLIENT_IMAGE_URL);

  const {
    labelTextures,
    paperBumpMap,
    metalBumpMap,
    metalRoughnessMap,
    labelBodyGeo,
    innerCoreGeo,
    lidGeo,
    baseGeo,
  } = useMemo(() => {
    const img = uploadedTexture.image as HTMLImageElement;
    const srcW = img.naturalWidth || img.width || 768;
    const srcH = img.naturalHeight || img.height || 512;

    let srcData: Uint8ClampedArray | null = null;
    try {
      const offCanvas = document.createElement('canvas');
      offCanvas.width = srcW;
      offCanvas.height = srcH;
      const offCtx = offCanvas.getContext('2d');
      if (offCtx) {
        offCtx.drawImage(img, 0, 0, srcW, srcH);
        srcData = offCtx.getImageData(0, 0, srcW, srcH).data;
      }
    } catch {
      srcData = null;
    }

    const builtLabels = TIN_CONFIGS.map((cfg) =>
      buildTinLabelTexture(img, srcData, srcW, srcH, cfg)
    );

    const paperBump = createHandmadePaperBumpMap();
    const { bumpMap: mBump, roughnessMap: mRough } = createBrushedMetalMaps();

    // Seam positioned at back (-Z) via thetaStart = Math.PI so front (+Z) sits cleanly at uv.x = 0.5
    const bodyGeo = new THREE.CylinderGeometry(
      0.455,
      0.455,
      1.796,
      96,
      1,
      true,
      Math.PI,
      Math.PI * 2
    );
    const coreGeo = new THREE.CylinderGeometry(0.453, 0.453, 1.82, 48);
    const slipLidGeo = createSlipLidGeometry();
    const bottomRimGeo = createBaseRimGeometry();

    return {
      labelTextures: builtLabels,
      paperBumpMap: paperBump,
      metalBumpMap: mBump,
      metalRoughnessMap: mRough,
      labelBodyGeo: bodyGeo,
      innerCoreGeo: coreGeo,
      lidGeo: slipLidGeo,
      baseGeo: bottomRimGeo,
    };
  }, [uploadedTexture]);

  useEffect(() => {
    return () => {
      labelTextures.forEach((t) => t.dispose());
      paperBumpMap.dispose();
      metalBumpMap.dispose();
      metalRoughnessMap.dispose();
      labelBodyGeo.dispose();
      innerCoreGeo.dispose();
      lidGeo.dispose();
      baseGeo.dispose();
    };
  }, [
    labelTextures,
    paperBumpMap,
    metalBumpMap,
    metalRoughnessMap,
    labelBodyGeo,
    innerCoreGeo,
    lidGeo,
    baseGeo,
  ]);

  return (
    <group name="rasveda_spice_canister_collection">
      {TIN_CONFIGS.map((tin, idx) => (
        <group
          key={tin.id}
          name={`rasveda_${tin.id}_canister`}
          position={[tin.positionX, 0, 0]}
        >
          {/* Inner metallic canister wall */}
          <mesh
            name={`${tin.id}_inner_tin_core`}
            geometry={innerCoreGeo}
            position={[0, -0.065, 0]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial
              name={`${tin.id}_inner_tinplate_gold`}
              color="#C89B4B"
              metalness={0.85}
              roughness={0.34}
            />
          </mesh>

          {/* Wrapped handmade paper spice label */}
          <mesh
            name={`${tin.id}_paper_label_body`}
            geometry={labelBodyGeo}
            position={[0, -0.067, 0]}
            castShadow
            receiveShadow
          >
            <meshPhysicalMaterial
              name={tin.materialName}
              map={labelTextures[idx]}
              bumpMap={paperBumpMap}
              bumpScale={0.0018}
              roughness={0.64}
              metalness={0.02}
              clearcoat={0.06}
              clearcoatRoughness={0.58}
            />
          </mesh>

          {/* Brushed antique-gold slip-on lid with rolled bottom bead */}
          <mesh
            name={`${tin.id}_brushed_gold_lid`}
            geometry={lidGeo}
            castShadow
            receiveShadow
          >
            <meshPhysicalMaterial
              name={`${tin.id}_lid_brushed_antique_gold`}
              color="#D7AD5E"
              metalness={0.9}
              roughness={1.0}
              roughnessMap={metalRoughnessMap}
              bumpMap={metalBumpMap}
              bumpScale={0.0016}
              clearcoat={0.16}
              clearcoatRoughness={0.24}
            />
          </mesh>

          {/* Seamed antique-gold base chime & stamped underside */}
          <mesh
            name={`${tin.id}_brushed_gold_base_rim`}
            geometry={baseGeo}
            castShadow
            receiveShadow
          >
            <meshPhysicalMaterial
              name={`${tin.id}_base_brushed_antique_gold`}
              color="#D4A858"
              metalness={0.9}
              roughness={1.0}
              roughnessMap={metalRoughnessMap}
              bumpMap={metalBumpMap}
              bumpScale={0.0015}
              clearcoat={0.14}
              clearcoatRoughness={0.26}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export default Custom3d;
