import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { notifications } from '@mantine/notifications';
import { Modal } from '@mantine/core';
import { 
  FiTrendingUp, 
  FiImage, 
  FiZap, 
  FiMapPin, 
  FiHeart, 
  FiMessageSquare, 
  FiShare2, 
  FiBookmark, 
  FiDownload, 
  FiUpload, 
  FiCheckCircle, 
  FiMoreHorizontal 
} from 'react-icons/fi';
import { setActiveView } from '../../reducers/uiSlice';

import {
  Container,
  LayoutGrid,
  Sidebar,
  GlassCard,
  SidebarTitle,
  ListBlock,
  TrendItem,
  ContributorItem,
  FeedArea,
  Composer,
  ComposerRow,
  ComposerInputBtn,
  ComposerActions,
  ActionBtn,
  FilterTabs,
  TabButton,
  ArticleList,
  ArticleCard,
  ArticleHeader,
  ArticleBody,
  ArticleImage,
  WifiSpeedBlock,
  SpeedBox,
  ArticleFooter,
  LeftControls,
  FooterBtn,
  CardMiniMap,
  FooterLinks
} from './styles';

interface FeedPost {
  id: string;
  authorName: string;
  authorAvatar: string;
  timeAgo: string;
  location: string;
  type: 'gem' | 'speed' | 'standard';
  comment: string;
  image?: string;
  venueName?: string;
  downloadSpeed?: number;
  uploadSpeed?: number;
  likes: number;
  comments: number;
  liked: boolean;
  bookmarked: boolean;
}

const INITIAL_POSTS: FeedPost[] = [
  {
    id: 'post-1',
    authorName: 'Elena Rodriguez',
    authorAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCwD_c8TnU-IOi1Vpbiobeb9KgLrTBeLhKwC49S7jSYndqo7zv91Tz4cGLXi-KPoV9Hj0_ex4hfoUjvVbDhV5_aBW8doG0aWskp6VFOBums2PJl9RSdC661-q7Z5LpacO84UUzHi5Iwvj4auf59-k291IGiKzFWYwYKwFimoaswHoFfSSIKw7y9P3_jOvNsUB2VMlB3Xj15x-hanLh3RbPc-bHbhe1v6oHYZ6QvZ9KwTlJ-sw6dYnaIRmvkMGNOjEhqPTRc8WM5',
    timeAgo: '2 hours ago',
    location: 'Lisbon, Portugal',
    type: 'gem',
    comment: 'Found this incredible rooftop secret in Chiado! 🤫 The view over the Tagus is breathtaking and they have power outlets at every single table. Perfect for a sunset focus session. Highly recommended for digital nomads in Lisbon.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC564WWRmg27gEY4Su6vYSZM2xKxqhoJH3ZVyj8Sz78vGqgGOaewyGeAkJ_zAMLE-GJV5cUcWeFS9gD16GMRV8RqI8zLlgOdSaKwzgY4YddUQEvx9WoIbELyw5Qv6Ykep1axYL7cPIzSSgANDnu3jv7FmUoeSTEq1nENxX07tADkWYvY7G2dqTlLePv6Q3jTnu5PtmwciiWIdsI00kYmB8U9A2yUZHWbTQLHrkhWbmRZlLs-57VqiAj6Qld3DE1dZRUh1LlQW1X',
    likes: 142,
    comments: 28,
    liked: false,
    bookmarked: true
  },
  {
    id: 'post-2',
    authorName: 'Mark Chen',
    authorAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAPuS8CflaC_hTnCB3s9i9-C7Ds-wDQxlsupXSz15ST07WnHSzpriQbKOmEaQbR5PYdjBBMlxAlccXB3ooqjvtKXFg8FHm1imbpOEqfSAUzO8ZySnxJyf1P4q-KpXsaB2dn1feS6cKwJLUzNnGZFosOVbT5fe2zUmshCcj2EALElg5fV2ww0_Azj9guGS09RW4i3TbO0ZCTshI2I-Sl9dtp0t_AbscBC-FkCzs0AimqqN50KzKddc4VELVY_utZ7c1-j9vdqyTL',
    timeAgo: '5 hours ago',
    location: 'Tokyo, Japan',
    type: 'speed',
    comment: 'Verified the WiFi speed at Starbucks Reserve Roastery. Unbelievably fast and reliable connection.',
    venueName: 'Starbucks Reserve Roastery',
    downloadSpeed: 245,
    uploadSpeed: 180,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD13JZA7utNCigSRVdbzpaMA8X9PYv2YPzIfw1MNHNQ85jgRJUwJJFpxvIuB3-RnCdmkNB3nHj4uFxlCOAdQ28Soen9b-unpDSKzJ0R68KW-omw4CWIpGJMBPLcwLRGwV1vJfIuURw764uva0vaG1wVSd-Mfs4mZ78r59FuPaRs24-0z-ALdpCZtziA7ySUJIggyWq2ziRy9VFrfrjDN0li7g6IP5miJG2fW7GyiA-oKUBi07fji_qtWstQPR1ujmt6GlavUwxq',
    likes: 95,
    comments: 8,
    liked: true,
    bookmarked: false
  },
  {
    id: 'post-3',
    authorName: 'Sarah Jenkins',
    authorAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBe-_uOugQsHSHfzy6f2pvi165WL-zqRhCMiRXz932pIN-yaP9eCj-rI6rlrS69wAqpZygpQADvah0R-U8rfsT0ZnsuEZu6D0fmRUg9MGeLRLvAIeX6r9RszpZ8Bc0NtuBfbjlCb37I_3jXM_EoQ2QsOpfPKA3jsH90WUjeElbiROYhMH_Jf5aacrSXhhLbMK7iKURmVhhlpruvf43PvmqsbpOLCKO-57nEJyvJGa2DVuV8x_py9Z5FpsqK0SyfYa9zrmYnSHPm',
    timeAgo: '8 hours ago',
    location: 'Berlin, Germany',
    type: 'standard',
    comment: "Just settled into St. Oberholz. It's a classic for a reason! The noise level is just right and the coffee is actually decent. Anyone else here today? 👋",
    likes: 65,
    comments: 12,
    liked: false,
    bookmarked: false
  }
];

const CommunityFeed: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [posts, setPosts] = useState<FeedPost[]>(INITIAL_POSTS);
  const [activeTab, setActiveTab] = useState<string>('All');
  
  // Composer Modal State
  const [composerOpen, setComposerOpen] = useState<boolean>(false);
  const [composerText, setComposerText] = useState<string>('');
  const [composerType, setComposerType] = useState<'gem' | 'speed' | 'standard'>('standard');

  const handleLikeClick = (postId: string) => {
    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          likes: post.liked ? post.likes - 1 : post.likes + 1,
          liked: !post.liked
        };
      }
      return post;
    }));
  };

  const handleBookmarkClick = (postId: string) => {
    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        const nextSaved = !post.bookmarked;
        notifications.show({
          title: nextSaved ? 'Saved to Bookmarks' : 'Removed Bookmark',
          message: nextSaved ? 'Post added to your bookmarks list.' : 'Post removed from bookmarks.',
          color: 'blue'
        });
        return { ...post, bookmarked: nextSaved };
      }
      return post;
    }));
  };

  const handleCreatePost = () => {
    if (!composerText.trim()) return;

    const newPost: FeedPost = {
      id: `post-${Date.now()}`,
      authorName: 'Pranav Prakash',
      authorAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCh9zaBzd0dAR2AQEuVcjxuf3Um5cq9mQ4YGRUtl1tsog-15P_UBfNmG--n26IcExkDrSrd0s563TMuMUgRsgwaVro9kzlcvZlq7hmpc5tPHRq6ly63duz6Ftqbd86K_VOHuHSyQuzaPGgTJ-n9rFXnqRsLS2xPdKKnzuv9maIJJHId_tMMz5RSExAfc_B9T5j4b8aOcZyLlIaO173-lOvDx9ZOnkQpiZHpwjXM7hc8ULixmZuhbjyciC6azByxB0219adgT01u',
      timeAgo: 'Just now',
      location: 'London, UK',
      type: composerType,
      comment: composerText,
      likes: 0,
      comments: 0,
      liked: false,
      bookmarked: false
    };

    if (composerType === 'speed') {
      newPost.venueName = 'The Kinetic Hub';
      newPost.downloadSpeed = 824;
      newPost.uploadSpeed = 450;
    }

    setPosts([newPost, ...posts]);
    setComposerText('');
    setComposerOpen(false);
    
    notifications.show({
      title: 'Post Published!',
      message: 'Your report was shared with the WorkSpot community.',
      color: 'green'
    });
  };

  const handleNavigateToVenue = () => {
    dispatch(setActiveView('venue'));
    navigate('/venue/kinetic-hub');
  };

  const filteredPosts = posts.filter(post => {
    if (activeTab === 'All') return true;
    if (activeTab === 'Hidden Gems') return post.type === 'gem';
    if (activeTab === 'WiFi Speed') return post.type === 'speed';
    if (activeTab === 'Cafes') return post.location.toLowerCase().includes('berlin') || post.comment.toLowerCase().includes('starbucks');
    if (activeTab === 'Coworking') return post.type === 'gem' && post.comment.toLowerCase().includes('rooftop');
    return true;
  });

  return (
    <Container>
      <LayoutGrid>
        {/* Left Sidebar */}
        <Sidebar>
          <GlassCard>
            <SidebarTitle>Trending Cities</SidebarTitle>
            <ListBlock>
              <TrendItem onClick={() => setActiveTab('All')}>
                <div className="flag-name">
                  <span className="flag">🇵🇹</span>
                  <div>
                    <span className="name">Lisbon</span>
                    <p className="count">124 new spots</p>
                  </div>
                </div>
                <FiTrendingUp size={16} />
              </TrendItem>
              <TrendItem onClick={() => setActiveTab('All')}>
                <div className="flag-name">
                  <span className="flag">🇯🇵</span>
                  <div>
                    <span className="name">Tokyo</span>
                    <p className="count">89 new spots</p>
                  </div>
                </div>
                <FiTrendingUp size={16} />
              </TrendItem>
              <TrendItem onClick={() => setActiveTab('All')}>
                <div className="flag-name">
                  <span className="flag">🇲🇽</span>
                  <div>
                    <span className="name">Mexico City</span>
                    <p className="count">67 new spots</p>
                  </div>
                </div>
                <FiTrendingUp size={16} />
              </TrendItem>
            </ListBlock>
          </GlassCard>

          <GlassCard>
            <SidebarTitle>Top Contributors</SidebarTitle>
            <ListBlock>
              <ContributorItem>
                <img alt="Elena Avatar" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCwD_c8TnU-IOi1Vpbiobeb9KgLrTBeLhKwC49S7jSYndqo7zv91Tz4cGLXi-KPoV9Hj0_ex4hfoUjvVbDhV5_aBW8doG0aWskp6VFOBums2PJl9RSdC661-q7Z5LpacO84UUzHi5Iwvj4auf59-k291IGiKzFWYwYKwFimoaswHoFfSSIKw7y9P3_jOvNsUB2VMlB3Xj15x-hanLh3RbPc-bHbhe1v6oHYZ6QvZ9KwTlJ-sw6dYnaIRmvkMGNOjEhqPTRc8WM5" />
                <div className="meta">
                  <span className="name">Elena Rodriguez</span>
                  <span className="role">Master Explorer</span>
                </div>
              </ContributorItem>
              <ContributorItem>
                <img alt="Mark Avatar" src="https://lh3.googleusercontent.com/aida-public/AB6AXuABHsTS68KD1YFlB9DjbqxgQ-bKMWDNKMdG7ahyoIy4i0ls8njLCFl_wpPn_AE-Qf7UIUHqtdhOoYMvDpuzjZQFSU62dAmUS4wbHZojflQFYURcEFvsGWBy-uPsGCimrk6cMpBiq5EIYEh8aJs8PkZCGxrV3NHnxnu_dPvuTHWOQxdAf4YIHE_cWuO5GfgJ19QoiyDUQP_o6jAEyMdgFC7VXjZLytAaP5iT3_s4EUSg9sZqXBjd4Gt9qw-T93BXCTr6pi9C5qnt" />
                <div className="meta">
                  <span className="name">Mark Chen</span>
                  <span className="role">WiFi Guru</span>
                </div>
              </ContributorItem>
              <ContributorItem>
                <img alt="Sarah Avatar" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCv3M9ts-3jM5OZuacO8wiXY2T2H1asBkos_ghQ_I1sS5lhVatBq6O3ge0YrXq8FYqgU3IIumChZafA43M-6GVvlIBNMKL90SLVZ2b3eRji2OvgITIo_-HkbDR7LatSQ8wi0yO7jLWRBqiezLFLFecISKoudNxF7ao5TYdrWxbyGoM3hOGibOSX-x9U7jlUa5-5O8KjWZW151O7Tra_hWMt1NYlNzfmWuJoA7ZCQh1G0-0hBlHtiPy5n5hVR8RUg82EFSTQJ1dI" />
                <div className="meta">
                  <span className="name">Sarah Jenkins</span>
                  <span className="role">Local Guide</span>
                </div>
              </ContributorItem>
            </ListBlock>
          </GlassCard>
        </Sidebar>

        {/* Center Feed Area */}
        <FeedArea>
          {/* Post Composer */}
          <Composer>
            <ComposerRow>
              <img 
                alt="user avatar" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCh9zaBzd0dAR2AQEuVcjxuf3Um5cq9mQ4YGRUtl1tsog-15P_UBfNmG--n26IcExkDrSrd0s563TMuMUgRsgwaVro9kzlcvZlq7hmpc5tPHRq6ly63duz6Ftqbd86K_VOHuHSyQuzaPGgTJ-n9rFXnqRsLS2xPdKKnzuv9maIJJHId_tMMz5RSExAfc_B9T5j4b8aOcZyLlIaO173-lOvDx9ZOnkQpiZHpwjXM7hc8ULixmZuhbjyciC6azByxB0219adgT01u" 
              />
              <ComposerInputBtn onClick={() => setComposerOpen(true)}>
                Post a hidden gem or WiFi report...
              </ComposerInputBtn>
            </ComposerRow>
            <ComposerActions>
              <ActionBtn $color="#3525cd" onClick={() => { setComposerType('gem'); setComposerOpen(true); }}>
                <FiImage />
                <span>Photo</span>
              </ActionBtn>
              <ActionBtn $color="#006c4a" onClick={() => { setComposerType('speed'); setComposerOpen(true); }}>
                <FiZap />
                <span>Speed Test</span>
              </ActionBtn>
              <ActionBtn $color="#684000" onClick={() => { setComposerType('standard'); setComposerOpen(true); }}>
                <FiMapPin />
                <span>Location</span>
              </ActionBtn>
            </ComposerActions>
          </Composer>

          {/* Feed Tabs */}
          <FilterTabs>
            <TabButton $active={activeTab === 'All'} onClick={() => setActiveTab('All')}>
              All Reports
            </TabButton>
            <TabButton $active={activeTab === 'Hidden Gems'} onClick={() => setActiveTab('Hidden Gems')}>
              💎 Hidden Gems
            </TabButton>
            <TabButton $active={activeTab === 'WiFi Speed'} onClick={() => setActiveTab('WiFi Speed')}>
              ⚡ WiFi Speed
            </TabButton>
            <TabButton $active={activeTab === 'Cafes'} onClick={() => setActiveTab('Cafes')}>
              ☕ Cafes
            </TabButton>
            <TabButton $active={activeTab === 'Coworking'} onClick={() => setActiveTab('Coworking')}>
              🏢 Coworking
            </TabButton>
          </FilterTabs>

          {/* Feed Content */}
          <ArticleList>
            {filteredPosts.map((post) => (
              <ArticleCard key={post.id}>
                <ArticleHeader>
                  <div className="author">
                    <img alt={post.authorName} src={post.authorAvatar} />
                    <div className="meta">
                      <span className="name">{post.authorName}</span>
                      <span className="time">{post.timeAgo} • {post.location}</span>
                    </div>
                  </div>
                  <button className="options">
                    <FiMoreHorizontal />
                  </button>
                </ArticleHeader>

                <ArticleBody>
                  <p>{post.comment}</p>
                </ArticleBody>

                {post.type === 'speed' && post.downloadSpeed && (
                  <WifiSpeedBlock>
                    <div className="details">
                      <span className="venue">{post.venueName}</span>
                      <p className="location">Tokyo, Japan</p>
                    </div>
                    <div className="speed-grid">
                      <SpeedBox $type="down">
                        <FiDownload />
                        <span className="num">{post.downloadSpeed}</span>
                        <span className="unit">Mbps</span>
                      </SpeedBox>
                      <SpeedBox $type="up">
                        <FiUpload />
                        <span className="num">{post.uploadSpeed}</span>
                        <span className="unit">Mbps</span>
                      </SpeedBox>
                    </div>
                  </WifiSpeedBlock>
                )}

                {post.image && (
                  <ArticleImage>
                    <img alt="workspace upload" src={post.image} />
                  </ArticleImage>
                )}

                <ArticleFooter>
                  <LeftControls>
                    <FooterBtn 
                      $active={post.liked} 
                      onClick={() => handleLikeClick(post.id)}
                    >
                      <FiHeart />
                      <span>{post.likes}</span>
                    </FooterBtn>
                    <FooterBtn>
                      <FiMessageSquare />
                      <span>{post.comments}</span>
                    </FooterBtn>
                    <FooterBtn>
                      <FiShare2 />
                    </FooterBtn>
                  </LeftControls>

                  {post.type === 'speed' ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: '#006c4a', fontWeight: 'bold' }}>
                        <FiCheckCircle /> Verified
                      </span>
                      <button 
                        style={{ border: 'none', background: '#3525cd', color: 'white', padding: '6px 12px', borderRadius: '8px', fontSize: '12px', fontWeight: 'bold', cursor: 'pointer' }}
                        onClick={() => handleNavigateToVenue()}
                      >
                        See Details
                      </button>
                    </div>
                  ) : (
                    <FooterBtn 
                      $active={post.bookmarked} 
                      onClick={() => handleBookmarkClick(post.id)}
                    >
                      <FiBookmark />
                    </FooterBtn>
                  )}
                </ArticleFooter>
              </ArticleCard>
            ))}
          </ArticleList>
        </FeedArea>

        {/* Right Sidebar */}
        <Sidebar className="right-sidebar">
          <GlassCard style={{ borderLeft: '4px solid #3525cd' }}>
            <span style={{ fontSize: '11px', fontWeight: 'bold', color: '#3525cd', textTransform: 'uppercase' }}>
              Premium Feature
            </span>
            <h4 style={{ fontSize: '16px', fontWeight: '800', margin: '8px 0 4px' }}>
              Join the 1Gbps Club
            </h4>
            <p style={{ fontSize: '12px', color: '#464555', lineHeight: 1.4 }}>
              Unlock exclusive access to our highest verified fiber-optic workspaces.
            </p>
            <button 
              style={{ width: '100%', border: 'none', background: '#3525cd', color: 'white', fontWeight: 'bold', fontSize: '13px', padding: '10px', borderRadius: '8px', cursor: 'pointer', marginTop: '16px' }}
              onClick={() => {
                notifications.show({ title: 'Upgrade Successful', message: 'You have joined the 1Gbps Club!', color: 'green' });
              }}
            >
              Upgrade Now
            </button>
          </GlassCard>

          <GlassCard>
            <SidebarTitle>Activity Map</SidebarTitle>
            <CardMiniMap>
              <img 
                alt="Lisbon mini map" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCtAFxUaIyoVXJGToskPem9GKzH3dB-crp3glYpvB9VXESHQqfJE09uOLuKQKZ_GFibTrLKXzHU1hkcbNUUzU8YhMUyVTNLQwb6W2pd1ROZqI5-CSv2JMD4cVjXJSeKWauUJR3s_EPsWbBwXlQyJlGWGCD-pVhXgxz-WvaViv8syvrRVUt0oi6miikHAZe4bR6mE2M9SsuHYrlmwFEGwDbnj4AtzzFSnqTbcBu6-ClwnIOQpOEsA629cKWmImzkvSSPNhknX0ai" 
              />
              <div className="map-overlay"></div>
              <div className="pulse-marker"></div>
              <div className="active-badge">12 Active Users Nearby</div>
            </CardMiniMap>
          </GlassCard>

          <FooterLinks>
            <a href="#">About</a>
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Help Center</a>
            <p>© 2026 WorkSpot Inc.</p>
          </FooterLinks>
        </Sidebar>
      </LayoutGrid>

      {/* Composer Modal */}
      <Modal 
        opened={composerOpen} 
        onClose={() => setComposerOpen(false)}
        title={<span style={{ fontWeight: 'bold', fontSize: '16px' }}>Share workspace report</span>}
        centered
        radius="lg"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <textarea 
            placeholder={composerType === 'gem' ? "Where is this hidden gem and what makes it special?" : composerType === 'speed' ? "What venue did you run a speed test at?" : "What's on your mind?"}
            rows={4}
            value={composerText}
            onChange={(e) => setComposerText(e.target.value)}
            style={{ width: '100%', borderRadius: '12px', border: '1px solid #c7c4d8', padding: '12px', outline: 'none', fontSize: '14px', fontFamily: 'Inter' }}
          />

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button 
                onClick={() => setComposerType('standard')}
                style={{ border: 'none', background: composerType === 'standard' ? '#dae2fd' : 'transparent', padding: '6px 12px', borderRadius: '8px', fontSize: '12px', fontWeight: 'bold', cursor: 'pointer', color: '#3525cd' }}
              >
                Standard
              </button>
              <button 
                onClick={() => setComposerType('gem')}
                style={{ border: 'none', background: composerType === 'gem' ? '#dae2fd' : 'transparent', padding: '6px 12px', borderRadius: '8px', fontSize: '12px', fontWeight: 'bold', cursor: 'pointer', color: '#3525cd' }}
              >
                Gem 💎
              </button>
              <button 
                onClick={() => setComposerType('speed')}
                style={{ border: 'none', background: composerType === 'speed' ? '#dae2fd' : 'transparent', padding: '6px 12px', borderRadius: '8px', fontSize: '12px', fontWeight: 'bold', cursor: 'pointer', color: '#3525cd' }}
              >
                Speed ⚡
              </button>
            </div>
            <button 
              onClick={handleCreatePost}
              disabled={!composerText.trim()}
              style={{ border: 'none', background: '#3525cd', color: 'white', padding: '8px 20px', borderRadius: '12px', fontSize: '14px', fontWeight: 'bold', cursor: 'pointer', opacity: composerText.trim() ? 1 : 0.5 }}
            >
              Post
            </button>
          </div>
        </div>
      </Modal>
    </Container>
  );
};

export default CommunityFeed;
