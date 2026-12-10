
import {
  Dumbbell,
  Zap,
  RefreshCw,
  Target,
  type LucideIcon,
} from "lucide-react";

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: Dumbbell,
    title: "Build Strength",
    description: "Support progressive training",
  },
  {
    icon: Zap,
    title: "Power Performance",
    description: "Fuel high-intensity exercise",
  },
  {
    icon: RefreshCw,
    title: "Support Recovery",
    description: "Nutrition for muscle repair",
  },
  {
    icon: Target,
    title: "Train with Purpose",
    description: "Consistency over shortcuts",
  },
];

export default function FeatureStrip() {
  return (
    <section
      aria-label="Performance benefits"
      className="border-y border-white/10 bg-charcoal"
    >
      <div className="section-container grid grid-cols-2 py-4 lg:grid-cols-4 lg:py-6">

        {features.map((feature, index) => {
          const Icon = feature.icon;

          return (
            <div
              key={feature.title}
              className={`flex items-start gap-3 px-2 py-4 md:items-center md:gap-4 lg:px-6 ${
                index !== 0
                  ? "lg:border-l lg:border-white/15"
                  : ""
              }`}
            >
              <Icon
                size={29}
                strokeWidth={1.4}
                className="shrink-0 text-white"
              />

              <div>
                <p className="text-xs font-bold md:text-sm">
                  {feature.title}
                </p>

                <p className="mt-1 text-[10px] leading-relaxed text-white/50 md:text-xs">
                  {feature.description}
                </p>
              </div>
            </div>
          );
        })}

      </div>
    </section>
  );
}
