import { useDispatch, useSelector, TypedUseSelectorHook } from 'react-redux';
import type { RootState, AppDispatch } from './store';

// Hooks typés personnalisés pour une utilisation dans toute l'application
// Au lieu d'utiliser les hooks `useDispatch` et `useSelector` de base,
// utilisez ces hooks typés dans votre application
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

// Ré-export des types pour une utilisation pratique
export type { RootState, AppDispatch } from './store';
