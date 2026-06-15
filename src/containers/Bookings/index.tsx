import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { notifications } from '@mantine/notifications';
import { 
  FiCalendar, 
  FiClock, 
  FiNavigation, 
  FiMoreHorizontal, 
  FiXCircle
} from 'react-icons/fi';
import { RootState } from '../../reducers/store';
import { removeBooking } from '../../reducers/bookingSlice';

import {
  Container,
  Title,
  TabContainer,
  TabButton,
  ListSection,
  BookingCard,
  CardHero,
  HeroBadge,
  CardContent,
  CardHeaderRow,
  DateTimeBar,
  CardActions,
  ActionBtnPrimary,
  ActionBtnIcon,
  PastBookingLayout,
  ReviewBtn
} from './styles';

interface StaticBooking {
  id: string;
  name: string;
  loc: string;
  date: string;
  time: string;
  image: string;
  hasBadge?: boolean;
}

const UPCOMING_MOCKS: StaticBooking[] = [
  {
    id: '#WS-9902',
    name: 'Nexus Innovation Hub',
    loc: 'Shibuya City, Tokyo',
    date: 'Oct 24, 2026',
    time: '09:00 - 17:00',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDcS-uc7NDgFh85qbirVnCO4O4X_sag_YI5pRC3kPMqa_GvSdbOkmXqlUIXgDMoNGm7XFGscvAuTaFo8Nq5IadxHwLzGj_v9mAUa_-PHbWe8WI48UjnqoQ4Wf3PViAq7qki7Z41OK5B2ADBwrsxOrHlgXYcCO__nradMbOKaKdmDKIsiQHITEOAImHviLH2Hrqe8oMd_9RaQFVrxKBXytkE_bvQ5qAq93FyKwzck_bP9tqHpHyPIs21tPKFBo4iLi-rjxECzmkD',
    hasBadge: true
  },
  {
    id: '#WS-8841',
    name: 'The Roastery Lounge',
    loc: 'Mitte, Berlin',
    date: 'Oct 26, 2026',
    time: '11:00 - 15:00',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDGTJRw1BdNhKOmn6eN3oIuQymQ_yKo0c2a0vfvFITq-xKulwTpx8xqENyGLxcdS899eGiohdIKdtnPRG4VdoOPth_Q8j1Xojr_9ZAQNN-DK4YypoKctxAFGT55m4urK9O7LroLX1wfVOqrhv3QxRsm5Hok3Qjgs3Zauh-BQCVzBGeARzwTwXteZ19IAQD3xlt_C_xAssrOruriqUOyh0NzCZSXhK4DIgPKLPq2YzyOiDuLHVSSBU8URSj6E1ZJX8gY65QAoq0U'
  }
];

const PAST_MOCKS: StaticBooking[] = [
  {
    id: '#WS-4012',
    name: 'Green Loft Studios',
    loc: 'Shoreditch, London',
    date: 'Oct 12, 2025',
    time: '10:00 - 18:00',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD6ge-e7wefTbXKjXOuwhwpZW9nLj100daQJEzwtPvc2_SjA3ZkdB4oxjnU0owD0pWPlSSO4X_5pmH5wnTy0N7j6FMDd_fQ9ZZjmTa9IEdXKpB0PjTYJu3WTtS-MYxRCXMWUb_TBiTA5dEX-W4YoP38B8-KecP3VPWvYW-qOQecz8BpEYg-QTxseqTgI-JnZ9upi2fXxnRqoKfFaRGcDZAfsSIuw2xKB4JCTwiYHnP_NA8R4lO_9-_asozvSvrxe_SsLSV_njEQ'
  },
  {
    id: '#WS-3105',
    name: 'Cloud Peak Offices',
    loc: 'Silicon Valley, CA',
    date: 'Oct 05, 2025',
    time: '09:00 - 14:00',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAr6YzyVES6LsXfCNBbGsb8RH3PMBO2twq8NBbVLeOrntFgHSjAzpn4rQWkIqcWUmcczHKuYkHOyYAz-n3dX2oa44cVU9UVqaIIgRmjZONFTkhnjyV4Rw2aMS37XKxswnSOoNo4PywoRjw7AXrbdhx8tHLRLYO9QKsWqKqKC71u0C-OwrlUb4FKmdXp51RJHeoe_Ihr3ahFhvbkgtDhV-84-MSCpjsP4J5VQ9MqgOYT9D4D2Y3xUwnSfE1jGaCPQCsDqr-kWW-V'
  }
];

const Bookings: React.FC = () => {
  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('upcoming');
  
  // Read dynamic bookings added to Redux in this session
  const reduxBookings = useSelector((state: RootState) => state.booking.bookings);
  
  // Filter for user's bookings
  const sessionBookings = reduxBookings.map(b => ({
    id: b.id,
    name: b.deskName.replace(' Desk', ''),
    loc: 'Midtown Innovation District, London',
    date: new Date(b.startTime).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    time: `${new Date(b.startTime).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })} - ${new Date(b.endTime).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })}`,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB3InIJBQ6hBJm8I3ni8WsxVsUkWAUuNglsqfi0Vyo3bzc2khPnEYzmvR_C9_GitdbMMwKJOGCw-x9KdmnoX4x8Uy3CX4uE1DIXMr0zDJy29TeSpvFS_g6jvMQRWg6ZN5Rl15OfUqVFA8hGGSAsxQHDiLLuIqCRzfhKIqnmvlZDpVreT_U2DIoEf3fDz-dSKk2mK66WmYmMLVb1YR_ccfAyPgcKhdencpg4HgbucGUSTI2BoRDffbiV1j_mx0JtgPyHoT-m2Pkh',
    hasBadge: true
  }));

  const upcomingBookings = [...sessionBookings, ...UPCOMING_MOCKS];

  const handleGetDirections = (name: string) => {
    notifications.show({
      title: 'Directions Generated',
      message: `Showing directions to ${name} on Apple/Google Maps.`,
      color: 'blue'
    });
  };

  const handleCancelBooking = (bookingId: string, name: string) => {
    if (bookingId.startsWith('WS-')) {
      dispatch(removeBooking(bookingId));
    }
    notifications.show({
      title: 'Booking Cancelled',
      message: `Your reservation for ${name} has been cancelled successfully.`,
      color: 'red'
    });
  };

  const handleWriteReview = (name: string) => {
    notifications.show({
      title: 'Review Workspace',
      message: `Opening review editor for ${name}. Share your feedback!`,
      color: 'green'
    });
  };

  return (
    <Container>
      <Title>My Bookings</Title>
      
      {/* Navigation tabs */}
      <TabContainer>
        <TabButton 
          $active={activeTab === 'upcoming'} 
          onClick={() => setActiveTab('upcoming')}
        >
          Upcoming ({upcomingBookings.length})
        </TabButton>
        <TabButton 
          $active={activeTab === 'past'} 
          onClick={() => setActiveTab('past')}
        >
          Past ({PAST_MOCKS.length})
        </TabButton>
      </TabContainer>

      {/* Booking List Scroll Area */}
      <ListSection>
        {activeTab === 'upcoming' ? (
          upcomingBookings.map((b, i) => (
            <BookingCard key={i}>
              <CardHero>
                <img alt={b.name} src={b.image} />
                {b.hasBadge && (
                  <HeroBadge>
                    <span style={{ width: '6px', height: '6px', backgroundColor: '#006c4a', borderRadius: '50%' }}></span>
                    Plenty of Seats
                  </HeroBadge>
                )}
              </CardHero>
              <CardContent>
                <CardHeaderRow>
                  <div className="title-group">
                    <span className="title">{b.name}</span>
                    <span className="loc">{b.loc}</span>
                  </div>
                  <span className="code">{b.id}</span>
                </CardHeaderRow>
                
                <DateTimeBar>
                  <div className="item">
                    <FiCalendar />
                    <span>{b.date}</span>
                  </div>
                  <div className="item">
                    <FiClock />
                    <span>{b.time}</span>
                  </div>
                </DateTimeBar>

                <CardActions>
                  <ActionBtnPrimary onClick={() => handleGetDirections(b.name)}>
                    <FiNavigation />
                    Get Directions
                  </ActionBtnPrimary>
                  <ActionBtnIcon 
                    title="Cancel Booking"
                    onClick={() => handleCancelBooking(b.id, b.name)}
                  >
                    <FiXCircle style={{ color: '#ba1a1a' }} />
                  </ActionBtnIcon>
                  <ActionBtnIcon title="More Options">
                    <FiMoreHorizontal />
                  </ActionBtnIcon>
                </CardActions>
              </CardContent>
            </BookingCard>
          ))
        ) : (
          PAST_MOCKS.map((b, i) => (
            <BookingCard key={i} $isPast={true}>
              <PastBookingLayout>
                <img alt={b.name} src={b.image} />
                <div className="details">
                  <span className="name">{b.name}</span>
                  <span className="loc">{b.loc}</span>
                  <span className="date">{b.date} • {b.time}</span>
                </div>
                <ReviewBtn onClick={() => handleWriteReview(b.name)}>
                  Review
                </ReviewBtn>
              </PastBookingLayout>
            </BookingCard>
          ))
        )}
      </ListSection>
    </Container>
  );
};

export default Bookings;
