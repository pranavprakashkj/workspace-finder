import styled, { keyframes } from 'styled-components';

export const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`;

export const ProfileContainer = styled.div`
  max-width: 900px;
  margin: 0 auto;
  padding: 32px 16px;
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

export const HeaderBlock = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;
  margin-bottom: 32px;
  padding-bottom: 24px;
  border-bottom: 1px solid ${(props) => props.theme.colors.border}33;

  @media (max-width: 576px) {
    flex-direction: column;
    text-align: center;
    gap: 16px;
  }
`;

export const AvatarWrapper = styled.div`
  width: 100px;
  height: 100px;
  border-radius: 50%;
  overflow: hidden;
  border: 3px solid ${(props) => props.theme.colors.primary};
  box-shadow: ${(props) => props.theme.shadows.md};
  flex-shrink: 0;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

export const IdentityInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const ProfileName = styled.h2`
  font-size: 28px;
  font-weight: 800;
  color: ${(props) => props.theme.colors.onSurface};
`;

export const ProfileTitle = styled.span`
  font-size: 13px;
  font-weight: 700;
  color: ${(props) => props.theme.colors.primary};
  text-transform: uppercase;
  letter-spacing: 1px;
`;

export const ProfileBio = styled.p`
  font-size: 14px;
  color: ${(props) => props.theme.colors.onSurfaceVariant};
  margin-top: 6px;
  line-height: 1.5;
`;

export const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-bottom: 32px;

  @media (max-width: 576px) {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`;

export const StatCard = styled.div`
  background-color: ${(props) => props.theme.colors.surfaceContainerLowest};
  border: 1px solid ${(props) => props.theme.colors.border}44;
  border-radius: 16px;
  padding: 20px;
  text-align: center;
  box-shadow: ${(props) => props.theme.shadows.sm};
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const StatValue = styled.span`
  font-size: 32px;
  font-weight: 800;
  color: ${(props) => props.theme.colors.primary};
`;

export const StatLabel = styled.span`
  font-size: 12px;
  font-weight: 600;
  color: ${(props) => props.theme.colors.onSurfaceVariant};
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

export const DashboardSection = styled.section`
  background-color: ${(props) => props.theme.colors.surfaceContainerLowest};
  border: 1px solid ${(props) => props.theme.colors.border}44;
  border-radius: 20px;
  padding: 24px;
  margin-bottom: 32px;
  box-shadow: ${(props) => props.theme.shadows.sm};
`;

export const SectionTitle = styled.h3`
  font-size: 18px;
  font-weight: 700;
  color: ${(props) => props.theme.colors.onSurface};
  margin-bottom: 20px;
`;

export const BadgesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
  gap: 16px;
`;

export const BadgeCard = styled.div<{ $earned: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 16px 12px;
  border-radius: 16px;
  border: 1px solid ${(props) => props.$earned ? props.theme.colors.primary + '22' : props.theme.colors.border + '22'};
  background-color: ${(props) => props.$earned ? props.theme.colors.primary + '08' : 'transparent'};
  opacity: ${(props) => props.$earned ? 1 : 0.5};
  gap: 8px;
  transition: ${(props) => props.theme.transitions.default};

  &:hover {
    transform: translateY(-2px);
  }

  .icon {
    font-size: 28px;
  }

  .name {
    font-weight: 700;
    font-size: 12px;
    color: ${(props) => props.theme.colors.onSurface};
  }

  .desc {
    font-size: 10px;
    color: ${(props) => props.theme.colors.onSurfaceVariant};
  }
`;
