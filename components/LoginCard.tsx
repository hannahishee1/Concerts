"use client";

import LoginForm from "@/components/LoginForm";

export default function LoginCard() {
  return (
    <div className="card bg-base-100 shadow-2xl border border-base-300/80 rounded-2xl w-full text-left animate-fade-in-up">
      <div className="card-body p-4 md:p-6">
        <LoginForm />
      </div>
    </div>
  );
}
