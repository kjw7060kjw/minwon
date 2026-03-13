import { motion } from "framer-motion";
import { ArrowRight, Shield, Clock, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-illustration.png";

const badges = [
  { icon: Shield, label: "전문 매니저" },
  { icon: Clock, label: "24시간 예약" },
  { icon: Heart, label: "맞춤 케어" },
];

const HeroSection = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-16 overflow-hidden">
      <div className="absolute inset-0 bg-[image:var(--section-gradient)]" />
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-accent-foreground text-sm font-medium mb-6">
              <Heart className="w-4 h-4" />
              병원동행 서비스 플랫폼
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-foreground">
              혼자가 아닌,
              <br />
              <span className="text-primary">함께하는</span> 병원길
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-lg leading-relaxed">
              전문 동행매니저가 병원 이동부터 접수, 진료, 수납, 약 수령, 귀가까지
              모든 과정을 함께합니다. 안심하고 맡겨주세요.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Button size="lg" className="gap-2 text-base px-8">
                무료 상담 신청
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button size="lg" variant="outline" className="text-base px-8">
                서비스 알아보기
              </Button>
            </div>

            <div className="flex gap-6">
              {badges.map((badge) => (
                <div key={badge.label} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center">
                    <badge.icon className="w-4 h-4 text-accent-foreground" />
                  </div>
                  {badge.label}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="hidden lg:block"
          >
            <img
              src={heroImage}
              alt="병원동행 서비스 일러스트레이션"
              className="w-full rounded-2xl shadow-[var(--card-shadow)]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
