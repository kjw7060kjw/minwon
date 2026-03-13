import { motion } from "framer-motion";
import iconHospital from "@/assets/icon-hospital.png";
import iconDaily from "@/assets/icon-daily.png";
import iconCustom from "@/assets/icon-custom.png";

const services = [
  {
    icon: iconHospital,
    title: "병원 동행 서비스",
    description:
      "병원 이동, 접수, 진료 동행, 수납, 약 처방, 귀가까지 전 과정을 전문 매니저가 함께합니다.",
    features: ["진료 동행", "검사 안내", "약국 동행", "안전 귀가"],
  },
  {
    icon: iconDaily,
    title: "일상 동행 서비스",
    description:
      "관공서 방문, 은행 업무, 장보기 등 일상 생활에서 필요한 외출을 동행합니다.",
    features: ["관공서 동행", "은행 업무", "장보기 동행", "산책 동행"],
  },
  {
    icon: iconCustom,
    title: "맞춤형 케어 서비스",
    description:
      "고객의 특별한 상황에 맞춘 프리미엄 동행 서비스를 제공합니다.",
    features: ["장기 케어", "수술 동행", "재활 동행", "해외 병원"],
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-primary mb-2 block">OUR SERVICES</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            프리미엄 동행 서비스
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            고령화 사회, 1인 가구 증가로 보호자 없이 병원을 방문해야 하는 분들을 위한
            전문 동행 케어 서비스입니다.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="group bg-card rounded-2xl p-8 shadow-[var(--card-shadow)] hover:shadow-[var(--card-shadow-hover)] transition-all duration-300 border border-border"
            >
              <img
                src={service.icon}
                alt={service.title}
                className="w-20 h-20 mb-6 object-contain"
              />
              <h3 className="text-xl font-bold text-card-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                {service.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {service.features.map((feature) => (
                  <span
                    key={feature}
                    className="text-xs px-3 py-1.5 rounded-full bg-accent text-accent-foreground font-medium"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
