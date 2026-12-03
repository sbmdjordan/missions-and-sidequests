import { createContext, useContext } from 'react';
import type { Sidequest } from './types';

export type CompletionTarget =
  | { kind: 'sidequest'; quest: Sidequest }
  | { kind: 'mission'; title: string };

export const CompletionContext = createContext<((t: CompletionTarget) => void) | null>(null);

export function useComplete(): (t: CompletionTarget) => void {
  const fn = useContext(CompletionContext);
  if (!fn) throw new Error('useComplete outside provider');
  return fn;
}
