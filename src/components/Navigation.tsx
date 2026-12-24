// @ts-nocheck
"use client";
import React from 'react';
import StaggeredMenu from './StaggeredMenu';

const menuItems = [
  { label: 'HOME', link: '#' },
  { label: 'ABOUT ME', link: '#about' },
  { label: 'PROJECTS', link: '#projects' },
  { label: 'CERTIFICATION', link: '#certifications' },
  { label: 'LEADERSHIP', link: '#leadership' }
];

export default function Navigation() {
  return (
    <StaggeredMenu
      items={menuItems}
      position="right"
      isFixed={true}
      accentColor="#5227FF"
      changeMenuColorOnOpen={true}
      colors={["#B19EEF", "#5227FF", "#ffffff"]}
      logoUrl=""
    />
  );
}
