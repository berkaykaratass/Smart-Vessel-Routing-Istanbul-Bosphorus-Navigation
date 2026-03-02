
import { Ship, ShipType, Alert, VtsAction } from '../types';
import { BOSPHORUS_PATH_POINTS, BRIDGE_ZONES } from '../constants';
import * as THREE from 'three';

export const straitCurve = new THREE.CatmullRomCurve3(BOSPHORUS_PATH_POINTS);
const CURVE_LENGTH = straitCurve.getLength();

const NAMES_PREFIX = ['M/V', 'MT', 'TGC', 'MSC', 'Maersk', 'IDO', 'TCG', 'SG'];
const NAMES_SUFFIX = ['Istanbul', 'Bosphorus', 'Marmara', 'Pearl', 'Voyager', 'Spirit', 'Yildiz', 'Poyraz'];

export const applyShipAction = (ship: Ship, action: VtsAction, allShips?: Ship[]): string => {
  switch (action) {
    case 'STOP':
      ship.speed = 0;
      ship.status = 'emergency';
      return 'STOP ENGINES IMMEDIATE';
    case 'RESUME':
      ship.speed = ship.type === ShipType.TANKER ? 7 : 10;
      ship.status = 'normal';
      return 'RESUME COURSE';
    case 'WARNING':
      ship.status = 'warning';
      ship.laneOffset = ship.direction === 'north' ? -40 : 40;
      return 'COURSE CORRECTION REQUIRED';
    case 'MAKE_WAY':
      // Professional "Makas" system / Clear Path
      if (allShips) {
        let clearedCount = 0;
        const shipProg = ship.pathProgress;
        const searchDist = 0.15; // roughly look ahead significant distance

        allShips.forEach(other => {
          if (other.id === ship.id) return;

          // Simple progress check for "ahead" based on direction
          let isAhead = false;
          const rawDist = Math.abs(other.pathProgress - shipProg);

          if (ship.direction === 'north') {
            isAhead = other.pathProgress > shipProg && rawDist < searchDist;
          } else {
            isAhead = other.pathProgress < shipProg && rawDist < searchDist;
          }

          // Also check opposite direction head-on
          const isOppositeHeadOn = ship.direction !== other.direction && rawDist < 0.10;

          if (isAhead || isOppositeHeadOn) {
            // FORCE YIELD: Push them to the opposite side of their current offset or just away from center
            // If they are near center, push them right.
            const yieldDir = other.laneOffset > 0 ? 40 : -40;
            other.laneOffset = yieldDir;
            other.status = 'warning';
            clearedCount++;
          }
        });
        return `TRAFFIC CLEARED: ${clearedCount} VESSELS DIVERTED`;
      }
      return 'TRAFFIC CLEARANCE INITIATED';
    case 'SILENCE':
      return 'RADIO SILENCE ACTIVE FOR SECTOR';
    default:
      return 'COMMAND ACKNOWLEDGED';
  }
};

export const generateRandomShip = (initialProgress?: number, existingShips?: Ship[]): Ship => {
  const rand = Math.random();
  let type = ShipType.CONTAINER;

  // Updated spawn probabilities to include Military and Police (increased for visibility)
  if (rand > 0.85) type = ShipType.MILITARY;
  else if (rand > 0.80) type = ShipType.POLICE;
  else if (rand > 0.82) type = ShipType.TANKER;
  else if (rand > 0.70) type = ShipType.PASSENGER;
  else if (rand > 0.50) type = ShipType.BOAT;

  const isSouthbound = Math.random() > 0.5;
  const progress = initialProgress !== undefined ? initialProgress : (isSouthbound ? 0.98 : 0.02);
  const point = straitCurve.getPointAt(progress);

  // Name override for Military/Police
  let namePrefix = NAMES_PREFIX[Math.floor(Math.random() * NAMES_PREFIX.length)];
  if (type === ShipType.MILITARY) namePrefix = 'TCG';
  if (type === ShipType.POLICE) namePrefix = 'SG';

  return {
    id: Math.random().toString(36).substr(2, 9),
    mmsi: Math.floor(200000000 + Math.random() * 90000000).toString(),
    name: `${namePrefix} ${NAMES_SUFFIX[Math.floor(Math.random() * NAMES_SUFFIX.length)]}`,
    type,
    position: { x: point.x, y: 0, z: point.z },
    geo: { lat: 41.0, lng: 29.0 },
    heading: 0,
    speed: type === ShipType.TANKER ? 6 + Math.random() * 1 : 10 + Math.random() * 2,
    flag: 'TR',
    destination: isSouthbound ? 'MARMARA' : 'BLACK SEA',
    hasPermission: true,
    priority: type === ShipType.TANKER || type === ShipType.MILITARY ? 8 : 1,
    size: (type === ShipType.BOAT || type === ShipType.POLICE) ? 'small' : 'large',
    status: 'normal',
    pathProgress: progress,
    direction: isSouthbound ? 'south' : 'north',
    height: type === ShipType.TANKER ? 45 : 20,
    draft: type === ShipType.TANKER ? 14 : 6,
    riskFactor: 0,
    laneOffset: (Math.random() - 0.5) * 12 // Reduced lane wandering for cleaner traffic
  };
};

export const updateShipPositionsRaw = (ships: Ship[], deltaTime: number) => {
  // Move Ships
  for (let i = 0; i < ships.length; i++) {
    const ship = ships[i];
    const moveStep = (ship.speed * deltaTime * 0.00018); // Slightly slower for better control

    let newProgress = ship.direction === 'north' ? ship.pathProgress + moveStep : ship.pathProgress - moveStep;
    if (newProgress > 1) newProgress = 0;
    if (newProgress < 0) newProgress = 1;

    const curvePoint = straitCurve.getPointAt(Math.max(0, Math.min(1, newProgress)));
    const tangent = straitCurve.getTangentAt(Math.max(0, Math.min(1, newProgress)));
    const pathNormal = new THREE.Vector3(-tangent.z, 0, tangent.x);

    const sideMultiplier = ship.direction === 'north' ? -1 : 1;
    const totalOffset = (95 * sideMultiplier) + ship.laneOffset; // Wider lane gap (95)

    curvePoint.add(pathNormal.multiplyScalar(totalOffset));

    const angle = Math.atan2(tangent.x, tangent.z);
    ship.heading = ((ship.direction === 'north' ? angle : angle + Math.PI) * 180 / Math.PI + 360) % 360;
    ship.pathProgress = newProgress;
    ship.position.x = curvePoint.x;
    ship.position.z = curvePoint.z;
  }

  // ULTRA-CALIBRATED RISK ANALYSIS v5 (NO FALSE POSITIVES)
  for (let i = 0; i < ships.length; i++) {
    const s1 = ships[i];
    let maxRisk = 0;

    for (let j = 0; j < ships.length; j++) {
      if (i === j) continue;
      const s2 = ships[j];

      // RULE 1: OPPOSITE DIRECTIONS = NEVER A RISK (Separated by 190 units)
      if (s1.direction !== s2.direction) continue;

      // RULE 2: CHECK PROGRESS DISTANCE
      const distOnPath = Math.abs(s1.pathProgress - s2.pathProgress) * CURVE_LENGTH;

      // BUFFER REDUCED TO 20: Only care if ships are within ~2 ship lengths
      if (distOnPath < 20) {
        // Check if they are in the same narrow corridor (laneOffset diff < 10)
        const lateralDist = Math.abs(s1.laneOffset - s2.laneOffset);

        if (lateralDist < 10) {
          // RULE 3: SPEED DIFFERENTIAL CHECK
          // If the ship IN FRONT is FASTER than the one behind, risk is effectively ZERO
          // because they are drifting apart.
          const isS1Behind = (s1.direction === 'north') ? (s1.pathProgress < s2.pathProgress) : (s1.pathProgress > s2.pathProgress);
          const frontShip = isS1Behind ? s2 : s1;
          const backShip = isS1Behind ? s1 : s2;

          if (backShip.speed > frontShip.speed) {
            // Risk only if back ship is actually catching up
            const relativeRisk = 1.0 - (distOnPath / 20);
            maxRisk = Math.max(maxRisk, relativeRisk);
          }
        }
      }
    }

    // Very smooth lerp to avoid jumping percentages
    s1.riskFactor = THREE.MathUtils.lerp(s1.riskFactor, maxRisk, 0.05);

    // Warning status only at high thresholds
    if (s1.riskFactor > 0.85) s1.status = 'warning';
    else if (s1.riskFactor < 0.3 && s1.status !== 'emergency') s1.status = 'normal';

    // MILITARY PRIORITY LOGIC
    // If s1 is NOT military/police, check if it needs to yield to a military vessel
    if (s1.type !== ShipType.MILITARY && s1.type !== ShipType.POLICE && s1.type !== ShipType.BOAT) {
      let yieldTarget: Ship | null = null;

      for (let k = 0; k < ships.length; k++) {
        const potentialMilitary = ships[k];
        if (potentialMilitary.type === ShipType.MILITARY || potentialMilitary.type === ShipType.POLICE) {
          // Check distance
          const distOnPath = Math.abs(s1.pathProgress - potentialMilitary.pathProgress) * CURVE_LENGTH;

          // If military ship is behind and faster (overtaking) OR in front and slower (being overtaken - rare)
          // Main case: Military ship is overtaking or coming head-on.

          // Case 1: Same direction, military is behind and close (< 50 units)
          if (s1.direction === potentialMilitary.direction) {
            // If military is behind us
            const isMilitaryBehind = (s1.direction === 'north') ? (potentialMilitary.pathProgress < s1.pathProgress) : (potentialMilitary.pathProgress > s1.pathProgress);

            if (isMilitaryBehind && distOnPath < 60) {
              yieldTarget = potentialMilitary;
              break;
            }
          }

          // Case 2: Opposite direction, approaching head-on (< 80 units)
          if (s1.direction !== potentialMilitary.direction && distOnPath < 80) {
            yieldTarget = potentialMilitary;
            break;
          }
        }
      }

      if (yieldTarget) {
        // YIELD MANEUVER
        // Move to the RIGHT relative to direction (standard maritime rules)
        // But here we use laneOffset. 
        // If direction is North, Right is Positive X (which corresponds to negative laneOffset in our murky logic? Let's check)
        // Based on earlier logic: `const sideMultiplier = ship.direction === 'north' ? -1 : 1;`
        // `totalOffset = (95 * sideMultiplier) + ship.laneOffset;`

        // We want to move AWAY from the center or AWAY from the military ship's lane.
        // Simplest: Move to the extreme right of the channel.

        const targetOffset = s1.direction === 'north' ? -35 : 35; // Move to edges

        // Smoothly interpolate towards the yield offset
        s1.laneOffset = THREE.MathUtils.lerp(s1.laneOffset, targetOffset, 0.02);

        // Slight speed reduction
        s1.speed = Math.max(s1.speed * 0.99, 2);

        // Optional: Visual indicator could be added here
      } else {
        // Return to normal lane (randomized/original) gradually
        // We don't have "original lane" stored, so we just drift back to center-ish or keep random walk
        // For now, let's just let the random wander take over slowly or do nothing
        if (Math.abs(s1.laneOffset) > 20) {
          s1.laneOffset = THREE.MathUtils.lerp(s1.laneOffset, 0, 0.005);
        }
      }
    }
  }
};

export const generateAlerts = (ships: Ship[]): Alert[] => {
  const alerts: Alert[] = [];
  ships.forEach(s => {
    // Only real critical alerts
    if (s.riskFactor > 0.92) {
      alerts.push({
        id: `COLL-${s.id}-${Date.now()}`,
        severity: 'critical',
        message: `CRITICAL CLOSE QUARTERS: ${s.name}`,
        timestamp: new Date(),
        shipId: s.id
      });
    }
  });
  return alerts;
};
