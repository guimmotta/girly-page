import { useDispatch, useSelector } from 'react-redux';
import { toggleMobileMenu } from '../../features/ui/uiSlice';
import type { RootState } from '../../app/store';

const isOpen = useSelector((state: RootState) => state.ui.mobileMenuOpen);
const dispatch = useDispatch();

<button onClick={() => dispatch(toggleMobileMenu())}>
  {isOpen ? 'Close' : 'Menu'}
</button>