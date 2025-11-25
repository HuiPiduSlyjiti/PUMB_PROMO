import React from 'react';

export interface Review {
  id: number;
  name: string;
  role: string;
  avatar: string;
  text: string;
  rating: number;
}

export interface FaqItem {
  id: number;
  question: string;
  answer: React.ReactNode;
}

export interface Step {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}