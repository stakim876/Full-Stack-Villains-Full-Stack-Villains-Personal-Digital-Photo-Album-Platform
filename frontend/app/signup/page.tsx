import AuthForm from "@/components/AuthForm";

// 닉네임 칸은 AuthForm이 signup 모드일 때만 보여 준다.

export default function SignupPage() {
  return <AuthForm mode="signup" />;  
}