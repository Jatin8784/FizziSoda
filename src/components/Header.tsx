import React from "react";
import { FizziLogo } from "@/components/FizziLogo";

type Props = {};

export default function Header({}: Props) {
  return (
    <header className="relative z-[150] -mb-28 flex justify-center py-4">
      <div className="cursor-pointer transition-transform hover:scale-105 active:scale-95">
        <FizziLogo className="h-16 text-sky-900 md:h-20" />
      </div>
    </header>
  );
}
