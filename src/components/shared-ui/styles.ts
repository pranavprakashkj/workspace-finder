import styled from 'styled-components';
import { FiSearch } from 'react-icons/fi';

export const LayoutContainer = styled.div`
  display: flex;
  height: 100vh;
  width: 100vw;
  background-color: ${(props) => props.theme.colors.background};
  color: ${(props) => props.theme.colors.onBackground};
  transition: ${(props) => props.theme.transitions.default};
  overflow: hidden;
`;

export const Sidebar = styled.aside<{ $isOpen: boolean }>`
  width: ${(props) => (props.$isOpen ? '260px' : '76px')};
  background-color: ${(props) => props.theme.colors.sidebarBg};
  height: 100%;
  display: flex;
  flex-direction: column;
  transition: ${(props) => props.theme.transitions.default};
  border-right: 1px solid ${(props) => props.theme.colors.border};
  z-index: 100;
  position: relative;
  
  @media (max-width: 768px) {
    display: none;
  }
`;

export const SidebarHeader = styled.div`
  height: 70px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  border-bottom: 1px solid ${(props) => props.theme.colors.border};
`;

export const LogoContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

export const LogoText = styled.h1<{ $isOpen: boolean }>`
  font-family: 'Inter', sans-serif;
  font-size: 22px;
  font-weight: 800;
  color: ${(props) => props.theme.colors.primary};
  display: ${(props) => (props.$isOpen ? 'block' : 'none')};
  margin: 0;
  letter-spacing: -0.5px;
`;

export const LogoSubtitle = styled.span<{ $isOpen: boolean }>`
  font-size: 10px;
  font-weight: 500;
  color: ${(props) => props.theme.colors.onSurfaceVariant};
  display: ${(props) => (props.$isOpen ? 'block' : 'none')};
  opacity: 0.7;
`;

export const LogoIcon = styled.div`
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background-color: ${(props) => props.theme.colors.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 900;
  color: white;
  font-size: 20px;
  box-shadow: 0 4px 6px -1px rgba(53, 37, 205, 0.2);
`;

export const MenuButton = styled.button`
  background: none;
  border: none;
  color: ${(props) => props.theme.colors.onSurfaceVariant};
  font-size: 20px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px;
  border-radius: 8px;
  transition: ${(props) => props.theme.transitions.default};

  &:hover {
    background-color: ${(props) => props.theme.colors.sidebarActiveBg};
  }
`;

export const SidebarNav = styled.nav`
  flex: 1;
  padding: 20px 10px;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

interface NavItemProps {
  $active: boolean;
  $isOpen: boolean;
}

export const NavItem = styled.button<NavItemProps>`
  width: 100%;
  display: flex;
  align-items: center;
  padding: 12px ${(props) => (props.$isOpen ? '16px' : '0')};
  justify-content: ${(props) => (props.$isOpen ? 'flex-start' : 'center')};
  gap: 12px;
  background-color: ${(props) => (props.$active ? props.theme.colors.sidebarActiveBg : 'transparent')};
  border: none;
  border-radius: 12px;
  color: ${(props) => (props.$active ? props.theme.colors.primary : props.theme.colors.onSurfaceVariant)};
  font-weight: ${(props) => (props.$active ? '700' : '500')};
  cursor: pointer;
  transition: ${(props) => props.theme.transitions.default};
  font-family: 'Inter', sans-serif;
  font-size: 14px;

  &:hover {
    background-color: ${(props) => props.theme.colors.sidebarActiveBg};
    color: ${(props) => props.theme.colors.primary};
  }
`;

export const NavText = styled.span<{ $isOpen: boolean }>`
  display: ${(props) => (props.$isOpen ? 'block' : 'none')};
`;

export const MainContent = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
`;

export const Header = styled.header`
  height: 70px;
  background-color: ${(props) => props.theme.colors.surfaceContainerLow};
  border-bottom: 1px solid ${(props) => props.theme.colors.border};
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 30px;
  transition: ${(props) => props.theme.transitions.default};
  z-index: 50;

  @media (max-width: 768px) {
    padding: 0 16px;
  }
`;

export const HeaderLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

export const MobileBrand = styled.span`
  font-family: 'Inter', sans-serif;
  font-size: 20px;
  font-weight: 800;
  color: ${(props) => props.theme.colors.primary};
  display: none;

  @media (max-width: 768px) {
    display: inline-block;
  }
`;

export const HeaderTitle = styled.h2`
  font-family: 'Inter', sans-serif;
  font-size: 20px;
  font-weight: 700;
  text-transform: capitalize;

  @media (max-width: 768px) {
    display: none;
  }
`;

export const SearchBar = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  background-color: ${(props) => props.theme.colors.surfaceContainerHigh};
  border-radius: 9999px;
  padding: 8px 16px 8px 40px;
  width: 320px;

  @media (max-width: 1024px) {
    display: none;
  }
`;

export const SearchIcon = styled(FiSearch)`
  position: absolute;
  left: 14px;
  color: ${(props) => props.theme.colors.onSurfaceVariant};
  font-size: 18px;
`;

export const SearchInput = styled.input`
  background: transparent;
  border: none;
  outline: none;
  width: 100%;
  font-size: 14px;
  color: ${(props) => props.theme.colors.onSurface};

  &::placeholder {
    color: ${(props) => props.theme.colors.onSurfaceVariant};
    opacity: 0.6;
  }
`;

export const HeaderRight = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

export const HeaderIconButton = styled.button`
  background: none;
  border: none;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${(props) => props.theme.colors.onSurfaceVariant};
  font-size: 18px;
  transition: ${(props) => props.theme.transitions.default};

  &:hover {
    background-color: ${(props) => props.theme.colors.sidebarActiveBg};
    color: ${(props) => props.theme.colors.primary};
  }

  &:active {
    transform: scale(0.95);
  }
`;

export const UserProfile = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-left: 8px;
`;

export const Avatar = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: ${(props) => props.theme.colors.sidebarActiveBg};
  color: ${(props) => props.theme.colors.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 14px;
  border: 2px solid ${(props) => props.theme.colors.primary}22;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

export const UserInfo = styled.div`
  display: flex;
  flex-direction: column;
  @media (max-width: 1024px) {
    display: none;
  }
`;

export const UserName = styled.span`
  font-size: 14px;
  font-weight: 600;
  color: ${(props) => props.theme.colors.onSurface};
`;

export const UserRole = styled.span`
  font-size: 11px;
  color: ${(props) => props.theme.colors.onSurfaceVariant};
  opacity: 0.8;
`;

export const PageViewport = styled.main`
  flex: 1;
  overflow: hidden;
  position: relative;
  display: flex;
  flex-direction: column;
`;

export const MobileBottomNav = styled.nav`
  display: none;
  height: 64px;
  background-color: ${(props) => props.theme.colors.surface};
  border-top: 1px solid ${(props) => props.theme.colors.border};
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 100;
  justify-content: space-around;
  align-items: center;

  @media (max-width: 768px) {
    display: flex;
  }
`;

export const MobileNavItem = styled.button<{ $active: boolean }>`
  background: none;
  border: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  color: ${(props) => (props.$active ? props.theme.colors.primary : props.theme.colors.onSurfaceVariant)};
  font-weight: ${(props) => (props.$active ? '700' : '500')};
  cursor: pointer;
  font-size: 10px;
  font-family: 'Inter', sans-serif;
  transition: ${(props) => props.theme.transitions.default};

  svg {
    font-size: 20px;
  }
`;
