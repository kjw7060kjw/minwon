import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

const signupSchema = z.object({
  username: z.string().trim().min(3, "아이디는 3자 이상이어야 합니다").max(30, "아이디는 30자 이하여야 합니다"),
  password: z.string().min(6, "비밀번호는 6자 이상이어야 합니다"),
  full_name: z.string().trim().min(1, "이름을 입력해주세요").max(50),
  phone: z.string().trim().min(1, "전화번호를 입력해주세요").max(20),
  email: z.string().trim().email("올바른 이메일 주소를 입력해주세요"),
  address: z.string().trim().min(1, "주소를 입력해주세요").max(200),
});

const Signup = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    username: "",
    password: "",
    full_name: "",
    phone: "",
    email: "",
    address: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const result = signupSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) fieldErrors[err.path[0] as string] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setLoading(true);
    try {
      // Use email+password for Supabase auth, username stored in profile
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: form.email,
        password: form.password,
        options: {
          emailRedirectTo: window.location.origin,
        },
      });

      if (authError) {
        toast({ title: "회원가입 실패", description: authError.message, variant: "destructive" });
        setLoading(false);
        return;
      }

      if (authData.user) {
        const { error: profileError } = await supabase.from("profiles").insert({
          user_id: authData.user.id,
          username: form.username,
          full_name: form.full_name,
          phone: form.phone,
          email: form.email,
          address: form.address,
        });

        if (profileError) {
          toast({ title: "프로필 저장 실패", description: profileError.message, variant: "destructive" });
          setLoading(false);
          return;
        }
      }

      toast({ title: "회원가입 완료!", description: "로그인 페이지로 이동합니다." });
      navigate("/login");
    } catch {
      toast({ title: "오류가 발생했습니다", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">동</span>
            </div>
            <span className="text-lg font-bold text-foreground">동행케어</span>
          </Link>
          <h1 className="text-2xl font-bold text-foreground">회원가입</h1>
          <p className="text-muted-foreground mt-2">서비스 이용을 위해 가입해주세요</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-card rounded-2xl p-8 shadow-[var(--card-shadow)] border border-border space-y-4"
        >
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">아이디</label>
            <Input
              placeholder="사용할 아이디"
              value={form.username}
              onChange={(e) => handleChange("username", e.target.value)}
            />
            {errors.username && <p className="text-sm text-destructive mt-1">{errors.username}</p>}
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">비밀번호</label>
            <Input
              type="password"
              placeholder="6자 이상"
              value={form.password}
              onChange={(e) => handleChange("password", e.target.value)}
            />
            {errors.password && <p className="text-sm text-destructive mt-1">{errors.password}</p>}
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">이름</label>
            <Input
              placeholder="홍길동"
              value={form.full_name}
              onChange={(e) => handleChange("full_name", e.target.value)}
            />
            {errors.full_name && <p className="text-sm text-destructive mt-1">{errors.full_name}</p>}
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">전화번호</label>
            <Input
              placeholder="010-1234-5678"
              value={form.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
            />
            {errors.phone && <p className="text-sm text-destructive mt-1">{errors.phone}</p>}
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">이메일</label>
            <Input
              type="email"
              placeholder="email@example.com"
              value={form.email}
              onChange={(e) => handleChange("email", e.target.value)}
            />
            {errors.email && <p className="text-sm text-destructive mt-1">{errors.email}</p>}
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">주소</label>
            <Input
              placeholder="서울특별시 강남구..."
              value={form.address}
              onChange={(e) => handleChange("address", e.target.value)}
            />
            {errors.address && <p className="text-sm text-destructive mt-1">{errors.address}</p>}
          </div>

          <Button type="submit" className="w-full" size="lg" disabled={loading}>
            {loading ? "가입 중..." : "회원가입"}
          </Button>

          <p className="text-sm text-center text-muted-foreground">
            이미 계정이 있으신가요?{" "}
            <Link to="/login" className="text-primary font-medium hover:underline">
              로그인
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Signup;
