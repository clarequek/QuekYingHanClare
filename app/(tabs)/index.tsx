import { Ionicons } from '@expo/vector-icons';
import React, { useRef, useState } from 'react';
import {
  Image,
  LayoutChangeEvent,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';

import educationData from '../../api/educationAPI';
import experienceData from '../../api/experienceAPI';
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
  ['Work', 'projects'],
  ['Ideas', 'flowers'],
  ['Experience', 'experience'],
  ['About', 'education'],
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

const socialLinks = {
  email: 'mailto:clarequek@hotmail.com?subject=Hello%20Clare',
  linkedin: 'https://www.linkedin.com/in/clare-quek-904165277/',
  github: 'https://github.com/clarequek',
  flowerShop: 'https://florals-by-clare.netlify.app/',
};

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

function Pill({ children, light = false }: { children: string; light?: boolean }) {
  return (
    <View style={[styles.pill, light && styles.pillLight]}>
      <Text style={[styles.pillText, light && styles.pillTextLight]}>{children}</Text>
    </View>
  );
}

export default function PortfolioScreen() {
  const { width } = useWindowDimensions();
  const isCompact = width < 760;
  const isMedium = width < 1080;
  const scrollRef = useRef<ScrollView>(null);
  const [sectionPositions, setSectionPositions] = useState<Record<string, number>>({});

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

  return (
    <View style={styles.page}>
      <ScrollView
        ref={scrollRef}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.nav}>
          <Pressable onPress={() => scrollTo('home')} style={styles.brand}>
            <View style={styles.brandMark}>
              <Text style={styles.brandInitials}>CQ</Text>
            </View>
            {!isCompact ? <Text style={styles.brandName}>Clare’s little corner</Text> : null}
          </Pressable>

          <View style={styles.navLinks}>
            {!isCompact
              ? navigation.map(([label, section]) => (
                  <Pressable key={section} onPress={() => scrollTo(section)} style={styles.navLink}>
                    <Text style={styles.navLinkText}>{label}</Text>
                  </Pressable>
                ))
              : null}
            <Pressable onPress={() => openLink(socialLinks.email)} style={styles.navCta}>
              <Text style={styles.navCtaText}>{isCompact ? 'Say hi' : 'Let’s talk'}</Text>
              <Ionicons name="arrow-forward" size={16} color={palette.paper} />
            </Pressable>
          </View>
        </View>

        <View style={styles.main}>
          <View
            onLayout={recordSection('home')}
            style={[styles.hero, isMedium && styles.heroCompact]}
          >
            <View pointerEvents="none" style={styles.heroSkyGlow} />
            <View pointerEvents="none" style={styles.heroCloudOne} />
            <View pointerEvents="none" style={styles.heroCloudTwo} />
            <View pointerEvents="none" style={styles.heroMeadow} />
            <View style={[styles.heroCopy, isMedium && styles.heroCopyCompact]}>
              <View style={styles.folderTab}>
                <Text style={styles.folderTabText}>CLARE’S IDEA ARCHIVE</Text>
              </View>
              <View style={styles.availability}>
                <View style={styles.availabilityDot} />
                <Text style={styles.availabilityText}>Currently collecting good ideas</Text>
              </View>

              <Text style={[styles.heroTitle, isCompact && styles.heroTitleCompact]}>
                Ideas, data{'\n'}
                <Text style={styles.heroTitleAccent}>& a little magic.</Text>
              </Text>

              <Text style={styles.heroBody}>
                I’m Clare, a Business Analytics undergraduate in Singapore who enjoys turning
                complex problems into useful, thoughtful digital experiences.
              </Text>

              <View style={styles.heroActions}>
                <Pressable onPress={() => scrollTo('projects')} style={styles.primaryButton}>
                  <Text style={styles.primaryButtonText}>Explore my work</Text>
                  <Ionicons name="arrow-down" size={17} color={palette.paper} />
                </Pressable>
                <Pressable onPress={() => openLink(socialLinks.linkedin)} style={styles.textButton}>
                  <Text style={styles.textButtonText}>LinkedIn</Text>
                  <Ionicons name="arrow-up-outline" size={17} color={palette.ink} />
                </Pressable>
                <Pressable
                  onPress={() => openLink(socialLinks.flowerShop)}
                  style={styles.flowerButton}
                >
                  <Ionicons name="flower-outline" size={18} color="#74384F" />
                  <Text style={styles.flowerButtonText}>My flower shop</Text>
                </Pressable>
              </View>
            </View>

            <View style={[styles.heroVisual, isMedium && styles.heroVisualCompact]}>
              <View style={styles.portraitFrame}>
                <Image
                  source={require('../../assets/images/IntroPic.png')}
                  style={styles.portrait}
                  resizeMode="cover"
                />
                <View style={styles.photoTape} />
                <View style={styles.imageCaption}>
                  <Ionicons name="location-outline" size={17} color={palette.paper} />
                  <Text style={styles.imageCaptionText}>Singapore</Text>
                </View>
              </View>
              <View style={[styles.heroNote, isCompact && styles.heroNoteCompact]}>
                <Text style={styles.heroNoteNumber}>01</Text>
                <Text style={styles.heroNoteText}>
                  Curious by nature.{'\n'}Intentional by design.
                </Text>
              </View>
              <View style={styles.decorativeAsterisk}>
                <Text style={styles.asterisk}>hi!</Text>
              </View>
              <View style={styles.heartSticker}>
                <Ionicons name="heart" size={27} color={palette.paper} />
              </View>
            </View>
          </View>

          <View style={styles.marquee}>
            {['PRODUCT', 'DATA', 'RESEARCH', 'DESIGN'].map((item) => (
              <React.Fragment key={item}>
                <Text style={styles.marqueeText}>{item}</Text>
                <Text style={styles.marqueeStar}>✦</Text>
              </React.Fragment>
            ))}
          </View>

          <View onLayout={recordSection('projects')} style={styles.section}>
            <SectionHeading
              eyebrow="Selected work"
              title="Projects with purpose."
              introduction="A mix of product, analytics, and interface work—each shaped by curiosity and a desire to make things easier to use."
            />

            <View style={styles.projectGrid}>
              {projectsData.map((project, index) => (
                <View
                  key={project.id}
                  style={[
                    styles.projectCard,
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
                    <Image source={project.image} style={styles.projectImage} resizeMode="contain" />
                  </View>
                  <View style={styles.projectContent}>
                    <View style={styles.projectTitleRow}>
                      <Text style={styles.projectTitle}>{project.name}</Text>
                      <Pressable
                        accessibilityLabel={`Open ${project.name} GitHub repository`}
                        onPress={() => openLink(project.githubRepoUrl)}
                        style={styles.roundLink}
                      >
                        <Ionicons name="arrow-up-outline" size={19} color={palette.paper} />
                      </Pressable>
                    </View>
                    <Text style={styles.projectDescription}>{project.description}</Text>
                    <View style={styles.pillRow}>
                      {project.skills.slice(0, 4).map((skill) => (
                        <Pill key={skill}>{skill}</Pill>
                      ))}
                    </View>
                    <View style={styles.projectLinks}>
                      <Pressable onPress={() => openLink(project.videoDemoUrl)}>
                        <Text style={styles.inlineLink}>View demo</Text>
                      </Pressable>
                      <Pressable onPress={() => openLink(project.githubRepoUrl)}>
                        <Text style={styles.inlineLink}>Source code</Text>
                      </Pressable>
                    </View>
                  </View>
                </View>
              ))}
            </View>
          </View>

          <View
            onLayout={recordSection('flowers')}
            style={[styles.section, styles.flowerTalkSection]}
          >
            <SectionHeading
              eyebrow="Product point of view"
              title="What can products learn from flowers?"
              introduction="A playful presentation about why the most memorable product moments are not always the most functional ones."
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

            <View style={styles.flowerThesis}>
              <Text style={styles.flowerThesisEyebrow}>The central idea</Text>
              <Text style={styles.flowerThesisQuote}>
                “A flower feature isn’t useful in a practical sense, but people love it.”
              </Text>
              <Text style={styles.flowerThesisBody}>
                Like a bouquet, a thoughtful feature can create emotion beyond utility. These
                moments are unexpected, deeply human, and disproportionately memorable.
              </Text>
            </View>

            <View style={styles.flowerPatternsHeader}>
              <Text style={styles.flowerPatternsTitle}>Inside the presentation</Text>
              <Text style={styles.flowerPatternsNote}>Selected pages from the deck</Text>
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
            onLayout={recordSection('experience')}
            style={[styles.section, styles.darkSection]}
          >
            <SectionHeading
              eyebrow="Experience"
              title="Learning by doing."
              introduction={`I'm a huge believer in "if you never try, you'll never know", so I put myself through multiple product management internships. Here's what each one taught me.`}
            />

            <View style={styles.spiralRow}>
              {Array.from({ length: isCompact ? 7 : 15 }).map((_, index) => (
                <View key={index} style={styles.spiralLoop} />
              ))}
            </View>
            <View style={styles.timeline}>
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
                    <Text style={styles.timelineCompany}>{experience.company}</Text>
                    <Text style={styles.timelineRole}>
                      {experience.jobTitle} · {experience.period}
                    </Text>
                    <View style={styles.reflectionTitleWrap}>
                      <Text style={styles.reflectionTitle}>{experience.reflectionTitle}</Text>
                    </View>
                    <View style={styles.reflectionParagraphs}>
                      {experience.reflections.map((reflection, reflectionIndex) => (
                        <Text key={reflectionIndex} style={styles.reflectionParagraph}>
                          {reflection}
                        </Text>
                      ))}
                    </View>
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
                </View>
              ))}
            </View>
          </View>

          <View onLayout={recordSection('education')} style={styles.section}>
            <SectionHeading
              eyebrow="A little more"
              title="Where analysis meets creativity."
              introduction="My education gives me the analytical foundation; community, product work, and design keep the human perspective front and centre."
            />

            <View style={[styles.aboutGrid, isMedium && styles.aboutGridCompact]}>
              <View style={styles.aboutStatement}>
                <Text style={styles.aboutQuote}>
                  “The best solutions feel simple—not because the problem was, but because someone
                  cared enough to understand it.”
                </Text>
                <View style={styles.aboutRule} />
                <Text style={styles.aboutSmall}>
                  Currently studying Business Analytics at the National University of Singapore.
                </Text>
              </View>

              <View style={styles.educationList}>
                {educationData.map((education) => (
                  <View key={education.id} style={styles.educationItem}>
                    <Text style={styles.educationPeriod}>{education.period}</Text>
                    <Text style={styles.educationDegree}>{education.degree}</Text>
                    <Text style={styles.educationSchool}>{education.institute}</Text>
                    <Text style={styles.educationDetail}>
                      {education.activities.slice(0, 2).join(' · ')}
                    </Text>
                  </View>
                ))}
              </View>
            </View>

            <View style={styles.skillsHeader}>
              <Text style={styles.skillsTitle}>Tools, methods & strengths</Text>
              <Text style={styles.skillsCount}>{skillsData.length.toString().padStart(2, '0')}</Text>
            </View>
            <View style={styles.skillsGrid}>
              {skillsData.map((group) => (
                <View
                  key={group.id}
                  style={[styles.skillGroup, { width: isMedium ? '100%' : '48.5%' }]}
                >
                  <Text style={styles.skillGroupTitle}>{group.id}</Text>
                  <View style={styles.pillRow}>
                    {group.skills.map((skill) => (
                      <Pill key={skill}>{skill}</Pill>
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
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#FFF9EF' },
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
  navLinks: { flexDirection: 'row', alignItems: 'center', gap: 26 },
  navLink: { paddingVertical: 12 },
  navLinkText: {
    color: palette.ink,
    fontFamily: 'SpaceMono',
    fontSize: 12,
    textDecorationLine: 'underline',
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
  hero: {
    minHeight: 780,
    paddingHorizontal: '6%',
    paddingVertical: 76,
    flexDirection: 'row',
    alignItems: 'center',
    gap: '6%',
    overflow: 'hidden',
    backgroundColor: '#F8D7E5',
  },
  heroCompact: { flexDirection: 'column', gap: 56, paddingTop: 58 },
  heroSkyGlow: {
    position: 'absolute',
    top: -140,
    left: '20%',
    width: 680,
    height: 390,
    borderRadius: 340,
    backgroundColor: 'rgba(255,247,232,0.5)',
    transform: [{ rotate: '-8deg' }],
  },
  heroCloudOne: {
    position: 'absolute',
    top: 82,
    left: '4%',
    width: 180,
    height: 55,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.5)',
  },
  heroCloudTwo: {
    position: 'absolute',
    top: 160,
    right: '8%',
    width: 240,
    height: 70,
    borderRadius: 45,
    backgroundColor: 'rgba(255,255,255,0.38)',
  },
  heroMeadow: {
    position: 'absolute',
    left: '-8%',
    right: '-8%',
    bottom: -80,
    height: 300,
    borderTopLeftRadius: 180,
    borderTopRightRadius: 280,
    backgroundColor: '#A9CE7D',
    transform: [{ rotate: '-2deg' }],
  },
  heroCopy: {
    zIndex: 2,
    width: '51%',
    paddingHorizontal: 42,
    paddingTop: 58,
    paddingBottom: 46,
    borderRadius: 8,
    backgroundColor: '#F5AFC8',
    borderWidth: 2,
    borderColor: 'rgba(126,56,85,0.18)',
    transform: [{ rotate: '-1deg' }],
  },
  heroCopyCompact: { width: '100%', maxWidth: 760, alignSelf: 'center', paddingHorizontal: 26 },
  folderTab: {
    position: 'absolute',
    top: -31,
    left: 30,
    paddingHorizontal: 22,
    paddingVertical: 10,
    borderTopLeftRadius: 13,
    borderTopRightRadius: 13,
    backgroundColor: '#E887AA',
  },
  folderTabText: {
    color: '#74384F',
    fontFamily: 'SpaceMono',
    fontSize: 10,
    letterSpacing: 1,
  },
  availability: { flexDirection: 'row', alignItems: 'center', gap: 9, marginBottom: 30 },
  availabilityDot: { width: 9, height: 9, borderRadius: 2, backgroundColor: palette.coral, transform: [{ rotate: '10deg' }] },
  availabilityText: {
    color: '#74384F',
    fontFamily: 'SpaceMono',
    fontSize: 12,
    letterSpacing: 1.1,
    textTransform: 'uppercase',
  },
  heroTitle: {
    color: '#572A3C',
    fontFamily: 'CooperHewittBold',
    fontSize: 70,
    lineHeight: 74,
    letterSpacing: -3,
  },
  heroTitleCompact: { fontSize: 46, lineHeight: 50, letterSpacing: -2 },
  heroTitleAccent: {
    color: '#A42957',
    fontFamily: 'DMSansItalic',
    backgroundColor: 'rgba(255,255,255,0.42)',
  },
  heroBody: {
    maxWidth: 590,
    marginTop: 28,
    color: '#6E4052',
    fontFamily: 'DMSans',
    fontSize: 18,
    lineHeight: 29,
  },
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
  heroVisual: { zIndex: 3, width: '43%', maxWidth: 520, position: 'relative' },
  heroVisualCompact: { width: '92%', maxWidth: 560, alignSelf: 'center' },
  portraitFrame: {
    height: 530,
    borderRadius: 3,
    overflow: 'hidden',
    backgroundColor: palette.paper,
    borderWidth: 12,
    borderBottomWidth: 48,
    borderColor: palette.paper,
    transform: [{ rotate: '3deg' }],
  },
  portrait: { width: '100%', height: '100%' },
  photoTape: {
    position: 'absolute',
    zIndex: 4,
    top: -7,
    left: '35%',
    width: 125,
    height: 34,
    backgroundColor: 'rgba(216,199,237,0.86)',
    transform: [{ rotate: '-4deg' }],
  },
  imageCaption: {
    position: 'absolute',
    left: 18,
    bottom: 18,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: 4,
    backgroundColor: 'rgba(49,48,74,0.82)',
  },
  imageCaptionText: { color: palette.paper, fontFamily: 'DMSansSemiBold', fontSize: 12 },
  heroNote: {
    position: 'absolute',
    left: -52,
    bottom: 42,
    width: 175,
    padding: 18,
    backgroundColor: '#CDE7F2',
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: palette.ink,
    borderRadius: 5,
    transform: [{ rotate: '-4deg' }],
  },
  heroNoteNumber: { color: palette.coral, fontFamily: 'DMSansBold', fontSize: 12, marginBottom: 9 },
  heroNoteText: { color: palette.ink, fontFamily: 'DMSansSemiBold', fontSize: 14, lineHeight: 20 },
  heroNoteCompact: { left: 12, bottom: 24 },
  decorativeAsterisk: {
    position: 'absolute',
    right: -22,
    top: 72,
    width: 70,
    height: 70,
    borderRadius: 12,
    backgroundColor: '#F8D97B',
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '9deg' }],
  },
  asterisk: { color: palette.ink, fontFamily: 'DMSansBlack', fontSize: 20 },
  heartSticker: {
    position: 'absolute',
    right: -8,
    bottom: 62,
    width: 55,
    height: 55,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#D94B68',
    borderWidth: 4,
    borderColor: '#F5AFC8',
    transform: [{ rotate: '-10deg' }],
  },
  marquee: {
    minHeight: 88,
    paddingHorizontal: '5%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-around',
    gap: 18,
    backgroundColor: '#FFF1A8',
    borderTopWidth: 2,
    borderBottomWidth: 2,
    borderStyle: 'dashed',
    borderColor: palette.ink,
  },
  marqueeText: {
    color: palette.ink,
    fontFamily: 'SpaceMono',
    fontSize: 13,
    letterSpacing: 2.4,
  },
  marqueeStar: { color: palette.coral, fontSize: 20 },
  section: { paddingHorizontal: '6%', paddingVertical: 110, backgroundColor: '#FFF9EF' },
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
  projectGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 24 },
  projectCard: { marginBottom: 42 },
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
    top: -8,
    left: '38%',
    width: 110,
    height: 28,
    backgroundColor: 'rgba(248,217,123,0.86)',
    transform: [{ rotate: '-3deg' }],
  },
  cardTapeAlt: { backgroundColor: 'rgba(191,227,192,0.9)', transform: [{ rotate: '4deg' }] },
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
  projectContent: { paddingTop: 22 },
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
  pillText: { color: palette.ink, fontFamily: 'DMSansSemiBold', fontSize: 11 },
  pillTextLight: { color: palette.ink },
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
  timeline: {
    paddingHorizontal: 34,
    paddingTop: 28,
    paddingBottom: 8,
    borderWidth: 2,
    borderColor: '#D9D0C7',
    borderRadius: 4,
    backgroundColor: palette.paper,
  },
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
  timelineBody: { flex: 1, maxWidth: 880 },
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
  aboutGrid: { flexDirection: 'row', gap: '8%', marginBottom: 90 },
  aboutGridCompact: { flexDirection: 'column', gap: 60 },
  aboutStatement: {
    flex: 1,
    padding: 32,
    borderRadius: 6,
    backgroundColor: palette.cherry,
    transform: [{ rotate: '-1.5deg' }],
    borderWidth: 3,
    borderColor: palette.paper,
  },
  aboutQuote: {
    color: palette.paper,
    fontFamily: 'DMSansItalic',
    fontSize: 26,
    lineHeight: 38,
    letterSpacing: -0.5,
  },
  aboutRule: { height: 1, backgroundColor: 'rgba(255,255,255,0.4)', marginVertical: 28 },
  aboutSmall: { color: palette.paper, fontFamily: 'DMSans', fontSize: 14, lineHeight: 22 },
  educationList: { flex: 1.2 },
  educationItem: { paddingVertical: 24, borderBottomWidth: 1, borderBottomColor: palette.line },
  educationPeriod: {
    color: palette.coral,
    fontFamily: 'DMSansBold',
    fontSize: 11,
    letterSpacing: 1.1,
    textTransform: 'uppercase',
  },
  educationDegree: { color: palette.ink, fontFamily: 'DMSansBold', fontSize: 21, lineHeight: 28, marginTop: 8 },
  educationSchool: { color: palette.forest, fontFamily: 'DMSansSemiBold', fontSize: 14, marginTop: 5 },
  educationDetail: { color: palette.muted, fontFamily: 'DMSans', fontSize: 13, lineHeight: 20, marginTop: 12 },
  skillsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 18,
    borderBottomWidth: 2,
    borderStyle: 'dashed',
    borderBottomColor: palette.ink,
  },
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
