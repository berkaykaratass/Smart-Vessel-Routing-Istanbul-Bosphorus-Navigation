# Smart Vessel Routing & Istanbul Bosphorus Navigation Interface

![Bosphorus Traffic Management](screenshots/Ekran%20Resmi%202026-03-02%2012.35.10.png)

A professional, military-grade Electronic Navigational Chart (ENC) and Vessel Traffic Services (VTS) dashboard designed for the complex and narrow waterway of the Istanbul Bosphorus. Built with high-performance WebGL, React, and advanced geographic visualization techniques, this system provides operators with tactical situational awareness and intelligent routing capabilities.

## Core Capabilities

- **Real-time maritime traffic intelligence monitoring:** Continuous tracking and telemetry analysis of all vessels transiting the strait.
- **Smart vessel routing assistance for narrow waterway navigation:** Predictive vectoring and automated lane assignments for safe passage.
- **Security-oriented passage anomaly detection:** Immediate flagging of vessels deviating from assigned corridors or engaging in erratic maneuvers.
- **Visualization of maritime movement patterns:** Tactical 2D representations of velocity vectors, history trails, and risk gradients.
- **Strategic routing support for priority vessels:** Automated traffic yielding and clearance protocols ("Makas") for military, naval, and escort vessels.

## System Architecture & Features

### 1. Tactical ENC Radar Visualization
The radar interface is strictly built to professional VTS standards. It ditches unnecessary 3D clutter in favor of a high-contrast, strictly top-down 2D navigational chart.
- **Land/Sea Context:** Distinct separation between Dark Slate landmasses and Deep Black waters to instantly convey depth and operational boundaries.
- **Bathymetry & Grid:** Layered simulated depth contours and a precise Lat/Lon scale grid with Range Rings (NM).
- **Velocity Vectors:** Prominent leader lines showing the projected path of vessels based on current speed and heading.
- **Vessel Datablocks:** Rectangular, technical info-boxes detailing Vessel Name, Speed, Heading, and Type.

![Tactical Map Interface](screenshots/Ekran%20Resmi%202026-03-02%2012.34.30.png)

### 2. Military & Priority Vessel Routing
The system enforces strict maritime hierarchy. When a Military (TCG) or Coast Guard (SG) vessel is navigating the strait, the system detects potential conflicts and can automatically calculate yielding maneuvers for civilian traffic.
- **Priority Detection:** Over 95% yield-compliance logic calculated in real-time.
- **Clearance Initiation ("Makas"):** Operators can broadcast immediate area-clearance vectors, pushing civilian traffic to the extreme edges of the navigational corridor to make way for priority assets.

![Priority Routing](screenshots/Ekran%20Resmi%202026-03-02%2012.35.58.png)

### 3. Collision Risk & Anomaly Detection
A highly calibrated, ultra-sensitive anomaly engine constantly cross-references ship trajectories, distance on path, speed differentials, and lane offsets.
- **Risk Gradient:** Ships are assigned a dynamic risk percentage. Vessels exceeding the 85% threshold are marked 'CRITICAL', triggering autonomous visual alarms.
- **Opposite Direction Safeties:** The logic understands the separation scheme, ensuring ships passing safely in opposite directions do not trigger false positive collision alerts.

![Collision Risk Analysis](screenshots/Ekran%20Resmi%202026-03-02%2012.41.47.png)

### 4. "Digital Glass" Control Panels
The operator interface utilizes a futuristic "Digital Glass" aesthetic with semi-transparent, neon-accented paneling to display dense information without obscuring the radar map.
- **Sector Status & Track List:** Live monitoring of traffic volume and global sector security.
- **Action Dashboard:** Allows operators to initiate immediate actions (e.g., Stop Engines, Warn Vessel, Radio Silence).

![Operator Controls](screenshots/Ekran%20Resmi%202026-03-02%2012.36.59.png)

## Technical Stack
- **Frontend Framework:** React 18, TypeScript, Vite
- **3D & Visualization:** Three.js, React Three Fiber
- **Radar Rendering:** SVG for crisp, infinitely scalable tactical 2D graphics
- **Styling:** TailwindCSS (Strict Dark Mode / Neon Accents)

## Deployment target
Designed for high-availability maritime command centers, running locally or on secure intranets.

*Developed for strategic maritime overwatch.*
