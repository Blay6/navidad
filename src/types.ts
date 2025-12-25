
// Add React import to resolve the React namespace for ReactNode
import React from 'react';

export interface GiftItem {
  id: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  tag?: string;
  code?: string;
}