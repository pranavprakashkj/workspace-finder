import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { notifications } from '@mantine/notifications';
import { 
  FiHeart, 
  FiStar, 
  FiMapPin, 
  FiWifi, 
  FiZap, 
  FiVolumeX, 
  FiCoffee, 
  FiPrinter, 
  FiWind,
  FiSliders,
  FiPlusCircle,
  FiClock
} from 'react-icons/fi';
import { Venue } from '../../constants/venues';
import { addBooking } from '../../reducers/bookingSlice';
import { setActiveView } from '../../reducers/uiSlice';
import { RootState } from '../../reducers/store';
import { toggleSaveVenue } from '../../reducers/venueSlice';

import {
  Container,
  PageHeader,
  HeaderInfo,
  Title,
  Subtitle,
  FilterRow,
  FilterChip,
  Divider,
  FilterListButton,
  BentoGrid,
  GridCard,
  ImageContainer,
  FavoriteButton,
  StatusBadge,
  AlarmBadge,
  CardBody,
  CardHeaderRow,
  Name,
  Rating,
  AddressRow,
  UtilityBar,
  UtilityCol,
  CardActions,
  ButtonOutline,
  ButtonSolid,
  EmptyStateCard,
  EmptyIconBox,
  EmptyTitle,
  EmptyText,
  EmptyButton
} from './styles';

const SavedPlaces: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState<string>('All');
  
  const venues = useSelector((state: RootState) => state.venues.venues);
  const savedVenues = venues.filter(v => v.saved);

  const handleRemoveBookmark = (venueId: string, name: string) => {
    dispatch(toggleSaveVenue(venueId));
    notifications.show({
      title: 'Removed bookmark',
      message: `${name} has been removed from saved places.`,
      color: 'blue'
    });
  };

  const handleQuickBook = (venue: Venue) => {
    const bookingId = `WS-${Math.floor(1000 + Math.random() * 9000)}`;
    dispatch(addBooking({
      id: bookingId,
      deskId: `${venue.id}-desk-1`,
      deskName: `${venue.name} Desk`,
      memberName: 'Pranav Prakash',
      memberEmail: 'pranav@workspot.com',
      startTime: new Date().toISOString(),
      endTime: new Date(Date.now() + 8 * 60 * 60 * 1000).toISOString(), // 8 hours
      purpose: 'Saved Place Booking',
      amount: 25
    }));

    notifications.show({
      title: 'Quick Booked!',
      message: `Reserved your favorite spot at ${venue.name}. Booking code: ${bookingId}`,
      color: 'green'
    });
  };

  const handleViewDetails = (venueId: string) => {
    dispatch(setActiveView('venue'));
    navigate(`/venue/${venueId}`);
  };

  const filteredSaved = savedVenues.filter(venue => {
    if (activeCategory === 'All') return true;
    if (activeCategory === 'Cafes') return venue.type === 'Cafe';
    if (activeCategory === 'Coworking') return venue.type === 'Coworking';
    if (activeCategory === 'Quiet Zones') return venue.type === 'Quiet Zone';
    return true;
  });

  return (
    <Container>
      {/* Header Block */}
      <PageHeader>
        <HeaderInfo>
          <Title>Saved Places</Title>
          <Subtitle>Review and book your favorite productive spots.</Subtitle>
        </HeaderInfo>
        
        {/* Category Filters */}
        <FilterRow>
          <FilterChip 
            $active={activeCategory === 'All'} 
            onClick={() => setActiveCategory('All')}
          >
            All
          </FilterChip>
          <FilterChip 
            $active={activeCategory === 'Cafes'} 
            onClick={() => setActiveCategory('Cafes')}
          >
            ☕ Cafes
          </FilterChip>
          <FilterChip 
            $active={activeCategory === 'Coworking'} 
            onClick={() => setActiveCategory('Coworking')}
          >
            💼 Coworking
          </FilterChip>
          <FilterChip 
            $active={activeCategory === 'Quiet Zones'} 
            onClick={() => setActiveCategory('Quiet Zones')}
          >
            🤫 Quiet Zones
          </FilterChip>
          <Divider />
          <FilterListButton title="Sort Bookmarks">
            <FiSliders size={14} />
          </FilterListButton>
        </FilterRow>
      </PageHeader>

      {/* Bento Grid */}
      <BentoGrid>
        {filteredSaved.map((venue) => (
          <GridCard key={venue.id}>
            <ImageContainer>
              <img alt={venue.name} src={venue.image} />
              
              <FavoriteButton 
                title="Remove Bookmark" 
                onClick={() => handleRemoveBookmark(venue.id, venue.name)}
              >
                <FiHeart />
              </FavoriteButton>

              {venue.id === 'solitude-station' ? (
                <AlarmBadge>
                  <FiClock size={12} /> Ending soon: 2 spots
                </AlarmBadge>
              ) : (
                <StatusBadge $color={venue.occupancyColor}>
                  <span className="dot"></span>
                  {venue.occupancyStatus}
                </StatusBadge>
              )}
            </ImageContainer>

            <CardBody>
              <CardHeaderRow>
                <Name onClick={() => handleViewDetails(venue.id)} style={{ cursor: 'pointer' }}>
                  {venue.name}
                </Name>
                <Rating>
                  <FiStar size={13} />
                  <span>{venue.rating}</span>
                </Rating>
              </CardHeaderRow>
              <AddressRow>
                <FiMapPin size={12} style={{ color: '#3525cd' }} />
                <span>{venue.area}</span>
              </AddressRow>

              {/* Utility Badges */}
              <UtilityBar>
                <UtilityCol>
                  <FiWifi />
                  <span>{venue.wifiSpeed === 'Stable' ? 'STABLE' : 'FAST'}</span>
                </UtilityCol>
                <UtilityCol>
                  {venue.type === 'Cafe' ? <FiZap /> : 
                   venue.type === 'Quiet Zone' ? <FiVolumeX /> : 
                   <FiPrinter />}
                  <span>{venue.type === 'Cafe' ? 'POWER' : 
                         venue.type === 'Quiet Zone' ? 'SILENT' : 
                         'PRINT'}</span>
                </UtilityCol>
                <UtilityCol>
                  {venue.type === 'Cafe' ? <FiCoffee /> : 
                   venue.type === 'Quiet Zone' ? <FiWind /> : 
                   <FiCoffee />}
                  <span>{venue.type === 'Cafe' ? 'COFFEE' : 
                         venue.type === 'Quiet Zone' ? 'CLIMATE' : 
                         'UNLTD'}</span>
                </UtilityCol>
              </UtilityBar>

              <CardActions>
                <ButtonOutline onClick={() => handleViewDetails(venue.id)}>
                  View Details
                </ButtonOutline>
                <ButtonSolid onClick={() => handleQuickBook(venue)}>
                  Quick Book
                </ButtonSolid>
              </CardActions>
            </CardBody>
          </GridCard>
        ))}

        {/* Empty State Explorer Box */}
        <EmptyStateCard onClick={() => {
          dispatch(setActiveView('dashboard'));
          navigate('/dashboard');
        }}>
          <EmptyIconBox>
            <FiPlusCircle />
          </EmptyIconBox>
          <EmptyTitle>Explore more</EmptyTitle>
          <EmptyText>Find more productivity spots to add to your bookmarks.</EmptyText>
          <EmptyButton>Go to Explorer</EmptyButton>
        </EmptyStateCard>
      </BentoGrid>
    </Container>
  );
};

export default SavedPlaces;
