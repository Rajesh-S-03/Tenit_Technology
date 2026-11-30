import { useEffect, useRef } from "react";
import "./Banner.css";

export default function Banner() {
  const bannerRef = useRef(null);

  useEffect(() => {
    const banner = bannerRef.current;
    if (!banner) return;
    const byId = (id) => banner.querySelector(`#${id}`);
    const SERVICES = [
          // Ring 1 (3 Services)
          {
            id: 0,
            ring: 1,
            angleOffset: 0,
            name: "Software Licenses & Renewals",
            desc: "Global software procurement, compliance management, and streamlined renewals across enterprise platforms.",
            vendors: ["Microsoft O365", "VMware", "AWS", "Red Hat", "SUSE"],
            icon: `<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 9h18"/><circle cx="15" cy="14" r="2"/><path d="M17 14h2v2"/></svg>`
          },
          {
            id: 1,
            ring: 1,
            angleOffset: (Math.PI * 2) / 3,
            name: "Network Products",
            desc: "High-throughput data center switching, routing, and resilient enterprise network hardware at optimal value.",
            vendors: ["Fortinet", "Juniper Networks", "Enterprise Switching"],
            icon: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="2.5"/><circle cx="5" cy="6" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="5" cy="18" r="2"/><circle cx="19" cy="18" r="2"/><path d="M6.7 7.4l3.6 3.1M17.3 7.4l-3.6 3.1M6.7 16.6l3.6-3.1M17.3 16.6l-3.6-3.1"/></svg>`
          },
          {
            id: 2,
            ring: 1,
            angleOffset: (Math.PI * 4) / 3,
            name: "Cyber Security Services",
            desc: "Proactive threat assessments, ransomware defense, security consulting, and 24/7 remote NOC monitoring.",
            vendors: ["24/7 NOC", "Ransomware Defense", "Risk Advisory"],
            icon: `<svg viewBox="0 0 24 24"><path d="M12 2l8 4v6c0 5.2-3.4 9.9-8 11-4.6-1.1-8-5.8-8-11V6l8-4z"/><rect x="9.5" y="10.5" width="5" height="4.5" rx="1"/><path d="M10.5 10.5V9a1.5 1.5 0 0 1 3 0v1.5"/></svg>`
          },
          // Ring 2 (3 Services)
          {
            id: 3,
            ring: 2,
            angleOffset: Math.PI / 3,
            name: "Cloud Services",
            desc: "Seamless cloud migration, hybrid architecture, and continuous workload optimization for future-ready agility.",
            vendors: ["Microsoft Azure", "AWS", "Kubernetes"],
            icon: `<svg viewBox="0 0 24 24"><path d="M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 1 1 0 9z"/><path d="M12 11v5m-2-2l2-2 2 2"/></svg>`
          },
          {
            id: 4,
            ring: 2,
            angleOffset: Math.PI,
            name: "Security Products",
            desc: "Next-generation firewalls, endpoint detection, and backup security solutions from world-leading vendors.",
            vendors: ["TrendMicro", "Sophos", "SonicWall", "Commvault"],
            icon: `<svg viewBox="0 0 24 24"><path d="M12 3l7 3.5v5.5c0 4.5-3 8.6-7 9.8-4-1.2-7-5.3-7-9.8V6.5L12 3z"/><path d="M9 12l2 2 4-4"/></svg>`
          },
          {
            id: 5,
            ring: 2,
            angleOffset: (Math.PI * 5) / 3,
            name: "Infrastructure Services",
            desc: "Dedicated on-premises and remote IT infrastructure management engineered for zero-downtime reliability.",
            vendors: ["Managed IT", "Data Center Ops", "24/7 Support"],
            icon: `<svg viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="5" rx="1.2"/><rect x="4" y="10" width="16" height="5" rx="1.2"/><rect x="4" y="17" width="16" height="4" rx="1.2"/><circle cx="7.5" cy="5.5" r="0.8"/><circle cx="7.5" cy="12.5" r="0.8"/></svg>`
          }
        ];

        const controller = new AbortController();
        const { signal } = controller;
        let animationFrameId = 0;

        const canvas = byId("orbitCanvas");
        const ctx = canvas.getContext("2d");
        const floorCanvas = byId("floorCanvas");
        const floorCtx = floorCanvas.getContext("2d");
        const stageWrapper = byId("stageWrapper");
        const nodesLayer = byId("nodesLayer");
        const activeServiceNameEl = byId("activeServiceName");
        const toggleMotionBtn = byId("toggleMotionBtn");

        // Remove stale nodes before creating the six animated services.
        // This also makes setup safe when React StrictMode runs effects twice.
        nodesLayer.replaceChildren();

        // Create DOM glassmorphism nodes
        const nodeElements = SERVICES.map((svc) => {
          const el = document.createElement("div");
          el.className = "service-node";
          el.innerHTML = `${svc.icon}<span class="service-label">${svc.name}</span>`;
          el.dataset.serviceId = String(svc.id);
          el.addEventListener("click", () => openServiceModal(svc.id), { signal });
          nodesLayer.appendChild(el);
          return el;
        });

        // High-Resolution Realistic Continent Polygons (Matching Reference Globe & Floor Map)
        const CONTINENT_POLYGONS = [
          // North America
          [[-168, 65], [-140, 70], [-95, 72], [-78, 63], [-64, 46], [-76, 35], [-81, 25], [-97, 26], [-105, 20], [-84, 9], [-78, 9], [-92, 16], [-115, 31], [-125, 49], [-148, 61]],
          // Greenland
          [[-52, 60], [-22, 68], [-20, 82], [-58, 81]],
          // South America
          [[-78, 10], [-62, 10], [-36, -6], [-38, -22], [-56, -36], [-68, -54], [-74, -46], [-71, -18], [-81, -4]],
          // Europe
          [[-9, 36], [3, 43], [-4, 48], [6, 54], [10, 58], [26, 70], [42, 66], [45, 45], [28, 41], [16, 40], [12, 44], [5, 43], [-5, 36]],
          // UK & Scandinavia
          [[-6, 50], [1, 51], [-2, 58], [-7, 57]],
          [[5, 59], [16, 69], [28, 70], [24, 60], [12, 56]],
          // Africa (Centerpiece in Reference Image)
          [[-17, 15], [-13, 28], [-5, 35], [10, 37], [32, 31], [43, 12], [51, 11], [40, -10], [35, -24], [27, -33], [18, -34], [13, -16], [9, 4], [-2, 5], [-15, 11]],
          // Madagascar
          [[44, -13], [50, -15], [47, -25], [43, -24]],
          // Middle East & Asia
          [[34, 31], [45, 38], [60, 40], [72, 72], [115, 73], [142, 66], [168, 65], [156, 51], [135, 42], [121, 31], [108, 21], [103, 2], [96, 16], [88, 22], [79, 8], [72, 21], [62, 25], [56, 26], [51, 24], [43, 13], [35, 29]],
          // Japan & SE Asia Islands
          [[131, 32], [141, 41], [145, 44], [139, 35]],
          [[96, 4], [105, -6], [120, -8], [128, -4], [117, 6]],
          // Australia
          [[114, -22], [130, -12], [142, -11], [153, -28], [146, -38], [130, -32], [115, -34]]
        ];

        function pointInPoly(lon, lat, poly) {
          let inside = false;
          for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
            const xi = poly[i][0], yi = poly[i][1];
            const xj = poly[j][0], yj = poly[j][1];
            const intersect = ((yi > lat) !== (yj > lat)) && (lon < (xj - xi) * (lat - yi) / (yj - yi + 1e-9) + xi);
            if (intersect) inside = !inside;
          }
          return inside;
        }

        function isLandCoord(lon, lat) {
          for (let i = 0; i < CONTINENT_POLYGONS.length; i++) {
            if (pointInPoly(lon, lat, CONTINENT_POLYGONS[i])) return true;
          }
          return false;
        }

        // Dense City-Lights & Cyber Dot Matrix for the Globe (Matching Reference)
        const globeDots = [];
        for (let lat = -78; lat <= 78; lat += 2.1) {
          const radLat = (lat * Math.PI) / 180;
          const stepLon = 2.1 / Math.max(0.24, Math.cos(radLat));
          for (let lon = -180; lon < 180; lon += stepLon) {
            if (isLandCoord(lon, lat)) {
              // Pseudo-random city cluster intensity (brighter in Europe, Middle East/UAE, India, East Asia, US)
              const hash = Math.abs(Math.sin(lat * 12.9898 + lon * 78.233) * 43758.5453) % 1;
              const isCityHub =
                (Math.abs(lat - 25) < 7 && Math.abs(lon - 55) < 8) ||   // UAE / Middle East
                (Math.abs(lat - 48) < 10 && Math.abs(lon - 10) < 16) || // Europe
                (Math.abs(lat - 22) < 10 && Math.abs(lon - 78) < 10) || // India
                (Math.abs(lat - 35) < 10 && Math.abs(lon - 115) < 14) ||// East Asia
                (Math.abs(lat - 39) < 8 && Math.abs(lon + 85) < 15) ||  // North America East
                hash > 0.78;

              globeDots.push({
                lat: radLat,
                lon: (lon * Math.PI) / 180,
                isCityHub,
                brightness: 0.45 + hash * 0.55
              });
            }
          }
        }

        // Intercontinental Glowing Fiber Arcs on the Globe Surface (Matching Reference)
        const globeArcs = [
          { lat1: 51, lon1: 0, lat2: 25, lon2: 55 },   // London -> Dubai
          { lat1: 25, lon1: 55, lat2: 19, lon2: 73 },  // Dubai -> Mumbai
          { lat1: 19, lon1: 73, lat2: 1, lon2: 103 },  // Mumbai -> Singapore
          { lat1: 51, lon1: 0, lat2: 40, lon2: -74 },  // London -> New York
          { lat1: 25, lon1: 55, lat2: -26, lon2: 28 }, // Dubai -> Johannesburg
          { lat1: 35, lon1: 139, lat2: 1, lon2: 103 }, // Tokyo -> Singapore
          { lat1: 40, lon1: -74, lat2: -23, lon2: -46 } // New York -> Sao Paulo
        ];

        // Draw the Reference Curved Dotted World-Map Surface at the Bottom
        function drawCyberFloorSurface() {
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          const fw = window.innerWidth;
          const fh = 340;
          floorCanvas.width = fw * dpr;
          floorCanvas.height = fh * dpr;
          floorCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
          floorCtx.clearRect(0, 0, fw, fh);

          // Curved planetary horizon dome at the bottom
          const domeRadius = Math.max(fw * 1.15, 1350);
          const domeCx = fw * 0.52;
          const domeCy = domeRadius + 135;

          // Ambient blue atmospheric horizon glow above the curved floor
          const horizonGlow = floorCtx.createRadialGradient(
            domeCx,
            145,
            20,
            domeCx,
            180,
            fw * 0.65
          );
          horizonGlow.addColorStop(0, "rgba(57, 213, 255, 0.34)");
          horizonGlow.addColorStop(0.45, "rgba(18, 115, 195, 0.16)");
          horizonGlow.addColorStop(1, "rgba(2, 8, 19, 0)");
          floorCtx.fillStyle = horizonGlow;
          floorCtx.fillRect(0, 0, fw, fh);

          // Fill dark curved planetary surface
          floorCtx.save();
          floorCtx.beginPath();
          floorCtx.arc(domeCx, domeCy, domeRadius, Math.PI * 1.15, Math.PI * 1.85);
          floorCtx.lineTo(fw, fh);
          floorCtx.lineTo(0, fh);
          floorCtx.closePath();

          const surfGrad = floorCtx.createLinearGradient(0, 125, 0, fh);
          surfGrad.addColorStop(0, "rgba(10, 42, 84, 0.85)");
          surfGrad.addColorStop(0.35, "rgba(4, 18, 40, 0.96)");
          surfGrad.addColorStop(1, "rgba(2, 7, 16, 1)");
          floorCtx.fillStyle = surfGrad;
          floorCtx.fill();

          // Glowing cyan curved horizon rim line
          floorCtx.beginPath();
          floorCtx.arc(domeCx, domeCy, domeRadius, Math.PI * 1.18, Math.PI * 1.82);
          floorCtx.strokeStyle = "rgba(85, 226, 255, 0.72)";
          floorCtx.lineWidth = 2;
          floorCtx.shadowColor = "#39d5ff";
          floorCtx.shadowBlur = 16;
          floorCtx.stroke();
          floorCtx.shadowBlur = 0;

          // Clip to planetary surface and render perspective dotted world map + network nodes
          floorCtx.clip();

          const cols = 175;
          const rows = 46;
          const networkNodes = [];

          for (let r = 0; r < rows; r++) {
            const v = r / (rows - 1); // 0 at horizon, 1 at bottom edge
            const y = 136 + Math.pow(v, 1.15) * (fh - 130);
            const lat = 68 - v * 122;
            const spread = 0.72 + v * 0.48;

            for (let c = 0; c < cols; c++) {
              const u = c / (cols - 1);
              const lon = -165 + u * 335;
              if (isLandCoord(lon, lat)) {
                const x = domeCx + (u - 0.5) * fw * 1.12 * spread;
                // Curve Y slightly with the planetary horizon
                const dx = x - domeCx;
                const curveOffset = (dx * dx) / (domeRadius * 2.1);
                const py = y + curveOffset;

                const alpha = Math.min(0.92, (0.22 + v * 0.65) * (1 - Math.abs(u - 0.5) * 0.75));
                floorCtx.fillStyle = `rgba(92, 224, 255, ${alpha.toFixed(2)})`;
                floorCtx.fillRect(x, py, 1.8 + v * 1.1, 1.8 + v * 1.1);

                // Pick key glowing hub nodes on the floor map
                if ((r === 10 && c === 44) || (r === 16 && c === 88) || (r === 14 && c === 115) ||
                    (r === 24 && c === 62) || (r === 22 && c === 132) || (r === 30 && c === 98)) {
                  networkNodes.push({ x, y: py });
                }
              }
            }
          }

          // Glowing cyber network arcs & bright star nodes across the bottom world map
          floorCtx.strokeStyle = "rgba(75, 218, 255, 0.35)";
          floorCtx.lineWidth = 1.2;
          for (let i = 0; i < networkNodes.length - 1; i++) {
            const a = networkNodes[i];
            const b = networkNodes[i + 1];
            const midX = (a.x + b.x) * 0.5;
            const midY = Math.min(a.y, b.y) - 24;
            floorCtx.beginPath();
            floorCtx.moveTo(a.x, a.y);
            floorCtx.quadraticCurveTo(midX, midY, b.x, b.y);
            floorCtx.stroke();
          }

          for (const node of networkNodes) {
            const nodeGlow = floorCtx.createRadialGradient(node.x, node.y, 0, node.x, node.y, 14);
            nodeGlow.addColorStop(0, "rgba(255, 255, 255, 1)");
            nodeGlow.addColorStop(0.35, "rgba(57, 213, 255, 0.85)");
            nodeGlow.addColorStop(1, "rgba(57, 213, 255, 0)");
            floorCtx.fillStyle = nodeGlow;
            floorCtx.beginPath();
            floorCtx.arc(node.x, node.y, 14, 0, Math.PI * 2);
            floorCtx.fill();
          }

          floorCtx.restore();
        }

        // Floating ambient cyber particles
        const particles = Array.from({ length: 42 }, () => ({
          x: (Math.random() - 0.5) * 680,
          y: (Math.random() - 0.5) * 520,
          z: (Math.random() - 0.5) * 420,
          size: 1 + Math.random() * 2,
          alpha: 0.25 + Math.random() * 0.65
        }));

        // Animation & Interaction State (Start centered on Africa/Europe/Middle East like reference)
        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        let isPaused = prefersReducedMotion;
        let earthRotationY = -0.35;     // Faces Africa, Europe & Middle East on load, rotates clockwise
        let unifiedOrbitAngle = 0.0;    // Rotates together in OPPOSITE direction
        let userTiltX = 0.08;
        let isDragging = false;
        let lastPointerX = 0;
        let lastPointerY = 0;
        let lastTimestamp = performance.now();

        if (isPaused) {
          toggleMotionBtn.textContent = "Resume Orbit";
        }

        toggleMotionBtn.addEventListener("click", () => {
          isPaused = !isPaused;
          toggleMotionBtn.textContent = isPaused ? "Resume Orbit" : "Pause Orbit";
        }, { signal });

        // Pointer Drag to gently tilt the crossed orbital angle
        canvas.addEventListener("pointerdown", (e) => {
          isDragging = true;
          lastPointerX = e.clientX;
          lastPointerY = e.clientY;
        }, { signal });

        window.addEventListener("pointermove", (e) => {
          if (!isDragging) return;
          const dx = e.clientX - lastPointerX;
          const dy = e.clientY - lastPointerY;
          lastPointerX = e.clientX;
          lastPointerY = e.clientY;
          unifiedOrbitAngle += dx * 0.006;
          userTiltX = Math.max(-0.35, Math.min(0.45, userTiltX + dy * 0.004));
        }, { signal });

        window.addEventListener("pointerup", () => {
          isDragging = false;
        }, { signal });

        // Resize Canvas cleanly for Retina/HiDPI displays
        let width = 600;
        let height = 600;
        let nodeSize = 68;
        let labelWidths = [];
        function resize() {
          const rect = stageWrapper.getBoundingClientRect();
          width = rect.width;
          height = rect.height;
          nodeSize = nodeElements[0].offsetWidth || 68;
          labelWidths = nodeElements.map((el) => el.querySelector(".service-label").offsetWidth);
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          canvas.width = width * dpr;
          canvas.height = height * dpr;
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          drawCyberFloorSurface();
        }
        window.addEventListener("resize", resize, { signal });
        const stageObserver = new ResizeObserver(resize);
        stageObserver.observe(stageWrapper);
        resize();

        // 3D Rotation Helpers
        function rotate3D(x, y, z, rx, ry, rz) {
          let x1 = x * Math.cos(rz) - y * Math.sin(rz);
          let y1 = x * Math.sin(rz) + y * Math.cos(rz);
          let z1 = z;

          let y2 = y1 * Math.cos(rx) - z1 * Math.sin(rx);
          let z2 = y1 * Math.sin(rx) + z1 * Math.cos(rx);
          let x2 = x1;

          let x3 = x2 * Math.cos(ry) + z2 * Math.sin(ry);
          let z3 = -x2 * Math.sin(ry) + z2 * Math.cos(ry);
          let y3 = y2;

          return { x: x3, y: y3, z: z3 };
        }

        function project(x, y, z, cx, cy) {
          const fov = 760;
          const scale = fov / (fov - z);
          return {
            px: cx + x * scale,
            py: cy + y * scale,
            scale,
            z
          };
        }

        // Compute 3D position on either of the two crossed rings
        function getRingPoint(ringNumber, theta, rxRadius, rzRadius) {
          const bx = Math.cos(theta) * rxRadius;
          const bz = Math.sin(theta) * rzRadius;
          const by = 0;

          const tiltX = ringNumber === 1 ? 0.34 + userTiltX : -0.34 + userTiltX;
          const tiltZ = ringNumber === 1 ? -0.38 : 0.38;

          const inclined = rotate3D(bx, by, bz, tiltX, 0, tiltZ);
          return rotate3D(inclined.x, inclined.y, inclined.z, 0, unifiedOrbitAngle, 0);
        }

        // High-Detail Glowing Holographic Earth Globe (Matching Reference Image)
        function drawGlobe(cx, cy, radius) {
          // Intense atmospheric cyan halo around globe
          const outerGlow = ctx.createRadialGradient(cx, cy, radius * 0.88, cx, cy, radius * 1.44);
          outerGlow.addColorStop(0, "rgba(85, 226, 255, 0.52)");
          outerGlow.addColorStop(0.45, "rgba(22, 143, 208, 0.22)");
          outerGlow.addColorStop(1, "rgba(4, 14, 32, 0)");
          ctx.fillStyle = outerGlow;
          ctx.beginPath();
          ctx.arc(cx, cy, radius * 1.44, 0, Math.PI * 2);
          ctx.fill();

          // Core deep royal-blue / cobalt ocean sphere
          const sphereGrad = ctx.createRadialGradient(
            cx - radius * 0.25,
            cy - radius * 0.28,
            radius * 0.1,
            cx,
            cy,
            radius
          );
          sphereGrad.addColorStop(0, "#1565c0");
          sphereGrad.addColorStop(0.5, "#082c66");
          sphereGrad.addColorStop(0.88, "#041638");
          sphereGrad.addColorStop(1, "#062554");

          ctx.save();
          ctx.beginPath();
          ctx.arc(cx, cy, radius, 0, Math.PI * 2);
          ctx.fillStyle = sphereGrad;
          ctx.fill();
          ctx.clip();

          // Subtle latitude / longitude grid lines
          ctx.strokeStyle = "rgba(85, 224, 255, 0.14)";
          ctx.lineWidth = 0.9;
          for (let i = -2; i <= 2; i++) {
            const yOff = (i / 3) * radius;
            const rSlice = Math.sqrt(Math.max(0, radius * radius - yOff * yOff));
            ctx.beginPath();
            ctx.ellipse(cx, cy + yOff, rSlice, rSlice * 0.22, 0, 0, Math.PI * 2);
            ctx.stroke();
          }

          // Draw luminous continents & dense white-cyan city lights
          for (const dot of globeDots) {
            const lon = dot.lon + earthRotationY;
            const x = radius * Math.cos(dot.lat) * Math.sin(lon);
            const y = -radius * Math.sin(dot.lat);
            const z = radius * Math.cos(dot.lat) * Math.cos(lon);

            if (z > -radius * 0.08) {
              const depthFactor = Math.max(0, Math.min(1, (z + radius * 0.08) / (radius * 1.08)));
              const alpha = (0.18 + 0.82 * depthFactor) * dot.brightness;

              if (dot.isCityHub) {
                ctx.fillStyle = `rgba(235, 250, 255, ${Math.min(1, alpha * 1.25)})`;
                ctx.beginPath();
                ctx.arc(cx + x, cy + y, 1.75, 0, Math.PI * 2);
                ctx.fill();
              } else {
                ctx.fillStyle = `rgba(115, 222, 255, ${alpha * 0.85})`;
                ctx.fillRect(cx + x - 0.8, cy + y - 0.8, 1.65, 1.65);
              }
            }
          }

          // Draw glowing fiber-optic network arcs across continents
          for (const arc of globeArcs) {
            const steps = 24;
            ctx.beginPath();
            let started = false;
            for (let s = 0; s <= steps; s++) {
              const t = s / steps;
              const lat = ((arc.lat1 + (arc.lat2 - arc.lat1) * t) * Math.PI) / 180;
              const lon = ((arc.lon1 + (arc.lon2 - arc.lon1) * t) * Math.PI) / 180 + earthRotationY;
              const lift = 1 + Math.sin(t * Math.PI) * 0.04;
              const x = radius * lift * Math.cos(lat) * Math.sin(lon);
              const y = -radius * lift * Math.sin(lat);
              const z = radius * lift * Math.cos(lat) * Math.cos(lon);

              if (z > 0) {
                if (!started) {
                  ctx.moveTo(cx + x, cy + y);
                  started = true;
                } else {
                  ctx.lineTo(cx + x, cy + y);
                }
              } else {
                started = false;
              }
            }
            ctx.strokeStyle = "rgba(185, 245, 255, 0.55)";
            ctx.lineWidth = 1.1;
            ctx.stroke();
          }

          // Bright Cyan Fresnel Rim & Top Specular Edge (Matching Reference Globe Glow)
          const rimGrad = ctx.createRadialGradient(cx, cy, radius * 0.76, cx, cy, radius);
          rimGrad.addColorStop(0, "rgba(57, 213, 255, 0)");
          rimGrad.addColorStop(0.75, "rgba(57, 213, 255, 0.28)");
          rimGrad.addColorStop(1, "rgba(180, 248, 255, 0.92)");
          ctx.fillStyle = rimGrad;
          ctx.beginPath();
          ctx.arc(cx, cy, radius, 0, Math.PI * 2);
          ctx.fill();

          ctx.restore();

          // Crisp luminous outer sphere border ring
          ctx.save();
          ctx.beginPath();
          ctx.arc(cx, cy, radius, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(155, 242, 255, 0.85)";
          ctx.lineWidth = 1.8;
          ctx.shadowColor = "#39d5ff";
          ctx.shadowBlur = 18;
          ctx.stroke();
          ctx.restore();
        }

        function drawOrbitalRingHalf(ringNumber, cx, cy, rxRadius, rzRadius, drawFrontHalf) {
          const segments = 120;
          ctx.save();
          ctx.lineWidth = drawFrontHalf ? 2.4 : 1.4;

          for (let i = 0; i < segments; i++) {
            const t1 = (i / segments) * Math.PI * 2;
            const t2 = ((i + 1) / segments) * Math.PI * 2;
            const p1 = getRingPoint(ringNumber, t1, rxRadius, rzRadius);
            const p2 = getRingPoint(ringNumber, t2, rxRadius, rzRadius);
            const midZ = (p1.z + p2.z) * 0.5;

            if ((drawFrontHalf && midZ >= 0) || (!drawFrontHalf && midZ < 0)) {
              const s1 = project(p1.x, p1.y, p1.z, cx, cy);
              const s2 = project(p2.x, p2.y, p2.z, cx, cy);
              const alpha = drawFrontHalf ? 0.88 : 0.28;

              ctx.strokeStyle = ringNumber === 1
                ? `rgba(85, 224, 255, ${alpha})`
                : `rgba(64, 185, 255, ${alpha})`;
              ctx.beginPath();
              ctx.moveTo(s1.px, s1.py);
              ctx.lineTo(s2.px, s2.py);
              ctx.stroke();
            }
          }

          // Glowing energy pulses traveling along the crossed rings
          for (let p = 0; p < 2; p++) {
            const pulseTheta = unifiedOrbitAngle * 1.5 + p * Math.PI + (ringNumber === 2 ? 1.1 : 0);
            const pt = getRingPoint(ringNumber, pulseTheta, rxRadius, rzRadius);
            if ((drawFrontHalf && pt.z >= 0) || (!drawFrontHalf && pt.z < 0)) {
              const proj = project(pt.x, pt.y, pt.z, cx, cy);
              const glow = ctx.createRadialGradient(proj.px, proj.py, 0, proj.px, proj.py, 12);
              glow.addColorStop(0, "rgba(255, 255, 255, 1)");
              glow.addColorStop(0.4, "rgba(57, 213, 255, 0.85)");
              glow.addColorStop(1, "rgba(57, 213, 255, 0)");
              ctx.fillStyle = glow;
              ctx.beginPath();
              ctx.arc(proj.px, proj.py, 12, 0, Math.PI * 2);
              ctx.fill();
            }
          }
          ctx.restore();
        }

        function animate(now) {
          const dt = Math.min(0.05, (now - lastTimestamp) / 1000);
          lastTimestamp = now;

          if (!isPaused && !isDragging) {
            earthRotationY += 0.34 * dt;
            unifiedOrbitAngle -= 0.42 * dt;
          }

          ctx.clearRect(0, 0, width, height);

          const cx = width * 0.5;
          const cy = height * 0.45;
          const minDim = Math.min(width, height);

const isMobile = window.innerWidth < 768;

// Space for orbit service icons
const edgeRoom = nodeSize * 0.68 + 8;

// Allow a larger globe within the stage
const widthLimit = (width / 2 - edgeRoom) / 1.48;

// Increased globe size
const globeRadius = Math.max(
  24,
  Math.min(
    minDim * (isMobile ? 0.42 : 0.40),
    widthLimit
  )
);

// Keep orbit rings closer to the globe
const rxRadius = globeRadius * 1.30;
const rzRadius = globeRadius * 1.15;
          // Ambient background particles
          for (const pt of particles) {
            const rot = rotate3D(pt.x, pt.y, pt.z, 0, unifiedOrbitAngle * 0.25, 0);
            const proj = project(rot.x, rot.y, rot.z, cx, cy);
            ctx.fillStyle = `rgba(110, 225, 255, ${pt.alpha * 0.55})`;
            ctx.beginPath();
            ctx.arc(proj.px, proj.py, pt.size * proj.scale, 0, Math.PI * 2);
            ctx.fill();
          }

          // Layer 1: Back halves of both crossed orbital rings
          drawOrbitalRingHalf(1, cx, cy, rxRadius, rzRadius, false);
          drawOrbitalRingHalf(2, cx, cy, rxRadius, rzRadius, false);

          // Layer 2: Central Rotating Earth Globe
          drawGlobe(cx, cy, globeRadius);

          // Layer 3: Front halves of both crossed orbital rings
          drawOrbitalRingHalf(1, cx, cy, rxRadius, rzRadius, true);
          drawOrbitalRingHalf(2, cx, cy, rxRadius, rzRadius, true);

          // Layer 4: Position all 6 Glassmorphism Service Icons along the unified crossed rings
          let frontMostService = SERVICES[0];
          let highestZ = -Infinity;

          SERVICES.forEach((svc, idx) => {
            const pos3D = getRingPoint(svc.ring, svc.angleOffset, rxRadius, rzRadius);
            const proj = project(pos3D.x, pos3D.y, pos3D.z, cx, cy);
            const el = nodeElements[idx];

            const normZ = Math.max(-1, Math.min(1, pos3D.z / rzRadius));
            const frontFactor = Math.max(0, normZ);
            const dynamicScale = 0.80 + 0.20 * ((normZ + 1) / 2) + Math.pow(frontFactor, 1.6) * 0.18;

            const opacity = normZ < -0.25 ? 0.52 + (normZ + 1) * 0.45 : 1;
            const brightness = 0.75 + ((normZ + 1) / 2) * 0.45;
            const zIndex = pos3D.z >= 0 ? Math.round(20 + pos3D.z) : Math.round(2 + (normZ + 1) * 2);

            el.style.transform = `translate3d(${proj.px.toFixed(1)}px, ${proj.py.toFixed(1)}px, 0) scale(${dynamicScale.toFixed(3)})`;
            // Keep labels within the stage even near the side edges.
            const halfLabel = (labelWidths[idx] || 0) * dynamicScale / 2;
            const safeX = Math.max(halfLabel + 3, Math.min(width - halfLabel - 3, proj.px));
            el.style.setProperty("--label-shift", `${((safeX - proj.px) / dynamicScale).toFixed(1)}px`);
            el.style.opacity = opacity.toFixed(2);
            el.style.filter = `brightness(${brightness.toFixed(2)})`;
            el.style.zIndex = zIndex;
            el.classList.add("is-positioned");

            if (normZ > 0.55) {
              el.classList.add("is-front");
            } else {
              el.classList.remove("is-front");
            }

            if (pos3D.z > highestZ) {
              highestZ = pos3D.z;
              frontMostService = svc;
            }
          });

          if (activeServiceNameEl.textContent !== frontMostService.name) {
            activeServiceNameEl.textContent = frontMostService.name;
          }

          animationFrameId = requestAnimationFrame(animate);
        }

        animationFrameId = requestAnimationFrame(animate);

        // Modal Helpers
        function openServiceModal(id) {
          const svc = SERVICES[id];
          byId("modalTitle").textContent = svc.name;
          byId("modalDesc").textContent = svc.desc;
          byId("modalTags").innerHTML = svc.vendors
            .map((v) => `<span class="modal-tag">${v}</span>`)
            .join("");
          byId("serviceModal").classList.add("open");
        }

        function closeServiceModal() {
          byId("serviceModal").classList.remove("open");
        }

        banner.querySelector(".cta-group .btn-primary").addEventListener("click", () => openServiceModal(0), { signal });
        const modalBackdrop = byId("serviceModal");
        const modalCard = modalBackdrop.querySelector(".modal-card");
        modalBackdrop.addEventListener("click", (event) => {
          if (event.target === modalBackdrop) closeServiceModal();
        }, { signal });
        modalCard.addEventListener("click", (event) => event.stopPropagation(), { signal });
        modalCard.querySelector(".btn-primary").addEventListener("click", closeServiceModal, { signal });

        return () => {
          controller.abort();
          stageObserver.disconnect();
          cancelAnimationFrame(animationFrameId);
          // Remove only the nodes owned by this effect.
          nodeElements.forEach((node) => node.remove());
        };
  }, []);

  return (
    <main className="tenit-page" ref={bannerRef}>
      <section className="hero">
        <canvas id="floorCanvas" />

        <div className="hero-content">
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            <span>Enterprise IT &amp; Cyber Resilience</span>
          </div>
          <h1>
            Maximize Your IT Investment <span>Minimize Your Risk</span>
          </h1>
          <p>
            Your strategic global partner for end-to-end digital transformation—unifying software licensing, enterprise networking, multi-cloud architecture, and 24/7 cybersecurity protection
          </p>
          <div className="cta-group">
            <button className="btn-primary" type="button">Explore 6 Core Services</button>
            <button className="btn-secondary" type="button">Schedule Consultation</button>
          </div>

          <div className="telemetry-card">
            <div>
              <div className="telemetry-label">Front-Orbit Active Service</div>
              <div className="telemetry-title" id="activeServiceName">Cyber Security Services</div>
            </div>
            <span className="telemetry-pill" id="activeRingTag">Crossed Orbit • Live</span>
          </div>
        </div>

        <div className="stage-wrapper" id="stageWrapper">
          <button id="toggleMotionBtn" className="motion-btn" type="button">Pause Orbit</button>
          <canvas id="orbitCanvas" />
          <div className="pedestal" />
          <div id="nodesLayer" />
        </div>
      </section>

      <div className="modal-backdrop" id="serviceModal">
        <div className="modal-card">
          <h3 id="modalTitle">Service Title</h3>
          <p id="modalDesc">Service description</p>
          <div className="modal-tags" id="modalTags" />
          <button className="btn-primary" type="button">Close Details</button>
        </div>
      </div>
    </main>
  );
}