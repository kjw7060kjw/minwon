import { motion } from "framer-motion";
import { Phone, MessageCircle, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { useToast } from "@/components/ui/use-toast";

const ContactSection = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", phone: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "상담 신청이 완료되었습니다",
      description: "빠른 시간 내에 연락드리겠습니다.",
    });
    setForm({ name: "", phone: "", message: "" });
  };

  return (
    <section id="contact" className="py-24 bg-[image:var(--section-gradient)]">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-sm font-semibold text-primary mb-2 block">CONTACT US</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              무료 상담 신청
            </h2>
            <p className="text-muted-foreground mb-10 leading-relaxed">
              서비스에 대해 궁금한 점이 있으시면 언제든지 문의해 주세요.
              전문 상담사가 친절하게 안내해 드립니다.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center">
                  <Phone className="w-5 h-5 text-accent-foreground" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">전화 상담</div>
                  <div className="font-semibold text-foreground">1588-0000</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 text-accent-foreground" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">카카오톡 상담</div>
                  <div className="font-semibold text-foreground">@동행케어</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-accent-foreground" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">주소</div>
                  <div className="font-semibold text-foreground">서울특별시 강남구 테헤란로 123</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <form
              onSubmit={handleSubmit}
              className="bg-card rounded-2xl p-8 shadow-[var(--card-shadow)] border border-border"
            >
              <h3 className="text-xl font-bold text-card-foreground mb-6">상담 신청서</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">이름</label>
                  <Input
                    placeholder="홍길동"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">연락처</label>
                  <Input
                    placeholder="010-1234-5678"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">상담 내용</label>
                  <Textarea
                    placeholder="필요하신 서비스나 궁금한 점을 적어주세요"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                </div>
                <Button type="submit" className="w-full" size="lg">
                  무료 상담 신청하기
                </Button>
                <p className="text-xs text-muted-foreground text-center">
                  신청 후 1시간 이내에 연락드립니다
                </p>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
