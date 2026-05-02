import { useDispatch, useSelector, TypedUseSelectorHook } from 'react-redux';
import type { RootState, AppDispatch } from './index';

/**
 * Pre-typed `useDispatch` hook
 */
export const useAppDispatch = () => useDispatch<AppDispatch>();

/**
 * Pre-typed `useSelector` hook
 */
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
