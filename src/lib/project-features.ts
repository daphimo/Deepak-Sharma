import featureConfig from "../data/features.json";

export type FeaturePosition = "left" | "right";
export type FeatureVerticalPosition = "top" | "middle" | "bottom";

export type ProjectFeature = {
  id: string;
  title: string;
  subtitle: string;
  position: FeaturePosition;
  verticalPosition: FeatureVerticalPosition;
  connector: {
    direction: "left-to-device" | "device-to-right";
    tone: "neutral" | "olive";
  };
};

export const PROJECT_FEATURES = featureConfig.features as ProjectFeature[];
