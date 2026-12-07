import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from './index';

// Типізовані версії useDispatch / useSelector — використовуємо їх у компонентах
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
