import styled, { keyframes } from 'styled-components';

export const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`;

export const pulse = keyframes`
  0% { transform: scale(0.95); opacity: 0.5; }
  50% { transform: scale(1.15); opacity: 1; }
  100% { transform: scale(0.95); opacity: 0.5; }
`;

export const DashboardContainer = styled.div`
  display: flex;
  height: calc(100vh - 70px);
  width: 100%;
  animation: ${fadeIn} 0.4s ease-out;
  overflow: hidden;
  position: relative;
  
  @media (max-width: 768px) {
    flex-direction: column-reverse;
    height: calc(100vh - 134px); /* header + bottom nav height offset */
  }
`;

export const LeftPanel = styled.aside`
  width: 420px;
  background-color: ${(props) => props.theme.colors.surfaceContainerLowest};
  border-right: 1px solid ${(props) => props.theme.colors.border};
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  z-index: 20;

  @media (max-width: 768px) {
    width: 100%;
    height: 60%;
  }
`;

export const FilterHeader = styled.div`
  padding: 16px;
  border-bottom: 1px solid ${(props) => props.theme.colors.border};
  background-color: ${(props) => props.theme.colors.surface};
`;

export const HeaderRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
`;

export const Title = styled.h2`
  font-size: 20px;
  font-weight: 700;
  color: ${(props) => props.theme.colors.onSurface};
`;

export const ClearButton = styled.button`
  background: none;
  border: none;
  font-size: 13px;
  font-weight: 600;
  color: ${(props) => props.theme.colors.primary};
  cursor: pointer;
  
  &:hover {
    text-decoration: underline;
  }
`;

export const ChipContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

export const FilterChip = styled.button<{ $active: boolean }>`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  border-radius: 9999px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: ${(props) => props.theme.transitions.default};
  border: 1px solid ${(props) => props.$active ? props.theme.colors.primary : props.theme.colors.outlineVariant};
  background-color: ${(props) => props.$active ? props.theme.colors.primary : 'transparent'};
  color: ${(props) => props.$active ? '#ffffff' : props.theme.colors.onSurfaceVariant};

  &:hover {
    border-color: ${(props) => props.theme.colors.primary};
    background-color: ${(props) => props.$active ? props.theme.colors.primary : props.theme.colors.surfaceContainerHigh};
  }
`;

export const TuneButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 6px;
  border-radius: 50%;
  border: 1px solid ${(props) => props.theme.colors.outlineVariant};
  background-color: transparent;
  color: ${(props) => props.theme.colors.onSurfaceVariant};
  cursor: pointer;
  transition: ${(props) => props.theme.transitions.default};

  &:hover {
    border-color: ${(props) => props.theme.colors.primary};
    color: ${(props) => props.theme.colors.primary};
  }
`;

export const ListScrollArea = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;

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

export const Card = styled.div<{ $isActive: boolean }>`
  background-color: ${(props) => props.theme.colors.surfaceContainerLowest};
  border: 2px solid ${(props) => props.$isActive ? props.theme.colors.primary : props.theme.colors.border + '33'};
  border-radius: 16px;
  overflow: hidden;
  box-shadow: ${(props) => props.$isActive ? props.theme.shadows.md : props.theme.shadows.sm};
  transition: ${(props) => props.theme.transitions.default};
  cursor: pointer;
  display: flex;
  flex-direction: row;
  height: ${(props) => props.$isActive ? '170px' : '120px'};

  &:hover {
    box-shadow: ${(props) => props.theme.shadows.md};
    border-color: ${(props) => props.$isActive ? props.theme.colors.primary : props.theme.colors.outline};
  }

  @media (max-width: 768px) {
    height: auto;
    flex-direction: column;
  }
`;

export const CardImageWrapper = styled.div`
  width: 120px;
  height: 100%;
  position: relative;
  flex-shrink: 0;
  background-color: #cbd5e1;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  @media (max-width: 768px) {
    width: 100%;
    height: 160px;
  }
`;

export const RatingBadge = styled.div`
  position: absolute;
  top: 8px;
  right: 8px;
  background-color: rgba(255, 255, 255, 0.95);
  padding: 2px 6px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  gap: 3px;
  font-size: 11px;
  font-weight: 700;
  color: ${(props) => props.theme.colors.onSurface};
  box-shadow: ${(props) => props.theme.shadows.sm};
  
  svg {
    color: #f59e0b;
    fill: #f59e0b;
  }
`;

export const CategoryBadge = styled.span`
  position: absolute;
  bottom: 8px;
  left: 8px;
  background-color: ${(props) => props.theme.colors.primary};
  color: white;
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 9px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

export const CardContent = styled.div`
  padding: 12px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  flex-grow: 1;
  min-width: 0; /* prevent text overflow */
  gap: 4px;
`;

export const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
`;

export const VenueName = styled.h3`
  font-size: 16px;
  font-weight: 700;
  color: ${(props) => props.theme.colors.onSurface};
`;

export const Distance = styled.span`
  font-size: 12px;
  color: ${(props) => props.theme.colors.onSurfaceVariant};
`;

export const LocationRow = styled.p`
  font-size: 13px;
  color: ${(props) => props.theme.colors.onSurfaceVariant};
  display: flex;
  align-items: center;
  gap: 4px;
`;

export const UtilitiesGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-top: 4px;
`;

export const UtilityItem = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: ${(props) => props.theme.colors.onSurfaceVariant};

  svg {
    color: ${(props) => props.theme.colors.primary};
  }
`;

export const PulseDot = styled.span<{ $color: 'success' | 'warning' | 'danger' }>`
  height: 8px;
  width: 8px;
  border-radius: 50%;
  background-color: ${(props) => {
    if (props.$color === 'success') return props.theme.colors.success;
    if (props.$color === 'warning') return props.theme.colors.warning;
    return props.theme.colors.danger;
  }};
  animation: ${pulse} 1.5s infinite;
  display: inline-block;
`;

export const BookButton = styled.button`
  width: 100%;
  padding: 10px;
  border-radius: 8px;
  border: none;
  background-color: ${(props) => props.theme.colors.primary};
  color: white;
  font-weight: 600;
  font-size: 13px;
  cursor: pointer;
  transition: ${(props) => props.theme.transitions.default};
  margin-top: 4px;

  &:hover {
    background-color: ${(props) => props.theme.colors.primaryContainer};
  }
  
  &:active {
    transform: scale(0.98);
  }
`;

export const MapContainer = styled.section`
  flex: 1;
  background-color: ${(props) => props.theme.colors.surfaceDim};
  position: relative;
  overflow: hidden;
  
  @media (max-width: 768px) {
    height: 40%;
    width: 100%;
  }
`;

export const MapTexture = styled.div`
  position: absolute;
  inset: 0;
  background-color: ${(props) => props.theme.colors.surfaceContainer};
  background-image: 
    radial-gradient(${(props) => props.theme.colors.border} 1px, transparent 1px),
    linear-gradient(to right, rgba(0, 0, 0, 0.02) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(0, 0, 0, 0.02) 1px, transparent 1px);
  background-size: 24px 24px, 120px 120px, 120px 120px;
  opacity: 0.8;
  z-index: 0;
`;

export const MapControls = styled.div`
  position: absolute;
  top: 16px;
  right: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  z-index: 10;
`;

export const ControlButton = styled.button`
  width: 40px;
  height: 40px;
  border-radius: 8px;
  border: none;
  background-color: ${(props) => props.theme.colors.surfaceContainerLowest};
  color: ${(props) => props.theme.colors.onSurface};
  box-shadow: ${(props) => props.theme.shadows.md};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  cursor: pointer;
  transition: ${(props) => props.theme.transitions.default};

  &:hover {
    background-color: ${(props) => props.theme.colors.surfaceContainerLow};
  }

  &:active {
    transform: scale(0.95);
  }
`;

export const GoogleDataTag = styled.div`
  position: absolute;
  bottom: 16px;
  left: 16px;
  background-color: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(4px);
  padding: 4px 8px;
  border-radius: 6px;
  font-size: 10px;
  color: ${(props) => props.theme.colors.onSurfaceVariant};
  border: 1px solid ${(props) => props.theme.colors.border};
  z-index: 10;
`;

export const MarkerContainer = styled.div<{ $top: number; $left: number }>`
  position: absolute;
  top: ${(props) => props.$top}%;
  left: ${(props) => props.$left}%;
  transform: translate(-50%, -100%);
  cursor: pointer;
  z-index: 5;
`;

export const Pin = styled.div<{ $active: boolean; $type: string }>`
  width: ${(props) => props.$active ? '42px' : '34px'};
  height: ${(props) => props.$active ? '42px' : '34px'};
  border-radius: 50% 50% 50% 0;
  background-color: ${(props) => {
    if (props.$type === 'Cafe') return '#b45309'; // amber-700
    if (props.$type === 'Quiet Zone') return '#006c4a'; // emerald
    return props.theme.colors.primary; // primary
  }};
  border: 2px solid white;
  transform: rotate(-45deg);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: ${(props) => props.$active ? props.theme.shadows.lg : props.theme.shadows.sm};
  transition: ${(props) => props.theme.transitions.default};
  filter: ${(props) => props.$active ? 'drop-shadow(0 0 8px rgba(53, 37, 205, 0.5))' : 'none'};

  &:hover {
    transform: rotate(-45deg) scale(1.1);
  }
`;

export const PinIcon = styled.div`
  transform: rotate(45deg);
  color: white;
  font-size: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const MapPopup = styled.div`
  position: absolute;
  bottom: 54px;
  left: 50%;
  transform: translateX(-50%);
  width: 260px;
  background-color: ${(props) => props.theme.colors.surfaceContainerLowest};
  border-radius: 16px;
  border: 1px solid ${(props) => props.theme.colors.border};
  box-shadow: ${(props) => props.theme.shadows.lg};
  overflow: hidden;
  animation: ${fadeIn} 0.2s ease-out;
  z-index: 30;
`;

export const PopupImage = styled.div`
  height: 96px;
  position: relative;
  background-color: #cbd5e1;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

export const PopupClose = styled.button`
  position: absolute;
  top: 8px;
  right: 8px;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background-color: rgba(0, 0, 0, 0.4);
  color: white;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  transition: ${(props) => props.theme.transitions.default};

  &:hover {
    background-color: rgba(0, 0, 0, 0.6);
  }
`;

export const PopupContent = styled.div`
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const PopupTitle = styled.h4`
  font-size: 14px;
  font-weight: 700;
  color: ${(props) => props.theme.colors.onSurface};
`;

export const PopupMeta = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 11px;
  color: ${(props) => props.theme.colors.onSurfaceVariant};
`;

export const PopupButtons = styled.div`
  display: flex;
  gap: 8px;
  margin-top: 4px;
`;

export const DetailsButton = styled.button`
  flex: 1;
  padding: 6px;
  border-radius: 6px;
  border: none;
  background-color: ${(props) => props.theme.colors.primary};
  color: white;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  
  &:hover {
    opacity: 0.9;
  }
`;

export const DirectionsButton = styled.button`
  width: 32px;
  height: 28px;
  border-radius: 6px;
  border: 1px solid ${(props) => props.theme.colors.border};
  background-color: transparent;
  color: ${(props) => props.theme.colors.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;

  &:hover {
    background-color: ${(props) => props.theme.colors.sidebarActiveBg};
  }
`;

export const FloatingFAB = styled.button`
  position: absolute;
  bottom: 24px;
  right: 24px;
  background-color: ${(props) => props.theme.colors.primary};
  color: white;
  padding: 14px 24px;
  border-radius: 9999px;
  border: none;
  font-weight: 700;
  font-size: 14px;
  display: flex;
  align-items: center;
  gap: 8px;
  box-shadow: ${(props) => props.theme.shadows.lg};
  cursor: pointer;
  z-index: 10;
  transition: transform 0.2s;

  &:hover {
    transform: scale(1.05);
  }
  
  &:active {
    transform: scale(0.95);
  }
`;
