import type { BackgroundLayer } from "@/lib/background-config";
import { AnimatedGrid } from "@/components/three/backgrounds/AnimatedGrid";
import { EnergyWaves } from "@/components/three/backgrounds/EnergyWaves";
import { Galaxy } from "@/components/three/backgrounds/Galaxy";
import { NebulaFog } from "@/components/three/backgrounds/NebulaFog";
import { ParticleField } from "@/components/three/backgrounds/ParticleField";
import { Starfield } from "@/components/three/backgrounds/Starfield";

type BackgroundSceneProps = {
  layers: BackgroundLayer[];
  pathname: string;
};

function Layer({ layer, pathname }: { layer: BackgroundLayer; pathname: string }) {
  switch (layer) {
    case "particleField":
      return (
        <ParticleField
          mouseReactive={pathname === "/" || pathname === "/contact"}
        />
      );
    case "energyWaves":
      return <EnergyWaves />;
    case "starfield":
      return <Starfield />;
    case "animatedGrid":
      return <AnimatedGrid />;
    case "nebulaFog":
      return <NebulaFog />;
    case "galaxy":
      return <Galaxy />;
    default:
      return null;
  }
}

export function BackgroundScene({ layers, pathname }: BackgroundSceneProps) {
  return (
    <>
      <color attach="background" args={["#030308"]} />
      <ambientLight intensity={0.2} />
      {layers.map((layer) => (
        <Layer key={layer} layer={layer} pathname={pathname} />
      ))}
    </>
  );
}
