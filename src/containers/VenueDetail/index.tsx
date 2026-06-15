import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../reducers/store';
import { toggleSaveVenue } from '../../reducers/venueSlice';
import {
  Container,
  Breadcrumb,
  GalleryGrid,
  GalleryItem,
  PhotoOverlay,
  ContentGrid,
  InfoSection,
  HeaderBlock,
  TitleArea,
  AccessBadge,
  MainTitle,
  MetaRow,
  ActionButtons,
  RoundButton,
  SectionTitle,
  AmenitiesGrid,
  AmenityCard,
  AmenityText,
  AboutText,
  LiveActivityCard,
  ChartHeader,
  PulseIndicator,
  PulseDot,
  ChartContainer,
  ChartBar,
  ChartLabels,
  ReviewsList,
  ReviewCard,
  ReviewHeader,
  ReviewerProfile,
  ReviewerAvatar,
  ReviewerMeta,
  ReviewRating,
  ReviewComment,
  ReviewImages,
  ReviewFooter,
  HelpfulButton,
  SidebarWrapper,
  StickyCard,
  SidebarTitle,
  InsightsSection,
  InsightBar,
  ProgressTrack,
  ProgressFill,
  QuickReportBlock,
  QuickReportGrid,
  QuickReportButton,
  ToggleCard,
  ToggleInfo,
  SwitchLabel,
  MapPreviewCard,
  DirectionsButtonMini,
  ActionButtonContainer,
  PrimaryActionBtn,
  SecondaryActionBtn,
  TimestampText
} from './styles';
import { notifications } from '@mantine/notifications';
import { 
  FiStar, 
  FiMapPin, 
  FiShare2, 
  FiHeart, 
  FiChevronRight, 
  FiWifi, 
  FiCpu, 
  FiVolumeX, 
  FiCoffee, 
  FiCheckCircle, 
  FiThumbsUp, 
  FiBell, 
  FiNavigation
} from 'react-icons/fi';
import { setActiveView } from '../../reducers/uiSlice';


const VenueDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const venueId = id || 'kinetic-hub';
  const venues = useSelector((state: RootState) => state.venues.venues);
  const venue = venues.find((v) => v.id === venueId) || venues[0];

  const [notifyMe, setNotifyMe] = useState<boolean>(false);
  const [helpfulReviews, setHelpfulReviews] = useState<Record<number, boolean>>({});

  useEffect(() => {
    dispatch(setActiveView('venue'));
  }, [dispatch]);

  const handleSaveToggle = () => {
    dispatch(toggleSaveVenue(venue.id));
    notifications.show({
      title: !venue.saved ? 'Added to Saved Places' : 'Removed from Saved',
      message: `${venue.name} has been ${!venue.saved ? 'added to' : 'removed from'} your places list.`,
      color: 'blue'
    });
  };

  const handleQuickReport = (type: string) => {
    notifications.show({
      title: 'Report Submitted',
      message: `Thanks for reporting the live ${type} status for ${venue.name}!`,
      color: 'green'
    });
  };

  const handleHelpfulClick = (index: number) => {
    setHelpfulReviews(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  return (
    <Container>
      {/* Breadcrumb Navigation */}
      <Breadcrumb>
        <span className="link" onClick={() => navigate('/dashboard')}>Spaces</span>
        <FiChevronRight />
        <span className="link" onClick={() => navigate('/dashboard')}>{venue.area.split(' ')[0]}</span>
        <FiChevronRight />
        <span className="active">{venue.name}</span>
      </Breadcrumb>

      {/* Bento Photo Gallery */}
      <GalleryGrid>
        <GalleryItem $spanX={2} $spanY={2}>
          <img alt={`${venue.name} atrium`} src={venue.gallery[0] || venue.image} />
        </GalleryItem>
        {venue.gallery[1] && (
          <GalleryItem>
            <img alt={`${venue.name} booth`} src={venue.gallery[1]} />
          </GalleryItem>
        )}
        {venue.gallery[2] && (
          <GalleryItem>
            <img alt={`${venue.name} room`} src={venue.gallery[2]} />
          </GalleryItem>
        )}
        {venue.gallery[3] && (
          <GalleryItem $spanX={2}>
            <img alt={`${venue.name} lounge`} src={venue.gallery[3]} />
            <PhotoOverlay>+ 12 Photos</PhotoOverlay>
          </GalleryItem>
        )}
      </GalleryGrid>

      {/* Two Column Content */}
      <ContentGrid>
        {/* Left Column: Details */}
        <InfoSection>
          {/* Header Block */}
          <HeaderBlock>
            <TitleArea>
              <AccessBadge>Free Access</AccessBadge>
              <MainTitle>{venue.name}</MainTitle>
              <MetaRow>
                <div className="item">
                  <FiMapPin size={14} style={{ color: '#3525cd' }} />
                  <span>{venue.address}</span>
                </div>
                <div className="item">
                  <FiStar className="star" size={14} />
                  <span>{venue.rating} ({venue.reviewsCount} reviews)</span>
                </div>
              </MetaRow>
            </TitleArea>
            <ActionButtons>
              <RoundButton title="Share" onClick={() => {
                navigator.clipboard.writeText(window.location.href);
                notifications.show({ title: 'Link Copied', message: 'URL copied to clipboard.', color: 'blue' });
              }}>
                <FiShare2 />
              </RoundButton>
              <RoundButton 
                title={venue.saved ? 'Remove Bookmark' : 'Bookmark Spot'} 
                $active={venue.saved} 
                onClick={handleSaveToggle}
              >
                <FiHeart />
              </RoundButton>
            </ActionButtons>
          </HeaderBlock>

          {/* Premium Amenities Bento */}
          <section>
            <SectionTitle>Premium Amenities</SectionTitle>
            <AmenitiesGrid>
              {venue.amenities.map((amenity, i) => (
                <AmenityCard key={i}>
                  {amenity.icon === 'wifi_tethering' || amenity.icon === 'wifi' ? <FiWifi /> :
                   amenity.icon === 'chair_alt' ? <FiCpu /> :
                   amenity.icon === 'meeting_room' ? <FiVolumeX /> :
                   <FiCoffee />}
                  <AmenityText>
                    <span className="name">{amenity.name}</span>
                    <span className="detail">{amenity.detail}</span>
                  </AmenityText>
                </AmenityCard>
              ))}
            </AmenitiesGrid>
          </section>

          {/* About Section */}
          <section>
            <SectionTitle>About this space</SectionTitle>
            <AboutText>{venue.about}</AboutText>
          </section>

          {/* Live Activity Chart */}
          <LiveActivityCard>
            <ChartHeader>
              <div>
                <h4 style={{ fontSize: '18px', fontWeight: 700 }}>Live Activity</h4>
                <p style={{ fontSize: '12px', color: '#64748b', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '2px' }}>
                  <FiCheckCircle size={13} /> Community Verified Busyness
                </p>
              </div>
              <PulseIndicator>
                <PulseDot />
                {venue.occupancyStatus}
              </PulseIndicator>
            </ChartHeader>
            
            <ChartContainer>
              {venue.busynessData.map((val, idx) => (
                <ChartBar 
                  key={idx} 
                  $height={val} 
                  $isCurrent={idx === 4} // Simulated noon/current hour
                  title={`${idx + 8} ${idx + 8 < 12 ? 'AM' : idx + 8 === 12 ? 'PM' : 'PM'}`}
                />
              ))}
            </ChartContainer>
            <ChartLabels>
              <span>8 AM</span>
              <span>12 PM</span>
              <span>7 PM</span>
            </ChartLabels>
          </LiveActivityCard>

          {/* Worker Reviews */}
          <section>
            <SectionTitle>Worker Reviews</SectionTitle>
            <ReviewsList>
              {venue.reviews.map((review, i) => (
                <ReviewCard key={i}>
                  <ReviewHeader>
                    <ReviewerProfile>
                      <ReviewerAvatar>{review.avatarText}</ReviewerAvatar>
                      <ReviewerMeta>
                        <span className="name">{review.reviewerName}</span>
                        <span className="role">{review.role}</span>
                      </ReviewerMeta>
                    </ReviewerProfile>
                    <ReviewRating>
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <FiStar 
                          key={starIdx} 
                          style={{ fill: starIdx < review.rating ? '#f59e0b' : 'none' }} 
                        />
                      ))}
                    </ReviewRating>
                  </ReviewHeader>
                  <ReviewComment>"{review.comment}"</ReviewComment>
                  {review.images && (
                    <ReviewImages>
                      {review.images.map((img, imgIdx) => (
                        <img key={imgIdx} alt="user upload" src={img} />
                      ))}
                    </ReviewImages>
                  )}
                  <ReviewFooter>
                    <span className="badge">Verified Worker</span>
                    <HelpfulButton onClick={() => handleHelpfulClick(i)}>
                      <FiThumbsUp style={{ fill: helpfulReviews[i] ? 'currentColor' : 'none' }} />
                      Helpful ({helpfulReviews[i] ? 13 : 12})
                    </HelpfulButton>
                  </ReviewFooter>
                </ReviewCard>
              ))}
            </ReviewsList>
          </section>
        </InfoSection>

        {/* Right Column: Community Insights Widget */}
        <SidebarWrapper>
          <StickyCard>
            <SidebarTitle>Community Insights</SidebarTitle>

            <InsightsSection>
              {/* Wifi Speed */}
              <InsightBar>
                <div className="label-row">
                  <span>WiFi Speed</span>
                  <span className="value">{venue.wifiSpeed}</span>
                </div>
                <ProgressTrack>
                  <ProgressFill $width={venue.wifiSpeed === 'Stable' ? 60 : 85} />
                </ProgressTrack>
              </InsightBar>

              {/* Power Outlets */}
              <InsightBar>
                <div className="label-row">
                  <span>Power Outlets</span>
                  <span className="value" style={{ color: '#006c4a' }}>Excellent</span>
                </div>
                <ProgressTrack>
                  <ProgressFill $width={90} $color="#006c4a" />
                </ProgressTrack>
              </InsightBar>

              {/* Noise Level */}
              <InsightBar>
                <div className="label-row">
                  <span>Noise Level</span>
                  <span className="value" style={{ color: '#684000' }}>Moderate</span>
                </div>
                <ProgressTrack>
                  <ProgressFill $width={50} $color="#684000" />
                </ProgressTrack>
              </InsightBar>
            </InsightsSection>

            {/* Quick Report */}
            <QuickReportBlock>
              <div className="title">Quick Report</div>
              <QuickReportGrid>
                <QuickReportButton onClick={() => handleQuickReport('WiFi')}>
                  <FiWifi />
                  <span>Fast</span>
                </QuickReportButton>
                <QuickReportButton onClick={() => handleQuickReport('Seats')}>
                  <FiCpu />
                  <span>Seats</span>
                </QuickReportButton>
                <QuickReportButton onClick={() => handleQuickReport('Issue')}>
                  <FiVolumeX />
                  <span>Issue</span>
                </QuickReportButton>
              </QuickReportGrid>
            </QuickReportBlock>

            {/* Notify Me */}
            <ToggleCard>
              <ToggleInfo>
                <div className="icon-box">
                  <FiBell />
                </div>
                <div className="texts">
                  <span className="title">Notify Me</span>
                  <span className="subtitle">Alert when busyness is low</span>
                </div>
              </ToggleInfo>
              <SwitchLabel>
                <input 
                  type="checkbox" 
                  checked={notifyMe}
                  onChange={(e) => setNotifyMe(e.target.checked)}
                />
                <span className="slider"></span>
              </SwitchLabel>
            </ToggleCard>

            {/* Map Mini Preview */}
            <MapPreviewCard>
              <img 
                alt="Mini location map" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4MPLvo88gauN5n0eOEBPT3WUFL_hFqOlCNPadiIneWCYXMKEy4MMos0qWLTIhhPwYe_aloJCmPK4ZJ37KjiSQwzQLSLHh9ykXo_uRB9uqzG875D1h_2itsVxs9vIxglq-GWLFafvt3DyfaME5yIGmFSaccnAp-fFoNzJkteqfKo-fjrXhOg3yPaXWMqUqRe9l8B6PYCT0kkIpUgtnPp-rve0svUdJRZosE9PdZ03TJXIHtqriRDCcaCT9L6Ocrfx3ToUQRXmp" 
              />
              <div className="map-overlay"></div>
              <DirectionsButtonMini title="Open Directions">
                <FiNavigation size={18} />
              </DirectionsButtonMini>
            </MapPreviewCard>

            {/* Action Buttons */}
            <ActionButtonContainer>
              <PrimaryActionBtn onClick={() => {
                notifications.show({
                  title: 'Verified Speed',
                  message: 'Starting local speed test diagnostics...',
                  color: 'blue'
                });
              }}>
                Verify WiFi Speed
              </PrimaryActionBtn>
              <SecondaryActionBtn onClick={handleSaveToggle}>
                {venue.saved ? 'Remove Bookmark' : 'Save to My Spots'}
              </SecondaryActionBtn>
            </ActionButtonContainer>

            <TimestampText>Community verified 4 minutes ago</TimestampText>
          </StickyCard>
        </SidebarWrapper>
      </ContentGrid>
    </Container>
  );
};

export default VenueDetail;
