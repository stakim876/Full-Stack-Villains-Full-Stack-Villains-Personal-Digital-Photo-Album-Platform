import AuthForm from "@/components/AuthForm";

// 로그인과 가입은 같은 폼을 쓰고, 이 페이지는 모드만 넘긴다.

export default function LoginPage() {
  return <AuthForm mode="login" />;  
}