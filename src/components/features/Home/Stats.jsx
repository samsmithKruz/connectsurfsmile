import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

function Stats() {
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  const stats = [
    {
      id: 1,
      value: 7,
      suffix: "+",
      title: "States",
      description: "Active coverage across Nigeria",
    },
    {
      id: 2,
      value: 80,
      suffix: "%",
      title: "Coverage",
      description: "Population reach and growing",
    },
    {
      id: 3,
      value: 12,
      suffix: "+",
      title: "Cities",
      description: "Major urban centers connected",
    },
  ];

  return (
    <section className="w-full bg-[#f3ede7] py-16 lg:py-20 overflow-hidden border-y border-[#dacecd]/30">
      <div className="container mx-auto px-4">
        <div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12"
        >
          {stats.map((stat, index) => (
            <div key={stat.id} className="group relative text-center">
              {/* Decorative Line - Top */}
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-12 h-0.5 bg-[#f55b09]/30 group-hover:bg-[#f55b09] transition-colors duration-300"></div>

              {/* Counter Number - Dark text on light background */}
              <div className="text-5xl lg:text-6xl xl:text-7xl font-bold text-[#210f0d] mb-2">
                {inView ? (
                  <CountUp
                    start={0}
                    end={stat.value}
                    duration={2.5}
                    delay={index * 0.2}
                    separator=","
                    useEasing={true}
                    useGrouping={true}
                  />
                ) : (
                  <span>0</span>
                )}
                <span className="text-[#f55b09] ml-1">{stat.suffix}</span>
              </div>

              {/* Title - Dark orange for better contrast */}
              <h3 className="text-lg lg:text-xl font-semibold text-[#f55b09] mb-2">
                {stat.title}
              </h3>

              {/* Description - Dark gray on light background */}
              <p className="text-sm text-[#736563] max-w-xs mx-auto">
                {stat.description}
              </p>

              {/* Decorative Elements - Bottom line */}
              <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-8 h-0.5 bg-[#f55b09]/20 group-hover:w-12 group-hover:bg-[#f55b09]/40 transition-all duration-300"></div>
            </div>
          ))}
        </div>

        {/* Bottom Trust Message - Light theme */}
        <div className="text-center mt-12 lg:mt-16 pt-8 border-t border-[#dacecd]/50">
          <p className="text-[#736563]/80 text-sm">
            <span className="text-[#f55b09] font-semibold">Growing faster</span>{" "}
            than ever — expanding to more communities every month
          </p>
        </div>
      </div>
    </section>
  );
}

export default Stats;
