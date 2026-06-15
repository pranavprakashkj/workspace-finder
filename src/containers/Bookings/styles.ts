import styled, { keyframes } from 'styled-components';

export const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`;

export const Container = styled.div`
  max-width: 1000px;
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

export const Title = styled.h2`
  font-size: 28px;
  font-weight: 800;
  color: ${(props) => props.theme.colors.primary};
  margin-bottom: 24px;
`;

export const TabContainer = styled.div`
  display: flex;
  border-bottom: 1px solid ${(props) => props.theme.colors.border};
  width: 100%;
  margin-bottom: 24px;
`;

export const TabButton = styled.button<{ $active: boolean }>`
  flex: 1;
  background: none;
  border: none;
  padding: 14px;
  font-family: 'Inter', sans-serif;
  font-size: 15px;
  font-weight: 700;
  color: ${(props) => props.$active ? props.theme.colors.primary : props.theme.colors.onSurfaceVariant};
  cursor: pointer;
  position: relative;
  transition: ${(props) => props.theme.transitions.default};
  border-bottom: 2px solid ${(props) => props.$active ? props.theme.colors.primary : 'transparent'};

  &:hover {
    color: ${(props) => props.theme.colors.primary};
  }
`;

export const ListSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const BookingCard = styled.div<{ $isPast?: boolean }>`
  background-color: ${(props) => props.theme.colors.surfaceContainerLowest};
  border-radius: 16px;
  border: 1px solid ${(props) => props.theme.colors.border}66;
  box-shadow: ${(props) => props.theme.shadows.sm};
  overflow: hidden;
  display: flex;
  flex-direction: column;
  opacity: ${(props) => props.$isPast ? 0.85 : 1};
  filter: ${(props) => props.$isPast ? 'grayscale(0.1)' : 'none'};
  transition: ${(props) => props.theme.transitions.default};

  &:hover {
    box-shadow: ${(props) => props.theme.shadows.md};
  }

  @media (min-width: 769px) {
    flex-direction: row;
    height: 180px;
  }
`;

export const CardHero = styled.div`
  height: 140px;
  position: relative;
  background-color: #cbd5e1;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  @media (min-width: 769px) {
    width: 260px;
    height: 100%;
    flex-shrink: 0;
  }
`;

export const HeroBadge = styled.span`
  position: absolute;
  top: 12px;
  right: 12px;
  background-color: ${(props) => props.theme.colors.secondaryContainer};
  color: ${(props) => props.theme.colors.secondary};
  padding: 4px 10px;
  border-radius: 8px;
  font-size: 11px;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 6px;
  box-shadow: ${(props) => props.theme.shadows.sm};
`;

export const CardContent = styled.div`
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex-grow: 1;
  justify-content: space-between;
`;

export const CardHeaderRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  
  .title-group {
    display: flex;
    flex-direction: column;
  }
  
  .title {
    font-size: 18px;
    font-weight: 700;
    color: ${(props) => props.theme.colors.onSurface};
  }

  .loc {
    font-size: 12px;
    color: ${(props) => props.theme.colors.onSurfaceVariant};
  }

  .code {
    font-size: 13px;
    font-weight: 700;
    color: ${(props) => props.theme.colors.primary};
  }
`;

export const DateTimeBar = styled.div`
  display: flex;
  gap: 16px;
  padding: 10px 0;
  border-top: 1px solid ${(props) => props.theme.colors.border}33;
  border-bottom: 1px solid ${(props) => props.theme.colors.border}33;

  .item {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 13px;
    color: ${(props) => props.theme.colors.onSurface};
    
    svg {
      color: ${(props) => props.theme.colors.primary};
    }
  }
`;

export const CardActions = styled.div`
  display: flex;
  gap: 12px;
`;

export const ActionBtnPrimary = styled.button`
  flex: 1;
  padding: 10px;
  border-radius: 8px;
  border: none;
  background-color: ${(props) => props.theme.colors.primary};
  color: white;
  font-weight: 700;
  font-size: 13px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  cursor: pointer;
  transition: ${(props) => props.theme.transitions.default};

  &:hover {
    background-color: ${(props) => props.theme.colors.primaryContainer};
  }
`;

export const ActionBtnIcon = styled.button`
  width: 42px;
  height: 38px;
  border-radius: 8px;
  border: 1px solid ${(props) => props.theme.colors.border};
  background: transparent;
  color: ${(props) => props.theme.colors.onSurfaceVariant};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  
  &:hover {
    background-color: ${(props) => props.theme.colors.sidebarActiveBg};
    color: ${(props) => props.theme.colors.primary};
  }
`;

export const PastBookingLayout = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px;
  
  img {
    width: 80px;
    height: 80px;
    border-radius: 12px;
    object-fit: cover;
    background-color: #e2e8f0;
  }
  
  .details {
    flex-grow: 1;
    display: flex;
    flex-direction: column;
    
    .name {
      font-weight: 700;
      font-size: 14px;
      color: ${(props) => props.theme.colors.onSurface};
    }
    
    .loc {
      font-size: 12px;
      color: ${(props) => props.theme.colors.onSurfaceVariant};
      margin-top: 2px;
    }
    
    .date {
      font-size: 12px;
      color: ${(props) => props.theme.colors.onSurfaceVariant};
      margin-top: 6px;
      font-weight: 500;
    }
  }
`;

export const ReviewBtn = styled.button`
  background: none;
  border: none;
  color: ${(props) => props.theme.colors.primary};
  font-weight: 700;
  font-size: 13px;
  cursor: pointer;
  padding: 8px 12px;
  border-radius: 8px;
  
  &:hover {
    background-color: ${(props) => props.theme.colors.sidebarActiveBg};
  }
`;
