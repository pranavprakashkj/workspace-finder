import React, { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  Modal,
  TextInput,
  Select,
  Textarea,
  Button,
  MultiSelect,
  Group
} from '@mantine/core';
import {
  DashboardContainer,
  LeftPanel,
  FilterHeader,
  HeaderRow,
  Title,
  ClearButton,
  ChipContainer,
  FilterChip,
  TuneButton,
  ListScrollArea,
  Card,
  CardImageWrapper,
  RatingBadge,
  CategoryBadge,
  CardContent,
  CardHeader,
  VenueName,
  Distance,
  LocationRow,
  UtilitiesGrid,
  UtilityItem,
  PulseDot,
  BookButton,
  MapContainer,
  MapControls,
  ControlButton,
  GoogleDataTag,
  FloatingFAB
} from './styles';
import { notifications } from '@mantine/notifications';
import { 
  FiStar, 
  FiMapPin, 
  FiWifi, 
  FiSliders,
  FiPlus,
  FiMinus,
  FiCompass as FiMyLocation
} from 'react-icons/fi';
import { RootState } from '../../reducers/store';
import { addBooking } from '../../reducers/bookingSlice';
import { addVenue } from '../../reducers/venueSlice';
import { Venue } from '../../constants/venues';
import { setActiveView } from '../../reducers/uiSlice';

const Home: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const themeMode = useSelector((state: RootState) => state.ui.themeMode);
  
  // Load venues dynamically from Redux
  const venues = useSelector((state: RootState) => state.venues.venues);

  const [activeVenueId, setActiveVenueId] = useState<string>('kinetic-hub');
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  
  // Host a Spot form states
  const [hostModalOpen, setHostModalOpen] = useState(false);
  const [hostName, setHostName] = useState('');
  const [hostType, setHostType] = useState<'Coworking' | 'Cafe' | 'Quiet Zone'>('Coworking');
  const [hostArea, setHostArea] = useState('');
  const [hostAddress, setHostAddress] = useState('');
  const [hostWifi, setHostWifi] = useState('');
  const [hostOccupancy, setHostOccupancy] = useState<'Plenty of Seats' | 'Moderately Busy' | 'Nearly Full' | 'Open Now'>('Plenty of Seats');
  const [hostImage, setHostImage] = useState('');
  const [hostAbout, setHostAbout] = useState('');
  const [hostAmenities, setHostAmenities] = useState<string[]>(['WiFi']);

  // Leaflet references
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<any>(null);
  const markersRef = useRef<any[]>([]);

  // Filter spots based on chips
  const toggleFilter = (filter: string) => {
    setActiveFilters(prev => 
      prev.includes(filter) ? prev.filter(f => f !== filter) : [...prev, filter]
    );
  };

  const clearFilters = () => {
    setActiveFilters([]);
  };

  const filteredVenues = venues.filter(venue => {
    if (activeFilters.length === 0) return true;
    
    return activeFilters.every(filter => {
      if (filter === 'Power') {
        return venue.type === 'Coworking' || venue.amenities.some(a => a.name.toLowerCase().includes('plug') || a.name.toLowerCase().includes('power') || a.name.toLowerCase().includes('outlet'));
      }
      if (filter === 'WiFi') {
        const speedNum = parseInt(venue.wifiSpeed) || 0;
        return speedNum >= 100 || venue.wifiSpeed.toLowerCase().includes('giga') || venue.wifiSpeed.toLowerCase().includes('fiber');
      }
      if (filter === 'Quiet') {
        return venue.type === 'Quiet Zone' || venue.amenities.some(a => a.name.toLowerCase().includes('quiet') || a.name.toLowerCase().includes('silent'));
      }
      if (filter === 'Available') {
        return venue.occupancyStatus === 'Plenty of Seats' || venue.occupancyStatus === 'Open Now';
      }
      return true;
    });
  });

  // Automatically select the first visible spot if the current one is filtered out
  useEffect(() => {
    if (filteredVenues.length > 0 && !filteredVenues.some(v => v.id === activeVenueId)) {
      setActiveVenueId(filteredVenues[0].id);
    }
  }, [filteredVenues, activeVenueId]);

  // Dynamically load Leaflet and initialize map
  useEffect(() => {
    // Add Leaflet CSS
    if (!document.getElementById('leaflet-css-cdn')) {
      const link = document.createElement('link');
      link.id = 'leaflet-css-cdn';
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(link);
    }

    const initializeMap = () => {
      const L = (window as any).L;
      if (!L || !mapRef.current || mapInstance.current) return;

      // Center map on London
      mapInstance.current = L.map(mapRef.current, {
        zoomControl: false,
        attributionControl: false
      }).setView([51.515, -0.09], 13);

      // CartoDB Sleek Voyager/Dark tile layer
      const tileUrl = themeMode === 'dark'
        ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
        : 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';

      L.tileLayer(tileUrl, {
        maxZoom: 19
      }).addTo(mapInstance.current);
    };

    if (!(window as any).L) {
      const script = document.createElement('script');
      script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
      script.onload = initializeMap;
      document.body.appendChild(script);
    } else {
      initializeMap();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update Map Tile styles when themeMode changes
  useEffect(() => {
    const L = (window as any).L;
    if (!L || !mapInstance.current) return;

    // Remove existing layers and re-add themed tiles
    mapInstance.current.eachLayer((layer: any) => {
      if (layer instanceof L.TileLayer) {
        layer.remove();
      }
    });

    const tileUrl = themeMode === 'dark'
      ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
      : 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';

    L.tileLayer(tileUrl, {
      maxZoom: 19
    }).addTo(mapInstance.current);
  }, [themeMode]);

  // Synchronize Markers
  useEffect(() => {
    const L = (window as any).L;
    if (!L || !mapInstance.current) return;

    // Clear old markers
    markersRef.current.forEach(m => m.remove());
    markersRef.current = [];

    // Add new markers
    filteredVenues.forEach(venue => {
      // Map mock coordinates to real London coordinates so they cluster nicely
      const lat = venue.id === 'kinetic-hub' ? 51.5236 :
                  venue.id === 'brew-byte' ? 51.5140 :
                  venue.id === 'nexus-hub' ? 51.5300 :
                  venue.id === 'solitude-station' ? 51.5074 :
                  51.515 + (venue.latitude - 50) * 0.0005; // deterministic offset for new spots
      
      const lon = venue.id === 'kinetic-hub' ? -0.0754 :
                  venue.id === 'brew-byte' ? -0.0930 :
                  venue.id === 'nexus-hub' ? -0.0850 :
                  venue.id === 'solitude-station' ? -0.1278 :
                  -0.09 + (venue.longitude - 50) * 0.0005;

      const isActive = venue.id === activeVenueId;
      const color = venue.type === 'Cafe' ? '#b45309' :
                    venue.type === 'Quiet Zone' ? '#006c4a' :
                    '#3525cd';

      const customIcon = L.divIcon({
        className: 'custom-leaflet-marker',
        html: `
          <div style="
            width: ${isActive ? '38px' : '30px'};
            height: ${isActive ? '38px' : '30px'};
            background-color: ${color};
            border: 2px solid white;
            border-radius: 50% 50% 50% 0;
            transform: rotate(-45deg);
            box-shadow: 0 4px 6px rgba(0,0,0,0.15);
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.2s ease;
          ">
            <span style="
              transform: rotate(45deg);
              font-size: 13px;
              color: white;
            ">
              ${venue.type === 'Cafe' ? '☕' : venue.type === 'Quiet Zone' ? '🤫' : '💼'}
            </span>
          </div>
        `,
        iconSize: [isActive ? 38 : 30, isActive ? 38 : 30],
        iconAnchor: [isActive ? 19 : 15, isActive ? 38 : 30]
      });

      const marker = L.marker([lat, lon], { icon: customIcon }).addTo(mapInstance.current);
      
      marker.on('click', () => {
        setActiveVenueId(venue.id);
        mapInstance.current.setView([lat, lon], 14, { animate: true });
      });

      markersRef.current.push(marker);

      if (isActive) {
        mapInstance.current.setView([lat, lon], 14, { animate: true });
      }
    });
  }, [filteredVenues, activeVenueId]);

  const handleZoomIn = () => {
    if (mapInstance.current) mapInstance.current.zoomIn();
  };

  const handleZoomOut = () => {
    if (mapInstance.current) mapInstance.current.zoomOut();
  };

  const handleMyLocation = () => {
    if (mapInstance.current) {
      mapInstance.current.setView([51.515, -0.09], 13, { animate: true });
    }
  };

  const handleCardClick = (venueId: string) => {
    setActiveVenueId(venueId);
  };

  const handleBookDesk = (venue: Venue, e: React.MouseEvent) => {
    e.stopPropagation();

    const bookingId = `WS-${Math.floor(1000 + Math.random() * 9000)}`;
    dispatch(addBooking({
      id: bookingId,
      deskId: `${venue.id}-desk-1`,
      deskName: `${venue.name} Desk`,
      memberName: 'Pranav Prakash',
      memberEmail: 'pranav@workspot.com',
      startTime: new Date().toISOString(),
      endTime: new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString(),
      purpose: 'Focus Session',
      amount: 15
    }));

    notifications.show({
      title: 'Booking Confirmed!',
      message: `Your desk at ${venue.name} is reserved. Booking code: ${bookingId}`,
      color: 'green',
    });
  };

  const handleViewDetails = (venueId: string) => {
    dispatch(setActiveView('venue'));
    navigate(`/venue/${venueId}`);
  };

  const handleHostSubmit = () => {
    if (!hostName || !hostAddress || !hostArea) {
      notifications.show({
        title: 'Validation Error',
        message: 'Name, Area/Neighborhood, and Address are required.',
        color: 'red'
      });
      return;
    }

    const newVenue: Venue = {
      id: hostName.toLowerCase().replace(/\s+/g, '-'),
      name: hostName,
      type: hostType,
      rating: 5.0,
      reviewsCount: 1,
      distance: '0.1 mi',
      area: hostArea,
      address: hostAddress,
      wifiSpeed: hostWifi || '150 Mbps',
      occupancyStatus: hostOccupancy,
      occupancyColor: hostOccupancy === 'Nearly Full' ? 'danger' : hostOccupancy === 'Moderately Busy' ? 'warning' : 'success',
      about: hostAbout || 'A clean, modern workspace newly listed on WorkSpot.',
      image: hostImage || 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80',
      gallery: [hostImage || 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80'],
      amenities: hostAmenities.map(name => {
        let icon = 'wifi';
        if (name === 'Power Outlets') icon = 'power';
        if (name === 'Coffee / Refreshments') icon = 'coffee';
        if (name === 'Quiet Study Zone') icon = 'volume_off';
        return { name, icon, detail: 'Available' };
      }),
      reviews: [{ reviewerName: 'Pranav Prakash', role: 'Host', rating: 5, timeAgo: 'Just now', comment: 'Welcome to our new spot!', avatarText: 'PP' }],
      latitude: 50 + (Math.random() - 0.5) * 20, // percentage for old fallback fallback
      longitude: 50 + (Math.random() - 0.5) * 20,
      markerIcon: 'rocket_launch',
      saved: false,
      busynessData: [15, 30, 50, 70, 85, 90, 80, 60, 40, 20, 10, 5]
    };

    dispatch(addVenue(newVenue));
    setHostModalOpen(false);

    // Reset Form
    setHostName('');
    setHostArea('');
    setHostAddress('');
    setHostWifi('');
    setHostAbout('');
    setHostImage('');
    setHostAmenities(['WiFi']);

    notifications.show({
      title: 'Spot Published!',
      message: `${hostName} is now live on the Map Explorer!`,
      color: 'green'
    });
  };

  return (
    <DashboardContainer>
      {/* Left List Pane */}
      <LeftPanel>
        <FilterHeader>
          <HeaderRow>
            <Title>Find a Spot</Title>
            {activeFilters.length > 0 && (
              <ClearButton onClick={clearFilters}>Clear all</ClearButton>
            )}
          </HeaderRow>
          <ChipContainer>
            <FilterChip 
              $active={activeFilters.includes('Power')} 
              onClick={() => toggleFilter('Power')}
            >
              ⚡ Power
            </FilterChip>
            <FilterChip 
              $active={activeFilters.includes('WiFi')} 
              onClick={() => toggleFilter('WiFi')}
            >
              📶 WiFi
            </FilterChip>
            <FilterChip 
              $active={activeFilters.includes('Quiet')} 
              onClick={() => toggleFilter('Quiet')}
            >
              🤫 Quiet
            </FilterChip>
            <FilterChip 
              $active={activeFilters.includes('Available')} 
              onClick={() => toggleFilter('Available')}
            >
              ✅ Available
            </FilterChip>
            <TuneButton title="More Filters">
              <FiSliders size={14} />
            </TuneButton>
          </ChipContainer>
        </FilterHeader>

        <ListScrollArea>
          {filteredVenues.map((venue) => {
            const isActive = venue.id === activeVenueId;
            return (
              <Card 
                key={venue.id} 
                $isActive={isActive}
                onClick={() => handleCardClick(venue.id)}
              >
                <CardImageWrapper>
                  <img alt={venue.name} src={venue.image} />
                  <RatingBadge>
                    <FiStar size={11} />
                    <span>{venue.rating}</span>
                  </RatingBadge>
                  <CategoryBadge>{venue.type}</CategoryBadge>
                </CardImageWrapper>
                <CardContent>
                  <div>
                    <CardHeader>
                      <VenueName>{venue.name}</VenueName>
                      <Distance>{venue.distance}</Distance>
                    </CardHeader>
                    <LocationRow>
                      <FiMapPin size={12} /> {venue.area}
                    </LocationRow>
                  </div>
                  
                  <UtilitiesGrid>
                    <UtilityItem>
                      <FiWifi size={13} />
                      <span>{venue.wifiSpeed}</span>
                    </UtilityItem>
                    <UtilityItem>
                      <PulseDot $color={venue.occupancyColor} />
                      <span style={{ fontWeight: 600 }}>{venue.occupancyStatus.split(' ')[0]}</span>
                    </UtilityItem>
                  </UtilitiesGrid>
                  
                  {isActive && (
                    <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
                      <BookButton onClick={(e) => handleBookDesk(venue, e)} style={{ flex: 1 }}>
                        Book Desk
                      </BookButton>
                      <button 
                        onClick={() => handleViewDetails(venue.id)}
                        style={{ padding: '8px 12px', border: '1px solid #c7c4d8', borderRadius: '8px', background: 'transparent', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' }}
                      >
                        Details
                      </button>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
          {filteredVenues.length === 0 && (
            <div style={{ textAlign: 'center', padding: '40px 20px', color: '#64748b' }}>
              <p>No spots match your active filters.</p>
              <ClearButton style={{ marginTop: '8px' }} onClick={clearFilters}>Clear filters</ClearButton>
            </div>
          )}
        </ListScrollArea>
      </LeftPanel>

      {/* Right Map Pane */}
      <MapContainer>
        {/* Leaflet DOM Node */}
        <div ref={mapRef} style={{ width: '100%', height: '100%', zIndex: 1 }} />
        
        {/* Map Control Buttons */}
        <MapControls style={{ zIndex: 10 }}>
          <ControlButton onClick={handleZoomIn} title="Zoom In"><FiPlus /></ControlButton>
          <ControlButton onClick={handleZoomOut} title="Zoom Out"><FiMinus /></ControlButton>
          <ControlButton onClick={handleMyLocation} title="My Location"><FiMyLocation style={{ color: '#3525cd' }} /></ControlButton>
        </MapControls>

        <GoogleDataTag style={{ zIndex: 10 }}>Map Data ©OpenStreetMap</GoogleDataTag>

        <FloatingFAB onClick={() => setHostModalOpen(true)} style={{ zIndex: 10 }}>
          <span>📍</span> Host a Spot
        </FloatingFAB>
      </MapContainer>

      {/* Host a Spot Modal Form */}
      <Modal
        opened={hostModalOpen}
        onClose={() => setHostModalOpen(false)}
        title={<span style={{ fontWeight: 800, fontSize: '18px' }}>Host a Productive Spot</span>}
        centered
        radius="lg"
        padding="md"
        size="md"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <TextInput
            label="Spot Name"
            placeholder="e.g. Creative Loft Co."
            required
            value={hostName}
            onChange={(e) => setHostName(e.currentTarget.value)}
          />

          <Group grow>
            <Select
              label="Spot Type"
              data={['Coworking', 'Cafe', 'Quiet Zone']}
              required
              value={hostType}
              onChange={(val) => setHostType(val as any)}
            />
            <TextInput
              label="Area / Neighborhood"
              placeholder="e.g. Shoreditch, London"
              required
              value={hostArea}
              onChange={(e) => setHostArea(e.currentTarget.value)}
            />
          </Group>

          <TextInput
            label="Street Address"
            placeholder="e.g. 45 Commercial Street, Floor 2"
            required
            value={hostAddress}
            onChange={(e) => setHostAddress(e.currentTarget.value)}
          />

          <Group grow>
            <TextInput
              label="Verified WiFi Speed"
              placeholder="e.g. 150 Mbps"
              value={hostWifi}
              onChange={(e) => setHostWifi(e.currentTarget.value)}
            />
            <Select
              label="Current Occupancy Status"
              data={['Plenty of Seats', 'Moderately Busy', 'Nearly Full', 'Open Now']}
              value={hostOccupancy}
              onChange={(val) => setHostOccupancy(val as any)}
            />
          </Group>

          <TextInput
            label="Workspace Image URL"
            placeholder="e.g. https://images.unsplash.com/..."
            value={hostImage}
            onChange={(e) => setHostImage(e.currentTarget.value)}
          />

          <MultiSelect
            label="Available Amenities"
            placeholder="Select all that apply"
            data={['Gigabit WiFi', 'Power Outlets', 'Coffee / Refreshments', 'Quiet Study Zone', 'Meeting Rooms']}
            value={hostAmenities}
            onChange={setHostAmenities}
          />

          <Textarea
            label="About this space"
            placeholder="Describe the environment, seating options, power supply, coffee details..."
            rows={3}
            value={hostAbout}
            onChange={(e) => setHostAbout(e.currentTarget.value)}
          />

          <Button 
            onClick={handleHostSubmit}
            fullWidth
            color="indigo"
            radius="md"
            style={{ marginTop: '8px' }}
          >
            Publish Workspace
          </Button>
        </div>
      </Modal>
    </DashboardContainer>
  );
};

export default Home;
