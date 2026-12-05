import React from 'react';
import { GoogleAdSense } from '../../components/GoogleAdSense';

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <GoogleAdSense />
      {children}
    </>
  );
}
