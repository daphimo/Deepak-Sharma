import ImpactSection from "./ImpactSection";

type OrbitalHeroDemoProps = {
  isActive?: boolean;
};

export default function OrbitalHeroDemo({ isActive }: OrbitalHeroDemoProps) {
  return <ImpactSection isActive={isActive} />;
}
