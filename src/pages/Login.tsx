import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

const Login = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!username.trim() || !password) {
      toast({ title: "아이디와 비밀번호를 입력해주세요", variant: "destructive" });
      return;
    }

    setLoading(true);
    try {
      // Look up email by username from profiles (public read needed)
      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("email")
        .eq("username", username.trim())
        .maybeSingle();

      if (profileError || !profile) {
        toast({ title: "로그인 실패", description: "존재하지 않는 아이디입니다.", variant: "destructive" });
        setLoading(false);
        return;
      }

      const { error: authError } = await supabase.auth.signInWithPassword({
        email: profile.email,
        password,
      });

      if (authError) {
        toast({ title: "로그인 실패", description: "비밀번호가 올바르지 않습니다.", variant: "destructive" });
        setLoading(false);
        return;
      }

      toast({ title: "로그인 성공!" });
      navigate("/");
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
          <h1 className="text-2xl font-bold text-foreground">로그인</h1>
          <p className="text-muted-foreground mt-2">아이디와 비밀번호로 로그인하세요</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-card rounded-2xl p-8 shadow-[var(--card-shadow)] border border-border space-y-4"
        >
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">아이디</label>
            <Input
              placeholder="아이디 입력"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">비밀번호</label>
            <Input
              type="password"
              placeholder="비밀번호 입력"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <Button type="submit" className="w-full" size="lg" disabled={loading}>
            {loading ? "로그인 중..." : "로그인"}
          </Button>

          <p className="text-sm text-center text-muted-foreground">
            계정이 없으신가요?{" "}
            <Link to="/signup" className="text-primary font-medium hover:underline">
              회원가입
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
