import React from "react";

const MainLayout = ({ children }) => {
  return (
    <div className="relative pb-20 sm:pb-24">
      <div className="grid-background pointer-events-none absolute inset-x-0 top-0 h-[40rem] z-0" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12">{children}</div>
    </div>
  );
};

export default MainLayout;
