// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: blue; icon-glyph: sf:wand.and.stars;
/**
 * Solar time widget
 * v1.0
 * --- CONFIGURATION ---
 * Default primary clock: "apparent" or "mean"
 * Override per widget via Home Screen -> Edit Widget -> Parameter
 */
const DEFAULT_PRIMARY = "apparent";

// Size to preview in-app AND to update when triggered by Shortcuts:
// "small", "medium", "large", or "accessoryRectangular"
const PREVIEW_FAMILY = "medium";

// --- 1. GET & CACHE HIGH-ACCURACY COORDINATES ---
async function getCoordinates() {
  const fm = FileManager.local();
  const libPath = fm.joinPath(fm.libraryDirectory(), "solar-coords.json");
  const legacyCachePath = fm.joinPath(fm.cacheDirectory(), "solar-coords.json");
  let cached = null;

  for (const path of [libPath, legacyCachePath]) {
    if (fm.fileExists(path)) {
      try {
        cached = JSON.parse(fm.readString(path));
        if (cached && typeof cached.lat === "number" && typeof cached.lon === "number") {
          break;
        }
      } catch (e) {}
    }
  }

  // Use saved coordinates immediately during background/Shortcut refreshes
  const isBackground = config.runsInWidget || config.runsWithSiri;
  if (isBackground && cached) {
    if (!fm.fileExists(libPath)) {
      fm.writeString(libPath, JSON.stringify(cached));
    }
    return cached;
  }

  try {
    Location.setAccuracyToTenMeters();
    const loc = await Location.current();
    const coords = { lat: loc.latitude, lon: loc.longitude };
    fm.writeString(libPath, JSON.stringify(coords));
    return coords;
  } catch (e) {
    return cached || { lat: 40.730610, lon: -73.935242 };
  }
}

// --- 2. SOLAR TIME, EQUATION OF TIME & SUNRISE/SUNSET MATH ---
function deg2rad(deg) {
  return (deg * Math.PI) / 180;
}

function rad2deg(rad) {
  return (rad * 180) / Math.PI;
}

function getMidnightAnchor(utcMs, shiftedMs) {
  const d = new Date(shiftedMs);
  const elapsedMs =
    (d.getUTCHours() * 3600 +
      d.getUTCMinutes() * 60 +
      d.getUTCSeconds()) *
      1000 +
    d.getUTCMilliseconds();

  const midnight = new Date(utcMs - elapsedMs);
  const nextMidnight = new Date(midnight.getTime() + 86400000);
  return { midnight, nextMidnight };
}

function getSunPosition(jd) {
  const t = (jd - 2451545.0) / 36525.0;

  const l0 = (280.46646 + t * (36000.76983 + t * 0.0003032)) % 360;
  const m = 357.52911 + t * (35999.05029 - 0.0001537 * t);
  const e = 0.016708634 - t * (0.000042037 + 0.0000001267 * t);
  const eps0 =
    23 + (26 + (21.448 - t * (46.815 + t * (0.00059 - t * 0.001813))) / 60) / 60;
  const omega = 125.04 - 1934.136 * t;
  const eps = eps0 + 0.00256 * Math.cos(deg2rad(omega));

  const y = Math.tan(deg2rad(eps / 2)) ** 2;
  const l0Rad = deg2rad(l0);
  const mRad = deg2rad(m);

  const eotMinutes =
    4 *
    rad2deg(
      y * Math.sin(2 * l0Rad) -
        2 * e * Math.sin(mRad) +
        4 * e * y * Math.sin(mRad) * Math.cos(2 * l0Rad) -
        0.5 * y * y * Math.sin(4 * l0Rad) -
        1.25 * e * e * Math.sin(2 * mRad)
    );

  const eqCenter =
    Math.sin(mRad) * (1.914602 - t * (0.004817 + 0.000014 * t)) +
    Math.sin(2 * mRad) * (0.019993 - 0.000101 * t) +
    Math.sin(3 * mRad) * 0.000289;
  const trueLon = l0 + eqCenter;
  const appLon = trueLon - 0.00569 - 0.00478 * Math.sin(deg2rad(omega));
  const declinationRad = Math.asin(
    Math.sin(deg2rad(eps)) * Math.sin(deg2rad(appLon))
  );

  return { eotMinutes, declinationRad };
}

function calculateSolarMetrics(lat, lon, now = new Date()) {
  const utcMs = now.getTime();
  const jdNow = utcMs / 86400000 + 2440587.5;
  const { eotMinutes } = getSunPosition(jdNow);

  const lonOffsetMs = lon * 4 * 60000;
  const meanSolarMs = utcMs + lonOffsetMs;
  const apparentSolarMs = meanSolarMs + eotMinutes * 60000;

  const apparentAnchors = getMidnightAnchor(utcMs, apparentSolarMs);
  const meanAnchors = getMidnightAnchor(utcMs, meanSolarMs);

  const localNoonAsUTC = Date.UTC(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
    12,
    0,
    0
  );
  const solarNoonDate = new Date(
    localNoonAsUTC - (lon * 4 + eotMinutes) * 60000
  );

  const jdNoon = solarNoonDate.getTime() / 86400000 + 2440587.5;
  const { declinationRad } = getSunPosition(jdNoon);

  const latRad = deg2rad(lat);
  const zenithRad = deg2rad(90.833);
  const cosHourAngle =
    (Math.cos(zenithRad) - Math.sin(latRad) * Math.sin(declinationRad)) /
    (Math.cos(latRad) * Math.cos(declinationRad));

  let sunriseDate = null;
  let sunsetDate = null;

  if (cosHourAngle >= -1 && cosHourAngle <= 1) {
    const hourAngleDeg = rad2deg(Math.acos(cosHourAngle));
    sunriseDate = new Date(solarNoonDate.getTime() - hourAngleDeg * 4 * 60000);
    sunsetDate = new Date(solarNoonDate.getTime() + hourAngleDeg * 4 * 60000);
  }

  return {
    apparentMidnight: apparentAnchors.midnight,
    nextApparentMidnight: apparentAnchors.nextMidnight,
    meanMidnight: meanAnchors.midnight,
    nextMeanMidnight: meanAnchors.nextMidnight,
    eotMinutes,
    solarNoonDate,
    sunriseDate,
    sunsetDate
  };
}

// Horizontal row helpers for Small widget
function addStatRow(parent, labelText, valueText, fontSize) {
  const row = parent.addStack();
  row.layoutHorizontally();
  row.centerAlignContent();

  const k = row.addText(labelText);
  k.font = Font.mediumSystemFont(fontSize);
  k.textColor = new Color("#9CA3AF");
  k.lineLimit = 1;

  row.addSpacer();

  const v = row.addText(valueText);
  v.font = new Font("Menlo-Bold", fontSize);
  v.textColor = Color.white();
  v.lineLimit = 1;
  v.minimumScaleFactor = 0.85;
}

function addTimerRow(parent, labelText, anchorDate, fontSize, boxWidth) {
  const row = parent.addStack();
  row.layoutHorizontally();
  row.centerAlignContent();

  const k = row.addText(labelText);
  k.font = Font.mediumSystemFont(fontSize);
  k.textColor = new Color("#9CA3AF");
  k.lineLimit = 1;

  row.addSpacer();

  const timerBox = row.addStack();
  timerBox.size = new Size(boxWidth, 0);

  const v = timerBox.addDate(anchorDate);
  v.applyTimerStyle();
  v.font = new Font("Menlo-Bold", fontSize);
  v.textColor = Color.white();
  v.lineLimit = 1;
  v.minimumScaleFactor = 0.85;
}

// Identical left-pinned row stacks for aligned Medium columns
function addStatBlock(parent, labelText, valueText, colWidth) {
  const labelRow = parent.addStack();
  labelRow.layoutHorizontally();
  labelRow.size = new Size(colWidth, 0);

  const k = labelRow.addText(labelText.toUpperCase());
  k.font = Font.boldSystemFont(7.5);
  k.textColor = new Color("#9CA3AF");
  k.lineLimit = 1;
  k.leftAlignText();

  labelRow.addSpacer();

  parent.addSpacer(1);

  const valRow = parent.addStack();
  valRow.layoutHorizontally();
  valRow.size = new Size(colWidth, 0);

  const v = valRow.addText(valueText);
  v.font = new Font("Menlo-Bold", 10.5);
  v.textColor = Color.white();
  v.lineLimit = 1;
  v.minimumScaleFactor = 0.85;
  v.leftAlignText();

  valRow.addSpacer();
}

function addTimerBlock(parent, labelText, anchorDate, colWidth) {
  const labelRow = parent.addStack();
  labelRow.layoutHorizontally();
  labelRow.size = new Size(colWidth, 0);

  const k = labelRow.addText(labelText.toUpperCase());
  k.font = Font.boldSystemFont(7.5);
  k.textColor = new Color("#9CA3AF");
  k.lineLimit = 1;
  k.leftAlignText();

  labelRow.addSpacer();

  parent.addSpacer(1);

  const timerRow = parent.addStack();
  timerRow.layoutHorizontally();
  timerRow.size = new Size(colWidth, 0);

  const v = timerRow.addDate(anchorDate);
  v.applyTimerStyle();
  v.font = new Font("Menlo-Bold", 10.5);
  v.textColor = Color.white();
  v.lineLimit = 1;
  v.minimumScaleFactor = 0.85;
  v.leftAlignText();

  timerRow.addSpacer();
}

// --- 3. RESOLVE PRIMARY MODE & BUILD WIDGET ---
const coords = await getCoordinates();
const solar = calculateSolarMetrics(coords.lat, coords.lon, new Date());
const family = config.runsInWidget ? config.widgetFamily : PREVIEW_FAMILY;

const rawParam = (args.widgetParameter || DEFAULT_PRIMARY).trim().toLowerCase();
const isMeanPrimary = rawParam === "mean";

const primaryMidnight = isMeanPrimary ? solar.meanMidnight : solar.apparentMidnight;
const primaryHeader = isMeanPrimary ? "MEAN SOLAR" : "SOLAR TIME";
const primarySub = isMeanPrimary ? "Mean (Live)" : "Apparent (Live)";

const secondaryMidnight = isMeanPrimary ? solar.apparentMidnight : solar.meanMidnight;
const secondaryLabel = isMeanPrimary ? "Apparent" : "Mean Solar";

const timeFmt = new DateFormatter();
timeFmt.useNoDateStyle();
timeFmt.useShortTimeStyle();
const noonStr = timeFmt.string(solar.solarNoonDate);
const sunriseStr = solar.sunriseDate ? timeFmt.string(solar.sunriseDate) : "--:--";
const sunsetStr = solar.sunsetDate ? timeFmt.string(solar.sunsetDate) : "--:--";

const eotSign = solar.eotMinutes >= 0 ? "+" : "";
const eotCompact = `${eotSign}${solar.eotMinutes.toFixed(1)}m`;
const eotFull = `${eotSign}${solar.eotMinutes.toFixed(1)} min`;
const lonDir = coords.lon >= 0 ? "E" : "W";
const lonStr = `${Math.abs(coords.lon).toFixed(2)}° ${lonDir}`;

const widget = new ListWidget();
// Tapping the widget forces an immediate recalculation and refresh
widget.url = URLScheme.forRunningScript();
widget.refreshAfterDate = new Date(
  Math.min(
    solar.nextApparentMidnight.getTime(),
    solar.nextMeanMidnight.getTime()
  )
);

if (family === "accessoryInline") {
  const sym = SFSymbol.named("sun.max.fill");
  const icon = widget.addImage(sym.image);
  icon.imageSize = new Size(12, 12);

  const inlineTimer = widget.addDate(primaryMidnight);
  inlineTimer.applyTimerStyle();
} else if (family === "accessoryRectangular") {
  widget.setPadding(2, 4, 2, 4);

  const topRow = widget.addStack();
  topRow.layoutHorizontally();
  topRow.centerAlignContent();

  const sym = SFSymbol.named("sun.max.fill");
  sym.applyFont(Font.boldSystemFont(11));
  const icon = topRow.addImage(sym.image);
  icon.imageSize = new Size(11, 11);

  topRow.addSpacer(4);

  const title = topRow.addText(primaryHeader);
  title.font = Font.boldSystemFont(10);

  const timer = widget.addDate(primaryMidnight);
  timer.applyTimerStyle();
  timer.font = new Font("Menlo-Bold", 20);
  timer.lineLimit = 1;
  timer.minimumScaleFactor = 0.7;

  const meta = widget.addText(`Noon ${noonStr} · ${eotCompact}`);
  meta.font = Font.mediumSystemFont(11);
  meta.textOpacity = 0.85;
  meta.lineLimit = 1;
  meta.minimumScaleFactor = 0.8;
} else if (family === "medium" || family === "large") {
  // Medium (4x2) Home Screen Layout: Primary Clock | Divider | 2 Aligned Stat Columns
  const bg = new LinearGradient();
  bg.colors = [new Color("#1A1423"), new Color("#2E1F27")];
  bg.locations = [0.0, 1.0];
  widget.backgroundGradient = bg;
  widget.setPadding(12, 12, 12, 12);

  const mainStack = widget.addStack();
  mainStack.layoutHorizontally();
  mainStack.centerAlignContent();

  // Column 1: Primary Live Solar Clock
  const leftCol = mainStack.addStack();
  leftCol.layoutVertically();
  leftCol.size = new Size(98, 0);

  const headerRow = leftCol.addStack();
  headerRow.layoutHorizontally();
  headerRow.centerAlignContent();
  headerRow.size = new Size(98, 0);

  const sunSym = SFSymbol.named("sun.max.fill");
  sunSym.applyFont(Font.systemFont(11));
  const sunIcon = headerRow.addImage(sunSym.image);
  sunIcon.imageSize = new Size(11, 11);
  sunIcon.tintColor = new Color("#FBBF24");

  headerRow.addSpacer(4);

  const label = headerRow.addText(primaryHeader);
  label.font = Font.boldSystemFont(9);
  label.textColor = new Color("#FCD34D");
  label.lineLimit = 1;
  label.leftAlignText();

  headerRow.addSpacer();

  leftCol.addSpacer(6);

  const primaryTimerBox = leftCol.addStack();
  primaryTimerBox.layoutHorizontally();
  primaryTimerBox.size = new Size(98, 0);

  const liveTimer = primaryTimerBox.addDate(primaryMidnight);
  liveTimer.applyTimerStyle();
  liveTimer.font = new Font("Menlo-Bold", 18.5);
  liveTimer.textColor = Color.white();
  liveTimer.lineLimit = 1;
  liveTimer.minimumScaleFactor = 0.75;
  liveTimer.leftAlignText();

  primaryTimerBox.addSpacer();

  leftCol.addSpacer(4);

  const subRow = leftCol.addStack();
  subRow.layoutHorizontally();
  subRow.size = new Size(98, 0);

  const subLabel = subRow.addText(primarySub);
  subLabel.font = Font.mediumSystemFont(9.5);
  subLabel.textColor = new Color("#D1D5DB");
  subLabel.lineLimit = 1;
  subLabel.leftAlignText();

  subRow.addSpacer();

  mainStack.addSpacer();

  const divider = mainStack.addStack();
  divider.size = new Size(1, 96);
  divider.backgroundColor = new Color("#FFFFFF", 0.15);

  mainStack.addSpacer();

  // Column 2: Secondary Clock, Solar Noon, Equation of Time
  const midCol = mainStack.addStack();
  midCol.layoutVertically();
  midCol.size = new Size(76, 0);

  addTimerBlock(midCol, secondaryLabel, secondaryMidnight, 76);
  midCol.addSpacer(7);
  addStatBlock(midCol, "Solar Noon", noonStr, 76);
  midCol.addSpacer(7);
  addStatBlock(midCol, "Eq. of Time", eotFull, 76);

  mainStack.addSpacer();

  // Column 3: Sunrise, Sunset, Longitude
  const rightCol = mainStack.addStack();
  rightCol.layoutVertically();
  rightCol.size = new Size(74, 0);

  addStatBlock(rightCol, "Sunrise", sunriseStr, 74);
  rightCol.addSpacer(7);
  addStatBlock(rightCol, "Sunset", sunsetStr, 74);
  rightCol.addSpacer(7);
  addStatBlock(rightCol, "Longitude", lonStr, 74);
} else {
  // Compact Small (2x2) Home Screen Layout
  const bg = new LinearGradient();
  bg.colors = [new Color("#1A1423"), new Color("#2E1F27")];
  bg.locations = [0.0, 1.0];
  widget.backgroundGradient = bg;
  widget.setPadding(10, 12, 10, 12);

  const headerRow = widget.addStack();
  headerRow.layoutHorizontally();
  headerRow.centerAlignContent();

  const sunSym = SFSymbol.named("sun.max.fill");
  sunSym.applyFont(Font.systemFont(11));
  const sunIcon = headerRow.addImage(sunSym.image);
  sunIcon.imageSize = new Size(11, 11);
  sunIcon.tintColor = new Color("#FBBF24");

  headerRow.addSpacer(4);

  const label = headerRow.addText(primaryHeader);
  label.font = Font.boldSystemFont(9.5);
  label.textColor = new Color("#FCD34D");

  widget.addSpacer(3);

  const liveTimer = widget.addDate(primaryMidnight);
  liveTimer.applyTimerStyle();
  liveTimer.font = new Font("Menlo-Bold", 19.5);
  liveTimer.textColor = Color.white();
  liveTimer.lineLimit = 1;
  liveTimer.minimumScaleFactor = 0.7;

  widget.addSpacer(1);

  const subLabel = widget.addText(primarySub);
  subLabel.font = Font.mediumSystemFont(9);
  subLabel.textColor = new Color("#D1D5DB");

  widget.addSpacer(5);

  const divider = widget.addStack();
  divider.size = new Size(0, 1);
  divider.backgroundColor = new Color("#FFFFFF", 0.15);

  widget.addSpacer(5);

  addTimerRow(widget, secondaryLabel, secondaryMidnight, 9.5, 47);
  widget.addSpacer(2);
  addStatRow(widget, "Solar Noon", noonStr, 9.5);
  widget.addSpacer(2);
  addStatRow(widget, "Eq. Time", eotCompact, 9.5);
  widget.addSpacer(2);
  addStatRow(widget, "Longitude", lonStr, 9.5);
}

if (config.runsInWidget || config.runsFromHomeScreen || config.runsWithSiri) {
  Script.setWidget(widget);
} else if (PREVIEW_FAMILY === "medium") {
  await widget.presentMedium();
} else if (PREVIEW_FAMILY === "large") {
  await widget.presentLarge();
} else if (PREVIEW_FAMILY === "accessoryRectangular") {
  await widget.presentAccessoryRectangular();
} else {
  await widget.presentSmall();
}

Script.complete();
