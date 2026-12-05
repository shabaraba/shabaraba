import React from 'react';
import { GoogleAdSense } from '../../components/GoogleAdSense';

export default function TagsLayout({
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
