import { motion } from "framer-motion";
import { PhoneCall, UserCheck, Building2, Home } from "lucide-react";

const steps = [
  {
    icon: PhoneCall,
    step: "01",
    title: "상담 및 예약",
    description: "전화 또는 온라인으로 상담 후 일정을 예약합니다.",
  },
  {
    icon: UserCheck,
    step: "02",
    title: "매니저 배정",
    description: "전문 교육을 이수한 동행매니저가 배정됩니다.",
  },
  {
    icon: Building2,
    step: "03",
    title: "병원 동행",
    description: "이동부터 접수, 진료, 수납까지 함께합니다.",
  },
  {
    icon: Home,
    step: "04",
    title: "안전 귀가",
    description: "약 수령 후 자택까지 안전하게 모셔드립니다.",
  },
];

const ProcessSection = () => {
  return (
    <section id="process" className="py-24 bg-[image:var(--section-gradient)]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-primary mb-2 block">HOW IT WORKS</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            이용 절차
          </h2>
          <p className="text-muted-foreground">간편한 4단계로 동행 서비스를 이용하세요</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12 }}
              className="relative text-center"
            >
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-[60%] w-[80%] h-px border-t-2 border-dashed border-border" />
              )}
              <div className="w-20 h-20 mx-auto mb-5 rounded-2xl bg-primary/10 flex items-center justify-center relative">
                <step.icon className="w-8 h-8 text-primary" />
                <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center">
                  {step.step}
                </span>
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">{step.title}</h3>
              <p className="text-sm text-muted-foreground">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
