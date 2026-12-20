import {CanvasTexture, LinearFilter, MathUtils, SRGBColorSpace} from "three";
import type {DeviceStory} from "./device-story";

type Point = [number, number];

const tabletSize = [1200, 900] as const;
const chatSize = [1200, 788] as const;
const artboard = {x: 306, y: 170, w: 588, h: 577};
const colors = ["#c59cf5", "#92bddf", "#ffae91"];

// The same points drive the ink on the display and the position of the 3D nib.
const strokes: Point[][] = [
  [[331, 215], [343, 198], [365, 190], [828, 190], [849, 197], [860, 215],
    [860, 694], [849, 713], [827, 720], [369, 720], [345, 713], [333, 695], [331, 215]],
  [[331, 269], [860, 269]],
  [[377, 327], [463, 327]],
  [[382, 407], [427, 407], [434, 414], [434, 493], [427, 500], [382, 500], [375, 493], [375, 414], [382, 407]],
  [[483, 564], [530, 529], [568, 545], [624, 465], [662, 483], [714, 408], [761, 428], [818, 349]],
  [[481, 622], [570, 622], [584, 635], [584, 664], [572, 675], [481, 675], [469, 664], [469, 634], [481, 622]]
];

export const tabletTextureSize = tabletSize;

export function inkSegments(progress: number) {
  const count = strokes.length;
  const position = MathUtils.clamp(progress, 0, 0.99999) * count;
  const index = Math.floor(position);
  const fraction = Math.min(1, (position - index) / 0.89);
  const path = strokes[index];
  const distance = path.slice(1).map(([x, y], i) => Math.hypot(x - path[i][0], y - path[i][1]));
  let rest = fraction * distance.reduce((total, current) => total + current, 0);
  const segment = [path[0]];
  for (let i = 0; i < distance.length; i++) {
    if (rest <= distance[i]) {
      const along = rest / distance[i];
      segment.push([
        MathUtils.lerp(path[i][0], path[i + 1][0], along),
        MathUtils.lerp(path[i][1], path[i + 1][1], along)
      ]);
      break;
    }
    segment.push(path[i + 1]);
    rest -= distance[i];
  }

  return {paths: [...strokes.slice(0, index), segment], tip: segment[segment.length - 1], lift: fraction === 1};
}

function screenCanvas(width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) throw Error("Canvas 2D is unavailable");

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.minFilter = LinearFilter;
  texture.magFilter = LinearFilter;
  texture.generateMipmaps = false;
  texture.anisotropy = 4;
  return {context, texture};
}

function rounded(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, radius: number, color: string) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, radius);
  ctx.fill();
}

function font(ctx: CanvasRenderingContext2D, size: number, weight: number) {
  ctx.font = `${weight} ${size}px ${ctx.canvas.style.fontFamily}`;
}

function wrap(ctx: CanvasRenderingContext2D, text: string, width: number) {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(" ")) {
    if (line && ctx.measureText(`${line} ${word}`).width > width) {
      lines.push(line);
      line = word;
    } else {
      line = line ? `${line} ${word}` : word;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function drawChat(ctx: CanvasRenderingContext2D, story: DeviceStory, progress: number) {
  const [width, height] = chatSize;
  const rtl = story.direction === "rtl";
  ctx.direction = story.direction;
  ctx.textAlign = rtl ? "right" : "left";
  ctx.fillStyle = "#191820";
  ctx.fillRect(0, 0, width, height);

  const edge = rtl ? width - 65 : 65;
  ctx.fillStyle = "#f9f0e9";
  font(ctx, 48, 720);
  ctx.fillText(story.inbox, edge, 100);
  ctx.fillStyle = "#393541";
  ctx.fillRect(65, 125, width - 130, 2);

  const blockX = rtl ? 136 : 90;
  const textX = rtl ? width - 112 : 137;
  story.briefs.forEach((brief, index) => {
    const start = [0.105, 0.235, 0.36][index];
    const enter = MathUtils.smoothstep(progress, start, start + 0.07);
    if (enter === 0) return;
    const top = 149 + index * 190 + (1 - enter) * 24;
    ctx.globalAlpha = enter;
    rounded(ctx, blockX, top, 974, 164, 23, index === 2 ? "#383044" : "#2b2833");
    ctx.fillStyle = colors[index];
    rounded(ctx, rtl ? blockX + 960 : blockX, top + 23, 7, 117, 3.5, colors[index]);
    font(ctx, 28, 720);
    ctx.fillText(story.senders[index], textX, top + 46);
    ctx.fillStyle = "#faf4f1";
    font(ctx, 42, 530);
    wrap(ctx, brief, 874).forEach((line, lineIndex) => {
      ctx.fillText(line, textX, top + 99 + lineIndex * 49);
    });
    ctx.globalAlpha = 1;
  });

  // The screen geometry has a continuous bezel. The notch stays within its black glass.
  rounded(ctx, width / 2 - 54, -9, 108, 36, 12, "#0b0b10");
}

function drawTablet(ctx: CanvasRenderingContext2D, story: DeviceStory, progress: number, designAlpha: number, design?: HTMLImageElement) {
  const [width, height] = tabletSize;
  ctx.direction = story.direction;
  ctx.textAlign = story.direction === "rtl" ? "right" : "left";
  ctx.fillStyle = "#e7dcd3";
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = "#27202d";
  ctx.fillRect(0, 0, width, 107);
  const textX = story.direction === "rtl" ? width - 50 : 50;
  ctx.fillStyle = "#f8f2ed";
  font(ctx, 44, 700);
  ctx.fillText(story.workspace, textX, 70);

  ctx.textAlign = "center";
  ctx.fillStyle = "#807278";
  font(ctx, 34, 610);
  ctx.fillText(designAlpha > 0.6 ? story.preview : story.sketch, width / 2, 846);

  const paper = ctx.createLinearGradient(0, 160, width, height);
  paper.addColorStop(0, "#fff8ef");
  paper.addColorStop(1, "#f9ecdf");
  ctx.fillStyle = paper;
  ctx.beginPath();
  ctx.roundRect(artboard.x, artboard.y, artboard.w, artboard.h, 12);
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.strokeStyle = "#e8d9d2";
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = artboard.x + 26; x < artboard.x + artboard.w; x += 26) {
    ctx.moveTo(x, artboard.y);
    ctx.lineTo(x, artboard.y + artboard.h);
  }
  for (let y = artboard.y + 26; y < artboard.y + artboard.h; y += 26) {
    ctx.moveTo(artboard.x, y);
    ctx.lineTo(artboard.x + artboard.w, y);
  }
  ctx.stroke();
  ctx.restore();

  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.lineWidth = 5;
  ctx.strokeStyle = "#ab625d";
  for (const path of inkSegments(progress).paths) {
    ctx.beginPath();
    path.forEach(([x, y], i) => i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y));
    ctx.stroke();
  }

  if (designAlpha > 0 && design) {
    const drawWidth = 978;
    const drawHeight = drawWidth * design.naturalHeight / design.naturalWidth;
    const drawX = (width - drawWidth) / 2;
    const drawY = 138;
    ctx.save();
    ctx.globalAlpha = designAlpha;
    ctx.fillStyle = "#e7dcd3";
    ctx.fillRect(0, 108, width, 694);
    ctx.beginPath();
    ctx.roundRect(drawX, drawY, drawWidth, Math.min(drawHeight, 638), 20);
    ctx.clip();
    ctx.drawImage(design, drawX, drawY, drawWidth, drawHeight);
    ctx.restore();
  }
}

export function deviceScreens(story: DeviceStory, onImageReady: () => void) {
  const laptop = screenCanvas(...chatSize);
  const tablet = screenCanvas(...tabletSize);
  const fontFamily = getComputedStyle(document.body).fontFamily;
  laptop.context.canvas.style.fontFamily = fontFamily;
  tablet.context.canvas.style.fontFamily = fontFamily;
  const design = new Image();
  let requestedImage = false;
  let imageReady = false;
  let disposed = false;
  let previousChat = -1;
  let previousInk = -1;
  let previousDesign = -1;
  let previousImageReady = false;

  function prepareDesign() {
    if (requestedImage) return;
    requestedImage = true;
    design.src = story.screenshot.src;
    void design.decode().then(() => {
      if (disposed) return;
      imageReady = true;
      onImageReady();
    }, () => {});
  }

  function redrawLaptop(progress: number) {
    const chatFrame = Math.round(Math.min(progress, 0.44) * 140);
    if (chatFrame !== previousChat) {
      drawChat(laptop.context, story, chatFrame / 140);
      laptop.texture.needsUpdate = true;
      previousChat = chatFrame;
    }
  }

  function redrawTablet(ink: number, designAlpha: number) {
    const inkFrame = Math.round(ink * 130);
    const designFrame = Math.round(designAlpha * 42);
    if (inkFrame !== previousInk || designFrame !== previousDesign || imageReady !== previousImageReady) {
      drawTablet(tablet.context, story, inkFrame / 130, designFrame / 42, imageReady ? design : undefined);
      tablet.texture.needsUpdate = true;
      previousInk = inkFrame;
      previousDesign = designFrame;
      previousImageReady = imageReady;
    }
  }

  function refreshFonts() {
    previousChat = -1;
    previousInk = -1;
  }

  function dispose() {
    disposed = true;
    design.removeAttribute("src");
    laptop.texture.dispose();
    tablet.texture.dispose();
  }

  return {laptop: laptop.texture, tablet: tablet.texture, prepareDesign, redrawLaptop, redrawTablet, refreshFonts, dispose};
}
