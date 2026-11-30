import { createClient } from '@sanity/client'
import * as dotenv from 'dotenv'
dotenv.config({ path: '.env.local' })

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  apiVersion: '2026-11-25',
  token: process.env.SANITY_API_WRITE_TOKEN!,
  useCdn: false,
})

// No Social Media Marketing service page exists — awaiting user guidance on which image to use
const WHY_IMAGE_REF = ''
const FECH_IMAGE_REF = 'image-25cdd79b4ab205d56917c45d92d728b85099db71-2036x783-png'
const BAWA_IMAGE_REF = 'image-d8c19d8bcf8626232bbc142dbebb245e2d7a221f-2036x783-png'

const SVG = {
  strategy: 'M12 2L2 7l10 5 10-5-10-5z M2 17l10 5 10-5 M2 12l10 5 10-5',
  management: 'M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z M12 2.5v3 M12 18.5v3 M4.2 6.2l2.1 2.1 M17.7 15.7l2.1 2.1 M2.5 12h3 M18.5 12h3 M4.2 17.8l2.1-2.1 M17.7 8.3l2.1-2.1',
  calendar: 'M3 4h18v18H3z M16 2v4 M8 2v4 M3 10h18',
  creative: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z',
  video: 'M23 7l-7 5 7 5V7z M1 5h14v14H1z',
  community: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M23 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75',
  advertising: 'M18 20V10 M12 20V4 M6 20v-6',
  analytics: 'M3 3v18h18 M7 16l4-5 4 3 5-7',
  camera: 'M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z M12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  share: 'M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8 M16 6l-4-4-4 4 M12 2v13',
  briefcase: 'M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2',
  edit: 'M4 20h4L19 9l-4-4L4 16z M13.5 6.5l4 4',
  megaphone: 'M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9 M13.73 21a2 2 0 0 1-3.46 0',
}

interface AdditionalBlock {
  heading?: string
  body?: string
  bullets?: string[]
  isSubheading?: boolean
}

interface PageData {
  location: string
  slug: string
  metaTitle: string
  metaDescription: string
  heroHeadline: string
  heroParagraphs: string[]
  whyHeading: string
  whyParagraphs: string[]
  processSteps: { title: string; body: string }[]
  choiceHeading: string
  differentiators: string[]
  servicesHeading: string
  servicesSubtext: string
  serviceCards: { title: string; description: string; svgPath: string; featured: boolean }[]
  additionalBlocks: AdditionalBlock[]
  additionalCta: string
  industriesParagraphs: string[]
  industries: string[]
  faqHeading: string
  faqs: { question: string; answer: string }[]
}

function buildPage(p: PageData) {
  const L = p.location
  return {
    _type: 'serviceLocationPage' as const,
    service: 'Social Media Marketing',
    location: L,
    slug: { _type: 'slug', current: p.slug },
    seo: { _type: 'seo', metaTitle: p.metaTitle, metaDescription: p.metaDescription },

    heroEyebrow: `Social Media Marketing in ${L}`,
    heroHeadline: p.heroHeadline,
    heroHighlight: 'Social Media Marketing',
    heroParagraphs: p.heroParagraphs,
    heroPoints: [] as string[],
    heroCtaText: 'Get a Free Social Media Audit',
    heroPhoneCtaText: 'Talk to Our Social Media Experts',
    heroPhoneNumber: '+918287194831',
    formButtonText: 'Book a Strategy Call',

    whyEyebrow: 'Why Social Media Marketing',
    whyHeading: p.whyHeading,
    whyParagraphs: p.whyParagraphs,
    ...(WHY_IMAGE_REF ? { whyImage: { _type: 'image', asset: { _type: 'reference', _ref: WHY_IMAGE_REF } } } : {}),

    processEyebrow: 'Our Social Media Process',
    processHeading: 'Our Social Media Marketing Process',
    processSubtext: `Our structured approach helps businesses in ${L} develop consistent social media activity aligned with their goals.`,
    processSteps: p.processSteps.map((s, i) => ({ _key: `step${i}`, title: s.title, body: s.body })),

    choiceEyebrow: 'Why Choose Us',
    choiceHeading: p.choiceHeading,
    choiceSubtext: `Choosing the right social media marketing partner affects how your brand communicates online. Here is what sets High Horse apart for businesses in ${L}.`,
    differentiators: p.differentiators,
    projectShowcases: [
      {
        _key: 'proj1',
        title: 'US Moving Company',
        image: { _type: 'image', asset: { _type: 'reference', _ref: FECH_IMAGE_REF } },
        alt: `Google Search Console performance – social media marketing growth in ${L}`,
      },
      {
        _key: 'proj2',
        title: 'Electronic Brand',
        image: { _type: 'image', asset: { _type: 'reference', _ref: BAWA_IMAGE_REF } },
        alt: `Google Search Console organic impressions – social media marketing results in ${L}`,
      },
    ],

    servicesHeading: p.servicesHeading,
    servicesSubtext: p.servicesSubtext,
    serviceCards: p.serviceCards.map((c, i) => ({ _key: `svc${i}`, title: c.title, description: c.description, svgPath: c.svgPath, featured: c.featured })),
    servicesAdditionalBlocks: p.additionalBlocks.map((b, i) => ({ _key: `ab${i}`, heading: b.heading, body: b.body, bullets: b.bullets, isSubheading: b.isSubheading ?? false })),
    servicesAdditionalCta: p.additionalCta,

    industriesEyebrow: 'Industries we serve',
    industriesHeading: 'Search and digital growth work across industries.',
    industriesParagraphs: p.industriesParagraphs,
    industries: p.industries,

    faqHeading: p.faqHeading,
    faqs: p.faqs.map((f, i) => ({ _key: `faq${i + 1}`, question: f.question, answer: f.answer })),
  }
}

// ─── PAGE 1: RAJOURI GARDEN ──────────────────────────────────────────────────

const rajouriGarden: PageData = {
  location: 'Rajouri Garden, Delhi',
  slug: 'social-media-marketing-agency-in-rajouri-garden',
  metaTitle: 'Social Media Marketing Agency in Rajouri Garden | High Horse',
  metaDescription: 'Looking for a social media marketing agency in Rajouri Garden? High Horse helps businesses build brand visibility through content strategy, creative campaigns and social media management.',
  heroHeadline: 'Social Media Marketing Agency in Rajouri Garden',
  heroParagraphs: [
    'Build a stronger brand presence with strategic social media marketing in Rajouri Garden. High Horse helps businesses communicate with their target audience through engaging content, consistent publishing and platform-focused marketing strategies.',
    'Whether you operate a retail store, restaurant, professional service, lifestyle brand or growing company in Rajouri Garden, social media can help you introduce your business to potential customers and stay connected with existing audiences. We develop social media strategies around your brand identity, customer interests and business objectives.',
  ],
  whyHeading: 'Build a Social Media Presence That Supports Business Growth in Rajouri Garden',
  whyParagraphs: [
    'Having social media accounts is only the first step. Businesses need relevant content, a consistent publishing approach and a clear understanding of what their audience expects. Without a planned strategy, social media activity can become irregular and disconnected from business goals.',
    'High Horse approaches social media marketing in Rajouri Garden with a focus on understanding your business, identifying the right audience and selecting suitable content formats. From Instagram Reels and Facebook posts to LinkedIn communication, we help create a structured presence that gives your brand a consistent voice.',
  ],
  processSteps: [
    { title: 'Business and Brand Understanding', body: 'We learn about your products, services, target customers, competitors and communication style.' },
    { title: 'Audience and Platform Research', body: 'We identify relevant audience groups and assess which platforms suit your business objectives.' },
    { title: 'Social Media Strategy', body: 'We define content themes, platform priorities, campaign ideas and communication goals.' },
    { title: 'Content Planning and Creation', body: 'We prepare post concepts, captions, visual directions and short-form content ideas.' },
    { title: 'Publishing and Engagement', body: 'Content is scheduled and published according to the agreed plan, with attention to audience interaction.' },
    { title: 'Performance Review', body: 'We review available platform data and refine the content approach based on what the audience responds to.' },
  ],
  choiceHeading: 'Why Choose High Horse for Social Media Marketing in Rajouri Garden?',
  differentiators: [
    'Strategy Before Posting: We plan content around your business objectives instead of publishing without direction.',
    'Platform-Specific Communication: We adapt content formats and messaging to suit the platforms you use.',
    'Consistent Brand Identity: We maintain a recognisable tone and visual direction across social channels.',
    'Creative and Useful Content: We focus on content that informs, engages and communicates your brand clearly.',
    'Audience-Focused Planning: We consider customer interests, questions and behaviour when developing content.',
    'Performance-Based Improvement: We review relevant metrics to understand what is working and what needs attention.',
    'Connected Digital Thinking: We consider how social media can support your website, advertising and wider digital marketing activity.',
  ],
  servicesHeading: 'Social Media Marketing Services for Businesses in Rajouri Garden',
  servicesSubtext: 'Our social media marketing services help businesses plan, create, publish and evaluate content across relevant social platforms.',
  serviceCards: [
    { title: 'Social Media Strategy', description: 'Develop a content and platform strategy based on your business goals, audience and brand positioning.', svgPath: SVG.strategy, featured: true },
    { title: 'Social Media Account Management', description: 'Maintain a consistent brand presence through planned publishing and account coordination.', svgPath: SVG.management, featured: false },
    { title: 'Content Planning and Calendar', description: 'Organise monthly content themes, campaign ideas and publishing schedules.', svgPath: SVG.calendar, featured: false },
    { title: 'Creative Post Design', description: 'Create branded graphics, carousels and visual posts that communicate your message clearly.', svgPath: SVG.creative, featured: false },
    { title: 'Reels and Short-Form Video', description: 'Plan short-form video content to introduce products, explain services and communicate brand stories.', svgPath: SVG.video, featured: false },
    { title: 'Community Engagement', description: 'Support meaningful interactions through comments, messages and audience-focused communication.', svgPath: SVG.community, featured: false },
    { title: 'Social Media Advertising', description: 'Plan paid campaigns on suitable platforms to support awareness, traffic or lead-generation objectives.', svgPath: SVG.advertising, featured: false },
    { title: 'Performance Reporting', description: 'Review reach, engagement, clicks and other relevant indicators to understand content performance.', svgPath: SVG.analytics, featured: false },
  ],
  additionalBlocks: [
    { heading: 'Why Does Your Rajouri Garden Business Need Social Media Marketing?', body: 'Customers often explore a brand\'s social media presence before deciding whether to visit, enquire or make a purchase. A well-managed profile can help communicate what your business offers and why customers should consider it.', bullets: ['Improve brand visibility among relevant audiences.', 'Present products and services through consistent visual communication.', 'Share updates, offers and business announcements.', 'Build familiarity through regular and useful content.', 'Encourage conversations and customer interaction.', 'Direct interested users towards your website, enquiry form or store.', 'Understand which content receives stronger audience responses.'], isSubheading: false },
    { heading: 'Social Media Solutions Designed Around Your Business', isSubheading: false },
    { heading: 'Instagram Marketing', body: 'Instagram gives businesses an opportunity to present products, services and brand personality through Reels, Stories, carousels and visual posts. We plan Instagram content around your audience and communication goals, helping your business maintain a recognisable and consistent presence.', isSubheading: true },
    { heading: 'Facebook Marketing', body: 'Facebook can support business communication through page content, community interaction, announcements and paid campaigns. We help plan relevant posts and promotional content for businesses looking to connect with customers through the platform.', isSubheading: true },
    { heading: 'LinkedIn Marketing', body: 'For B2B companies, consultants and professional service providers in Rajouri Garden, LinkedIn can help communicate expertise and build professional visibility. We plan industry insights, company updates, service-related content and thought-leadership posts.', isSubheading: true },
    { heading: 'Social Media Content Creation', body: 'Good social media content should do more than fill a publishing calendar. We create content ideas and visual communication around product information, customer questions, service benefits, company updates and relevant industry topics.', isSubheading: true },
    { heading: 'Social Media Advertising', body: 'Organic content and paid promotion can work together when they have clear objectives. We help plan campaigns around suitable audiences, creative formats and actions such as website visits, enquiries or product discovery.', isSubheading: true },
    { heading: 'Make Your Brand More Visible Across Social Platforms', body: 'Your social media presence should reflect the quality and direction of your business. High Horse helps businesses in Rajouri Garden bring strategy, creative content and performance measurement together.', isSubheading: false },
  ],
  additionalCta: "Let's discuss a social media strategy for your business.",
  industriesParagraphs: [
    'High Horse supports social media marketing for businesses across different industries in Rajouri Garden. The right content strategy depends on your audience, products, communication goals and platform selection.',
  ],
  industries: [
    'Retail and Lifestyle Businesses',
    'Restaurants and Food Businesses',
    'Real Estate Businesses',
    'Education and Training Institutes',
    'Professional and B2B Services',
  ],
  faqHeading: 'Frequently Asked Questions About Social Media Marketing in Rajouri Garden',
  faqs: [
    { question: 'Why should my business in Rajouri Garden invest in social media marketing?', answer: 'Social media helps your business communicate with potential customers, present products and services, share updates and build brand familiarity. A planned strategy can make this activity more consistent and connected to your business objectives.' },
    { question: 'Which social media platforms are suitable for my business?', answer: 'The right platforms depend on your audience and business type. Instagram and Facebook may suit visual and consumer-focused brands, while LinkedIn can be useful for B2B companies and professional services.' },
    { question: 'Does High Horse create social media content?', answer: 'Social media marketing can include content planning, creative post concepts, captions and platform-specific content development based on the agreed scope of work.' },
    { question: 'Can social media marketing generate enquiries?', answer: 'It can support enquiry generation through relevant content, clear calls to action, suitable audience targeting and paid campaigns. Actual results depend on the offer, audience, competition and customer journey.' },
    { question: 'How do you measure social media performance?', answer: 'We review relevant indicators such as reach, impressions, engagement, shares, saves, profile activity, link clicks and conversions where tracking is available.' },
    { question: 'Is social media advertising included in social media marketing?', answer: 'Paid advertising can be included as a separate or connected part of the strategy. The campaign plan depends on your objectives, audience and advertising budget.' },
    { question: 'How often should my business post on social media?', answer: 'Publishing frequency depends on the platform, content resources and audience expectations. We recommend a realistic content calendar that supports consistency without sacrificing content quality.' },
    { question: 'Can social media marketing support a business with a physical store?', answer: 'Yes. Social media can help physical businesses communicate their products, location-related updates, offers and customer information while encouraging interested audiences to visit or contact them.' },
  ],
}

// ─── PAGE 2: DELHI ───────────────────────────────────────────────────────────

const delhi: PageData = {
  location: 'Delhi',
  slug: 'social-media-marketing-agency-in-delhi',
  metaTitle: 'Social Media Marketing Agency in Delhi | High Horse',
  metaDescription: 'Grow your business presence with social media marketing in Delhi. High Horse helps brands with social media strategy, content creation, account management and advertising.',
  heroHeadline: 'Social Media Marketing Agency in Delhi',
  heroParagraphs: [
    'Help your business reach the right audience with strategic social media marketing in Delhi. High Horse develops content strategies and platform-focused campaigns that help brands communicate consistently, improve visibility and build stronger connections with customers.',
    'From emerging businesses and established companies to ecommerce brands and professional service providers, every business needs a social media approach that reflects its audience and goals. We combine planning, creative communication and performance review to make social media activity more purposeful.',
  ],
  whyHeading: 'Strategic Social Media Marketing for Businesses Across Delhi',
  whyParagraphs: [
    'Delhi has businesses operating across a wide range of industries, from retail and hospitality to education, healthcare, real estate and professional services. With customers discovering and comparing brands online, social media provides an important channel for communicating your business identity.',
    'Simply posting regularly does not guarantee meaningful engagement. Your content needs a clear purpose, suitable platform and relevant message. High Horse helps businesses in Delhi develop social media strategies that connect content planning with brand communication and business priorities.',
  ],
  processSteps: [
    { title: 'Business Discovery', body: 'Understand your business model, audience, products, services and goals.' },
    { title: 'Market and Audience Research', body: 'Review competitors, audience interests and relevant platform opportunities.' },
    { title: 'Strategy Development', body: 'Define the content direction, platform mix, themes and campaign objectives.' },
    { title: 'Creative Planning', body: 'Prepare content concepts, captions, design requirements and video ideas.' },
    { title: 'Publishing and Community Activity', body: 'Follow the planned calendar and support audience communication.' },
    { title: 'Analysis and Refinement', body: 'Review performance data and improve the strategy based on relevant insights.' },
  ],
  choiceHeading: 'Why Choose High Horse for Social Media Marketing in Delhi?',
  differentiators: [
    'Business-focused social media planning.',
    'Content designed around audience needs and platform behaviour.',
    'Consistent brand communication across selected channels.',
    'Creative concepts that support product and service storytelling.',
    'Content calendars that bring structure to publishing.',
    'Performance reviews based on meaningful platform metrics.',
    'Social media planning that can complement wider digital marketing activities.',
    'Clear communication and recommendations based on business priorities.',
  ],
  servicesHeading: 'Our Social Media Marketing Services in Delhi',
  servicesSubtext: 'High Horse offers a range of social media marketing services designed to help Delhi businesses communicate, engage and grow.',
  serviceCards: [
    { title: 'Social Media Strategy and Planning', description: 'Establish platform priorities, audience groups, communication themes and content objectives.', svgPath: SVG.strategy, featured: true },
    { title: 'Social Media Management', description: 'Coordinate account activity and maintain a consistent publishing approach.', svgPath: SVG.management, featured: false },
    { title: 'Content Calendar Development', description: 'Plan posts around campaigns, product updates, seasonal opportunities and recurring themes.', svgPath: SVG.calendar, featured: false },
    { title: 'Creative Design and Graphics', description: 'Develop branded posts, carousels and other visual assets.', svgPath: SVG.creative, featured: false },
    { title: 'Reels and Video Content Planning', description: 'Create concepts for short-form videos that communicate product benefits, services and brand stories.', svgPath: SVG.video, featured: false },
    { title: 'Instagram and Facebook Marketing', description: 'Plan platform-specific content for consumer-facing brands and businesses.', svgPath: SVG.camera, featured: false },
    { title: 'LinkedIn Marketing', description: 'Develop professional content for B2B businesses, consultants and organisations.', svgPath: SVG.briefcase, featured: false },
    { title: 'Community Management', description: 'Encourage relevant conversations and support consistent audience communication.', svgPath: SVG.community, featured: false },
    { title: 'Paid Social Campaigns', description: 'Plan advertising campaigns around awareness, traffic, engagement or lead-generation goals.', svgPath: SVG.advertising, featured: false },
    { title: 'Social Media Analytics', description: 'Review performance data and identify opportunities to improve future content.', svgPath: SVG.analytics, featured: false },
  ],
  additionalBlocks: [
    { heading: 'Benefits of Social Media Marketing for Delhi Businesses', body: 'A well-planned social media presence helps your business stay visible and communicate with customers throughout their decision-making journey.', bullets: ['Build brand awareness across relevant audience groups.', 'Communicate your products, services and business values.', 'Share company news, launches and promotional campaigns.', 'Develop trust through informative and consistent content.', 'Encourage customer interaction and feedback.', 'Support website traffic and business enquiries.', 'Understand audience interests through engagement and platform insights.', 'Complement SEO, paid advertising and other digital marketing activities.'], isSubheading: false },
    { heading: 'Social Media Solutions for Different Business Goals', isSubheading: false },
    { heading: 'Instagram Marketing for Brand Discovery', body: 'Instagram is useful for visual storytelling, product discovery and audience interaction. We plan Reels, carousels, Stories and creative posts around your brand\'s identity and the interests of your target customers in Delhi.', isSubheading: true },
    { heading: 'Facebook Marketing for Business Communication', body: 'Facebook can support announcements, community communication, promotional posts and advertising. We develop content that helps your business maintain a clear and active presence on the platform.', isSubheading: true },
    { heading: 'LinkedIn Marketing for Professional Visibility', body: 'Businesses targeting corporate buyers, decision-makers and professional audiences can use LinkedIn to share expertise and industry knowledge. We plan company updates, educational posts, service explanations and thought-leadership content.', isSubheading: true },
    { heading: 'Content Strategy and Creative Development', body: 'We organise content around themes such as education, product information, customer questions, brand stories, company updates and promotional campaigns. Each content idea is selected to support a defined communication objective.', isSubheading: true },
    { heading: 'Paid Social Media Campaigns', body: 'Paid social campaigns can help extend the reach of relevant content and connect your business with selected audience groups. We plan campaign messaging, creative direction and objectives according to your business requirements.', isSubheading: true },
    { heading: 'Build a More Consistent Social Media Presence in Delhi', body: 'Your social media channels should communicate a clear brand message and give customers useful reasons to engage. High Horse brings planning, content and performance review together to help businesses make their social media activity more structured.', isSubheading: false },
  ],
  additionalCta: 'Talk to High Horse about your social media marketing requirements.',
  industriesParagraphs: [
    'High Horse supports social media marketing for businesses across different industries in Delhi. The right content strategy depends on your audience, products, communication goals and platform selection.',
  ],
  industries: [
    'Ecommerce and Retail',
    'Healthcare and Wellness',
    'Education and EdTech',
    'Real Estate and Property',
    'Hospitality and Travel',
    'B2B and Professional Services',
  ],
  faqHeading: 'Frequently Asked Questions About Social Media Marketing in Delhi',
  faqs: [
    { question: 'What does a social media marketing agency in Delhi do?', answer: 'A social media marketing agency helps businesses plan their social media presence through strategy, content creation, account management, community engagement, advertising and performance analysis.' },
    { question: 'Which platforms should Delhi businesses focus on?', answer: 'The right mix depends on the audience. Instagram and Facebook can support consumer-focused communication, while LinkedIn is often relevant for B2B and professional services.' },
    { question: 'Can High Horse manage multiple social media platforms?', answer: 'A social media plan can cover multiple platforms where they are relevant to your audience and objectives. The scope is decided according to your business requirements.' },
    { question: 'Does social media marketing include graphic design and Reels?', answer: 'Content planning can include creative post concepts, branded graphics, carousels and short-form video ideas. The final deliverables depend on the agreed scope.' },
    { question: 'Can social media marketing help generate leads in Delhi?', answer: 'It can support lead generation through relevant content, clear calls to action, suitable audience targeting and paid campaigns. Lead volume and quality depend on several factors, including the offer and market.' },
    { question: 'How do you choose content topics?', answer: 'We consider your business goals, target audience, products or services, customer questions, competitors and relevant industry topics before developing a content plan.' },
    { question: 'How is social media performance measured?', answer: 'We review metrics such as reach, impressions, engagement, follower growth, profile activity, website clicks and conversions where tracking is available.' },
    { question: 'Should I use organic social media or paid advertising?', answer: 'Both can serve different purposes. Organic content helps maintain your brand presence, while paid campaigns can support targeted reach and specific marketing objectives.' },
  ],
}

// ─── PAGE 3: GREATER NOIDA ───────────────────────────────────────────────────

const greaterNoida: PageData = {
  location: 'Greater Noida',
  slug: 'social-media-marketing-agency-in-greater-noida',
  metaTitle: 'Social Media Marketing Agency in Greater Noida | High Horse',
  metaDescription: 'Looking for social media marketing in Greater Noida? High Horse helps businesses plan social media content, manage platforms, build brand visibility and connect with audiences.',
  heroHeadline: 'Social Media Marketing Agency in Greater Noida',
  heroParagraphs: [
    'Make your brand more visible with social media marketing in Greater Noida. High Horse helps businesses develop structured social media strategies through audience research, creative content planning, platform management and performance-focused campaigns.',
    'Whether your business operates in retail, real estate, education, hospitality, professional services or ecommerce, your social media presence should communicate the value of your products and services. We plan content that reflects your brand identity and gives your audience relevant reasons to discover and engage with your business.',
  ],
  whyHeading: 'Help Your Business Connect With the Right Audience in Greater Noida',
  whyParagraphs: [
    'Social media is an important communication channel for businesses looking to introduce their offerings, build familiarity and maintain customer relationships. However, an active profile alone may not be enough to support your marketing objectives.',
    'Businesses in Greater Noida need content that is relevant to their audience and suitable for the platforms they use. High Horse helps establish a consistent approach through content themes, creative planning, platform-specific messaging and ongoing performance reviews.',
  ],
  processSteps: [
    { title: 'Business Understanding', body: 'Learn about your products, services, customers and brand positioning.' },
    { title: 'Audience Research', body: 'Identify relevant audience groups and review how your competitors communicate.' },
    { title: 'Platform Selection', body: 'Choose suitable social platforms according to your business goals.' },
    { title: 'Content Strategy', body: 'Develop content pillars, campaign themes and a publishing calendar.' },
    { title: 'Creative Execution', body: 'Prepare captions, visual concepts, posts and short-form video ideas.' },
    { title: 'Publishing and Review', body: 'Coordinate content publishing and evaluate results using platform insights.' },
  ],
  choiceHeading: 'Why Choose High Horse?',
  differentiators: [
    'We begin with business and audience understanding.',
    'We develop platform-specific content strategies.',
    'We focus on consistent and recognisable brand communication.',
    'We plan content around useful topics and clear objectives.',
    'We consider organic content and paid campaigns together.',
    'We review relevant performance data before refining the strategy.',
    'We connect social media planning with wider digital marketing requirements.',
  ],
  servicesHeading: 'Social Media Marketing Services in Greater Noida',
  servicesSubtext: 'High Horse offers social media marketing services to help Greater Noida businesses plan, create and manage content across relevant platforms.',
  serviceCards: [
    { title: 'Social Media Strategy', description: 'Create a structured plan based on your brand, audience and business objectives.', svgPath: SVG.strategy, featured: true },
    { title: 'Account Management', description: 'Coordinate social media activity and maintain consistency across selected platforms.', svgPath: SVG.management, featured: false },
    { title: 'Content Calendar', description: 'Plan regular posts, campaigns, product updates and seasonal communication.', svgPath: SVG.calendar, featured: false },
    { title: 'Social Media Creatives', description: 'Develop graphics, carousel posts and branded visual content.', svgPath: SVG.creative, featured: false },
    { title: 'Reels and Short Videos', description: 'Plan short-form content to explain products, demonstrate services and share brand stories.', svgPath: SVG.video, featured: false },
    { title: 'Instagram Marketing', description: 'Use platform-specific content to support brand discovery and engagement.', svgPath: SVG.camera, featured: false },
    { title: 'Facebook Marketing', description: 'Plan business updates, promotional content and community communication.', svgPath: SVG.share, featured: false },
    { title: 'LinkedIn Marketing', description: 'Build professional visibility through company updates, industry insights and service-related content.', svgPath: SVG.briefcase, featured: false },
    { title: 'Community Engagement', description: 'Support audience interaction and consistent communication.', svgPath: SVG.community, featured: false },
    { title: 'Social Media Advertising', description: 'Develop paid campaign strategies based on suitable audience groups and business goals.', svgPath: SVG.advertising, featured: false },
    { title: 'Performance Monitoring', description: 'Evaluate content performance using available platform insights.', svgPath: SVG.analytics, featured: false },
  ],
  additionalBlocks: [
    { heading: 'How Social Media Marketing Can Support Greater Noida Businesses', body: 'A clear social media strategy helps businesses communicate consistently and make their products and services easier to understand.', bullets: ['Increase awareness among relevant audiences.', 'Present products, services and business updates.', 'Share educational and informative content.', 'Maintain consistent communication with followers.', 'Encourage comments, shares and meaningful conversations.', 'Support website visits and enquiry opportunities.', 'Promote new launches, campaigns and events.', 'Identify audience preferences through platform analytics.'], isSubheading: false },
    { heading: 'Social Media Marketing Solutions', isSubheading: false },
    { heading: 'Instagram Marketing for Visual Communication', body: 'Instagram offers multiple formats for product discovery and brand storytelling. We plan Reels, Stories, carousels and posts around your brand\'s products, services and audience interests, helping your business maintain a consistent visual identity.', isSubheading: true },
    { heading: 'Facebook Marketing for Audience Interaction', body: 'Facebook can support business updates, promotional campaigns, community communication and paid advertising. We develop content that helps your brand share relevant information and stay connected with its audience.', isSubheading: true },
    { heading: 'LinkedIn Marketing for B2B Businesses', body: 'For businesses serving other organisations, LinkedIn can help communicate expertise and business value. We plan posts around industry knowledge, company developments, service explanations and professional insights.', isSubheading: true },
    { heading: 'Content Creation and Calendar Planning', body: 'A planned content calendar helps organise posts around specific themes and business priorities. We develop content ideas covering product education, frequently asked questions, service benefits, company stories and campaign announcements.', isSubheading: true },
    { heading: 'Social Media Advertising and Campaigns', body: 'Paid social campaigns can help businesses reach selected audiences with specific messages. We plan campaigns according to your objectives, available creative assets, audience requirements and advertising budget.', isSubheading: true },
    { heading: 'Give Your Greater Noida Brand a Clearer Social Media Direction', body: 'High Horse helps businesses bring strategy, creative communication and performance analysis together. Instead of treating social media as a collection of unrelated posts, we develop a planned approach that supports your wider marketing goals.', isSubheading: false },
  ],
  additionalCta: "Let's plan your social media presence with High Horse.",
  industriesParagraphs: [
    'High Horse supports social media marketing for businesses across different industries in Greater Noida. The right content strategy depends on your audience, products, communication goals and platform selection.',
  ],
  industries: [
    'Real Estate and Property Developers',
    'Education and Coaching Institutes',
    'Ecommerce and Product Brands',
    'Healthcare and Clinics',
    'Restaurants and Hospitality',
    'Technology and Professional Services',
  ],
  faqHeading: 'Frequently Asked Questions About Social Media Marketing in Greater Noida',
  faqs: [
    { question: 'Why is social media marketing important for businesses in Greater Noida?', answer: 'Social media can help businesses introduce their products and services, communicate with customers and build brand familiarity. A planned approach makes these activities more consistent and purposeful.' },
    { question: 'Which platforms are suitable for a Greater Noida business?', answer: 'Instagram and Facebook may be suitable for consumer-facing businesses, while LinkedIn can support professional services and B2B companies. Platform selection should depend on your audience.' },
    { question: 'Can social media help real estate businesses?', answer: 'Yes. Real estate businesses can use social media to showcase properties, share project updates, explain amenities and direct interested audiences towards enquiry channels.' },
    { question: 'Do you provide social media content planning?', answer: 'Yes. Content planning can include themes, post ideas, campaign topics, captions and a publishing calendar based on your business objectives.' },
    { question: 'Can social media marketing help promote a new business?', answer: 'It can help a new business introduce its brand, explain its offerings, reach relevant audiences and build an initial online presence.' },
    { question: 'Do I need paid social media advertising?', answer: 'Not every business needs paid advertising immediately. The decision depends on your objectives, audience, competition and available budget. Organic content and paid promotion can also work together.' },
    { question: 'How do you evaluate social media campaigns?', answer: 'We review relevant indicators such as reach, impressions, engagement, profile activity, website clicks and conversions where tracking is available.' },
    { question: 'How often should content be published?', answer: 'The right publishing frequency depends on your platform, audience and content capacity. A consistent and manageable calendar is generally more useful than publishing frequently without a clear purpose.' },
  ],
}

// ─── PAGE 4: GHAZIABAD ──────────────────────────────────────────────────────

const ghaziabad: PageData = {
  location: 'Ghaziabad',
  slug: 'social-media-marketing-agency-in-ghaziabad',
  metaTitle: 'Social Media Marketing Agency in Ghaziabad | High Horse',
  metaDescription: 'Build your brand presence with social media marketing in Ghaziabad. High Horse offers content strategy, social media management, creative campaigns and performance tracking.',
  heroHeadline: 'Social Media Marketing Agency in Ghaziabad',
  heroParagraphs: [
    'Build meaningful connections with your audience through social media marketing in Ghaziabad. High Horse helps businesses develop a consistent online presence with strategic content planning, creative communication, platform management and audience-focused campaigns.',
    'Whether you run a local business, retail store, service company, educational institute or growing brand, social media can help people understand what you offer and why your business matters. We create a structured approach that connects your brand message with the interests of your target audience.',
  ],
  whyHeading: 'Create a Consistent Social Media Presence for Your Ghaziabad Business',
  whyParagraphs: [
    'Customers use social platforms to discover businesses, explore products, compare services and follow brands they find useful. For businesses in Ghaziabad, this creates an opportunity to communicate directly with relevant audiences through informative and engaging content.',
    'However, social media activity needs more than occasional posts. It requires a clear content direction, suitable platform selection and consistent communication. High Horse helps businesses organise their social media marketing around their goals, audience expectations and brand identity.',
  ],
  processSteps: [
    { title: 'Business Discovery', body: 'Understand your business, products, services, audience and brand identity.' },
    { title: 'Audience and Competitor Research', body: 'Review relevant audience interests, competitor communication and platform opportunities.' },
    { title: 'Strategy Development', body: 'Define content pillars, platform priorities and campaign objectives.' },
    { title: 'Content Planning', body: 'Prepare post topics, captions, creative directions and publishing schedules.' },
    { title: 'Publishing and Engagement', body: 'Coordinate the planned content and support consistent audience communication.' },
    { title: 'Performance Review', body: 'Analyse available metrics and refine future content based on audience response.' },
  ],
  choiceHeading: 'Why Choose High Horse for Social Media Marketing in Ghaziabad?',
  differentiators: [
    'Business-Focused Strategy: We connect social media planning with your wider business objectives.',
    'Audience-Relevant Content: We consider customer questions and interests before selecting content topics.',
    'Platform-Specific Approach: We adapt content formats and messaging for the platforms you use.',
    'Consistent Communication: We help maintain a clear brand voice and visual direction.',
    'Creative Content Planning: We focus on useful, informative and engaging content rather than random posting.',
    'Performance Monitoring: We use available data to understand content response and identify improvements.',
    'Connected Marketing Approach: Social media can support your website, advertising and other digital marketing activities.',
  ],
  servicesHeading: 'Our Social Media Marketing Services in Ghaziabad',
  servicesSubtext: 'High Horse provides social media marketing services to help Ghaziabad businesses plan, create and manage content across the right platforms.',
  serviceCards: [
    { title: 'Social Media Strategy', description: 'Plan your social media presence around business goals, customer interests and brand positioning.', svgPath: SVG.strategy, featured: true },
    { title: 'Social Media Account Management', description: 'Coordinate account activity and maintain consistent brand communication.', svgPath: SVG.management, featured: false },
    { title: 'Content Calendar Planning', description: 'Organise post topics, campaign dates, product updates and recurring content themes.', svgPath: SVG.calendar, featured: false },
    { title: 'Creative Post Design', description: 'Develop branded graphics, carousels and visual content for relevant platforms.', svgPath: SVG.creative, featured: false },
    { title: 'Reels and Video Content', description: 'Plan short-form videos to explain services, demonstrate products and share business stories.', svgPath: SVG.video, featured: false },
    { title: 'Instagram Marketing', description: 'Develop visual content and platform-specific communication for brand discovery.', svgPath: SVG.camera, featured: false },
    { title: 'Facebook Marketing', description: 'Plan promotional content, business announcements and audience communication.', svgPath: SVG.share, featured: false },
    { title: 'LinkedIn Marketing', description: 'Share professional insights, company updates and service-related content for B2B audiences.', svgPath: SVG.briefcase, featured: false },
    { title: 'Community Management', description: 'Support meaningful interactions through comments, messages and audience engagement.', svgPath: SVG.community, featured: false },
    { title: 'Paid Social Advertising', description: 'Plan campaigns to support brand awareness, traffic or lead-generation objectives.', svgPath: SVG.advertising, featured: false },
    { title: 'Social Media Performance Analysis', description: 'Review available platform metrics to understand audience response and content performance.', svgPath: SVG.analytics, featured: false },
  ],
  additionalBlocks: [
    { heading: 'Benefits of Social Media Marketing in Ghaziabad', body: 'A consistent social media strategy can help your business communicate more clearly and maintain an active relationship with its audience.', bullets: ['Improve awareness of your business and its offerings.', 'Present products and services through relevant creative content.', 'Share business announcements, offers and updates.', 'Educate potential customers about your services.', 'Encourage interaction through comments, shares and messages.', 'Direct interested audiences to your website or enquiry channels.', 'Maintain a consistent brand identity across platforms.', 'Understand which content formats and topics receive attention.'], isSubheading: false },
    { heading: 'Social Media Solutions for Your Business', isSubheading: false },
    { heading: 'Instagram Marketing', body: 'Instagram can help businesses communicate through Reels, Stories, carousels and visual posts. We plan content that reflects your brand identity, explains your offerings and gives your audience useful information.', isSubheading: true },
    { heading: 'Facebook Marketing', body: 'Facebook supports business communication through page posts, announcements, community activity and paid campaigns. We help create a planned content approach that keeps your brand information relevant and consistent.', isSubheading: true },
    { heading: 'LinkedIn Marketing', body: 'For B2B companies and professional service providers in Ghaziabad, LinkedIn can support business credibility and professional communication. We plan content around industry insights, company developments, service explanations and business knowledge.', isSubheading: true },
    { heading: 'Social Media Content Creation', body: 'Content should answer questions, explain value and give people a reason to interact with your business. We plan posts around customer concerns, product details, service benefits, company updates and relevant industry topics.', isSubheading: true },
    { heading: 'Paid Social Media Campaigns', body: 'Paid promotion can help your business reach selected audience groups beyond its existing followers. We plan campaign objectives, messaging and creative direction according to your marketing requirements.', isSubheading: true },
    { heading: 'Make Your Business Easier to Discover on Social Media', body: 'A strong social media presence helps customers understand your business before they contact you. High Horse combines content planning, creative execution and performance review to help businesses in Ghaziabad develop a more organised social media approach.', isSubheading: false },
  ],
  additionalCta: 'Discuss your social media marketing goals with High Horse.',
  industriesParagraphs: [
    'High Horse supports social media marketing for businesses across different industries in Ghaziabad. The right content strategy depends on your audience, products, communication goals and platform selection.',
  ],
  industries: [
    'Retail and Local Businesses',
    'Real Estate and Construction',
    'Education and Coaching',
    'Healthcare and Wellness',
    'Restaurants and Food Businesses',
    'Professional and B2B Services',
  ],
  faqHeading: 'Frequently Asked Questions About Social Media Marketing in Ghaziabad',
  faqs: [
    { question: 'What can social media marketing do for a business in Ghaziabad?', answer: 'It can help your business improve brand visibility, communicate products and services, share useful information and encourage potential customers to interact with your brand.' },
    { question: 'Which social media platform is best for my business?', answer: 'The best platform depends on your audience and business type. Instagram and Facebook may suit consumer-facing businesses, while LinkedIn can be relevant for B2B and professional services.' },
    { question: 'Can High Horse help create a social media content calendar?', answer: 'Yes. Content calendar planning can organise post topics, campaign themes, product updates and publishing schedules around your business objectives.' },
    { question: 'Can social media marketing help generate customer enquiries?', answer: 'Social media can support enquiries through relevant content, calls to action, paid campaigns and clear contact options. Actual results depend on your audience, offer, competition and conversion process.' },
    { question: 'Do you provide Instagram and Facebook marketing?', answer: 'We can plan platform-specific content and marketing activities for Instagram and Facebook based on your business requirements and agreed scope.' },
    { question: 'Is LinkedIn useful for businesses in Ghaziabad?', answer: 'LinkedIn can be useful for professional services, consultants, manufacturers and B2B companies that want to communicate expertise and connect with business audiences.' },
    { question: 'What social media metrics should I track?', answer: 'Useful metrics include reach, impressions, engagement, shares, saves, follower growth, profile activity, link clicks and conversions where tracking is available.' },
    { question: 'How long does it take to build a social media presence?', answer: 'Building a recognisable and engaged presence requires consistent activity over time. Progress depends on content quality, audience relevance, publishing consistency, competition and campaign support.' },
  ],
}

// ─── PAGE 5: FARIDABAD ──────────────────────────────────────────────────────

const faridabad: PageData = {
  location: 'Faridabad',
  slug: 'social-media-marketing-agency-in-faridabad',
  metaTitle: 'Social Media Marketing Agency in Faridabad | High Horse',
  metaDescription: 'Looking for social media marketing in Faridabad? High Horse helps businesses improve brand visibility through social media strategy, content creation, management and advertising.',
  heroHeadline: 'Social Media Marketing Agency in Faridabad',
  heroParagraphs: [
    'Help your business build a recognisable online presence with social media marketing in Faridabad. High Horse develops content strategies, creative campaigns and platform-focused marketing plans that help brands communicate with their target customers.',
    'From manufacturers and retailers to restaurants, educational organisations and professional service providers, businesses need social media communication that reflects their offerings and audience. We plan content around your business identity and marketing objectives to make your social channels more consistent and purposeful.',
  ],
  whyHeading: 'Social Media Marketing That Connects Faridabad Businesses With Their Audience',
  whyParagraphs: [
    'Social media gives businesses a way to introduce their products, explain services, share updates and maintain customer communication. It can also help potential customers learn more about a brand before making an enquiry or purchase.',
    'For businesses in Faridabad, a planned social media strategy can bring structure to everyday marketing activity. High Horse helps identify suitable platforms, organise content themes and develop communication that aligns with your brand and business priorities.',
  ],
  processSteps: [
    { title: 'Understand Your Business', body: 'Review your products, services, audience, brand identity and marketing objectives.' },
    { title: 'Research Your Audience', body: 'Identify relevant customer groups and understand their content interests.' },
    { title: 'Select Relevant Platforms', body: 'Choose social channels based on your business type and audience behaviour.' },
    { title: 'Develop a Content Plan', body: 'Define content themes, creative formats, captions and publishing schedules.' },
    { title: 'Create and Publish Content', body: 'Coordinate creative development and publishing according to the agreed plan.' },
    { title: 'Measure and Improve', body: 'Review platform insights and refine the content strategy based on performance.' },
  ],
  choiceHeading: 'Why Choose High Horse for Social Media Marketing in Faridabad?',
  differentiators: [
    'We understand your business before developing a content strategy.',
    'We plan content around customer interests and business objectives.',
    'We adapt communication to suit different social media platforms.',
    'We focus on consistent branding and clear messaging.',
    'We organise content through structured publishing calendars.',
    'We review relevant metrics instead of relying only on follower numbers.',
    'We consider how social media can support your wider digital marketing strategy.',
  ],
  servicesHeading: 'Social Media Marketing Services in Faridabad',
  servicesSubtext: 'High Horse provides social media marketing services to help Faridabad businesses plan, create and manage content across the right platforms.',
  serviceCards: [
    { title: 'Social Media Strategy', description: 'Create a marketing direction based on your business goals, audience and brand positioning.', svgPath: SVG.strategy, featured: true },
    { title: 'Social Media Management', description: 'Coordinate account activity and maintain a consistent presence across selected channels.', svgPath: SVG.management, featured: false },
    { title: 'Content Calendar Development', description: 'Plan regular content, product updates, campaigns and business announcements.', svgPath: SVG.calendar, featured: false },
    { title: 'Creative Post Design', description: 'Develop branded graphics, carousels and visual posts.', svgPath: SVG.creative, featured: false },
    { title: 'Short-Form Video Planning', description: 'Develop Reels and video concepts to demonstrate products, explain services and share business stories.', svgPath: SVG.video, featured: false },
    { title: 'Instagram Marketing', description: 'Plan content to support product discovery, visual communication and engagement.', svgPath: SVG.camera, featured: false },
    { title: 'Facebook Marketing', description: 'Develop posts, announcements and campaign content for relevant audiences.', svgPath: SVG.share, featured: false },
    { title: 'LinkedIn Marketing', description: 'Build professional communication for B2B companies and service providers.', svgPath: SVG.briefcase, featured: false },
    { title: 'Community Engagement', description: 'Support audience interaction through comments, messages and relevant conversations.', svgPath: SVG.community, featured: false },
    { title: 'Paid Social Advertising', description: 'Plan campaigns based on awareness, website traffic and enquiry objectives.', svgPath: SVG.advertising, featured: false },
    { title: 'Social Media Analytics', description: 'Review performance metrics and identify opportunities for content improvement.', svgPath: SVG.analytics, featured: false },
  ],
  additionalBlocks: [
    { heading: 'Benefits of Social Media Marketing for Faridabad Businesses', body: 'A consistent social media strategy can support the way customers discover and understand your business.', bullets: ['Improve brand visibility across relevant social platforms.', 'Communicate product features and service benefits.', 'Share company updates, launches and announcements.', 'Build familiarity through consistent brand communication.', 'Present expertise through educational and informative posts.', 'Encourage customer interaction and feedback.', 'Support website traffic and enquiry opportunities.', 'Review audience responses to improve future content.'], isSubheading: false },
    { heading: 'Social Media Marketing Solutions', isSubheading: false },
    { heading: 'Instagram Marketing for Product and Service Visibility', body: 'Instagram can help your business communicate visually through Reels, Stories, carousels and posts. We plan content around product demonstrations, service information, brand stories and audience interests to create a consistent presence.', isSubheading: true },
    { heading: 'Facebook Marketing for Business Updates', body: 'Facebook can support promotional communication, announcements, customer interaction and paid campaigns. We develop content that helps your business share useful information and maintain an active brand presence.', isSubheading: true },
    { heading: 'LinkedIn Marketing for Manufacturers and B2B Companies', body: 'Manufacturers, suppliers, consultants and professional service providers can use LinkedIn to share industry knowledge, company updates and service information. We plan professional content that communicates your business capabilities and expertise.', isSubheading: true },
    { heading: 'Social Media Content and Creative Development', body: 'We develop content themes around your products, services, customer questions, business processes, company announcements and industry topics. This gives your social media activity a clearer direction and helps maintain consistency.', isSubheading: true },
    { heading: 'Paid Social Media Campaigns', body: 'Paid social media can support targeted communication and campaign visibility. We help plan advertising objectives, audience groups and creative messaging according to your business needs and available budget.', isSubheading: true },
    { heading: 'Build a Stronger Brand Presence in Faridabad', body: 'Your social media channels should help customers understand your business and take the next step when they are interested. High Horse combines strategy, content planning and performance analysis to help businesses in Faridabad approach social media marketing with greater clarity.', isSubheading: false },
  ],
  additionalCta: "Let's discuss your business goals and social media requirements.",
  industriesParagraphs: [
    'High Horse supports social media marketing for businesses across different industries in Faridabad. The right content strategy depends on your audience, products, communication goals and platform selection.',
  ],
  industries: [
    'Manufacturing and Industrial Businesses',
    'Retail and Ecommerce',
    'Real Estate and Construction',
    'Education and Training',
    'Healthcare and Wellness',
    'Restaurants and Hospitality',
  ],
  faqHeading: 'Frequently Asked Questions About Social Media Marketing in Faridabad',
  faqs: [
    { question: 'Why should businesses in Faridabad use social media marketing?', answer: 'Social media helps businesses communicate with customers, present their offerings and maintain brand visibility. A structured strategy can make this activity more consistent and aligned with business goals.' },
    { question: 'Can social media marketing help manufacturing businesses?', answer: 'Yes. Manufacturers can use social platforms to explain products, present capabilities, share company updates and communicate with potential business customers.' },
    { question: 'Which platforms are useful for Faridabad businesses?', answer: 'Instagram and Facebook can support consumer-focused communication, while LinkedIn can be useful for manufacturers, consultants and B2B service providers. The right selection depends on your audience.' },
    { question: 'Do you create content for Instagram and LinkedIn?', answer: 'Content planning can cover platform-specific post ideas, captions, creative concepts and publishing calendars based on your brand and marketing requirements.' },
    { question: 'Can social media marketing support lead generation?', answer: 'It can support lead generation through informative content, clear calls to action, targeted advertising and suitable enquiry paths. Results depend on the audience, campaign, offer and follow-up process.' },
    { question: 'Should my business post Reels regularly?', answer: 'Reels can be useful for short-form storytelling, product demonstrations and educational content. Their use and frequency should depend on your audience, content resources and platform strategy.' },
    { question: 'How do you track social media performance?', answer: 'We review available metrics such as reach, impressions, engagement, profile activity, website clicks and conversions where tracking is available.' },
    { question: 'Can social media marketing work alongside SEO and Google Ads?', answer: 'Yes. Social media can complement SEO and paid search by supporting brand communication, content distribution and audience engagement across different digital touchpoints.' },
  ],
}

// ─── PAGE 6: GURUGRAM ───────────────────────────────────────────────────────

const gurugram: PageData = {
  location: 'Gurugram',
  slug: 'social-media-marketing-agency-in-gurugram',
  metaTitle: 'Social Media Marketing Agency in Gurugram | High Horse',
  metaDescription: 'Grow your brand with social media marketing in Gurugram. High Horse offers social media strategy, content planning, creative campaigns, account management and performance tracking.',
  heroHeadline: 'Social Media Marketing Agency in Gurugram',
  heroParagraphs: [
    'Build a stronger digital presence with strategic social media marketing in Gurugram. High Horse helps businesses connect with relevant audiences through creative content, platform-specific strategies, consistent publishing and performance-focused campaigns.',
    'Whether you operate a corporate business, technology company, professional service firm, retail brand or growing startup, your social media presence should communicate your business value clearly. We develop content strategies that reflect your brand identity, audience expectations and commercial objectives.',
  ],
  whyHeading: 'Strategic Social Media Marketing for Businesses in Gurugram',
  whyParagraphs: [
    'Social media has become an important channel for businesses to communicate with customers, share expertise and introduce their products and services. For companies in Gurugram, it can also support professional visibility, brand positioning and business-to-business communication.',
    'A strong presence requires more than regular posting. Businesses need a clear content direction, suitable platform selection and messaging that speaks to their target audience. High Horse helps bring these elements together through structured planning, creative execution and ongoing performance reviews.',
  ],
  processSteps: [
    { title: 'Business and Brand Discovery', body: 'Understand your business model, products, services, audience and positioning.' },
    { title: 'Audience and Competitor Research', body: 'Review relevant audience groups, industry communication and competitor content.' },
    { title: 'Platform and Content Strategy', body: 'Select suitable platforms and define content pillars, themes and campaign objectives.' },
    { title: 'Content Planning and Creation', body: 'Develop post concepts, captions, visual directions and short-form video ideas.' },
    { title: 'Publishing and Engagement', body: 'Coordinate the publishing calendar and support consistent audience communication.' },
    { title: 'Performance Measurement', body: 'Review available platform insights and refine the strategy based on meaningful results.' },
  ],
  choiceHeading: 'Why Choose High Horse for Social Media Marketing in Gurugram?',
  differentiators: [
    'Business-Led Strategy: We connect content planning with your company\'s objectives.',
    'Professional Brand Communication: We develop content that reflects your brand identity and expertise.',
    'Platform-Specific Planning: We adapt messaging and formats to suit Instagram, Facebook and LinkedIn.',
    'Structured Content Calendars: We organise content themes and publishing schedules.',
    'Creative Execution: We focus on clear visual communication and useful content.',
    'Performance Review: We evaluate relevant metrics to understand audience response.',
    'Connected Digital Marketing: We consider how social media can support your wider marketing activities.',
  ],
  servicesHeading: 'Our Social Media Marketing Services in Gurugram',
  servicesSubtext: 'High Horse offers social media marketing services to help Gurugram businesses communicate, engage and grow their online presence.',
  serviceCards: [
    { title: 'Social Media Strategy', description: 'Develop a platform and content strategy around your business goals, audience and brand positioning.', svgPath: SVG.strategy, featured: true },
    { title: 'Social Media Account Management', description: 'Coordinate social media activity and maintain consistent communication across selected platforms.', svgPath: SVG.management, featured: false },
    { title: 'Content Calendar Planning', description: 'Organise content themes, campaign announcements, company updates and regular publishing.', svgPath: SVG.calendar, featured: false },
    { title: 'Creative Post Design', description: 'Develop branded graphics, carousels and visual assets for social media.', svgPath: SVG.creative, featured: false },
    { title: 'Reels and Video Content Planning', description: 'Plan short-form videos to communicate services, product features, business stories and expertise.', svgPath: SVG.video, featured: false },
    { title: 'LinkedIn Marketing', description: 'Develop professional content for B2B companies, consultants and corporate brands.', svgPath: SVG.briefcase, featured: false },
    { title: 'Instagram Marketing', description: 'Plan visual content for brand discovery, product communication and audience engagement.', svgPath: SVG.camera, featured: false },
    { title: 'Facebook Marketing', description: 'Create business updates, promotional posts and audience-focused communication.', svgPath: SVG.share, featured: false },
    { title: 'Community Management', description: 'Support relevant conversations and audience interactions.', svgPath: SVG.community, featured: false },
    { title: 'Paid Social Media Advertising', description: 'Plan campaigns around brand awareness, website traffic and lead-generation objectives.', svgPath: SVG.advertising, featured: false },
    { title: 'Performance Analysis', description: 'Review social media metrics and use insights to refine future campaigns.', svgPath: SVG.analytics, featured: false },
  ],
  additionalBlocks: [
    { heading: 'Benefits of Social Media Marketing for Gurugram Businesses', body: 'A planned social media strategy helps businesses communicate their value and build a consistent brand presence.', bullets: ['Improve visibility among relevant customer and professional audiences.', 'Communicate business expertise, services and products.', 'Share company announcements, launches and industry updates.', 'Build brand familiarity through consistent publishing.', 'Support professional communication and thought leadership.', 'Encourage relevant conversations and audience interaction.', 'Direct interested audiences towards websites and enquiry channels.', 'Understand content performance through platform analytics.'], isSubheading: false },
    { heading: 'Social Media Solutions for Different Business Objectives', isSubheading: false },
    { heading: 'LinkedIn Marketing for B2B and Corporate Brands', body: 'LinkedIn can play an important role for businesses targeting decision-makers, corporate buyers and professional audiences. We plan company updates, industry insights, service explanations and thought-leadership content that communicates your business expertise.', isSubheading: true },
    { heading: 'Instagram Marketing for Brand Visibility', body: 'Instagram supports visual communication through Reels, Stories, carousels and posts. We develop content concepts that present your products, services, team, brand stories and business updates in a consistent visual style.', isSubheading: true },
    { heading: 'Facebook Marketing for Customer Communication', body: 'Facebook can support business announcements, promotional communication, community interaction and advertising. We help organise content around your audience and marketing objectives.', isSubheading: true },
    { heading: 'Content Strategy and Creative Development', body: 'Your content should communicate something useful to your audience. We develop content themes around business knowledge, product information, customer questions, company updates, service benefits and industry developments.', isSubheading: true },
    { heading: 'Paid Social Media Advertising', body: 'Paid campaigns can help extend your brand\'s reach and communicate specific offers to selected audiences. We plan advertising objectives, creative messaging and audience direction according to your requirements and available budget.', isSubheading: true },
    { heading: 'Build a More Effective Social Media Presence in Gurugram', body: 'A well-managed social media presence can support brand communication throughout the customer journey. High Horse combines strategic planning, creative content and performance reviews to help businesses make their social media activity more purposeful.', isSubheading: false },
  ],
  additionalCta: "Let's build a social media strategy around your business goals.",
  industriesParagraphs: [
    'High Horse supports social media marketing for businesses across different industries in Gurugram. The right content strategy depends on your audience, products, communication goals and platform selection.',
  ],
  industries: [
    'Technology and SaaS Companies',
    'Corporate and Professional Services',
    'Real Estate and Commercial Property',
    'Finance and Business Services',
    'Ecommerce and Retail',
    'Education and Training',
  ],
  faqHeading: 'Frequently Asked Questions About Social Media Marketing in Gurugram',
  faqs: [
    { question: 'Why is social media marketing important for businesses in Gurugram?', answer: 'Social media can help businesses communicate their services, build brand familiarity, share expertise and connect with relevant audiences. It can be particularly useful for companies that want to strengthen their professional and digital presence.' },
    { question: 'Is LinkedIn important for B2B companies in Gurugram?', answer: 'LinkedIn can be useful for B2B companies targeting decision-makers and professional audiences. It provides a platform for sharing industry insights, company updates and service-related information.' },
    { question: 'Can social media marketing help generate B2B leads?', answer: 'It can support B2B lead generation through relevant content, professional communication, suitable targeting and clear enquiry paths. Lead quality also depends on your offering and sales process.' },
    { question: 'Does High Horse create LinkedIn content?', answer: 'Content planning can include company updates, industry insights, service explanations, educational posts and thought-leadership topics, depending on the agreed scope.' },
    { question: 'Can social media marketing support brand awareness?', answer: 'Yes. Consistent publishing, relevant creative content and audience-focused communication can help more people discover and become familiar with your brand.' },
    { question: 'Do you manage paid social media campaigns?', answer: 'Paid social advertising can be included in the marketing plan according to your business objectives, audience requirements and advertising budget.' },
    { question: 'Which social media metrics should a business track?', answer: 'Relevant metrics include reach, impressions, engagement, profile visits, website clicks, audience growth and conversions where tracking is available.' },
    { question: 'Can social media marketing work with other digital marketing services?', answer: 'Yes. Social media can complement SEO, content marketing, paid advertising and website optimisation by supporting brand visibility and communication across multiple channels.' },
  ],
}

// ─── PAGE 7: NOIDA ──────────────────────────────────────────────────────────

const noida: PageData = {
  location: 'Noida',
  slug: 'social-media-marketing-agency-in-noida',
  metaTitle: 'Social Media Marketing Agency in Noida | High Horse',
  metaDescription: 'Looking for a social media marketing agency in Noida? High Horse helps brands grow their online presence through social media strategy, creative content, management and advertising.',
  heroHeadline: 'Social Media Marketing Agency in Noida',
  heroParagraphs: [
    'Help your business stand out with strategic social media marketing in Noida. High Horse develops social media strategies that bring together audience research, creative content, platform management and performance tracking to support your brand\'s digital presence.',
    'Whether you run a technology company, startup, ecommerce business, retail brand, educational institute or professional service firm, your social media communication should reflect your business goals. We help create a consistent approach that makes your products, services and brand identity easier for audiences to understand.',
  ],
  whyHeading: 'Build a Strong Social Media Presence for Your Noida Business',
  whyParagraphs: [
    'Social media gives businesses an opportunity to connect with customers, communicate expertise and introduce products or services through different content formats. A consistent presence can help your brand remain familiar to people who are researching options or considering a purchase.',
    'For businesses in Noida, the right strategy depends on the audience, industry and platforms that matter most to their customers. High Horse develops structured content plans that combine platform-specific communication with clear business objectives.',
  ],
  processSteps: [
    { title: 'Business Understanding', body: 'Learn about your company, products, services, customers and brand identity.' },
    { title: 'Audience Research', body: 'Identify relevant audience groups and review their interests and platform preferences.' },
    { title: 'Strategy Development', body: 'Define content pillars, platform priorities and communication objectives.' },
    { title: 'Content Planning', body: 'Prepare post ideas, captions, creative concepts and a publishing calendar.' },
    { title: 'Creative Execution and Publishing', body: 'Coordinate content creation and publishing according to the agreed plan.' },
    { title: 'Performance Analysis', body: 'Review platform insights and improve the content approach based on audience response.' },
  ],
  choiceHeading: 'Why Choose High Horse for Social Media Marketing in Noida?',
  differentiators: [
    'We develop strategies based on your business goals.',
    'We consider your target audience before selecting content topics.',
    'We adapt content to suit different social media platforms.',
    'We focus on consistent brand messaging and visual identity.',
    'We organise publishing through structured content calendars.',
    'We use performance data to identify content opportunities.',
    'We consider social media as part of your wider digital marketing activity.',
    'We focus on meaningful communication instead of posting simply to remain active.',
  ],
  servicesHeading: 'Social Media Marketing Services in Noida',
  servicesSubtext: 'High Horse provides social media marketing services to help Noida businesses plan, create and manage content across the right platforms.',
  serviceCards: [
    { title: 'Social Media Strategy', description: 'Create a structured approach based on your brand, target audience and business goals.', svgPath: SVG.strategy, featured: true },
    { title: 'Social Media Management', description: 'Coordinate account activity and maintain consistent communication across selected platforms.', svgPath: SVG.management, featured: false },
    { title: 'Content Calendar Planning', description: 'Organise post themes, campaign schedules, product announcements and business updates.', svgPath: SVG.calendar, featured: false },
    { title: 'Creative Graphic Design', description: 'Develop branded posts, carousels and visual content for social platforms.', svgPath: SVG.creative, featured: false },
    { title: 'Reels and Short-Form Video', description: 'Plan video content to explain products, demonstrate services and communicate brand stories.', svgPath: SVG.video, featured: false },
    { title: 'Instagram Marketing', description: 'Develop visual content to support discovery, engagement and product communication.', svgPath: SVG.camera, featured: false },
    { title: 'Facebook Marketing', description: 'Plan promotional content, business updates and audience-focused campaigns.', svgPath: SVG.share, featured: false },
    { title: 'LinkedIn Marketing', description: 'Build professional visibility through company updates, industry insights and service-related content.', svgPath: SVG.briefcase, featured: false },
    { title: 'Community Management', description: 'Support audience interactions and meaningful conversations.', svgPath: SVG.community, featured: false },
    { title: 'Social Media Advertising', description: 'Plan paid campaigns to support awareness, traffic and enquiry-generation objectives.', svgPath: SVG.advertising, featured: false },
    { title: 'Performance Reporting', description: 'Review available metrics and identify opportunities for ongoing improvement.', svgPath: SVG.analytics, featured: false },
  ],
  additionalBlocks: [
    { heading: 'Benefits of Social Media Marketing for Businesses in Noida', body: 'A planned social media presence can help your business communicate more consistently and support its wider digital marketing strategy.', bullets: ['Improve visibility among relevant audiences.', 'Present products and services through creative content.', 'Communicate business updates, announcements and offers.', 'Build brand familiarity through consistent publishing.', 'Share industry knowledge and useful information.', 'Encourage engagement through comments, shares and messages.', 'Support website visits and customer enquiries.', 'Understand audience interests through performance insights.'], isSubheading: false },
    { heading: 'Social Media Marketing Solutions', isSubheading: false },
    { heading: 'Instagram Marketing for Brand Discovery', body: 'Instagram provides different formats for visual communication, including Reels, Stories, carousels and posts. We plan content around your business identity, products, services and audience interests to help maintain a consistent brand presence.', isSubheading: true },
    { heading: 'Facebook Marketing for Business Growth', body: 'Facebook can support business communication through page posts, announcements, community interaction and paid advertising. We plan content that gives your audience relevant information about your business and offerings.', isSubheading: true },
    { heading: 'LinkedIn Marketing for Technology and B2B Businesses', body: 'Technology companies, startups, consultants and professional service providers can use LinkedIn to share expertise and communicate business value. We plan professional content around company updates, industry insights, service explanations and thought leadership.', isSubheading: true },
    { heading: 'Content Creation and Social Media Calendar', body: 'A content calendar gives your social media activity direction and consistency. We organise post ideas around product education, service benefits, frequently asked questions, business stories, campaigns and relevant industry topics.', isSubheading: true },
    { heading: 'Social Media Advertising and Paid Campaigns', body: 'Paid campaigns can help your brand reach selected audiences and promote specific business objectives. We plan campaign messaging, creative direction and audience targeting according to your requirements and advertising budget.', isSubheading: true },
    { heading: 'Give Your Noida Business a More Consistent Digital Voice', body: 'Social media should help people recognise your brand, understand your offerings and know how to take the next step. High Horse brings strategy, creative planning and performance analysis together to support a more structured social media presence.', isSubheading: false },
  ],
  additionalCta: 'Talk to High Horse about social media marketing for your business in Noida.',
  industriesParagraphs: [
    'High Horse supports social media marketing for businesses across different industries in Noida. The right content strategy depends on your audience, products, communication goals and platform selection.',
  ],
  industries: [
    'Technology and IT Companies',
    'Startups and Emerging Brands',
    'Ecommerce and Retail Businesses',
    'Real Estate and Property Businesses',
    'Education and EdTech',
    'Healthcare and Professional Services',
  ],
  faqHeading: 'Frequently Asked Questions About Social Media Marketing in Noida',
  faqs: [
    { question: 'What does a social media marketing agency in Noida do?', answer: 'A social media marketing agency helps businesses plan and manage their social presence through strategy, content planning, creative development, account management, advertising and performance analysis.' },
    { question: 'Which social media platforms are suitable for Noida businesses?', answer: 'Instagram and Facebook can be useful for consumer-facing brands, while LinkedIn can support technology companies, startups, consultants and B2B businesses. The right platform mix depends on your audience.' },
    { question: 'Can social media marketing help technology companies?', answer: 'Yes. Technology companies can use social media to explain products, share company updates, communicate technical knowledge and build professional visibility.' },
    { question: 'Do you provide social media content creation?', answer: 'Content planning can include post concepts, captions, creative directions, carousels and short-form video ideas according to the agreed service scope.' },
    { question: 'Can social media marketing help a startup build brand awareness?', answer: 'It can help a startup introduce its identity, communicate its offering, share updates and connect with relevant audiences through consistent content.' },
    { question: 'Is paid advertising necessary for social media growth?', answer: 'Paid advertising is not essential for every business. It can be useful when you have a clear campaign objective and want to reach selected audiences beyond your existing followers.' },
    { question: 'How do you measure social media marketing performance?', answer: 'We review available metrics such as reach, impressions, engagement, follower growth, profile visits, link clicks and conversions where tracking is available.' },
    { question: 'Can social media marketing support website traffic and enquiries?', answer: 'Yes. Relevant content, clear calls to action and suitable campaigns can direct interested audiences to your website, landing pages or enquiry channels.' },
  ],
}

// ─── ALL PAGES ───────────────────────────────────────────────────────────────

const allPages: PageData[] = [rajouriGarden, delhi, greaterNoida, ghaziabad, faridabad, gurugram, noida]

async function main() {
  if (!process.env.SANITY_API_WRITE_TOKEN) {
    console.error('Missing SANITY_API_WRITE_TOKEN')
    process.exit(1)
  }

  if (!WHY_IMAGE_REF) {
    console.error('WHY_IMAGE_REF is empty — set it before seeding. No Social Media Marketing service page exists in Sanity.')
    process.exit(1)
  }

  for (const p of allPages) {
    const existing = await client.fetch(
      `*[_type == "serviceLocationPage" && slug.current == $slug][0]{ _id }`,
      { slug: p.slug },
    )

    const doc = buildPage(p)

    if (existing) {
      const { _type, slug: slugField, ...patchFields } = doc
      await client.patch(existing._id).set(patchFields).commit()
      console.log(`Updated: ${p.location} (${existing._id})`)
    } else {
      const created = await client.create(doc)
      console.log(`Created: ${p.location} (${created._id})`)
    }
  }

  console.log('\n7 Social Media Marketing location pages seeded.')

  console.log('\nVerifying image slots...')
  for (const p of allPages) {
    const page = await client.fetch(
      `*[_type == "serviceLocationPage" && slug.current == $slug][0]{
        "whyImage": defined(whyImage.asset._ref),
        "showcase1": defined(projectShowcases[0].image.asset._ref),
        "showcase2": defined(projectShowcases[1].image.asset._ref)
      }`,
      { slug: p.slug },
    )
    const allImages = page?.whyImage && page?.showcase1 && page?.showcase2
    console.log(`  ${p.location}: whyImage=${page?.whyImage}, showcase1=${page?.showcase1}, showcase2=${page?.showcase2} ${allImages ? '✓' : '✗ MISSING'}`)
  }

  console.log('\nOfficial URLs:')
  for (const p of allPages) {
    console.log(`https://www.highhorse.in/${p.slug}`)
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
