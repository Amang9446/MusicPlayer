import Routes from '../constants/routes';
import {
  Home,
  MusicLibrary2,
  SearchNormal,
  User,
} from 'iconsax-react-nativejs';

export const TAB_ICONS = {
  [Routes.HOME]: Home,
  [Routes.LIBRARY]: MusicLibrary2,
  [Routes.SEARCH]: SearchNormal,
  [Routes.PROFILE]: User,
};
