import { memo } from "react";
import Link from "next/link";
import Image from "next/image";

const Logo = memo(function Logo() {
  return (
    <Link 
      href="/" 
      className="flex items-center space-x-2 focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-offset-2 rounded-lg"
      aria-label="Weout - Home"
    >
      <div className="relative">
        <Image
          src="/logo.png"
          alt="Weout Logo"
          width={188}
          height={126}
          className="w-[109px] h-[73px] lg:w-[188px] lg:h-[126px]"
          style={{ aspectRatio: '109/73' }}
          priority
          loading="eager"
        />
      </div>
    </Link>
  );
});

export { Logo };
