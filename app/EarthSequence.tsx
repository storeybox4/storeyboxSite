"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import * as THREE from "three";
import { TextureLoader } from "three";

// Earth textures — 8K day/night/cloud maps (solarsystemscope.com, CC BY 4.0).
const TEXTURE_URLS = [
  "/earth/earth-day-8k.jpg",
  "/earth/earth-night-8k.jpg",
  "/earth/earth-clouds-8k.jpg",
];

// Kick off texture fetches as soon as this module is imported (the landing
// page imports it when the warp starts, ~1.9s before the canvas mounts).
useLoader.preload(TextureLoader, TEXTURE_URLS);

type Place = { lat: number; lon: number; city?: string };

// Where the viewer is, roughly — city-level, from the IP the request arrived
// on (see app/api/where/route.ts). Requested at module import for the same
// reason as the textures: it gives the answer a head start over the mount, and
// the dolly doesn't need it until ~8s in anyway. One request per page load.
let placeRequest: Promise<Place | null> | null = null;

function requestPlace(): Promise<Place | null> {
  if (typeof window === "undefined") return Promise.resolve(null);
  if (!placeRequest) {
    placeRequest = fetch("/api/where")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) =>
        data && Number.isFinite(data.lat) && Number.isFinite(data.lon)
          ? (data as Place)
          : null
      )
      .catch(() => null);
  }
  return placeRequest;
}

requestPlace();

// ---- Timeline (seconds from canvas mount) ----------------------------------
// 0.0        mounts under the dissolving warp flash; stars + a pale dot fade in
// 1.6–7.4    opening line: "look again at that dot..."
// 8.0–33.0   camera dollies from deep space down to Earth (eased)
// 8.6→~27    quote body reveals word by word
// 23→33      framing drifts so Earth settles cropped off the right edge
// ~34        attribution + back button
const DOLLY_START = 8.0;
const DOLLY_END = 33.0;
const CAM_FAR = 300;
const CAM_NEAR = 5.3;
const FRAME_SHIFT_START = 23.0;
const FRAME_SHIFT_END = 33.0;
const SKIP_TO = 34.0;

// The opening line runs on a fixed CSS animation (`plotOpening ... 1.6s`), so
// it starts fading in 1.6s after mount and is fully legible by ~2.6s. A city
// name that landed after that would swap a word in text the viewer is already
// reading, which is worse than never naming the city — so name it only if the
// answer beats the fade-in, and otherwise say "here" as before.
const CITY_DEADLINE_MS = 1400;

// Long names ("frankfurt am main") push the two-line block to three and break
// the framing; those fall back to "here" too.
const CITY_MAX_LENGTH = 20;

const QUOTE_BODY =
  "on it everyone you love, everyone you know, everyone you ever heard of, " +
  "every human being who ever was, lived out their lives. the aggregate of our " +
  "joy and suffering, thousands of confident religions, ideologies, and " +
  "economic doctrines, every hunter and forager, every hero and coward, every " +
  "creator and destroyer of civilization, every king and peasant, every young " +
  "couple in love, every mother and father, hopeful child, inventor and " +
  "explorer, every teacher of morals, every corrupt politician, every " +
  "“superstar,” every “supreme leader,” every saint and " +
  "sinner in the history of our species lived there — on a mote of dust " +
  "suspended in a sunbeam.";

const WORDS = QUOTE_BODY.split(" ");
// "on a mote of dust suspended in a sunbeam." — the closing phrase, bolded.
const BOLD_FROM = WORDS.length - 9;
const WORD_START = 8.6;
const WORD_STEP = 0.155;
const ATTRIB_DELAY = WORD_START + WORDS.length * WORD_STEP + 1.6;

function easeInOutCubic(x: number) {
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

// Sun sits far off to the upper right; lights the day side, leaves the rest
// to city lights.
const SUN_DIR = new THREE.Vector3(6, 1.5, 3).normalize();

// Fallback view targets as [latitude°, longitude°E], used when the visitor's
// location is unknown (lookup failed, blocked, or still in flight). One is
// chosen at random per visit so the dolly always settles over a continent,
// never open ocean. Latitudes stay within ~±40° so the tilt never pitches a
// pole at the camera.
const LAND_POINTS: [number, number][] = [
  [38, -98], // North America — central US
  [-12, -52], // South America — Brazil
  [9, 20], // Africa — Sahel / central Africa
  [48, 15], // Europe — central Europe
  [23, 78], // India
  [35, 105], // East Asia — China
  [-25, 134], // Australia — outback
];

// The slow spin (0.02 rad/s in useFrame) adds this much yaw by the time the
// dolly settles at ~30s; the base yaw subtracts it so the chosen point faces
// the viewer at settle, not at mount.
const SPIN_AT_SETTLE = 0.02 * 30;

// Past ±55° the tilt starts pitching a pole toward the camera and the framing
// falls apart, so high-latitude visitors settle a little south of themselves.
const MAX_TILT_DEG = 55;

// A location that lands after this point would visibly snap the globe mid-dolly
// — by then Earth is large enough to read. Late answers are simply dropped.
const RETARGET_DEADLINE = 6.0;

function EarthScene({
  skipped,
  onReady,
}: {
  skipped: boolean;
  onReady?: () => void;
}) {
  const { camera, size } = useThree();
  const earthRef = useRef<THREE.Mesh>(null);
  const cloudsRef = useRef<THREE.Mesh>(null);
  const skipOffset = useRef<number | null>(null);

  const [day, night, clouds] = useLoader(TextureLoader, TEXTURE_URLS);

  // Where the dolly settles: the viewer's own coordinates if we know them,
  // otherwise a random continent.
  const [place, setPlace] = useState<Place | null>(null);
  const elapsed = useRef(0);

  useEffect(() => {
    let alive = true;
    requestPlace().then((p) => {
      if (alive && p && elapsed.current < RETARGET_DEADLINE) setPlace(p);
    });
    return () => {
      alive = false;
    };
  }, []);

  const fallback = useMemo(
    () => LAND_POINTS[Math.floor(Math.random() * LAND_POINTS.length)],
    []
  );

  // Derive the orientation that puts the target dead-center at settle. For this
  // sphere geometry / equirect map, longitude L faces the +Z camera when
  // effective yaw ≡ -π/2 - L; pitching the group by the latitude then raises
  // that parallel to face the camera.
  const { tiltX, yaw } = useMemo(() => {
    const [lat, lon] = place ? [place.lat, place.lon] : fallback;
    return {
      tiltX: THREE.MathUtils.degToRad(
        THREE.MathUtils.clamp(lat, -MAX_TILT_DEG, MAX_TILT_DEG)
      ),
      yaw: -Math.PI / 2 - THREE.MathUtils.degToRad(lon) - SPIN_AT_SETTLE,
    };
  }, [place, fallback]);

  // This effect only runs once useLoader has resolved (Suspense held us until
  // then). Wait two frames so Earth is actually painted, then tell the page
  // it can dissolve the warp flash over the finished scene.
  useEffect(() => {
    if (!onReady) return;
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => onReady());
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [onReady]);

  useMemo(() => {
    for (const tex of [day, night, clouds]) {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 8;
    }
  }, [day, night, clouds]);

  // City lights only on the night side: mask the emissive map by how far the
  // surface faces away from the sun (view-space, so it tracks the rotation).
  const sunDirView = useMemo(() => ({ value: new THREE.Vector3() }), []);
  const onBeforeCompile = useMemo(
    () => (shader: THREE.WebGLProgramParametersWithUniforms) => {
      shader.uniforms.uSunDirView = sunDirView;
      shader.fragmentShader = shader.fragmentShader
        .replace(
          "#include <common>",
          "#include <common>\nuniform vec3 uSunDirView;"
        )
        .replace(
          "#include <emissivemap_fragment>",
          `#ifdef USE_EMISSIVEMAP
             vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
             float nightSide = smoothstep( 0.12, -0.22, dot( normalize( vNormal ), uSunDirView ) );
             totalEmissiveRadiance *= emissiveColor.rgb * nightSide;
           #endif`
        );
    },
    [sunDirView]
  );

  // Thin fresnel-glow atmosphere shell, brightest along the sunlit rim.
  const atmosphereMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        blending: THREE.AdditiveBlending,
        side: THREE.BackSide,
        depthWrite: false,
        uniforms: { uSunDirView: sunDirView },
        vertexShader: `
          varying vec3 vNormal;
          void main() {
            vNormal = normalize( normalMatrix * normal );
            gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
          }
        `,
        fragmentShader: `
          uniform vec3 uSunDirView;
          varying vec3 vNormal;
          void main() {
            float rim = pow( 1.0 - abs( vNormal.z ), 3.0 );
            float lit = 0.25 + 0.75 * smoothstep( -0.4, 0.6, dot( vNormal, uSunDirView ) );
            gl_FragColor = vec4( vec3( 0.35, 0.55, 1.0 ) * rim * lit, rim * lit );
          }
        `,
      }),
    [sunDirView]
  );

  useFrame(({ clock }) => {
    let t = clock.getElapsedTime();
    if (skipped) {
      if (skipOffset.current === null) skipOffset.current = SKIP_TO - t;
      t += skipOffset.current;
    }
    elapsed.current = t;

    // Portrait screens get their own ending: Earth settles in the top half
    // (cropped off the top) with the quote anchored below it, instead of the
    // landscape crop off the right edge.
    const portrait = size.height > size.width;

    // Dolly: deep space → close orbit. Log-space interpolation keeps the
    // apparent growth rate steady (a linear dolly crawls forever at 300 and
    // then slams the last meters).
    const p = easeInOutCubic(
      THREE.MathUtils.clamp((t - DOLLY_START) / (DOLLY_END - DOLLY_START), 0, 1)
    );
    const camEnd = portrait ? 7.4 : CAM_NEAR;
    const z = Math.exp(
      THREE.MathUtils.lerp(Math.log(CAM_FAR), Math.log(camEnd), p)
    );

    // Late framing shift: the look-at point slides away from Earth so it
    // exits center frame — left on landscape (Earth crops off the right),
    // down on portrait (Earth rises into the top half).
    const shift = easeInOutCubic(
      THREE.MathUtils.clamp(
        (t - FRAME_SHIFT_START) / (FRAME_SHIFT_END - FRAME_SHIFT_START),
        0,
        1
      )
    );
    const lookX = portrait ? 0 : -1.55 * shift;
    const lookY = portrait ? -1.2 * shift : 0;

    // Hand-held micro-drift so the long dolly never feels locked-off.
    const swayX = Math.sin(t * 0.21) * 0.06;
    const swayY = Math.cos(t * 0.17) * 0.05;

    camera.position.set(swayX, swayY, z);
    camera.lookAt(lookX, lookY, 0);

    // Spin is driven off absolute time rather than accumulated deltas so a
    // late retarget (or a skip) lands the aim point exactly, with no drift.
    if (earthRef.current) earthRef.current.rotation.y = yaw + t * 0.02;
    if (cloudsRef.current) cloudsRef.current.rotation.y = t * 0.026;

    // Sun direction in view space, for the night-lights mask + atmosphere.
    sunDirView.value.copy(SUN_DIR).transformDirection(camera.matrixWorldInverse);
  });

  return (
    <>
      <ambientLight intensity={0.07} />
      <directionalLight position={[60, 15, 30]} intensity={3.4} />

      {/* Tilt + yaw (the latter applied per-frame with the spin) aim the target
          point at the viewer for the moment the dolly settles at ~30s; the -0.2
          roll keeps the slight off-axis framing. */}
      <group rotation={[tiltX, 0, -0.2]}>
        <mesh ref={earthRef}>
          <sphereGeometry args={[2, 128, 128]} />
          <meshStandardMaterial
            map={day}
            roughness={0.9}
            metalness={0}
            emissiveMap={night}
            emissive="#ffd9a0"
            emissiveIntensity={1.6}
            onBeforeCompile={onBeforeCompile}
          />
        </mesh>

        <mesh ref={cloudsRef} scale={1.008}>
          <sphereGeometry args={[2, 96, 96]} />
          <meshStandardMaterial
            color="#ffffff"
            alphaMap={clouds}
            transparent
            opacity={0.55}
            depthWrite={false}
            roughness={1}
          />
        </mesh>

        <mesh scale={1.045}>
          <sphereGeometry args={[2, 64, 64]} />
          <primitive object={atmosphereMaterial} attach="material" />
        </mesh>
      </group>
    </>
  );
}

export default function EarthSequence({
  onExit,
  onReady,
}: {
  onExit: () => void;
  onReady?: () => void;
}) {
  const [skipped, setSkipped] = useState(false);

  // The opening line names the viewer's city when we have one in time. The
  // scene's own copy of the location lives inside <Canvas>, a separate
  // reconciler — but requestPlace() memoizes its promise at module scope, so
  // asking again here joins the same single request rather than making a new one.
  const [city, setCity] = useState<string | null>(null);
  const mountedAt = useRef(0);
  if (mountedAt.current === 0) mountedAt.current = performance.now();

  useEffect(() => {
    let alive = true;
    requestPlace().then((place) => {
      const name = place?.city?.trim().toLowerCase();
      if (!alive || !name || name.length > CITY_MAX_LENGTH) return;
      if (performance.now() - mountedAt.current > CITY_DEADLINE_MS) return;
      setCity(name);
    });
    return () => {
      alive = false;
    };
  }, []);

  return (
    <div
      className={`plot-seq${skipped ? " plot-seq-skipped" : ""}`}
      onClick={() => setSkipped(true)}
    >
      <div className="plot-seq-canvas">
        <Canvas
          camera={{ position: [0, 0, CAM_FAR], fov: 38, near: 0.1, far: 1500 }}
          dpr={[1, 2]}
          gl={{ antialias: true }}
        >
          <Stars
            radius={320}
            depth={80}
            count={7000}
            factor={5}
            saturation={0}
            fade
            speed={0.4}
          />
          <Suspense fallback={null}>
            <EarthScene skipped={skipped} onReady={onReady} />
          </Suspense>
        </Canvas>
      </div>

      {/* Faint diagonal sunbeam behind the dot — "suspended in a sunbeam". */}
      <div className="plot-seq-beam" aria-hidden="true" />

      {/* Soft edge vignette. */}
      <div className="plot-seq-vignette" aria-hidden="true" />

      <p className="plot-seq-opening">
        look at that dot.
        <br />
        that&apos;s {city ?? "here"}.
        <br />
        that&apos;s home. that&apos;s us.
      </p>

      <div className="plot-seq-quote">
        <p>
          {WORDS.map((word, i) => (
            <span
              key={i}
              className={`plot-seq-word${i >= BOLD_FROM ? " plot-seq-word-bold" : ""}`}
              style={{ animationDelay: `${(WORD_START + i * WORD_STEP).toFixed(2)}s` }}
            >
              {word}{" "}
            </span>
          ))}
        </p>
        <p
          className="plot-seq-attrib"
          style={{ animationDelay: `${ATTRIB_DELAY.toFixed(2)}s` }}
        >
          carl sagan, 1994
        </p>
      </div>

      <button
        className="plot-seq-back"
        style={{ animationDelay: skipped ? "0s" : `${(ATTRIB_DELAY + 2).toFixed(2)}s` }}
        onClick={(e) => {
          e.stopPropagation();
          onExit();
        }}
      >
        &larr; back
      </button>
    </div>
  );
}
