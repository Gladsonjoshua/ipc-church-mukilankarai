import Link from "next/link";
import {
  Home,
  Baby,
  Music,
  Church,
  Flame,
  HeartHandshake,
  GraduationCap,
  ArrowRight,
} from "lucide-react";

const ministries = [
  {
    title: "Family Ministry",
    icon: Home,
    description:
      "Building strong families on the foundation of God's Word.",
    href: "/ministries/family-ministry",
  },
  {
    title: "Children's Ministry",
    icon: Baby,
    description:
      "Nurturing the next generation in faith and love.",
    href: "/ministries/children-ministry",
  },
  {
    title: "Worship Ministry",
    icon: Music,
    description:
      "Glorifying God through Spirit-filled worship and music.",
    href: "/ministries/worship-ministry",
  },
  {
    title: "Prayer Ministry",
    icon: Church,
    description:
      "Standing in faith and believing in the power of prayer.",
    href: "/ministries/prayer-ministry",
  },
  {
    title: "Youth Ministry",
    icon: Flame,
    description:
      "Empowering youth to live for Christ and impact the world.",
    href: "/ministries/youth-ministry",
  },
  {
    title: "Care Ministry",
    icon: HeartHandshake,
    description:
      "Serving the community with compassion and love.",
    href: "/ministries/care-ministry",
  },
  {
    title: "Sunday School",
    icon: GraduationCap,
    description:
      "Teaching God's Word to all ages through engaging Sunday School classes.",
    href: "/sunday-school",
  },
];

interface MinistriesSectionProps {
  isHomepage?: boolean;
}

export default function MinistriesSection({ isHomepage = false }: MinistriesSectionProps) {
  const displayedMinistries = isHomepage ? ministries.slice(0, 4) : ministries;

  return (
    <section className="bg-gray-50 py-24">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Header */}
        {isHomepage ? (
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-4xl font-extrabold text-blue-900 tracking-tight">
                Our Ministries
              </h2>
              <div className="h-1.5 w-16 bg-amber-400 mt-2 rounded-full" />
            </div>

            <Link
              href="/ministries"
              className="border-2 border-blue-900 text-blue-900 hover:bg-blue-900 hover:text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 transition-all transform hover:scale-105 active:scale-95 shadow-sm hover:shadow"
            >
              <span>View All</span>
              <ArrowRight size={18} />
            </Link>
          </div>
        ) : null}

        {/* Ministry Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {displayedMinistries.map((ministry, index) => {
            const Icon = ministry.icon;

            const cardContent = (
              <div
                className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-lg hover:-translate-y-2 transition-all duration-300 p-6 text-center animate-fadeInUp h-full"
                style={{ animationDelay: `${0.1 * (index + 1)}s`, cursor: ministry.href ? "pointer" : "default" }}
              >
                <div className="flex justify-center mb-5">
                  <Icon
                    size={50}
                    className="text-blue-900"
                    strokeWidth={1.8}
                  />
                </div>

                <h3 className="text-lg font-bold text-blue-900 mb-3">
                  {ministry.title}
                </h3>

                <p className="text-gray-600 text-sm leading-7">
                  {ministry.description}
                </p>
              </div>
            );

            return ministry.href ? (
              <Link key={index} href={ministry.href} style={{ textDecoration: "none" }}>
                {cardContent}
              </Link>
            ) : (
              <div key={index}>
                {cardContent}
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
}
