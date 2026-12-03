import { createContext, useContext } from 'react';
import type { WorldId } from './types';

export type View = 'home' | 'world' | 'log' | 'character' | 'logbook' | 'settings';

export interface Nav {
  view: View;
  worldId?: WorldId;
  go: (view: View, worldId?: WorldId) => void;
}

export const NavContext = createContext<Nav | null>(null);

export function useNav(): Nav {
  const nav = useContext(NavContext);
  if (!nav) throw new Error('useNav outside provider');
  return nav;
}
