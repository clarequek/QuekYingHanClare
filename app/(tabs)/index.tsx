import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Image,
  LayoutChangeEvent,
  Linking,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import Svg, { Circle, Defs, Pattern, Rect } from 'react-native-svg';
import { Asset } from 'expo-asset';

import experienceData from '../../api/experienceAPI';
import CozyRoomScene, { ROOM, ROOM_WALL } from '../../components/CozyRoomScene';
import MiniClare, { MINI_CLARE_RATIO } from '../../components/MiniClare';
import PhotoCarousel from '../../components/PhotoCarousel';
import projectsData from '../../api/projectsAPI';
import skillsData from '../../api/skillsAPI';

const palette = {
  ink: '#31304A',
  forest: '#5D63A8',
  sage: '#B9DCE3',
  cream: '#FFF7E8',
  paper: '#FFFEF8',
  coral: '#F06C8A',
  muted: '#69667A',
  line: '#DDD4C8',
  butter: '#F8D97B',
  mint: '#BFE3C0',
  lavender: '#D8C7ED',
  cherry: '#D94B68',
};

const navigation = [
  ['About', 'about'],
  ['Experience', 'experience'],
  ['Projects', 'projects'],
  ['Thoughts', 'flowers'],
  ['Skills', 'skills'],
  ['Contact', 'contact'],
] as const;

const flowerFeaturePatterns = [
  {
    title: 'Gesture features',
    description: 'Small, personal touches that turn a routine action into a message.',
    image: require('../../assets/images/flowers-product-talk/gesture-features.jpg'),
    color: '#DCE8FF',
  },
  {
    title: 'Streaks & surprise',
    description: 'Rituals, rewards, and unexpected moments that feel like a gift.',
    image: require('../../assets/images/flowers-product-talk/streaks-and-surprise.jpg'),
    color: '#FFF0A8',
  },
  {
    title: 'Disappearing features',
    description: 'Brief experiences whose scarcity makes the moment feel more meaningful.',
    image: require('../../assets/images/flowers-product-talk/disappearing-features.jpg'),
    color: '#FAD4DF',
  },
  {
    title: 'When delight is worth building',
    description: 'A practical hierarchy: make it work beautifully before adding the memorable peak.',
    image: require('../../assets/images/flowers-product-talk/worth-building.jpg'),
    color: '#DDECCB',
  },
] as const;

const portraitSource = require('../../assets/images/clare-portrait.jpg');
const portraitUri = Asset.fromModule(portraitSource).uri;
const portraitAlt = 'Clare smiling with a bouquet of red and white roses';

const socialLinks = {
  email: 'mailto:clarequek@hotmail.com?subject=Hello%20Clare',
  linkedin: 'https://www.linkedin.com/in/clare-quek-904165277/',
  github: 'https://github.com/clarequek',
  flowerShop: 'https://florals-by-clare.netlify.app/',
};

function getTimeGreeting() {
  const hour = new Date().getHours();

  if (hour < 5) return 'Still up? Same. Pull up a chair 🌙';
  if (hour < 12) return "Mornings, I'm trying to wake up...";
  if (hour < 17) return "Helloo, hope your afternoon's going nicely. Make yourself at home 🌷";
  if (hour < 22) {
    return 'Good evening, welcome to my little corner ✨ I might be arranging a flower order now ><';
  }
  return 'Still awake? Perfect, this is when I get random ideas...';
}

function SectionHeading({
  eyebrow,
  title,
  introduction,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  introduction?: string;
  dark?: boolean;
}) {
  return (
    <View style={styles.sectionHeading}>
      <Text style={styles.eyebrow}>{eyebrow}</Text>
      <View style={styles.headingRow}>
        <Text style={[styles.sectionTitle, dark && styles.sectionTitleDark]}>{title}</Text>
        {introduction ? (
          <Text style={[styles.sectionIntro, dark && styles.sectionIntroDark]}>{introduction}</Text>
        ) : null}
      </View>
    </View>
  );
}

function Pill({
  children,
  light = false,
  dark = false,
}: {
  children: string;
  light?: boolean;
  dark?: boolean;
}) {
  return (
    <View style={[styles.pill, light && styles.pillLight, dark && styles.pillDark]}>
      <Text style={[styles.pillText, light && styles.pillTextLight, dark && styles.pillTextDark]}>
        {children}
      </Text>
    </View>
  );
}

export default function PortfolioScreen() {
  const windowSize = useWindowDimensions();
  // The site is pre-rendered without a window (size 0). Use that same size for
  // the first client render so hydration matches, then switch to the real one.
  const [hasMounted, setHasMounted] = useState(false);
  useEffect(() => setHasMounted(true), []);
  const width = hasMounted ? windowSize.width : 0;
  const height = hasMounted ? windowSize.height : 0;
  const isCompact = width < 760;
  const isMedium = width < 1080;
  const scrollRef = useRef<ScrollView>(null);
  const scrollY = useRef(new Animated.Value(0)).current;
  const [sectionPositions, setSectionPositions] = useState<Record<string, number>>({});
  const [timeGreeting, setTimeGreeting] = useState(getTimeGreeting);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  // Phones get shorter copy; these track which 'Read more' blocks are open.
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const toggleExpanded = (key: string) =>
    setExpanded((current) => ({ ...current, [key]: !current[key] }));
  const showFull = (key: string) => !isCompact || expanded[key];
  const [contentHeight, setContentHeight] = useState(height);

  const [walkingLeft, setWalkingLeft] = useState(false);
  const lastScrollY = useRef(0);

  // Little Clare walks along the bottom of the screen as you scroll.
  const walkerSize = isCompact ? 38 : 48;
  const walkerHeight = walkerSize * MINI_CLARE_RATIO;
  const walkerInset = isCompact ? 12 : 28;
  const maxScroll = Math.max(contentHeight - height, 1);
  const walkerX = scrollY.interpolate({
    inputRange: [0, maxScroll],
    outputRange: [0, Math.max(width - walkerInset * 2 - walkerSize, 0)],
    extrapolate: 'clamp',
  });
  const stride = Animated.modulo(scrollY, 96);
  const legSwing = stride.interpolate({
    inputRange: [0, 24, 48, 72, 96],
    outputRange: [0, 26, 0, -26, 0],
  });
  const armSwing = stride.interpolate({
    inputRange: [0, 24, 48, 72, 96],
    outputRange: [0, -20, 0, 20, 0],
  });
  const walkerBob = stride.interpolate({
    inputRange: [0, 24, 48, 72, 96],
    outputRange: [0, -3, 0, -3, 0],
  });
  const walkerHintOpacity = scrollY.interpolate({
    inputRange: [0, 140],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  // Hero room geometry: the illustration covers the hero, overlays follow it.
  const isRoomWide = width >= 1180;
  const roomHeight = Math.round(
    Math.max(720, Math.min(height - 84, (width * ROOM.height) / ROOM.width)),
  );
  const roomScale = Math.max(width / ROOM.width, roomHeight / ROOM.height);
  const roomOffsetX = (width - ROOM.width * roomScale) / 2;
  const roomOffsetY = (roomHeight - ROOM.height * roomScale) / 2;
  const roomX = (x: number) => roomOffsetX + x * roomScale;
  const roomY = (y: number) => roomOffsetY + y * roomScale;
  const noteScale = isRoomWide ? Math.min(Math.max(roomScale, 0.8), 1.1) : isCompact ? 0.84 : 1;
  const polaroidWidth = isRoomWide ? ROOM.photo.width * roomScale : isCompact ? 168 : 210;
  const compactBedHeight = Math.min((width * 420) / 860, 340);

  useEffect(() => {
    const id = scrollY.addListener(({ value }) => {
      const delta = value - lastScrollY.current;
      if (Math.abs(delta) < 3) return;
      lastScrollY.current = value;
      const left = delta < 0;
      setWalkingLeft((current) => (current === left ? current : left));
    });
    return () => scrollY.removeListener(id);
  }, [scrollY]);

  useEffect(() => {
    const timer = setInterval(() => setTimeGreeting(getTimeGreeting()), 60_000);
    return () => clearInterval(timer);
  }, []);

  const recordSection = (name: string) => (event: LayoutChangeEvent) => {
    setSectionPositions((current) => ({
      ...current,
      [name]: event.nativeEvent.layout.y,
    }));
  };

  const scrollTo = (name: string) => {
    scrollRef.current?.scrollTo({
      y: Math.max((sectionPositions[name] ?? 0) - 24, 0),
      animated: true,
    });
  };

  const openLink = (url: string) => {
    Linking.openURL(url).catch(() => undefined);
  };

  const renderHeroNote = () => (
    <View
      style={[
        styles.roomNote,
        isDarkMode && styles.roomNoteDark,
        { paddingHorizontal: 30 * noteScale, paddingTop: 30 * noteScale, paddingBottom: 26 * noteScale },
      ]}
    >
      <View style={styles.roomNoteTape} />
      <View style={[styles.availability, { marginBottom: 14 * noteScale }]}>
        <View style={styles.availabilityDot} />
        <Text
          style={[
            styles.availabilityText,
            isDarkMode && styles.heroMutedTextDark,
            { fontSize: Math.max(10, 11 * noteScale) },
          ]}
        >
          {timeGreeting}
        </Text>
      </View>
      <Text
        accessibilityRole="header"
        style={[
          styles.heroTitle,
          isDarkMode && styles.heroTitleDark,
          { fontSize: 46 * noteScale, lineHeight: 50 * noteScale },
        ]}
      >
        Hi, I'm Clare. Welcome to <Text style={styles.heroTitleBold}>my</Text>{' '}
        <Text style={[styles.heroTitleAccent, isDarkMode && styles.heroTitleAccentDark]}>
          little corner.
        </Text>
      </Text>
      <Text
        style={[
          styles.heroBody,
          isDarkMode && styles.heroBodyDark,
          {
            marginTop: 14 * noteScale,
            fontSize: Math.max(14.5, 16 * noteScale),
            lineHeight: Math.max(22, 25 * noteScale),
          },
        ]}
      >
        I'm a Business Analytics student in Singapore with way too many ideas, and I'm slowly
        learning which ones people actually want.
      </Text>
      <View style={[styles.heroActions, { marginTop: 20 * noteScale }]}>
        <Pressable onPress={() => scrollTo('experience')} style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>Explore my work</Text>
          <Ionicons name="arrow-down" size={17} color={palette.paper} />
        </Pressable>
        <Pressable onPress={() => openLink(socialLinks.linkedin)} style={styles.textButton}>
          <Text style={[styles.textButtonText, isDarkMode && styles.textButtonTextDark]}>
            LinkedIn
          </Text>
          <Ionicons name="arrow-up-outline" size={17} color={isDarkMode ? '#F7ECF1' : palette.ink} />
        </Pressable>
        <Pressable onPress={() => openLink(socialLinks.flowerShop)} style={styles.flowerButton}>
          <Ionicons name="flower-outline" size={18} color="#74384F" />
          <Text style={styles.flowerButtonText}>My flower shop</Text>
        </Pressable>
      </View>
    </View>
  );

  const renderPolaroid = () => (
    <View style={styles.polaroid}>
      <View style={styles.polaroidTape} />
      {Platform.OS === 'web' ? (
        // A plain <img> is in the pre-rendered HTML, so the browser fetches
        // the hero photo right away instead of waiting for the JavaScript.
        React.createElement('img', {
          src: portraitUri,
          alt: portraitAlt,
          fetchpriority: 'high',
          width: 679,
          height: 960,
          style: {
            display: 'block',
            width: '100%',
            height: ((polaroidWidth - 25) * 960) / 679,
            objectFit: 'cover',
            backgroundColor: '#F6D8C1',
          },
        })
      ) : (
        <Image
          source={portraitSource}
          style={[styles.polaroidImage, { height: ((polaroidWidth - 25) * 960) / 679 }]}
          resizeMode="cover"
          accessibilityLabel={portraitAlt}
        />
      )}
      <Text style={styles.polaroidCaption}>me + my flowers ✿</Text>
    </View>
  );

  return (
    <View style={[styles.page, isDarkMode && styles.pageDark]}>
      <ScrollView
        ref={scrollRef}
        contentContainerStyle={styles.scrollContent}
        onContentSizeChange={(_, measuredHeight) => setContentHeight(measuredHeight)}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], {
          useNativeDriver: true,
        })}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        // On phones the header stays pinned so the menu is always one tap away.
        stickyHeaderIndices={isCompact ? [0] : undefined}
      >
        <View
          style={[
            styles.nav,
            isCompact && styles.navCompact,
            isDarkMode && styles.navDark,
          ]}
        >
          <Pressable onPress={() => scrollTo('home')} style={styles.brand}>
            <View style={styles.brandMark}>
              <Text style={styles.brandInitials}>CQ</Text>
            </View>
            {!isMedium ? (
              <Text style={[styles.brandName, isDarkMode && styles.navTextDark]}>
                Clare’s little corner
              </Text>
            ) : null}
          </Pressable>

          <View style={styles.navLinks}>
            {!isCompact
              ? navigation.map(([label, section]) => (
                  <Pressable key={section} onPress={() => scrollTo(section)} style={styles.navLink}>
                    <Text style={[styles.navLinkText, isDarkMode && styles.navTextDark]}>
                      {label}
                    </Text>
                  </Pressable>
                ))
              : null}
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              onPress={() => setIsDarkMode((current) => !current)}
              style={[styles.lightSwitchPlate, isDarkMode && styles.lightSwitchPlateDark]}
            >
              <View style={styles.lightSwitchScrew} />
              <View style={styles.lightSwitchWell}>
                <View
                  style={[
                    styles.lightSwitchRocker,
                    isDarkMode ? styles.lightSwitchRockerOff : styles.lightSwitchRockerOn,
                  ]}
                />
              </View>
              <View style={styles.lightSwitchScrew} />
            </Pressable>
            <Pressable onPress={() => openLink(socialLinks.email)} style={styles.navCta}>
              <Text style={styles.navCtaText}>{isCompact ? 'Say hi' : 'Let’s talk'}</Text>
              {!isCompact ? (
                <Ionicons name="arrow-forward" size={16} color={palette.paper} />
              ) : null}
            </Pressable>
            {isCompact ? (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={menuOpen ? 'Close menu' : 'Open menu'}
                accessibilityState={{ expanded: menuOpen }}
                onPress={() => setMenuOpen((open) => !open)}
                style={[styles.menuButton, isDarkMode && styles.menuButtonDark]}
              >
                <Ionicons
                  name={menuOpen ? 'close' : 'menu'}
                  size={22}
                  color={isDarkMode ? '#F7ECF1' : palette.ink}
                />
              </Pressable>
            ) : null}
          </View>

          {isCompact && menuOpen ? (
            <View style={[styles.mobileMenu, isDarkMode && styles.mobileMenuDark]}>
              {navigation.map(([label, section], index) => (
                <Pressable
                  key={section}
                  onPress={() => {
                    setMenuOpen(false);
                    scrollTo(section);
                  }}
                  style={[
                    styles.mobileMenuItem,
                    index > 0 && styles.mobileMenuItemDivider,
                    isDarkMode && styles.mobileMenuItemDark,
                  ]}
                >
                  <Text style={styles.mobileMenuIndex}>{String(index + 1).padStart(2, '0')}</Text>
                  <Text style={[styles.mobileMenuText, isDarkMode && styles.navTextDark]}>
                    {label}
                  </Text>
                  <Ionicons name="arrow-forward" size={18} color={palette.coral} />
                </Pressable>
              ))}
            </View>
          ) : null}
        </View>

        <View style={styles.main}>
          <View
            onLayout={recordSection('home')}
            style={[
              styles.roomHero,
              { backgroundColor: isDarkMode ? ROOM_WALL.night : ROOM_WALL.day },
              isRoomWide && { height: roomHeight },
            ]}
          >
            {isRoomWide ? (
              <>
                <View pointerEvents="none" style={StyleSheet.absoluteFill}>
                  <CozyRoomScene isNight={isDarkMode} preserveAspectRatio="xMidYMid slice" />
                </View>
                <View
                  style={[
                    styles.roomNoteSlot,
                    {
                      left: roomX(ROOM.note.x),
                      top: roomY(ROOM.note.y),
                      width: ROOM.note.width * roomScale,
                    },
                  ]}
                >
                  {renderHeroNote()}
                </View>
                <View
                  style={[
                    styles.roomPhotoSlot,
                    {
                      left: roomX(ROOM.photo.x),
                      top: roomY(ROOM.photo.y),
                      width: polaroidWidth,
                    },
                  ]}
                >
                  {renderPolaroid()}
                </View>
              </>
            ) : (
              <>
                <View pointerEvents="none" style={styles.roomCompactCeiling}>
                  <CozyRoomScene
                    isNight={isDarkMode}
                    viewBox="250 96 940 150"
                    preserveAspectRatio="xMidYMin slice"
                  />
                </View>
                <View style={styles.roomCompactContent}>
                  {renderHeroNote()}
                  <View style={[styles.roomCompactPhoto, { width: polaroidWidth }]}>
                    {renderPolaroid()}
                  </View>
                </View>
                <View pointerEvents="none" style={[styles.roomCompactBed, { height: compactBedHeight }]}>
                  <CozyRoomScene
                    isNight={isDarkMode}
                    viewBox="290 440 860 420"
                    preserveAspectRatio="xMidYMax slice"
                  />
                </View>
              </>
            )}
          </View>

          <View
            onLayout={recordSection('about')}
            style={[
              styles.section,
              styles.journeyAboutSection,
              isDarkMode && styles.journeyAboutSectionDark,
            ]}
          >
            <SectionHeading
              eyebrow="About me"
              title="Still figuring it out (happily)..."
              introduction="A few wrong turns taught me more about product than getting everything right ever could."
              dark={isDarkMode}
            />

            <View style={[styles.journeyAboutLayout, isMedium && styles.journeyAboutLayoutCompact]}>
              <View style={[styles.journeyAboutAside, isCompact && styles.journeyAboutAsideCompact]}>
                <Text style={styles.journeyAboutAsideLabel}>What I’m learning</Text>
                <Text style={styles.journeyAboutAsideQuote}>
                  “I now love it when users prove me wrong.”
                </Text>
                <View style={styles.journeyAboutFlower}>
                  <Ionicons name="flower-outline" size={44} color={palette.paper} />
                </View>
              </View>

              <View
                style={[
                  styles.journeyAboutStory,
                  isDarkMode && styles.journeyAboutStoryDark,
                  isCompact && styles.journeyAboutStoryCompact,
                ]}
              >
                <View style={styles.journeyAboutTape} />
                {showFull('about') ? (
                  <>
                    <Text
                      style={[
                        styles.journeyAboutParagraph,
                        isDarkMode && styles.bodyTextDark,
                      ]}
                    >
                      I've always been full of ideas. Give me one and I'll want to build a prototype by
                      the weekend. One of mine was a dating app that matched people by MBTI, and I was
                      very proud of it, until I learned that making something cool and making something
                      people want are two different things.
                    </Text>
                    <Text
                      style={[
                        styles.journeyAboutParagraph,
                        isDarkMode && styles.bodyTextDark,
                      ]}
                    >
                      I've been humbled a lot since then. I once pitched Instagram-style Stories for a
                      dating app, and users politely told me they'd never share that with strangers. I
                      stayed up several nights fixing bugs on a team project because I thought it'd be
                      faster to do it alone, and my teammates told me, fairly, that it felt like I
                      didn't trust them. I tested whether MBTI could predict good matches, and the data
                      said no.
                    </Text>
                    <Text
                      style={[
                        styles.journeyAboutParagraph,
                        isDarkMode && styles.bodyTextDark,
                      ]}
                    >
                      Every one of those moments made me better at this. I now love it when users prove
                      me wrong, because it's the fastest way to find out what people need. I've learned
                      to trust my team and fix the process instead of just working harder. And I've
                      learned to keep digging when the obvious answer isn't good enough, which is how I
                      ended up teaching myself machine learning.
                    </Text>
                    <Text
                      style={[
                        styles.journeyAboutParagraph,
                        styles.journeyAboutLastParagraph,
                        isDarkMode && styles.strongTextDark,
                      ]}
                    >
                      That's what this corner of the internet is: my ideas, my projects, the internships
                      where I figured things out (sometimes the hard way), and the occasional flower
                      arrangement. Take a look around.
                    </Text>
                  </>
                ) : (
                  <>
                    <Text style={[styles.journeyAboutParagraph, isDarkMode && styles.bodyTextDark]}>
                      I've always been full of ideas, but I learned the hard way that making
                      something cool and making something people want are two different things.
                    </Text>
                    <Text
                      style={[
                        styles.journeyAboutParagraph,
                        styles.journeyAboutLastParagraph,
                        isDarkMode && styles.strongTextDark,
                      ]}
                    >
                      Users, teammates and data have all proved me wrong, and each time it made me
                      better at this. This corner of the internet is my ideas, projects and
                      internships. Take a look around.
                    </Text>
                  </>
                )}
                {isCompact ? (
                  <ReadMore
                    open={!!expanded.about}
                    onPress={() => toggleExpanded('about')}
                    label="Read my full story"
                  />
                ) : null}
              </View>
            </View>
          </View>

          <View
            onLayout={recordSection('experience')}
            style={[
              styles.section,
              styles.darkSection,
              isDarkMode && styles.experienceSectionDark,
            ]}
          >
            <SectionHeading
              eyebrow="Experience"
              title="Something beyond my resume..."
              introduction={
                isCompact
                  ? `"If you never try, you'll never know." Here's what each internship taught me.`
                  : `I'm a huge believer in "if you never try, you'll never know", so I put myself through multiple product management internships. Here's what each one taught me.`
              }
              dark={isDarkMode}
            />

            <View style={styles.spiralRow}>
              {Array.from({ length: isCompact ? 7 : 15 }).map((_, index) => (
                <View
                  key={index}
                  style={[styles.spiralLoop, isDarkMode && styles.spiralLoopDark]}
                />
              ))}
            </View>
            <View style={[styles.timeline, isDarkMode && styles.timelineDark]}>
              {experienceData.map((experience, index) => (
                <View
                  key={experience.id}
                  style={[styles.timelineItem, isCompact && styles.timelineItemCompact]}
                >
                  <View style={styles.timelineMeta}>
                    <Text style={styles.timelineNumber}>Chapter 0{index + 1}</Text>
                    <View style={styles.timelineDoodle}>
                      <Ionicons name="flower-outline" size={25} color={palette.cherry} />
                    </View>
                  </View>
                  <View style={styles.timelineBody}>
                    <Text
                      style={[styles.timelineCompany, isDarkMode && styles.strongTextDark]}
                    >
                      {experience.company}
                    </Text>
                    <Text style={styles.timelineRole}>
                      {experience.jobTitle} · {experience.period}
                    </Text>
                    <View style={[styles.timelineContent, !isMedium && styles.timelineContentWide]}>
                      {experience.photos.length > 0 && isMedium ? (
                        <View style={styles.timelinePostCompact}>
                          <PhotoCarousel
                            photos={experience.photos}
                            account={experience.instagramHandle}
                            logo={experience.logo}
                            dark={isDarkMode}
                          />
                        </View>
                      ) : null}
                      <View style={styles.timelineText}>
                        <View style={styles.reflectionTitleWrap}>
                          <Text style={styles.reflectionTitle}>{experience.reflectionTitle}</Text>
                        </View>
                        <View style={styles.reflectionParagraphs}>
                          {(showFull(`exp-${experience.id}`)
                            ? experience.reflections
                            : [experience.summary]
                          ).map((reflection, reflectionIndex) => (
                            <Text
                              key={reflectionIndex}
                              style={[
                                styles.reflectionParagraph,
                                isDarkMode && styles.bodyTextDark,
                              ]}
                            >
                              {reflection}
                            </Text>
                          ))}
                        </View>
                        {isCompact ? (
                          <ReadMore
                            open={!!expanded[`exp-${experience.id}`]}
                            onPress={() => toggleExpanded(`exp-${experience.id}`)}
                          />
                        ) : null}
                        {experience.caseStudyUrl && experience.caseStudyLabel ? (
                          <Pressable
                            onPress={() => openLink(experience.caseStudyUrl)}
                            style={styles.caseStudyLink}
                          >
                            <Ionicons name="book-outline" size={17} color={palette.cherry} />
                            <Text style={styles.caseStudyLinkText}>{experience.caseStudyLabel}</Text>
                            <Ionicons name="arrow-up-outline" size={16} color={palette.cherry} />
                          </Pressable>
                        ) : null}
                      </View>
                      {experience.photos.length > 0 && !isMedium ? (
                        <View style={styles.timelinePost}>
                          <PhotoCarousel
                            photos={experience.photos}
                            account={experience.instagramHandle}
                            logo={experience.logo}
                            dark={isDarkMode}
                          />
                        </View>
                      ) : null}
                    </View>
                  </View>
                </View>
              ))}
            </View>
          </View>

          <View
            onLayout={recordSection('projects')}
            style={[styles.section, isDarkMode && styles.sectionDark]}
          >
            <SectionHeading
              eyebrow="Selected work"
              title="Projects..."
              introduction="Here's a mix of school and personal projects I've worked on!"
              dark={isDarkMode}
            />

            <View
              style={[
                styles.pegboard,
                isDarkMode && styles.pegboardDark,
                isCompact && styles.pegboardCompact,
              ]}
            >
              <View pointerEvents="none" style={styles.pegboardHoles}>
                <Svg width="100%" height="100%">
                  <Defs>
                    <Pattern id="pegboard-holes" width={34} height={34} patternUnits="userSpaceOnUse">
                      <Circle
                        cx={17}
                        cy={17}
                        r={2.6}
                        fill={isDarkMode ? 'rgba(38,24,21,0.62)' : 'rgba(91,55,35,0.48)'}
                      />
                    </Pattern>
                  </Defs>
                  <Rect width="100%" height="100%" fill="url(#pegboard-holes)" />
                </Svg>
              </View>
              <View style={styles.pegboardLabel}>
                <Ionicons name="push-outline" size={15} color="#70472F" />
                <Text style={styles.pegboardLabelText}>Pinned work</Text>
              </View>

              <View style={styles.projectGrid}>
                {projectsData.map((project, index) => (
                  <View
                    key={project.id}
                    style={[
                      styles.projectCard,
                      isDarkMode && styles.projectCardDark,
                      { width: isMedium ? '100%' : '48.5%' },
                      index % 2 === 1 && !isMedium && styles.projectCardOffset,
                      !isMedium && (index % 2 === 0 ? styles.tiltLeft : styles.tiltRight),
                    ]}
                  >
                    <View
                      style={[
                        styles.projectImageWrap,
                        index % 3 === 0
                          ? styles.projectImageSage
                          : index % 3 === 1
                            ? styles.projectImageCoral
                            : styles.projectImageCream,
                      ]}
                    >
                      <View style={[styles.cardTape, index % 2 === 1 && styles.cardTapeAlt]} />
                      <Text style={styles.projectIndex}>0{index + 1}</Text>
                      <Image
                        source={project.image}
                        style={styles.projectImage}
                        resizeMode="contain"
                      />
                    </View>
                    <View style={styles.projectContent}>
                      <View style={styles.projectTitleRow}>
                        <Text style={[styles.projectTitle, isDarkMode && styles.strongTextDark]}>
                          {project.name}
                        </Text>
                        <Pressable
                          accessibilityLabel={`Open ${project.name} GitHub repository`}
                          onPress={() => openLink(project.githubRepoUrl)}
                          style={styles.roundLink}
                        >
                          <Ionicons name="arrow-up-outline" size={19} color={palette.paper} />
                        </Pressable>
                      </View>
                      <Text
                        style={[styles.projectDescription, isDarkMode && styles.bodyTextDark]}
                      >
                        {project.description}
                      </Text>
                      <View style={styles.pillRow}>
                        {project.skills.slice(0, 4).map((skill) => (
                          <Pill key={skill} dark={isDarkMode}>
                            {skill}
                          </Pill>
                        ))}
                      </View>
                      <View style={styles.projectLinks}>
                        <Pressable onPress={() => openLink(project.videoDemoUrl)}>
                          <Text style={[styles.inlineLink, isDarkMode && styles.strongTextDark]}>
                            View demo
                          </Text>
                        </Pressable>
                        <Pressable onPress={() => openLink(project.githubRepoUrl)}>
                          <Text style={[styles.inlineLink, isDarkMode && styles.strongTextDark]}>
                            Source code
                          </Text>
                        </Pressable>
                      </View>
                    </View>
                  </View>
                ))}
              </View>
            </View>
          </View>

          <View
            onLayout={recordSection('flowers')}
            style={[
              styles.section,
              styles.flowerTalkSection,
              isDarkMode && styles.flowerTalkSectionDark,
            ]}
          >
            <SectionHeading
              eyebrow="Product delighters"
              title="What can products learn from flowers?"
              introduction={
                isCompact
                  ? `Why do people keep buying flowers when they're, well, useless? It made me wonder if the features that don't "do" anything matter more than we think.`
                  : `I came across an Instagram post asking why people keep buying flowers when they're, well, useless. It got me thinking about product management. The nice-to-haves, the features that aren't functional, are always the first to be deprioritised. But what if they matter more than we think? Could the little things that don't "do" anything still have a big impact on how users feel?`
              }
              dark={isDarkMode}
            />

            <View style={[styles.flowerTalkHero, isCompact && styles.flowerTalkHeroCompact]}>
              <View
                style={[
                  styles.flowerTalkCopy,
                  { width: isMedium ? '100%' : '43%' },
                ]}
              >
                <View style={styles.flowerTalkLabel}>
                  <Ionicons name="flower-outline" size={16} color="#F13B0A" />
                  <Text style={styles.flowerTalkLabelText}>Independent product talk</Text>
                </View>
                <Text style={[styles.flowerTalkTitle, isCompact && styles.flowerTalkTitleCompact]}>
                  Flowers are a{'\n'}terrible gift.
                </Text>
                <Text style={styles.flowerTalkBody}>
                  They are expensive, temporary, and require work—yet people keep buying them. I
                  used that contradiction to explore product “delighters”: features people may
                  never request or miss, but will remember.
                </Text>
                <View style={styles.flowerTalkPills}>
                  <View style={styles.flowerTalkPill}>
                    <Text style={styles.flowerTalkPillText}>Product thinking</Text>
                  </View>
                  <View style={styles.flowerTalkPill}>
                    <Text style={styles.flowerTalkPillText}>Behavioural research</Text>
                  </View>
                  <View style={styles.flowerTalkPill}>
                    <Text style={styles.flowerTalkPillText}>Storytelling</Text>
                  </View>
                </View>
              </View>

              <View
                style={[
                  styles.flowerTalkCoverFrame,
                  { width: isMedium ? '100%' : '50%' },
                ]}
              >
                <View style={styles.flowerTalkTape} />
                <View style={styles.flowerTalkCoverViewport}>
                  <Image
                    source={require('../../assets/images/flowers-product-talk/cover.jpg')}
                    style={styles.flowerTalkCover}
                    resizeMode="contain"
                  />
                </View>
                <Text style={styles.flowerTalkCaption}>A presentation in 19 slides</Text>
              </View>
            </View>

            <View style={[styles.flowerThesis, isDarkMode && styles.flowerThesisDark]}>
              <Text style={styles.flowerThesisEyebrow}>The central idea</Text>
              <Text style={[styles.flowerThesisQuote, isDarkMode && styles.strongTextDark]}>
                “A flower feature isn’t useful in a practical sense, but people love it.”
              </Text>
              <Text style={[styles.flowerThesisBody, isDarkMode && styles.bodyTextDark]}>
                Like a bouquet, a thoughtful feature can create emotion beyond utility. These
                moments are unexpected, deeply human, and disproportionately memorable.
              </Text>
            </View>

            <View style={styles.flowerPatternsHeader}>
              <Text style={[styles.flowerPatternsTitle, isDarkMode && styles.strongTextDark]}>
                Inside the presentation
              </Text>
              <Text style={[styles.flowerPatternsNote, isDarkMode && styles.bodyTextDark]}>
                Selected pages from the deck
              </Text>
            </View>
            <View style={styles.flowerPatterns}>
              {flowerFeaturePatterns.map((pattern, index) => (
                <View
                  key={pattern.title}
                  style={[
                    styles.flowerPatternCard,
                    { backgroundColor: pattern.color, width: isMedium ? '100%' : '48.5%' },
                  ]}
                >
                  <View style={styles.flowerPatternImageFrame}>
                    <Image
                      source={pattern.image}
                      style={styles.flowerPatternImage}
                      resizeMode="contain"
                    />
                  </View>
                  <Text style={styles.flowerPatternNumber}>0{index + 1}</Text>
                  <Text style={styles.flowerPatternTitle}>{pattern.title}</Text>
                  <Text style={styles.flowerPatternDescription}>{pattern.description}</Text>
                </View>
              ))}
            </View>

            <View style={styles.flowerTakeaway}>
              <Text style={styles.flowerTakeawayEyebrow}>My takeaway</Text>
              <Text style={styles.flowerTakeawayTitle}>
                Delight should be a milestone, not the foundation.
              </Text>
              <Text style={styles.flowerTakeawayBody}>
                First make it functional, reliable, usable, and pleasurable. Then add a peak—or an
                ending—that users will remember. Measure whether it earns retention or shares, and
                retire it when it stops blooming.
              </Text>
            </View>
          </View>

          <View
            onLayout={recordSection('skills')}
            style={[styles.section, isDarkMode && styles.sectionDark]}
          >
            <View style={[styles.skillsHeader, isDarkMode && styles.skillsHeaderDark]}>
              <Text style={[styles.skillsTitle, isDarkMode && styles.strongTextDark]}>
                Tools, methods & strengths
              </Text>
              <Text style={styles.skillsCount}>{skillsData.length.toString().padStart(2, '0')}</Text>
            </View>
            <View style={styles.skillsGrid}>
              {skillsData.map((group) => (
                <View
                  key={group.id}
                  style={[styles.skillGroup, { width: isMedium ? '100%' : '48.5%' }]}
                >
                  <Text style={[styles.skillGroupTitle, isDarkMode && styles.strongTextDark]}>
                    {group.id}
                  </Text>
                  <View style={styles.pillRow}>
                    {group.skills.map((skill) => (
                      <Pill key={skill} dark={isDarkMode}>
                        {skill}
                      </Pill>
                    ))}
                  </View>
                </View>
              ))}
            </View>
          </View>

          <View onLayout={recordSection('contact')} style={styles.contact}>
            <Text style={styles.contactEyebrow}>Have an idea in mind?</Text>
            <Text style={[styles.contactTitle, isCompact && styles.contactTitleCompact]}>
              Let’s make something{'\n'}
              <Text style={styles.contactTitleAccent}>meaningful.</Text>
            </Text>
            <Pressable onPress={() => openLink(socialLinks.email)} style={styles.contactButton}>
              <Text style={styles.contactButtonText}>Start a conversation</Text>
              <View style={styles.contactButtonIcon}>
                <Ionicons name="arrow-forward" size={20} color={palette.ink} />
              </View>
            </Pressable>
            <View style={styles.footer}>
              <Text style={styles.footerText}>Clare Quek · Singapore</Text>
              <View style={styles.footerLinks}>
                <Pressable onPress={() => openLink(socialLinks.linkedin)}>
                  <Text style={styles.footerLink}>LinkedIn</Text>
                </Pressable>
                <Pressable onPress={() => openLink(socialLinks.github)}>
                  <Text style={styles.footerLink}>GitHub</Text>
                </Pressable>
                <Pressable onPress={() => openLink(socialLinks.flowerShop)}>
                  <Text style={styles.footerLink}>Flower shop</Text>
                </Pressable>
                <Pressable onPress={() => scrollTo('home')}>
                  <Text style={styles.footerLink}>Back to top ↑</Text>
                </Pressable>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
      <View
        pointerEvents="none"
        style={[styles.walkerRail, { left: walkerInset, right: walkerInset, height: walkerHeight + 44 }]}
      >
        <Animated.View style={[styles.walker, { width: walkerSize, transform: [{ translateX: walkerX }] }]}>
          <Animated.View
            style={[
              styles.walkerHint,
              isDarkMode && styles.walkerHintDark,
              { opacity: walkerHintOpacity },
            ]}
          >
            <Text style={[styles.walkerHintText, isDarkMode && styles.walkerHintTextDark]}>
              scroll, I'll show you around!
            </Text>
          </Animated.View>
          <View style={[styles.walkerShadow, { width: walkerSize * 0.62 }]} />
          <Animated.View
            style={{ transform: [{ translateY: walkerBob }, { scaleX: walkingLeft ? -1 : 1 }] }}
          >
            <MiniClare size={walkerSize} legSwing={legSwing} armSwing={armSwing} />
          </Animated.View>
        </Animated.View>
      </View>
    </View>
  );
}

function ReadMore({
  open,
  onPress,
  label = 'Read more',
}: {
  open: boolean;
  onPress: () => void;
  label?: string;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ expanded: open }}
      onPress={onPress}
      style={styles.readMore}
    >
      <Text style={styles.readMoreText}>{open ? 'Show less' : label}</Text>
      <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={15} color={palette.cherry} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#FFF9EF' },
  pageDark: { backgroundColor: '#171722' },
  walkerRail: {
    position: 'absolute',
    zIndex: 30,
    bottom: 8,
    justifyContent: 'flex-end',
  },
  walker: { alignItems: 'center' },
  walkerShadow: {
    position: 'absolute',
    bottom: 3,
    height: 6,
    borderRadius: 10,
    backgroundColor: 'rgba(58,36,33,0.13)',
  },
  walkerHint: {
    position: 'absolute',
    bottom: '100%',
    left: 0,
    width: 132,
    marginBottom: 6,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 10,
    borderBottomLeftRadius: 2,
    borderWidth: 1.5,
    borderColor: '#3A2421',
    backgroundColor: '#FFF7E8',
  },
  walkerHintDark: { backgroundColor: '#2F2433', borderColor: '#E7BFD0' },
  walkerHintText: { color: '#3A2421', fontFamily: 'SpaceMono', fontSize: 9.5, lineHeight: 13 },
  walkerHintTextDark: { color: '#F7ECF1' },
  scrollContent: { flexGrow: 1 },
  nav: {
    minHeight: 84,
    paddingHorizontal: '5%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 2,
    borderStyle: 'dashed',
    borderBottomColor: palette.line,
    backgroundColor: '#FFF9EF',
  },
  navDark: { backgroundColor: '#171722', borderBottomColor: '#4A4858' },
  readMore: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 10,
    paddingVertical: 6,
  },
  readMoreText: {
    color: palette.cherry,
    fontFamily: 'DMSansBold',
    fontSize: 14,
    textDecorationLine: 'underline',
  },
  navCompact: { minHeight: 68, paddingHorizontal: 16, zIndex: 20 },
  menuButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: palette.line,
    backgroundColor: '#FFFFFF',
  },
  menuButtonDark: { backgroundColor: '#24232F', borderColor: '#4A4858' },
  mobileMenu: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    paddingBottom: 12,
    backgroundColor: '#FFF9EF',
    borderBottomWidth: 2,
    borderBottomColor: palette.line,
    shadowColor: '#3A2421',
    shadowOpacity: 0.12,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
  },
  mobileMenuDark: { backgroundColor: '#171722', borderBottomColor: '#4A4858' },
  mobileMenuItem: {
    minHeight: 54,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  mobileMenuItemDivider: { borderTopWidth: 1, borderTopColor: palette.line },
  mobileMenuItemDark: { borderTopColor: '#34323F' },
  mobileMenuIndex: { color: palette.coral, fontFamily: 'SpaceMono', fontSize: 12 },
  mobileMenuText: { flex: 1, color: palette.ink, fontFamily: 'DMSansBold', fontSize: 18 },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  brandMark: {
    width: 42,
    height: 42,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.coral,
    transform: [{ rotate: '-4deg' }],
  },
  brandInitials: { color: palette.paper, fontFamily: 'SpaceMono', fontSize: 13 },
  brandName: { color: palette.ink, fontFamily: 'SpaceMono', fontSize: 14 },
  navLinks: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  navLink: { paddingVertical: 12 },
  navLinkText: {
    color: palette.ink,
    fontFamily: 'SpaceMono',
    fontSize: 12,
    textDecorationLine: 'underline',
  },
  navTextDark: { color: '#F7ECF1' },
  lightSwitchPlate: {
    width: 34,
    height: 52,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 4,
    borderRadius: 5,
    borderWidth: 1.5,
    borderColor: '#CFC3B3',
    backgroundColor: '#FFF9EB',
    shadowColor: '#30293B',
    shadowOffset: { width: 1, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  lightSwitchPlateDark: { borderColor: '#6A6171', backgroundColor: '#D8D1C5' },
  lightSwitchScrew: {
    width: 3,
    height: 3,
    borderRadius: 2,
    backgroundColor: '#9A9184',
  },
  lightSwitchWell: {
    width: 18,
    height: 30,
    borderRadius: 3,
    borderWidth: 1,
    borderColor: '#A69D90',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    backgroundColor: '#4D4650',
  },
  lightSwitchRocker: {
    width: 13,
    height: 21,
    borderRadius: 2,
    borderWidth: 1,
    borderColor: '#BDB3A4',
    backgroundColor: '#F7F0E3',
  },
  lightSwitchRockerOn: {
    transform: [{ translateY: -3 }],
    backgroundColor: '#FFF5C8',
  },
  lightSwitchRockerOff: {
    transform: [{ translateY: 3 }],
    backgroundColor: '#BEB8AE',
  },
  navCta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    backgroundColor: palette.coral,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 24,
  },
  navCtaText: { color: palette.paper, fontFamily: 'DMSansBold', fontSize: 14 },
  main: { width: '100%' },
  roomHero: { position: 'relative', overflow: 'hidden' },
  roomNoteSlot: { position: 'absolute', zIndex: 2 },
  roomPhotoSlot: { position: 'absolute', zIndex: 2 },
  roomNote: {
    borderRadius: 3,
    backgroundColor: '#FFF6E6',
    borderWidth: 2.5,
    borderColor: '#3A2421',
    transform: [{ rotate: '-1.2deg' }],
    shadowColor: '#3A2421',
    shadowOffset: { width: 5, height: 6 },
    shadowOpacity: 0.22,
    shadowRadius: 0,
  },
  roomNoteDark: { backgroundColor: '#2F2433', borderColor: '#E7BFD0' },
  roomNoteTape: {
    position: 'absolute',
    top: -14,
    left: '42%',
    width: 110,
    height: 28,
    backgroundColor: 'rgba(143,198,199,0.85)',
    transform: [{ rotate: '-3deg' }],
  },
  polaroid: {
    padding: 10,
    paddingBottom: 0,
    backgroundColor: '#FFFDF8',
    borderWidth: 2.5,
    borderColor: '#3A2421',
    transform: [{ rotate: '3deg' }],
    shadowColor: '#3A2421',
    shadowOffset: { width: 4, height: 5 },
    shadowOpacity: 0.22,
    shadowRadius: 0,
  },
  polaroidTape: {
    position: 'absolute',
    zIndex: 2,
    top: -12,
    left: '30%',
    width: '42%',
    height: 24,
    backgroundColor: 'rgba(242,142,134,0.8)',
    transform: [{ rotate: '4deg' }],
  },
  polaroidImage: { width: '100%', backgroundColor: '#F6D8C1' },
  polaroidCaption: {
    paddingVertical: 10,
    color: '#3A2421',
    fontFamily: 'SpaceMono',
    fontSize: 11,
    textAlign: 'center',
  },
  roomCompactCeiling: { height: 96, width: '100%' },
  roomCompactContent: {
    zIndex: 2,
    width: '100%',
    maxWidth: 640,
    alignSelf: 'center',
    paddingHorizontal: 20,
    marginTop: -14,
  },
  roomCompactPhoto: { alignSelf: 'flex-end', marginTop: -10, marginRight: 14 },
  roomCompactBed: { width: '100%', marginTop: -90 },
  availability: { flexDirection: 'row', alignItems: 'center', gap: 9, marginBottom: 30 },
  availabilityDot: { width: 9, height: 9, borderRadius: 2, backgroundColor: palette.coral, transform: [{ rotate: '10deg' }] },
  availabilityText: {
    flexShrink: 1,
    color: '#74384F',
    fontFamily: 'SpaceMono',
    fontSize: 11,
    lineHeight: 18,
    letterSpacing: 0.2,
  },
  heroMutedTextDark: { color: '#E7BFD0' },
  heroTitle: {
    color: '#572A3C',
    fontFamily: 'CooperHewittBold',
    fontSize: 70,
    lineHeight: 74,
    letterSpacing: -3,
  },
  heroTitleDark: { color: '#FFF4F7' },
  heroTitleBold: { fontFamily: 'DMSansBlack' },
  heroTitleAccent: {
    color: '#A42957',
    fontFamily: 'DMSansItalic',
    backgroundColor: 'rgba(248,217,123,0.45)',
  },
  heroTitleAccentDark: { color: '#F6A9C2', backgroundColor: 'rgba(248,217,123,0.16)' },
  heroBody: {
    maxWidth: 590,
    marginTop: 28,
    color: '#6E4052',
    fontFamily: 'DMSans',
    fontSize: 18,
    lineHeight: 29,
  },
  heroBodyDark: { color: '#E1CBD5' },
  heroActions: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 24, marginTop: 34 },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#9E3159',
    paddingHorizontal: 23,
    paddingVertical: 16,
    borderRadius: 28,
  },
  primaryButtonText: { color: palette.paper, fontFamily: 'DMSansBold', fontSize: 15 },
  textButton: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingVertical: 12 },
  textButtonText: {
    color: palette.ink,
    fontFamily: 'DMSansBold',
    fontSize: 15,
    textDecorationLine: 'underline',
  },
  textButtonTextDark: { color: '#F7ECF1' },
  flowerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 6,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: '#A94F70',
    backgroundColor: '#FFF4C9',
    transform: [{ rotate: '1deg' }],
  },
  flowerButtonText: {
    color: '#74384F',
    fontFamily: 'SpaceMono',
    fontSize: 11,
  },
  section: { paddingHorizontal: '6%', paddingVertical: 110, backgroundColor: '#FFF9EF' },
  sectionDark: { backgroundColor: '#1B1B27' },
  bodyTextDark: { color: '#C9C5D2' },
  strongTextDark: { color: '#FFF7FA' },
  sectionHeading: { marginBottom: 60 },
  eyebrow: {
    color: palette.coral,
    fontFamily: 'SpaceMono',
    fontSize: 12,
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginBottom: 20,
  },
  headingRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    gap: 24,
  },
  sectionTitle: {
    maxWidth: 680,
    color: palette.ink,
    fontFamily: 'CooperHewittBold',
    fontSize: 52,
    lineHeight: 56,
    letterSpacing: -2,
  },
  sectionTitleDark: { color: palette.paper },
  sectionIntro: {
    maxWidth: 440,
    color: palette.muted,
    fontFamily: 'DMSans',
    fontSize: 16,
    lineHeight: 25,
  },
  sectionIntroDark: { color: '#B9C3BB' },
  pegboard: {
    position: 'relative',
    paddingTop: 76,
    paddingHorizontal: 34,
    paddingBottom: 28,
    borderWidth: 12,
    borderColor: '#8E5E3C',
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#C99560',
    shadowColor: '#5C3A29',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
  },
  pegboardCompact: { paddingHorizontal: 16, borderWidth: 8 },
  pegboardDark: { backgroundColor: '#76503C', borderColor: '#4B332A' },
  pegboardHoles: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  pegboardLabel: {
    position: 'absolute',
    zIndex: 3,
    top: 20,
    left: 30,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 3,
    backgroundColor: '#FFF0A8',
    transform: [{ rotate: '-2deg' }],
  },
  pegboardLabelText: {
    color: '#70472F',
    fontFamily: 'SpaceMono',
    fontSize: 10,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  projectGrid: {
    zIndex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 24,
  },
  projectCard: {
    marginBottom: 42,
    padding: 12,
    borderWidth: 1.5,
    borderColor: '#D5C5B3',
    borderRadius: 4,
    backgroundColor: '#FFFAF0',
    shadowColor: '#5B3B2A',
    shadowOffset: { width: 2, height: 5 },
    shadowOpacity: 0.18,
    shadowRadius: 6,
  },
  projectCardDark: { backgroundColor: '#292735', borderColor: '#5D5667' },
  projectCardOffset: { marginTop: 64 },
  projectImageWrap: {
    height: 410,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    borderWidth: 10,
    borderBottomWidth: 30,
    borderColor: palette.paper,
  },
  projectImageSage: { backgroundColor: '#C8E6D0' },
  projectImageCoral: { backgroundColor: '#F7BED0' },
  projectImageCream: { backgroundColor: '#BFDDEA' },
  cardTape: {
    position: 'absolute',
    zIndex: 3,
    top: -6,
    left: '48%',
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 3,
    borderColor: '#F9D6E0',
    backgroundColor: '#E95F80',
    shadowColor: '#6F3546',
    shadowOffset: { width: 1, height: 2 },
    shadowOpacity: 0.26,
    shadowRadius: 2,
  },
  cardTapeAlt: { borderColor: '#FFF0B8', backgroundColor: '#EABF4F' },
  projectIndex: {
    position: 'absolute',
    left: 22,
    top: 19,
    color: palette.ink,
    fontFamily: 'SpaceMono',
    fontSize: 12,
    letterSpacing: 1,
  },
  projectImage: { width: '74%', height: '74%' },
  projectContent: { paddingHorizontal: 7, paddingTop: 22, paddingBottom: 8 },
  projectTitleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 16 },
  projectTitle: { flex: 1, color: palette.ink, fontFamily: 'CooperHewittBold', fontSize: 28 },
  roundLink: {
    width: 42,
    height: 42,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.coral,
  },
  projectDescription: {
    marginTop: 10,
    color: palette.muted,
    fontFamily: 'DMSans',
    fontSize: 15,
    lineHeight: 23,
  },
  pillRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 7, marginTop: 17 },
  pill: {
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 5,
    borderWidth: 1.5,
    borderColor: palette.line,
    backgroundColor: palette.paper,
    transform: [{ rotate: '-1deg' }],
  },
  pillLight: { borderColor: '#D6C4DD', backgroundColor: '#F1E8F8' },
  pillDark: { borderColor: '#595566', backgroundColor: '#2A2937' },
  pillText: { color: palette.ink, fontFamily: 'DMSansSemiBold', fontSize: 11 },
  pillTextLight: { color: palette.ink },
  pillTextDark: { color: '#EEE8F0' },
  projectLinks: { flexDirection: 'row', gap: 22, marginTop: 20 },
  inlineLink: {
    color: palette.ink,
    fontFamily: 'DMSansBold',
    fontSize: 13,
    textDecorationLine: 'underline',
  },
  tiltLeft: { transform: [{ rotate: '-1.2deg' }] },
  tiltRight: { transform: [{ rotate: '1.2deg' }] },
  flowerTalkSection: {
    backgroundColor: '#F7F2E9',
    borderTopWidth: 2,
    borderTopColor: '#D8CFC1',
    borderStyle: 'dashed',
  },
  flowerTalkSectionDark: { backgroundColor: '#191C28', borderTopColor: '#485269' },
  flowerTalkHero: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 42,
    padding: 40,
    borderRadius: 6,
    backgroundColor: '#174FBA',
  },
  flowerTalkHeroCompact: { padding: 22 },
  flowerTalkCopy: { minWidth: 0 },
  flowerTalkLabel: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 4,
    backgroundColor: '#FFFEF8',
    transform: [{ rotate: '-1deg' }],
  },
  flowerTalkLabelText: {
    color: '#174FBA',
    fontFamily: 'SpaceMono',
    fontSize: 10,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
  flowerTalkTitle: {
    marginTop: 28,
    color: '#FFFEF8',
    fontFamily: 'ArchivoBlack',
    fontSize: 46,
    lineHeight: 50,
    letterSpacing: -2,
    textTransform: 'uppercase',
  },
  flowerTalkTitleCompact: { fontSize: 39, lineHeight: 43 },
  flowerTalkBody: {
    maxWidth: 610,
    marginTop: 22,
    color: '#E7ECFA',
    fontFamily: 'DMSans',
    fontSize: 17,
    lineHeight: 27,
  },
  flowerTalkPills: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 28 },
  flowerTalkPill: {
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.55)',
    borderRadius: 20,
  },
  flowerTalkPillText: { color: '#FFFEF8', fontFamily: 'DMSansSemiBold', fontSize: 11 },
  flowerTalkCoverFrame: {
    padding: 12,
    paddingBottom: 42,
    borderRadius: 3,
    backgroundColor: '#FFFEF8',
    transform: [{ rotate: '2deg' }],
    overflow: 'visible',
  },
  flowerTalkCoverViewport: {
    width: '100%',
    aspectRatio: 16 / 9,
    position: 'relative',
    overflow: 'hidden',
    backgroundColor: '#FFFEF8',
  },
  flowerTalkCover: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    width: '100%',
    height: '100%',
    borderRadius: 2,
    backgroundColor: '#FFFEF8',
  },
  flowerTalkTape: {
    position: 'absolute',
    zIndex: 2,
    top: -10,
    left: '37%',
    width: 110,
    height: 28,
    backgroundColor: 'rgba(255,222,131,0.9)',
    transform: [{ rotate: '-4deg' }],
  },
  flowerTalkCaption: {
    position: 'absolute',
    left: 16,
    bottom: 13,
    color: palette.ink,
    fontFamily: 'SpaceMono',
    fontSize: 10,
  },
  flowerThesis: {
    marginTop: 64,
    maxWidth: 920,
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: 42,
    paddingVertical: 38,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#174FBA',
    borderRadius: 5,
    backgroundColor: '#FFFEF8',
  },
  flowerThesisDark: { backgroundColor: '#252634', borderColor: '#6E83BD' },
  flowerThesisEyebrow: {
    color: '#F13B0A',
    fontFamily: 'SpaceMono',
    fontSize: 11,
    letterSpacing: 1.6,
    textTransform: 'uppercase',
  },
  flowerThesisQuote: {
    marginTop: 18,
    color: palette.ink,
    fontFamily: 'CooperHewittBold',
    fontSize: 30,
    lineHeight: 38,
  },
  flowerThesisBody: {
    marginTop: 18,
    color: palette.muted,
    fontFamily: 'DMSans',
    fontSize: 15,
    lineHeight: 24,
  },
  flowerPatternsHeader: {
    marginTop: 72,
    marginBottom: 28,
    paddingBottom: 18,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 14,
    borderBottomWidth: 2,
    borderBottomColor: palette.ink,
    borderStyle: 'dashed',
  },
  flowerPatternsTitle: {
    color: palette.ink,
    fontFamily: 'CooperHewittBold',
    fontSize: 28,
  },
  flowerPatternsNote: { color: palette.muted, fontFamily: 'SpaceMono', fontSize: 10 },
  flowerPatterns: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 24,
  },
  flowerPatternCard: {
    minWidth: 0,
    padding: 14,
    paddingBottom: 26,
    borderWidth: 1.5,
    borderColor: '#B9AF9F',
    borderRadius: 5,
  },
  flowerPatternImageFrame: {
    width: '100%',
    aspectRatio: 16 / 9,
    position: 'relative',
    backgroundColor: '#FFFEF8',
    borderRadius: 2,
    overflow: 'hidden',
  },
  flowerPatternImage: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    width: '100%',
    height: '100%',
    borderRadius: 1,
    backgroundColor: '#FFFEF8',
  },
  flowerPatternNumber: {
    marginTop: 20,
    color: '#F13B0A',
    fontFamily: 'SpaceMono',
    fontSize: 11,
  },
  flowerPatternTitle: {
    marginTop: 8,
    color: palette.ink,
    fontFamily: 'CooperHewittBold',
    fontSize: 24,
  },
  flowerPatternDescription: {
    marginTop: 8,
    color: palette.muted,
    fontFamily: 'DMSans',
    fontSize: 14,
    lineHeight: 21,
  },
  flowerTakeaway: {
    marginTop: 72,
    maxWidth: 920,
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: 42,
    paddingVertical: 38,
    borderRadius: 6,
    backgroundColor: '#FFF0A8',
    transform: [{ rotate: '-0.4deg' }],
  },
  flowerTakeawayEyebrow: {
    color: '#174FBA',
    fontFamily: 'SpaceMono',
    fontSize: 11,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  flowerTakeawayTitle: {
    marginTop: 16,
    color: palette.ink,
    fontFamily: 'CooperHewittBold',
    fontSize: 32,
    lineHeight: 39,
  },
  flowerTakeawayBody: {
    marginTop: 16,
    color: palette.muted,
    fontFamily: 'DMSans',
    fontSize: 15,
    lineHeight: 24,
  },
  darkSection: {
    backgroundColor: '#F7CADB',
    borderTopWidth: 2,
    borderBottomWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#CE8CA4',
  },
  experienceSectionDark: { backgroundColor: '#2A202C', borderColor: '#694555' },
  spiralRow: {
    zIndex: 3,
    marginHorizontal: 20,
    marginBottom: -14,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  spiralLoop: {
    width: 13,
    height: 38,
    borderRadius: 8,
    borderWidth: 4,
    borderColor: palette.ink,
    backgroundColor: 'transparent',
  },
  spiralLoopDark: { borderColor: '#E9DCE3' },
  timeline: {
    paddingHorizontal: 34,
    paddingTop: 28,
    paddingBottom: 8,
    borderWidth: 2,
    borderColor: '#D9D0C7',
    borderRadius: 4,
    backgroundColor: palette.paper,
  },
  timelineDark: { backgroundColor: '#22222E', borderColor: '#565160' },
  timelineItem: {
    flexDirection: 'row',
    gap: '6%',
    paddingVertical: 62,
    borderBottomWidth: 2,
    borderBottomColor: '#D9D0C7',
    borderStyle: 'dashed',
  },
  timelineItemCompact: { flexDirection: 'column', gap: 26 },
  timelineMeta: { width: 150, alignItems: 'flex-start' },
  timelineNumber: {
    color: palette.cherry,
    fontFamily: 'SpaceMono',
    fontSize: 11,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  timelineDoodle: {
    width: 46,
    height: 46,
    marginTop: 22,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: '#D99BB0',
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '-8deg' }],
  },
  timelineBody: { flex: 1, maxWidth: 1200 },
  timelineContent: {},
  timelineContentWide: { flexDirection: 'row', alignItems: 'flex-start', gap: 44 },
  timelineText: { flex: 1, maxWidth: 820 },
  timelinePost: { width: 340, marginTop: 26, transform: [{ rotate: '1.2deg' }] },
  timelinePostCompact: { width: '100%', maxWidth: 420, marginTop: 22 },
  timelineCompany: {
    color: palette.ink,
    fontFamily: 'CooperHewittBold',
    fontSize: 31,
    lineHeight: 38,
  },
  timelineRole: {
    marginTop: 8,
    color: palette.cherry,
    fontFamily: 'DMSansSemiBold',
    fontSize: 14,
  },
  reflectionTitleWrap: {
    alignSelf: 'flex-start',
    marginTop: 30,
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 3,
    backgroundColor: '#FFF0A8',
    transform: [{ rotate: '-0.7deg' }],
  },
  reflectionTitle: {
    color: palette.ink,
    fontFamily: 'DMSansItalic',
    fontSize: 21,
    lineHeight: 28,
  },
  reflectionParagraphs: { gap: 18, marginTop: 28 },
  reflectionParagraph: {
    color: palette.muted,
    fontFamily: 'DMSans',
    fontSize: 16,
    lineHeight: 27,
  },
  caseStudyLink: {
    alignSelf: 'flex-start',
    marginTop: 22,
    paddingHorizontal: 14,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderRadius: 5,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: '#D99BB0',
    backgroundColor: '#FFF0F5',
    transform: [{ rotate: '-0.5deg' }],
  },
  caseStudyLinkText: {
    color: palette.cherry,
    fontFamily: 'SpaceMono',
    fontSize: 11,
    textDecorationLine: 'underline',
  },
  journeyAboutSection: {
    backgroundColor: '#E4EEF5',
    borderBottomWidth: 2,
    borderBottomColor: '#B7CCD9',
    borderStyle: 'dashed',
  },
  journeyAboutSectionDark: { backgroundColor: '#1E2932', borderBottomColor: '#475B68' },
  journeyAboutLayout: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: '6%',
  },
  journeyAboutLayoutCompact: { flexDirection: 'column', gap: 42 },
  journeyAboutAside: {
    width: 280,
    padding: 28,
    borderRadius: 5,
    backgroundColor: palette.cherry,
    borderWidth: 3,
    borderColor: palette.paper,
    transform: [{ rotate: '-1.5deg' }],
  },
  journeyAboutAsideCompact: { width: '100%' },
  journeyAboutAsideLabel: {
    color: '#FFD8E2',
    fontFamily: 'SpaceMono',
    fontSize: 10,
    letterSpacing: 1.4,
    textTransform: 'uppercase',
  },
  journeyAboutAsideQuote: {
    marginTop: 22,
    color: palette.paper,
    fontFamily: 'DMSansItalic',
    fontSize: 27,
    lineHeight: 38,
  },
  journeyAboutFlower: {
    width: 68,
    height: 68,
    marginTop: 30,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: '#FFD8E2',
    borderRadius: 34,
    alignItems: 'center',
    justifyContent: 'center',
  },
  journeyAboutStory: {
    flex: 1,
    maxWidth: 850,
    paddingHorizontal: 46,
    paddingTop: 52,
    paddingBottom: 42,
    borderRadius: 4,
    backgroundColor: palette.paper,
    borderWidth: 1.5,
    borderColor: '#C7D4DA',
  },
  journeyAboutStoryDark: { backgroundColor: '#232A31', borderColor: '#53616A' },
  journeyAboutStoryCompact: { paddingHorizontal: 24, paddingTop: 44, paddingBottom: 30 },
  journeyAboutTape: {
    position: 'absolute',
    top: -11,
    left: '38%',
    width: 120,
    height: 30,
    backgroundColor: 'rgba(248,217,123,0.88)',
    transform: [{ rotate: '2deg' }],
  },
  journeyAboutParagraph: {
    marginBottom: 22,
    color: palette.muted,
    fontFamily: 'DMSans',
    fontSize: 16,
    lineHeight: 28,
  },
  journeyAboutLastParagraph: {
    marginBottom: 0,
    color: palette.ink,
    fontFamily: 'DMSansSemiBold',
  },
  skillsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 18,
    borderBottomWidth: 2,
    borderStyle: 'dashed',
    borderBottomColor: palette.ink,
  },
  skillsHeaderDark: { borderBottomColor: '#6A6475' },
  skillsTitle: { color: palette.ink, fontFamily: 'CooperHewittBold', fontSize: 26 },
  skillsCount: { color: palette.coral, fontFamily: 'DMSansBold', fontSize: 14 },
  skillsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 22, marginTop: 24 },
  skillGroup: { paddingVertical: 18 },
  skillGroupTitle: { color: palette.ink, fontFamily: 'DMSansBold', fontSize: 15 },
  contact: {
    paddingHorizontal: '6%',
    paddingTop: 110,
    paddingBottom: 34,
    alignItems: 'center',
    backgroundColor: palette.coral,
  },
  contactEyebrow: {
    color: palette.sage,
    fontFamily: 'DMSansBold',
    fontSize: 12,
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  contactTitle: {
    marginTop: 24,
    color: palette.paper,
    fontFamily: 'CooperHewittBold',
    fontSize: 68,
    lineHeight: 73,
    letterSpacing: -3,
    textAlign: 'center',
  },
  contactTitleCompact: { fontSize: 45, lineHeight: 50, letterSpacing: -2 },
  contactTitleAccent: {
    color: palette.ink,
    fontFamily: 'DMSansItalic',
    backgroundColor: palette.butter,
  },
  contactButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
    marginTop: 38,
    paddingLeft: 24,
    paddingRight: 7,
    paddingVertical: 7,
    borderRadius: 30,
    backgroundColor: palette.paper,
  },
  contactButtonText: { color: palette.ink, fontFamily: 'DMSansBold', fontSize: 15 },
  contactButtonIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.butter,
  },
  footer: {
    width: '100%',
    marginTop: 110,
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.2)',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 20,
  },
  footerText: { color: palette.sage, fontFamily: 'DMSans', fontSize: 12 },
  footerLinks: { flexDirection: 'row', flexWrap: 'wrap', gap: 22 },
  footerLink: { color: palette.paper, fontFamily: 'DMSansSemiBold', fontSize: 12 },
});
