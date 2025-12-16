'use client';

import Image from 'next/image';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

interface LogoProps {
  width?: number;
  height?: number;
  className?: string;
}

export function Logo({ width = 32, height = 32, className }: LogoProps) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <Image
        src="/logo.svg"
        alt="aisearch"
        width={width}
        height={height}
        className={className}
      />
    );
  }

  return (
    <Image
      src={resolvedTheme === 'dark' ? '/logo-dark.svg' : '/logo.svg'}
      alt="aisearch"
      width={width}
      height={height}
      className={className}
    />
  );
}
