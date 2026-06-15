import styled, { keyframes } from 'styled-components';

export const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`;

export const Container = styled.div`
  max-width: 100%;
  margin: 0 auto;
  padding: 24px 32px;
  animation: ${fadeIn} 0.4s ease-out;
  overflow-y: auto;
  height: 100%;

  @media (max-width: 768px) {
    padding: 16px;
  }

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

export const PageHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 32px;
  gap: 16px;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: stretch;
  }
`;

export const HeaderInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const Title = styled.h2`
  font-size: 28px;
  font-weight: 800;
  color: ${(props) => props.theme.colors.onSurface};
`;

export const Subtitle = styled.p`
  font-size: 14px;
  color: ${(props) => props.theme.colors.onSurfaceVariant};
`;

export const FilterRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  overflow-x: auto;
  padding-bottom: 8px;
  
  &::-webkit-scrollbar {
    display: none;
  }
`;

export const FilterChip = styled.button<{ $active: boolean }>`
  padding: 8px 16px;
  border-radius: 9999px;
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;
  transition: ${(props) => props.theme.transitions.default};
  border: 1px solid ${(props) => props.$active ? props.theme.colors.primary : props.theme.colors.outlineVariant};
  background-color: ${(props) => props.$active ? props.theme.colors.primary : 'transparent'};
  color: ${(props) => props.$active ? '#ffffff' : props.theme.colors.onSurfaceVariant};

  &:hover {
    border-color: ${(props) => props.theme.colors.primary};
    background-color: ${(props) => props.$active ? props.theme.colors.primary : props.theme.colors.sidebarActiveBg};
  }
`;

export const Divider = styled.div`
  width: 1px;
  height: 24px;
  background-color: ${(props) => props.theme.colors.border};
  margin: 0 4px;
`;

export const FilterListButton = styled.button`
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid ${(props) => props.theme.colors.border};
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${(props) => props.theme.colors.onSurfaceVariant};
  cursor: pointer;
  
  &:hover {
    border-color: ${(props) => props.theme.colors.primary};
    color: ${(props) => props.theme.colors.primary};
  }
`;

export const BentoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 24px;
  margin-bottom: 40px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 16px;
  }
`;

export const GridCard = styled.div`
  background-color: ${(props) => props.theme.colors.surfaceContainerLowest};
  border-radius: 20px;
  border: 1px solid ${(props) => props.theme.colors.border}66;
  overflow: hidden;
  box-shadow: ${(props) => props.theme.shadows.sm};
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  flex-direction: column;

  &:hover {
    transform: translateY(-4px);
    box-shadow: ${(props) => props.theme.shadows.md};
  }
`;

export const ImageContainer = styled.div`
  height: 180px;
  position: relative;
  background-color: #e2e8f0;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

export const FavoriteButton = styled.button`
  position: absolute;
  top: 16px;
  right: 16px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: none;
  background-color: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(4px);
  color: ${(props) => props.theme.colors.danger};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  cursor: pointer;
  box-shadow: ${(props) => props.theme.shadows.sm};
  transition: ${(props) => props.theme.transitions.default};

  &:hover {
    transform: scale(1.05);
    background-color: #ffffff;
  }
  
  svg {
    fill: currentColor;
  }
`;

export const StatusBadge = styled.span<{ $color: 'success' | 'warning' | 'danger' }>`
  position: absolute;
  bottom: 16px;
  left: 16px;
  background-color: ${(props) => {
    if (props.$color === 'success') return props.theme.colors.success;
    if (props.$color === 'warning') return props.theme.colors.warning;
    return props.theme.colors.danger;
  }};
  color: white;
  padding: 4px 12px;
  border-radius: 9999px;
  font-size: 11px;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 6px;
  box-shadow: ${(props) => props.theme.shadows.sm};

  span.dot {
    width: 6px;
    height: 6px;
    background-color: white;
    border-radius: 50%;
    animation: ${keyframes`
      0% { opacity: 0.4; }
      50% { opacity: 1; }
      100% { opacity: 0.4; }
    `} 1.5s infinite;
  }
`;

export const AlarmBadge = styled.span`
  position: absolute;
  bottom: 16px;
  left: 16px;
  background-color: ${(props) => props.theme.colors.errorContainer};
  border: 1px solid ${(props) => props.theme.colors.error}33;
  color: ${(props) => props.theme.colors.error};
  padding: 4px 12px;
  border-radius: 9999px;
  font-size: 11px;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 4px;
  box-shadow: ${(props) => props.theme.shadows.sm};
  backdrop-filter: blur(4px);
`;

export const CardBody = styled.div`
  padding: 20px;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
`;

export const CardHeaderRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 4px;
`;

export const Name = styled.h3`
  font-size: 18px;
  font-weight: 700;
  color: ${(props) => props.theme.colors.onSurface};

  &:hover {
    color: ${(props) => props.theme.colors.primary};
  }
`;

export const Rating = styled.div`
  display: flex;
  align-items: center;
  gap: 2px;
  font-size: 13px;
  font-weight: 700;
  color: ${(props) => props.theme.colors.onSurfaceVariant};

  svg {
    color: #f59e0b;
    fill: #f59e0b;
  }
`;

export const AddressRow = styled.div`
  font-size: 13px;
  color: ${(props) => props.theme.colors.onSurfaceVariant};
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 16px;
`;

export const UtilityBar = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 12px 0;
  border-top: 1px solid ${(props) => props.theme.colors.border}44;
  border-bottom: 1px solid ${(props) => props.theme.colors.border}44;
  margin-bottom: 16px;
`;

export const UtilityCol = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  flex: 1;
  
  svg {
    font-size: 16px;
    color: ${(props) => props.theme.colors.primary};
  }

  span {
    font-size: 10px;
    font-weight: 700;
    text-transform: uppercase;
    color: ${(props) => props.theme.colors.onSurfaceVariant};
  }
`;

export const CardActions = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-top: auto;
`;

export const ButtonOutline = styled.button`
  padding: 10px;
  border-radius: 10px;
  border: 1px solid ${(props) => props.theme.colors.primary};
  background-color: transparent;
  color: ${(props) => props.theme.colors.primary};
  font-weight: 600;
  font-size: 13px;
  cursor: pointer;
  transition: ${(props) => props.theme.transitions.default};

  &:hover {
    background-color: ${(props) => props.theme.colors.primary}08;
  }
`;

export const ButtonSolid = styled.button`
  padding: 10px;
  border-radius: 10px;
  border: none;
  background-color: ${(props) => props.theme.colors.primary};
  color: white;
  font-weight: 600;
  font-size: 13px;
  cursor: pointer;
  transition: ${(props) => props.theme.transitions.default};

  &:hover {
    background-color: ${(props) => props.theme.colors.primaryContainer};
  }
`;

export const EmptyStateCard = styled.div`
  border: 2px dashed ${(props) => props.theme.colors.border};
  border-radius: 20px;
  background-color: ${(props) => props.theme.colors.surfaceContainerLow};
  padding: 32px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  min-height: 350px;
  cursor: pointer;
  transition: ${(props) => props.theme.transitions.default};

  &:hover {
    background-color: ${(props) => props.theme.colors.surfaceContainerHigh};
    border-color: ${(props) => props.theme.colors.primary};
  }
`;

export const EmptyIconBox = styled.div`
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background-color: ${(props) => props.theme.colors.primary}10;
  color: ${(props) => props.theme.colors.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 30px;
  margin-bottom: 16px;
  transition: transform 0.3s ease;

  ${EmptyStateCard}:hover & {
    transform: scale(1.1);
  }
`;

export const EmptyTitle = styled.h4`
  font-size: 18px;
  font-weight: 700;
  color: ${(props) => props.theme.colors.onSurface};
  margin-bottom: 8px;
`;

export const EmptyText = styled.p`
  font-size: 13px;
  color: ${(props) => props.theme.colors.onSurfaceVariant};
  max-w: 220px;
  margin-bottom: 24px;
`;

export const EmptyButton = styled.button`
  padding: 8px 24px;
  border-radius: 9999px;
  border: none;
  background-color: ${(props) => props.theme.colors.primary};
  color: white;
  font-weight: 700;
  font-size: 13px;
  cursor: pointer;
  box-shadow: 0 4px 6px -1px rgba(53, 37, 205, 0.2);
`;
