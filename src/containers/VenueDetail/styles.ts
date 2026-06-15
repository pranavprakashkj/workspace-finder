import styled, { keyframes } from 'styled-components';

export const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`;

export const slideUp = keyframes`
  from { height: 0; }
  to { height: ${(props: { $height: number }) => props.$height}%; }
`;

export const pulse = keyframes`
  0% { transform: scale(0.95); opacity: 0.5; }
  50% { transform: scale(1.15); opacity: 1; }
  100% { transform: scale(0.95); opacity: 0.5; }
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

export const Breadcrumb = styled.nav`
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: ${(props) => props.theme.colors.onSurfaceVariant};
  margin-bottom: 20px;
  
  span.link {
    cursor: pointer;
    &:hover {
      color: ${(props) => props.theme.colors.primary};
      text-decoration: underline;
    }
  }

  span.active {
    font-weight: 700;
    color: ${(props) => props.theme.colors.primary};
  }
`;

export const GalleryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-template-rows: repeat(2, 160px);
  gap: 8px;
  margin-bottom: 24px;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: ${(props) => props.theme.shadows.sm};

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
    grid-template-rows: repeat(2, 120px);
  }
`;

export const GalleryItem = styled.div<{ $spanX?: number; $spanY?: number }>`
  grid-column: span ${(props) => props.$spanX || 1};
  grid-row: span ${(props) => props.$spanY || 1};
  position: relative;
  overflow: hidden;
  background-color: #cbd5e1;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.6s ease;
  }

  &:hover img {
    transform: scale(1.05);
  }
`;

export const PhotoOverlay = styled.div`
  position: absolute;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 700;
  font-size: 16px;
  cursor: pointer;
  
  &:hover {
    background-color: rgba(0, 0, 0, 0.5);
  }
`;

export const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 8fr 4fr;
  gap: 32px;

  @media (max-width: 992px) {
    grid-template-columns: 1fr;
  }
`;

export const InfoSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
`;

export const HeaderBlock = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  border-bottom: 1px solid ${(props) => props.theme.colors.border};
  padding-bottom: 20px;
`;

export const TitleArea = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const AccessBadge = styled.span`
  background-color: ${(props) => props.theme.colors.secondary}15;
  color: ${(props) => props.theme.colors.secondary};
  padding: 4px 10px;
  border-radius: 8px;
  font-size: 11px;
  font-weight: 700;
  align-self: flex-start;
`;

export const MainTitle = styled.h1`
  font-size: 32px;
  font-weight: 800;
  color: ${(props) => props.theme.colors.onSurface};
  letter-spacing: -0.5px;
`;

export const MetaRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
  font-size: 14px;
  color: ${(props) => props.theme.colors.onSurfaceVariant};

  .item {
    display: flex;
    align-items: center;
    gap: 4px;
  }
  
  svg.star {
    color: #f59e0b;
    fill: #f59e0b;
  }
`;

export const ActionButtons = styled.div`
  display: flex;
  gap: 8px;
`;

export const RoundButton = styled.button<{ $active?: boolean }>`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid ${(props) => props.theme.colors.border};
  background-color: ${(props) => props.$active ? props.theme.colors.primary + '10' : 'transparent'};
  color: ${(props) => props.$active ? props.theme.colors.primary : props.theme.colors.onSurfaceVariant};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  cursor: pointer;
  transition: ${(props) => props.theme.transitions.default};

  &:hover {
    border-color: ${(props) => props.theme.colors.primary};
    color: ${(props) => props.theme.colors.primary};
    background-color: ${(props) => props.theme.colors.sidebarActiveBg};
  }

  svg {
    fill: ${(props) => props.$active ? props.theme.colors.primary : 'none'};
  }
`;

export const SectionTitle = styled.h3`
  font-size: 20px;
  font-weight: 700;
  color: ${(props) => props.theme.colors.onSurface};
  margin-bottom: 16px;
`;

export const AmenitiesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;

  @media (max-width: 576px) {
    grid-template-columns: 1fr;
  }
`;

export const AmenityCard = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px;
  border-radius: 12px;
  background-color: ${(props) => props.theme.colors.surfaceContainerLow};
  border: 1px solid ${(props) => props.theme.colors.border};

  svg {
    font-size: 24px;
    color: ${(props) => props.theme.colors.primary};
  }
`;

export const AmenityText = styled.div`
  display: flex;
  flex-direction: column;
  
  .name {
    font-weight: 700;
    font-size: 14px;
    color: ${(props) => props.theme.colors.onSurface};
  }

  .detail {
    font-size: 12px;
    color: ${(props) => props.theme.colors.onSurfaceVariant};
  }
`;

export const AboutText = styled.p`
  font-size: 15px;
  line-height: 1.6;
  color: ${(props) => props.theme.colors.onSurfaceVariant};
`;

export const LiveActivityCard = styled.div`
  padding: 24px;
  border-radius: 16px;
  border: 1px solid ${(props) => props.theme.colors.border};
  background-color: ${(props) => props.theme.colors.surfaceContainerLowest};
`;

export const ChartHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
`;

export const PulseIndicator = styled.span`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  color: ${(props) => props.theme.colors.success};
`;

export const PulseDot = styled.span`
  width: 8px;
  height: 8px;
  background-color: ${(props) => props.theme.colors.success};
  border-radius: 50%;
  animation: ${pulse} 1.5s infinite;
`;

export const ChartContainer = styled.div`
  height: 192px;
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 8px;
  padding: 0 8px;
  border-bottom: 1px solid ${(props) => props.theme.colors.border};
  position: relative;
`;

export const ChartBar = styled.div<{ $height: number; $isCurrent: boolean }>`
  flex: 1;
  background-color: ${(props) => props.$isCurrent ? props.theme.colors.primary : props.theme.colors.surfaceContainerHigh};
  border-radius: 4px 4px 0 0;
  height: 0;
  animation: ${slideUp} 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
  animation-delay: ${(props) => props.$height * 2}ms;
  position: relative;
  cursor: pointer;

  &:hover {
    background-color: ${(props) => props.$isCurrent ? props.theme.colors.primaryContainer : props.theme.colors.outline};
  }

  &::after {
    content: '${(props) => props.$height}%';
    position: absolute;
    top: -20px;
    left: 50%;
    transform: translateX(-50%);
    font-size: 10px;
    font-weight: 700;
    color: ${(props) => props.theme.colors.onSurfaceVariant};
    opacity: 0;
    transition: opacity 0.2s;
    pointer-events: none;
  }

  &:hover::after {
    opacity: 1;
  }
`;

export const ChartLabels = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 8px 8px 0;
  font-size: 11px;
  font-weight: 600;
  color: ${(props) => props.theme.colors.outline};
  text-transform: uppercase;
`;

export const ReviewsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const ReviewCard = styled.div`
  padding: 20px;
  border-radius: 16px;
  border: 1px solid ${(props) => props.theme.colors.border};
  background-color: ${(props) => props.theme.colors.surfaceContainerLowest};
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const ReviewHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const ReviewerProfile = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

export const ReviewerAvatar = styled.div`
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background-color: ${(props) => props.theme.colors.sidebarActiveBg};
  color: ${(props) => props.theme.colors.primary};
  font-weight: 700;
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const ReviewerMeta = styled.div`
  display: flex;
  flex-direction: column;
  
  .name {
    font-weight: 700;
    font-size: 14px;
    color: ${(props) => props.theme.colors.onSurface};
  }

  .role {
    font-size: 12px;
    color: ${(props) => props.theme.colors.onSurfaceVariant};
  }
`;

export const ReviewRating = styled.div`
  display: flex;
  gap: 2px;
  color: #f59e0b;
  font-size: 14px;
`;

export const ReviewComment = styled.p`
  font-size: 14px;
  font-style: italic;
  line-height: 1.5;
  color: ${(props) => props.theme.colors.onSurfaceVariant};
`;

export const ReviewImages = styled.div`
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding-bottom: 4px;

  img {
    width: 80px;
    height: 80px;
    border-radius: 8px;
    object-fit: cover;
    cursor: pointer;
  }
`;

export const ReviewFooter = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 4px;
  
  .badge {
    background-color: ${(props) => props.theme.colors.surfaceContainerHigh};
    padding: 2px 8px;
    border-radius: 4px;
    font-size: 10px;
    font-weight: 700;
    text-transform: uppercase;
    color: ${(props) => props.theme.colors.onSurfaceVariant};
  }
`;

export const HelpfulButton = styled.button`
  background: none;
  border: none;
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: ${(props) => props.theme.colors.outline};
  cursor: pointer;
  font-weight: 600;

  &:hover {
    color: ${(props) => props.theme.colors.primary};
  }
`;

export const SidebarWrapper = styled.aside`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

export const StickyCard = styled.div`
  position: sticky;
  top: 94px;
  padding: 24px;
  border-radius: 20px;
  background-color: ${(props) => props.theme.colors.surfaceContainerLowest};
  border: 1px solid ${(props) => props.theme.colors.border};
  box-shadow: ${(props) => props.theme.shadows.md};
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const SidebarTitle = styled.h4`
  font-size: 18px;
  font-weight: 700;
  color: ${(props) => props.theme.colors.onSurface};
`;

export const InsightsSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const InsightBar = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;

  .label-row {
    display: flex;
    justify-content: space-between;
    font-size: 13px;
    font-weight: 700;
    color: ${(props) => props.theme.colors.onSurface};
  }

  .value {
    color: ${(props) => props.theme.colors.primary};
  }
`;

export const ProgressTrack = styled.div`
  height: 6px;
  width: 100%;
  background-color: ${(props) => props.theme.colors.outlineVariant}50;
  border-radius: 99px;
  overflow: hidden;
`;

export const ProgressFill = styled.div<{ $width: number; $color?: string }>`
  height: 100%;
  width: ${(props) => props.$width}%;
  background-color: ${(props) => props.$color || props.theme.colors.primary};
  border-radius: 99px;
`;

export const QuickReportBlock = styled.div`
  border-top: 1px solid ${(props) => props.theme.colors.border};
  padding-top: 16px;
  
  .title {
    font-size: 12px;
    font-weight: 700;
    text-transform: uppercase;
    color: ${(props) => props.theme.colors.outline};
    margin-bottom: 12px;
  }
`;

export const QuickReportGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
`;

export const QuickReportButton = styled.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 8px;
  border-radius: 12px;
  border: 1px solid ${(props) => props.theme.colors.border};
  background: transparent;
  cursor: pointer;
  transition: ${(props) => props.theme.transitions.default};

  svg {
    font-size: 16px;
    color: ${(props) => props.theme.colors.onSurfaceVariant};
    margin-bottom: 4px;
  }

  span {
    font-size: 10px;
    font-weight: 700;
    color: ${(props) => props.theme.colors.onSurfaceVariant};
  }

  &:hover {
    border-color: ${(props) => props.theme.colors.primary};
    background-color: ${(props) => props.theme.colors.sidebarActiveBg};
    
    svg, span {
      color: ${(props) => props.theme.colors.primary};
    }
  }

  &:active {
    transform: scale(0.95);
  }
`;

export const ToggleCard = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  border-radius: 16px;
  background-color: ${(props) => props.theme.colors.surfaceContainerLow};
  border: 1px solid ${(props) => props.theme.colors.border};
`;

export const ToggleInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  
  .icon-box {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background-color: ${(props) => props.theme.colors.primary}15;
    color: ${(props) => props.theme.colors.primary};
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
  }

  .texts {
    display: flex;
    flex-direction: column;
    
    .title {
      font-weight: 700;
      font-size: 13px;
    }
    
    .subtitle {
      font-size: 11px;
      color: ${(props) => props.theme.colors.onSurfaceVariant};
    }
  }
`;

export const SwitchLabel = styled.label`
  position: relative;
  inline-size: 44px;
  block-size: 24px;
  cursor: pointer;

  input {
    opacity: 0;
    width: 0;
    height: 0;
  }

  .slider {
    position: absolute;
    cursor: pointer;
    inset: 0;
    background-color: #cbd5e1;
    transition: .4s;
    border-radius: 34px;
  }

  .slider:before {
    position: absolute;
    content: "";
    height: 18px;
    width: 18px;
    left: 3px;
    bottom: 3px;
    background-color: white;
    transition: .4s;
    border-radius: 50%;
  }

  input:checked + .slider {
    background-color: ${(props) => props.theme.colors.primary};
  }

  input:checked + .slider:before {
    transform: translateX(20px);
  }
`;

export const MapPreviewCard = styled.div`
  height: 160px;
  border-radius: 16px;
  overflow: hidden;
  position: relative;
  box-shadow: ${(props) => props.theme.shadows.sm};
  border: 1px solid ${(props) => props.theme.colors.border};

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  
  .map-overlay {
    position: absolute;
    inset: 0;
    background: rgba(0,0,0,0.05);
  }
`;

export const DirectionsButtonMini = styled.button`
  position: absolute;
  bottom: 12px;
  right: 12px;
  background-color: white;
  width: 36px;
  height: 36px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: ${(props) => props.theme.shadows.md};
  border: none;
  color: ${(props) => props.theme.colors.primary};
  cursor: pointer;

  &:hover {
    background-color: #f8fafc;
  }
`;

export const ActionButtonContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const PrimaryActionBtn = styled.button`
  width: 100%;
  padding: 12px;
  border-radius: 12px;
  border: none;
  background-color: ${(props) => props.theme.colors.primary};
  color: white;
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  transition: ${(props) => props.theme.transitions.default};
  box-shadow: 0 4px 6px -1px rgba(53, 37, 205, 0.2);

  &:hover {
    background-color: ${(props) => props.theme.colors.primaryContainer};
  }

  &:active {
    transform: scale(0.98);
  }
`;

export const SecondaryActionBtn = styled.button`
  width: 100%;
  padding: 12px;
  border-radius: 12px;
  border: 1px solid ${(props) => props.theme.colors.primary};
  background-color: transparent;
  color: ${(props) => props.theme.colors.primary};
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  transition: ${(props) => props.theme.transitions.default};

  &:hover {
    background-color: ${(props) => props.theme.colors.primary}08;
  }

  &:active {
    transform: scale(0.98);
  }
`;

export const TimestampText = styled.p`
  text-align: center;
  font-size: 12px;
  color: ${(props) => props.theme.colors.onSurfaceVariant};
  opacity: 0.8;
  margin-top: -8px;
`;
