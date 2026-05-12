import Link from "next/link";
import { LoginForm } from "./LoginForm";

export default function LoginPage() {
  return (
    <div className="mx-auto flex max-w-md flex-col gap-6 px-4 py-12">
      <div className="text-center">
        <Link href="/" className="text-xl font-bold">
          <span className="text-primary">✦</span> chabu
        </Link>
      </div>
      <LoginForm />
    </div>
  );
}
