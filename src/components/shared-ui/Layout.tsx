import React, { useEffect } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  LayoutContainer,
  Sidebar,
  SidebarHeader,
  LogoContainer,
  LogoText,
  LogoSubtitle,
  LogoIcon,
  MenuButton,
  SidebarNav,
  NavItem,
  NavText,
  MainContent,
  Header,
  HeaderLeft,
  MobileBrand,
  HeaderTitle,
  SearchBar,
  SearchIcon,
  SearchInput,
  HeaderRight,
  HeaderIconButton,
  UserProfile,
  Avatar,
  UserInfo,
  UserName,
  UserRole,
  PageViewport,
  MobileBottomNav,
  MobileNavItem
} from './styles';
import { 
  FiMap, 
  FiBookmark, 
  FiUsers, 
  FiCalendar, 
  FiMenu, 
  FiSun, 
  FiMoon, 
  FiBell, 
  FiClock
} from 'react-icons/fi';
import { RootState } from '../../reducers/store';
import { toggleSidebar, toggleTheme, setActiveView } from '../../reducers/uiSlice';

const Layout: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const sidebarOpen = useSelector((state: RootState) => state.ui.sidebarOpen);
  const themeMode = useSelector((state: RootState) => state.ui.themeMode);
  const activeView = useSelector((state: RootState) => state.ui.activeView);

  // Sync navigation view with pathname on reload
  useEffect(() => {
    const path = location.pathname.substring(1);
    if (path.startsWith('venue/')) {
      dispatch(setActiveView('venue'));
    } else if (['dashboard', 'saved', 'community', 'bookings', 'profile'].includes(path)) {
      dispatch(setActiveView(path as any));
    } else if (location.pathname === '/') {
      dispatch(setActiveView('dashboard'));
    }
  }, [location, dispatch]);

  const navItems = [
    { id: 'dashboard', label: 'Map Explorer', icon: <FiMap />, path: '/dashboard' },
    { id: 'saved', label: 'Saved Places', icon: <FiBookmark />, path: '/saved' },
    { id: 'community', label: 'Community Feed', icon: <FiUsers />, path: '/community' },
    { id: 'bookings', label: 'Bookings', icon: <FiCalendar />, path: '/bookings' },
  ];

  const handleNavClick = (id: string, path: string) => {
    dispatch(setActiveView(id as any));
    navigate(path);
  };

  const getPageTitle = () => {
    switch (activeView) {
      case 'dashboard': return 'Map Explorer';
      case 'saved': return 'Saved Places';
      case 'community': return 'Community Feed';
      case 'bookings': return 'My Bookings';
      case 'venue': return 'Venue Details';
      case 'profile': return 'My Profile';
      default: return 'WorkSpot';
    }
  };

  return (
    <LayoutContainer>
      {/* Desktop Sidebar */}
      <Sidebar $isOpen={sidebarOpen}>
        <SidebarHeader>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <LogoIcon>W</LogoIcon>
            <LogoContainer>
              <LogoText $isOpen={sidebarOpen}>WorkSpot</LogoText>
              <LogoSubtitle $isOpen={sidebarOpen}>Workspace Finder</LogoSubtitle>
            </LogoContainer>
          </div>
          {sidebarOpen && (
            <MenuButton onClick={() => dispatch(toggleSidebar())}>
              <FiMenu />
            </MenuButton>
          )}
        </SidebarHeader>

        {!sidebarOpen && (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '15px 0' }}>
            <MenuButton onClick={() => dispatch(toggleSidebar())}>
              <FiMenu />
            </MenuButton>
          </div>
        )}

        <SidebarNav>
          {navItems.map((item) => (
            <NavItem
              key={item.id}
              $active={activeView === item.id}
              $isOpen={sidebarOpen}
              onClick={() => handleNavClick(item.id, item.path)}
              title={!sidebarOpen ? item.label : undefined}
            >
              {item.icon}
              <NavText $isOpen={sidebarOpen}>{item.label}</NavText>
            </NavItem>
          ))}
        </SidebarNav>
      </Sidebar>

      <MainContent>
        {/* Responsive Header */}
        <Header>
          <HeaderLeft>
            <MobileBrand>WorkSpot</MobileBrand>
            <HeaderTitle>{getPageTitle()}</HeaderTitle>
          </HeaderLeft>

          <SearchBar>
            <SearchIcon />
            <SearchInput placeholder="Search spaces or cities..." type="text" />
          </SearchBar>

          <HeaderRight>
            <HeaderIconButton onClick={() => dispatch(toggleTheme())} title="Toggle Theme">
              {themeMode === 'light' ? <FiMoon /> : <FiSun />}
            </HeaderIconButton>
            <HeaderIconButton title="Notifications">
              <FiBell />
            </HeaderIconButton>
            <HeaderIconButton title="History">
              <FiClock />
            </HeaderIconButton>
            <UserProfile style={{ cursor: 'pointer' }} onClick={() => handleNavClick('profile', '/profile')}>
              <Avatar>
                <img 
                  alt="User profile" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCh9zaBzd0dAR2AQEuVcjxuf3Um5cq9mQ4YGRUtl1tsog-15P_UBfNmG--n26IcExkDrSrd0s563TMuMUgRsgwaVro9kzlcvZlq7hmpc5tPHRq6ly63duz6Ftqbd86K_VOHuHSyQuzaPGgTJ-n9rFXnqRsLS2xPdKKnzuv9maIJJHId_tMMz5RSExAfc_B9T5j4b8aOcZyLlIaO173-lOvDx9ZOnkQpiZHpwjXM7hc8ULixmZuhbjyciC6azByxB0219adgT01u" 
                />
              </Avatar>
              <UserInfo>
                <UserName>Pranav Prakash</UserName>
                <UserRole>Nomad Pro</UserRole>
              </UserInfo>
            </UserProfile>
          </HeaderRight>
        </Header>

        {/* Viewport for Routes */}
        <PageViewport style={{ paddingBottom: '70px' /* offset for mobile bottom nav */ }}>
          <Outlet />
        </PageViewport>
      </MainContent>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav>
        {navItems.map((item) => (
          <MobileNavItem
            key={item.id}
            $active={activeView === item.id}
            onClick={() => handleNavClick(item.id, item.path)}
          >
            {item.icon}
            <span>{item.label.split(' ')[0]}</span>
          </MobileNavItem>
        ))}
      </MobileBottomNav>
    </LayoutContainer>
  );
};

export default Layout;
