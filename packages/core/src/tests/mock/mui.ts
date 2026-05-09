import { jest } from '@jest/globals';
import type React from 'react';

jest.mock('@vibe-design/react', () => {
  const antdReactMock: any = jest.requireActual('@vibe-design/react');
  return {
    ...antdReactMock,
    Drawer: (p: { children?: React.ReactNode }) => p.children,
    Row: (p: { children?: React.ReactNode }) => p.children,
    Col: (p: { children?: React.ReactNode }) => p.children,
    Autocomplete: () => 'Autocomplete',
  };
});
