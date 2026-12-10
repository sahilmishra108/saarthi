import React from "react";
import Logo from "@/components/logo";

const AuthLayout = ({ children }) => {
  return (
    <div className="relative flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center gap-8 px-4 py-16">
      <div className="pointer-events-none absolute left-1/2 top-24 -z-10 h-72 w-[32rem] -translate-x-1/2 rounded-full bg-primary/25 blur-3xl" />
      <div className="flex flex-col items-center gap-3 text-center">
        <Logo markClassName="h-11 w-11" />
        <p className="text-sm text-muted-foreground">Your AI career strategist</p>
      </div>
      {children}
    </div>
  );
};

export default AuthLayout;
