import styled, { keyframes } from 'styled-components';

export const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`;

export const pulse = keyframes`
  0% { transform: scale(0.9); opacity: 0.6; }
  50% { transform: scale(1.2); opacity: 1; }
  100% { transform: scale(0.9); opacity: 0.6; }
`;

export const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px 16px;
  animation: ${fadeIn} 0.4s ease-out;
  overflow-y: auto;
  height: 100%;

  /* Custom scrollbar styling */
  &::-webkit-scrollbar {
    width: 6px;
  }
  &::-webkit-scrollbar-track {
    background: transparent;
  }
  &::-webkit-scrollbar-thumb {
    background-color: ${(props) => props.theme.colors.outlineVariant};
    border-radius: 10px;
  }
`;

export const LayoutGrid = styled.div`
  display: grid;
  grid-template-columns: 3fr 6fr 3fr;
  gap: 24px;

  @media (max-width: 1024px) {
    grid-template-columns: 4fr 8fr;
  }
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const Sidebar = styled.aside`
  display: flex;
  flex-direction: column;
  gap: 24px;

  @media (max-width: 1024px) {
    &.right-sidebar {
      display: none;
    }
  }

  @media (max-width: 768px) {
    display: none;
  }
`;

export const GlassCard = styled.div`
  background-color: ${(props) => props.theme.colors.surfaceContainerLowest};
  border-radius: 16px;
  border: 1px solid ${(props) => props.theme.colors.border}50;
  padding: 20px;
  box-shadow: ${(props) => props.theme.shadows.sm};
`;

export const SidebarTitle = styled.h3`
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  color: ${(props) => props.theme.colors.onSurfaceVariant};
  margin-bottom: 16px;
  letter-spacing: 0.5px;
`;

export const ListBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const TrendItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  
  .flag-name {
    display: flex;
    align-items: center;
    gap: 12px;
    
    .flag {
      font-size: 24px;
    }
    
    .name {
      font-weight: 700;
      font-size: 14px;
      color: ${(props) => props.theme.colors.onSurface};
    }
    
    .count {
      font-size: 11px;
      color: ${(props) => props.theme.colors.onSurfaceVariant};
    }
  }

  svg {
    color: ${(props) => props.theme.colors.outline};
  }

  &:hover {
    .name {
      color: ${(props) => props.theme.colors.primary};
    }
  }
`;

export const ContributorItem = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  
  img {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    background-color: #cbd5e1;
    object-fit: cover;
  }

  .meta {
    display: flex;
    flex-direction: column;
    
    .name {
      font-weight: 700;
      font-size: 13px;
      color: ${(props) => props.theme.colors.onSurface};
    }
    
    .role {
      font-size: 11px;
      color: ${(props) => props.theme.colors.primary};
    }
  }
`;

export const FeedArea = styled.main`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const Composer = styled.div`
  background-color: ${(props) => props.theme.colors.surfaceContainerLow};
  border-radius: 16px;
  padding: 16px;
  border: 1px solid ${(props) => props.theme.colors.border};
`;

export const ComposerRow = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
  
  img {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    object-fit: cover;
  }
`;

export const ComposerInputBtn = styled.button`
  flex: 1;
  text-align: left;
  padding: 12px 16px;
  background-color: ${(props) => props.theme.colors.surfaceContainerLowest};
  border: 1px solid ${(props) => props.theme.colors.border};
  border-radius: 12px;
  color: ${(props) => props.theme.colors.onSurfaceVariant};
  font-size: 14px;
  cursor: pointer;
  transition: ${(props) => props.theme.transitions.default};

  &:hover {
    background-color: ${(props) => props.theme.colors.surfaceContainerHigh};
  }
`;

export const ComposerActions = styled.div`
  display: flex;
  gap: 16px;
  margin-top: 12px;
  padding-left: 56px;
`;

export const ActionBtn = styled.button<{ $color: string }>`
  background: none;
  border: none;
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  font-weight: 700;
  color: ${(props) => props.$color};
  cursor: pointer;
  padding: 6px 12px;
  border-radius: 99px;

  &:hover {
    background-color: ${(props) => props.$color}10;
  }
`;

export const FilterTabs = styled.div`
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding-bottom: 4px;
  
  &::-webkit-scrollbar {
    display: none;
  }
`;

export const TabButton = styled.button<{ $active: boolean }>`
  padding: 8px 16px;
  border-radius: 99px;
  border: none;
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;
  background-color: ${(props) => props.$active ? props.theme.colors.primary : props.theme.colors.surfaceContainerHigh};
  color: ${(props) => props.$active ? '#ffffff' : props.theme.colors.onSurfaceVariant};
  transition: ${(props) => props.theme.transitions.default};

  &:hover {
    background-color: ${(props) => props.$active ? props.theme.colors.primary : props.theme.colors.outlineVariant};
  }
`;

export const ArticleList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const ArticleCard = styled.article`
  background-color: ${(props) => props.theme.colors.surfaceContainerLowest};
  border-radius: 16px;
  border: 1px solid ${(props) => props.theme.colors.border};
  overflow: hidden;
  transition: transform 0.2s;

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${(props) => props.theme.shadows.sm};
  }
`;

export const ArticleHeader = styled.div`
  padding: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  
  .author {
    display: flex;
    align-items: center;
    gap: 12px;
    
    img {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      object-fit: cover;
    }
    
    .meta {
      display: flex;
      flex-direction: column;
      
      .name {
        font-weight: 700;
        font-size: 14px;
        color: ${(props) => props.theme.colors.onSurface};
      }
      
      .time {
        font-size: 11px;
        color: ${(props) => props.theme.colors.onSurfaceVariant};
      }
    }
  }

  .options {
    background: none;
    border: none;
    color: ${(props) => props.theme.colors.outline};
    cursor: pointer;
    font-size: 18px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
`;

export const ArticleBody = styled.div`
  padding: 0 16px 16px;
  font-size: 14px;
  line-height: 1.5;
  color: ${(props) => props.theme.colors.onSurface};
`;

export const ArticleImage = styled.div`
  height: 240px;
  background-color: #f1f5f9;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

export const WifiSpeedBlock = styled.div`
  padding: 0 16px 16px;
  display: flex;
  gap: 16px;
  align-items: center;
  
  .details {
    flex: 1;
    
    .venue {
      font-size: 16px;
      font-weight: 700;
      color: ${(props) => props.theme.colors.onSurface};
    }
    
    .location {
      font-size: 13px;
      color: ${(props) => props.theme.colors.onSurfaceVariant};
    }
  }

  .speed-grid {
    display: flex;
    gap: 8px;
  }
`;

export const SpeedBox = styled.div<{ $type: 'down' | 'up' }>`
  background-color: ${(props) => props.theme.colors.surfaceContainerHigh};
  border: 1px solid ${(props) => props.$type === 'down' ? props.theme.colors.success + '22' : props.theme.colors.primary + '22'};
  border-radius: 12px;
  padding: 10px 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 80px;

  svg {
    font-size: 14px;
    color: ${(props) => props.$type === 'down' ? props.theme.colors.success : props.theme.colors.primary};
    margin-bottom: 2px;
  }

  .num {
    font-weight: 800;
    font-size: 18px;
    color: ${(props) => props.$type === 'down' ? props.theme.colors.success : props.theme.colors.primary};
  }

  .unit {
    font-size: 9px;
    font-weight: 600;
    color: ${(props) => props.theme.colors.onSurfaceVariant};
  }
`;

export const WifiBadge = styled.span`
  background-color: ${(props) => props.theme.colors.secondaryContainer};
  color: ${(props) => props.theme.colors.onSecondaryContainer};
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
`;

export const ArticleFooter = styled.div`
  padding: 12px 16px;
  border-top: 1px solid ${(props) => props.theme.colors.border}44;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: ${(props) => props.theme.colors.surfaceContainerLowest};
`;

export const LeftControls = styled.div`
  display: flex;
  gap: 20px;
`;

export const FooterBtn = styled.button<{ $active?: boolean }>`
  background: none;
  border: none;
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: ${(props) => props.$active ? props.theme.colors.danger : props.theme.colors.onSurfaceVariant};
  cursor: pointer;

  &:hover {
    color: ${(props) => props.$active ? props.theme.colors.danger : props.theme.colors.primary};
  }
  
  svg {
    font-size: 16px;
    fill: ${(props) => props.$active ? 'currentColor' : 'none'};
  }
`;

export const CardMiniMap = styled.div`
  height: 160px;
  border-radius: 12px;
  overflow: hidden;
  position: relative;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    filter: grayscale(1);
  }
  
  .map-overlay {
    position: absolute;
    inset: 0;
    background-color: rgba(53, 37, 205, 0.08);
  }

  .pulse-marker {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 12px;
    height: 12px;
    background-color: ${(props) => props.theme.colors.primary};
    border-radius: 50%;
    border: 2px solid white;
    box-shadow: ${(props) => props.theme.shadows.md};
    
    &::after {
      content: '';
      position: absolute;
      inset: -6px;
      border: 2px solid ${(props) => props.theme.colors.primary};
      border-radius: 50%;
      animation: ${pulse} 1.5s infinite;
    }
  }

  .active-badge {
    position: absolute;
    bottom: 8px;
    left: 8px;
    background-color: ${(props) => props.theme.colors.surfaceContainerLowest};
    padding: 2px 8px;
    border-radius: 4px;
    font-size: 9px;
    font-weight: 700;
    box-shadow: ${(props) => props.theme.shadows.sm};
  }
`;

export const FooterLinks = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 0 8px;
  
  a {
    font-size: 11px;
    color: ${(props) => props.theme.colors.outline};
    text-decoration: none;

    &:hover {
      color: ${(props) => props.theme.colors.primary};
      text-decoration: underline;
    }
  }
  
  p {
    font-size: 11px;
    color: ${(props) => props.theme.colors.outline};
    width: 100%;
    margin-top: 8px;
  }
`;
