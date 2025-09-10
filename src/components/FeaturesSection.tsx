import {
  AcademicCapIcon,
  ClockIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/outline";

const features = [
  {
    name: "High Quality Courses",
    description:
      "Content crafted by industry experts to ensure relevance and depth.",
    icon: AcademicCapIcon,
  },
  {
    name: "Flexible Learning",
    description: "Learn anytime, anywhere, at your own pace.",
    icon: ClockIcon,
  },
  {
    name: "Verified Certificates",
    description:
      "Earn certificates upon course completion to boost your professional value.",
    icon: ShieldCheckIcon,
  },
];

export default function FeaturesSection() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Why Choose Us?
          </h2>
          <p className="mt-3 text-lg text-gray-600 sm:mt-4">
            Our platform is designed for your success.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 sm:gap-12 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.name}
                className="flex flex-col items-center text-center"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-100 text-blue-600 mb-4">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {feature.name}
                </h3>
                <p className="mt-2 text-base text-gray-600">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
