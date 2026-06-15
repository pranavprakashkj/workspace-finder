import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { TextInput, Textarea, Button, Group } from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { RootState } from '../../reducers/store';
import {
  ProfileContainer,
  HeaderBlock,
  AvatarWrapper,
  IdentityInfo,
  ProfileName,
  ProfileTitle,
  ProfileBio,
  StatsGrid,
  StatCard,
  StatValue,
  StatLabel,
  DashboardSection,
  SectionTitle,
  BadgesGrid,
  BadgeCard
} from './styles';

const Profile: React.FC = () => {
  // Read bookings dynamically from Redux
  const bookings = useSelector((state: RootState) => state.booking.bookings);

  // Editable Profile States
  const [name, setName] = useState('Pranav Prakash');
  const [role, setRole] = useState('Nomad Pro');
  const [bio, setBio] = useState('Digital Nomad & Full-stack Engineer. Love exploring quiet cafes and high-speed coworking spaces around Europe & Asia.');

  const [editMode, setEditMode] = useState(false);
  const [tempName, setTempName] = useState(name);
  const [tempRole, setTempRole] = useState(role);
  const [tempBio, setTempBio] = useState(bio);

  const handleSave = () => {
    setName(tempName);
    setRole(tempRole);
    setBio(tempBio);
    setEditMode(false);

    notifications.show({
      title: 'Profile Updated',
      message: 'Your profile details have been saved successfully.',
      color: 'green'
    });
  };

  const handleCancel = () => {
    setTempName(name);
    setTempRole(role);
    setTempBio(bio);
    setEditMode(false);
  };

  // Static + Dynamic stats
  const workspacesVisited = 24 + bookings.length;
  const activeBookingsCount = bookings.length;
  const verifiedSpeedsCount = 8;

  // Contribution Achievements
  const achievements = [
    { name: '1Gbps Tester', desc: 'Verify wifi speed > 500 Mbps', icon: '⚡', earned: true },
    { name: 'Early Bird', desc: 'Reserve a spot before 8:00 AM', icon: '🌅', earned: true },
    { name: 'Cafe Specialist', desc: 'Check in at 5+ cafes', icon: '☕', earned: true },
    { name: 'Night Owl', desc: 'Working after 10:00 PM', icon: '🦉', earned: false },
    { name: 'Review Legend', desc: 'Post 10+ detailed reviews', icon: '📝', earned: false }
  ];

  return (
    <ProfileContainer>
      {/* Header Info Block */}
      <HeaderBlock>
        <AvatarWrapper>
          <img 
            alt="User profile" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCh9zaBzd0dAR2AQEuVcjxuf3Um5cq9mQ4YGRUtl1tsog-15P_UBfNmG--n26IcExkDrSrd0s563TMuMUgRsgwaVro9kzlcvZlq7hmpc5tPHRq6ly63duz6Ftqbd86K_VOHuHSyQuzaPGgTJ-n9rFXnqRsLS2xPdKKnzuv9maIJJHId_tMMz5RSExAfc_B9T5j4b8aOcZyLlIaO173-lOvDx9ZOnkQpiZHpwjXM7hc8ULixmZuhbjyciC6azByxB0219adgT01u" 
          />
        </AvatarWrapper>
        <IdentityInfo style={{ flexGrow: 1 }}>
          <ProfileName>{name}</ProfileName>
          <ProfileTitle>{role}</ProfileTitle>
          <ProfileBio>{bio}</ProfileBio>
        </IdentityInfo>
        <div>
          {!editMode && (
            <Button size="xs" color="indigo" onClick={() => setEditMode(true)}>
              Edit Profile
            </Button>
          )}
        </div>
      </HeaderBlock>

      {/* Edit Form Modal/Block when in Edit Mode */}
      {editMode && (
        <DashboardSection style={{ borderLeft: '4px solid #3525cd', marginBottom: '32px' }}>
          <SectionTitle>Edit Profile Details</SectionTitle>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <TextInput
              label="Full Name"
              value={tempName}
              onChange={(e) => setTempName(e.currentTarget.value)}
              required
            />
            <TextInput
              label="Professional Badge / Role"
              value={tempRole}
              onChange={(e) => setTempRole(e.currentTarget.value)}
            />
            <Textarea
              label="Biography"
              value={tempBio}
              onChange={(e) => setTempBio(e.currentTarget.value)}
              rows={3}
            />
            <Group style={{ marginTop: '8px' }}>
              <Button color="indigo" size="xs" onClick={handleSave}>
                Save Changes
              </Button>
              <Button variant="outline" color="gray" size="xs" onClick={handleCancel}>
                Cancel
              </Button>
            </Group>
          </div>
        </DashboardSection>
      )}

      {/* Stats Cards */}
      <StatsGrid>
        <StatCard>
          <StatValue>{workspacesVisited}</StatValue>
          <StatLabel>Spots Explored</StatLabel>
        </StatCard>
        <StatCard>
          <StatValue>{activeBookingsCount}</StatValue>
          <StatLabel>Active Bookings</StatLabel>
        </StatCard>
        <StatCard>
          <StatValue>{verifiedSpeedsCount}</StatValue>
          <StatLabel>WiFi Verified</StatLabel>
        </StatCard>
      </StatsGrid>

      {/* Achievement Badges Section */}
      <DashboardSection>
        <SectionTitle>Community Achievements</SectionTitle>
        <BadgesGrid>
          {achievements.map((item, idx) => (
            <BadgeCard key={idx} $earned={item.earned}>
              <span className="icon">{item.icon}</span>
              <span className="name">{item.name}</span>
              <span className="desc">{item.desc}</span>
            </BadgeCard>
          ))}
        </BadgesGrid>
      </DashboardSection>
    </ProfileContainer>
  );
};

export default Profile;
