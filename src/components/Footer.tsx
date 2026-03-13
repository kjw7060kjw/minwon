const Footer = () => {
  return (
    <footer className="bg-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">동</span>
              </div>
              <span className="text-lg font-bold text-background">동행케어</span>
            </div>
            <p className="text-sm text-background/60 leading-relaxed">
              전문 동행매니저가 병원 이용의 모든 과정을
              <br />
              함께하는 프리미엄 동행 서비스
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-background mb-4">서비스</h4>
            <ul className="space-y-2 text-sm text-background/60">
              <li>병원 동행 서비스</li>
              <li>일상 동행 서비스</li>
              <li>맞춤형 케어 서비스</li>
              <li>이용료 안내</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-background mb-4">고객센터</h4>
            <ul className="space-y-2 text-sm text-background/60">
              <li>전화: 1588-0000</li>
              <li>이메일: help@donghaeng.care</li>
              <li>운영시간: 평일 09:00 - 18:00</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-background/10 pt-8 text-center text-xs text-background/40">
          © 2026 동행케어. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
