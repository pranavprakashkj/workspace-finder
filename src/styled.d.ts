import 'styled-components';
import { StyledThemeType } from './theme';

declare module 'styled-components' {
  export interface DefaultTheme extends StyledThemeType {}
}
