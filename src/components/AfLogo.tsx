import React from "react";

interface LogoProps {
  className?: string;
}

export function AfLogoEmblem({ className = "h-8 w-auto" }: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 372 180"
      className={className}
      aria-label="AF Cargas y Descargas"
    >
      <polyline
        fill="none"
        stroke="currentColor"
        strokeMiterlimit="10"
        strokeWidth="12"
        points="4 8 74 8 74 172 4 172"
      />
      <path
        fill="none"
        stroke="currentColor"
        strokeMiterlimit="10"
        strokeWidth="8"
        d="M71.91,119.57s42.58-3.84,45.87,19.19c0,0,4.75,18.46,32.35,11.69l17.55-7.67s18.64.73,29.78-8.23c0,0,11.88-1.28,13.16-14.8l2.2-20.47S212.09,83.2,200.21,81c0,0-15.17-3.29-9.51,10.41,0,0,5.12,9.14-4.2,14.08,0,0-20.1,5.29-26.32-4.39-4.38-7.49-3.84-11.7-3.84-11.7l.19-28.14s-.37-4,3.84-8c0,0,2.92-3.29,13-8.78l9.87-4.56s8-7.68,4.57-12.61l-20.29-2.2s-23-2.74-43.31,11L97.31,57.8l-3.1,1.27-23,.74Z"
      />
      <polyline
        fill="none"
        stroke="currentColor"
        strokeMiterlimit="10"
        strokeWidth="12"
        points="368 172 298 172 298 8 368 8"
      />
      <path
        fill="none"
        stroke="currentColor"
        strokeMiterlimit="10"
        strokeWidth="8"
        d="M299.86,60.43S257.28,64.26,254,41.24c0,0-4.75-18.46-32.35-11.7L204.1,37.22s-18.65-.74-29.79,8.22c0,0-11.88,1.28-13.16,14.8L159,80.71s.73,16.08,12.61,18.28c0,0,15.16,3.29,9.5-10.42,0,0-5.12-9.14,4.2-14.07,0,0,20.11-5.3,26.32,4.38,4.39,7.5,3.84,11.7,3.84,11.7l-.19,28.15s.37,4-3.83,8c0,0-2.93,3.29-13,8.77l-9.87,4.57s-8,7.67-4.57,12.61l20.29,2.19s23,2.74,43.31-11l26.87-21.75,3.1-1.28,23-.73Z"
      />
      <circle fill="currentColor" cx="182.33" cy="121.55" r="10.5" />
      <circle fill="currentColor" cx="188.17" cy="58.44" r="10.5" />
    </svg>
  );
}
