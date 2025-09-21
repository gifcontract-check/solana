import type { SVGProps } from 'react';

export function SolanaIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 250 182.3"
      {...props}
    >
      <defs>
        <linearGradient
          id="solana_svg__a"
          x1="130.3"
          x2="59.9"
          y1="23.1"
          y2="152.3"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#00ffa3" offset="0" />
          <stop stopColor="#dc1fff" offset="1" />
        </linearGradient>
        <linearGradient
          id="solana_svg__b"
          x1="120.3"
          x2="190.8"
          y1="159.2"
          y2="30.1"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#00ffa3" offset="0" />
          <stop stopColor="#dc1fff" offset="1" />
        </linearGradient>
        <linearGradient
          id="solana_svg__c"
          x1="162.1"
          x2="88.2"
          y1="91.2"
          y2="91.2"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#00ffa3" offset="0" />
          <stop stopColor="#dc1fff" offset="1" />
        </linearGradient>
      </defs>
      <path
        d="M45.5.5h158.9c25.1 0 45.5 20.4 45.5 45.5v90.8c0 25.1-20.4 45.5-45.5 45.5H45.5C20.4 182.3.5 161.9.5 136.8V46C.5 20.9 20.4.5 45.5.5Z"
        style={{
          fill: '#0d051f',
          strokeWidth: 0,
        }}
      />
      <path
        d="M58.3 47.9h30.2c2.4 0 4.4 2 4.4 4.4v77.6c0 2.4-2 4.4-4.4 4.4H58.3c-2.4 0-4.4-2-4.4-4.4V52.3c0-2.4 2-4.4 4.4-4.4Z"
        style={{
          fill: 'url(#solana_svg__a)',
          strokeWidth: 0,
        }}
      />
      <path
        d="M161.5 134.4h-30.2c-2.4 0-4.4-2-4.4-4.4V52.3c0-2.4 2-4.4 4.4-4.4h30.2c2.4 0 4.4 2 4.4 4.4v77.6c0 2.5-2 4.5-4.4 4.5Z"
        style={{
          fill: 'url(#solana_svg__b)',
          strokeWidth: 0,
        }}
      />
      <path
        d="M110.1 47.9h30.2c2.4 0 4.4 2 4.4 4.4v26.4c0 2.4-2 4.4-4.4 4.4h-30.2c-2.4 0-4.4-2-4.4-4.4V52.3c0-2.4 2-4.4 4.4-4.4Z"
        style={{
          fill: 'url(#solana_svg__c)',
          strokeWidth: 0,
        }}
      />
    </svg>
  );
}

