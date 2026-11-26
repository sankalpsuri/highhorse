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

const SHARED_STEPS = [
  { title: 'Website SEO Audit', body: "We analyze your website's technical health, existing content, indexing, website structure, and current search performance to identify improvement opportunities." },
  { title: 'Keyword Research & Competitor Analysis', body: 'We identify relevant search terms, analyze competitor strategies, and discover keyword opportunities that align with your products, services, and target audience.' },
  { title: 'SEO Strategy & Planning', body: 'Based on our research, we create a customized SEO roadmap covering technical improvements, content optimization, local SEO, and authority building.' },
  { title: 'SEO Implementation', body: 'Our team works on on-page optimization, technical SEO, content development, internal linking, and relevant off-page SEO activities.' },
  { title: 'Monitoring & Reporting', body: 'We monitor keyword positions, organic traffic, website performance, and other SEO metrics to identify further opportunities and continuously refine the strategy.' },
]

const SHARED_SERVICE_CARDS = [
  { title: 'Technical SEO', description: 'Improve website speed, crawlability, indexing, mobile usability, structured data, and overall technical performance.', svgPath: 'M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z M12 2.5v3 M12 18.5v3 M4.2 6.2l2.1 2.1 M17.7 15.7l2.1 2.1 M2.5 12h3 M18.5 12h3 M4.2 17.8l2.1-2.1 M17.7 8.3l2.1-2.1', featured: true },
  { title: 'On-Page SEO', description: 'Optimize page titles, meta descriptions, headings, internal links, website content, and images to improve search relevance.', svgPath: 'M3 4h18v16H3z M3 8h18 M7 12h6 M7 16h4', featured: false },
  { title: 'Off-Page SEO', description: 'Strengthen website authority through relevant link-building strategies, quality backlinks, and digital brand mentions.', svgPath: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1 M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1', featured: false },
  { title: 'Local SEO', description: 'Improve your local search presence through Google Business Profile optimization, local keyword targeting, citation management, and location-based content.', svgPath: 'M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z M12 7.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4z', featured: false },
  { title: 'Ecommerce SEO', description: 'Optimize product pages, category pages, website architecture, and product-related search keywords to improve organic visibility.', svgPath: 'M3 4h2.5l2.2 10.5h10.6L20.5 7H7 M9.5 19a1 1 0 1 0 0 .01 M17 19a1 1 0 1 0 0 .01', featured: false },
  { title: 'Content SEO', description: 'Develop keyword-focused content, landing pages, and blog strategies that address search intent and provide value to your target audience.', svgPath: 'M4 20h4L19 9l-4-4L4 16z M13.5 6.5l4 4', featured: false },
  { title: 'AI Search Optimization', description: 'Optimize your website content for emerging AI-driven search experiences through AEO, GEO, and conversational search strategies.', svgPath: 'M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z M18.5 15l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z', featured: false },
]

const SHARED_INDUSTRIES = [
  'E-commerce & D2C Brands', 'Healthcare & Doctors', 'Education & EdTech',
  'Real Estate & Property Developers', 'Fashion & Apparel', 'Jewellery & Luxury Goods',
  'Technology & SaaS', 'Manufacturing & Industrial', 'Finance & Lending',
  'Hospitality & Travel', 'Food & Beverage', 'Automobile & Auto Parts',
  'Beauty & Personal Care', 'Consumer Electronics', 'Home Decor & Interior Brands',
  'Fitness & Wellness', 'Solar & Renewable Energy', 'NGOs & Non-Profits',
  'Legal & Consulting Services', 'Media & Entertainment',
]

const SHARED_PROJECT_SHOWCASES = [
  {
    _key: 'proj1',
    title: 'US Moving Company',
    alt: 'FECH Moving & Cleaning Google Search Console results',
    campaignType: 'Local SEO',
    metricLabel: 'Organic Leads',
    metricValue: '5× in 12 months',
  },
  {
    _key: 'proj2',
    title: 'Electronic Brand',
    alt: 'Hioki Google Search Console results',
    campaignType: 'SEO',
    metricLabel: 'Keyword Rankings',
    metricValue: '3× in 12 months',
  },
]

interface PageConfig {
  location: string
  slug: string
  metaTitle: string
  metaDescription: string
  heroHeadline: string
  heroHighlight: string
  heroParagraphs: string[]
  heroPoints: string[]
  whyHeading: string
  whyParagraphs: string[]
  processHeading: string
  processSubtext: string
  choiceHeading: string
  choiceSubtext: string
  differentiators: string[]
  servicesHeading: string
  servicesSubtext: string
  industriesParagraphs: string[]
  faqHeading: string
  faqs: { _key: string; question: string; answer: string }[]
}

function buildPage(cfg: PageConfig) {
  return {
    _type: 'serviceLocationPage' as const,
    service: 'SEO Services',
    location: cfg.location,
    slug: { _type: 'slug', current: cfg.slug },
    seo: {
      _type: 'seo',
      metaTitle: cfg.metaTitle,
      metaDescription: cfg.metaDescription,
    },

    heroEyebrow: `SEO Services in ${cfg.location}`,
    heroHeadline: cfg.heroHeadline,
    heroHighlight: cfg.heroHighlight,
    heroParagraphs: cfg.heroParagraphs,
    heroPoints: cfg.heroPoints,
    heroCtaText: 'Get a Free SEO Audit',
    heroPhoneCtaText: 'Talk to Our SEO Experts',
    heroPhoneNumber: '+918287194831',
    formButtonText: 'Book a Strategy Call',

    whyEyebrow: 'Why High Horse',
    whyHeading: cfg.whyHeading,
    whyParagraphs: cfg.whyParagraphs,

    processEyebrow: 'Our SEO Process',
    processHeading: cfg.processHeading,
    processSubtext: cfg.processSubtext,
    processSteps: SHARED_STEPS.map((s, i) => ({ _key: `step${i}`, ...s })),

    choiceEyebrow: 'What Makes High Horse the Right Choice?',
    choiceHeading: cfg.choiceHeading,
    choiceSubtext: cfg.choiceSubtext,
    differentiators: cfg.differentiators,
    projectShowcases: SHARED_PROJECT_SHOWCASES,

    servicesHeading: cfg.servicesHeading,
    servicesSubtext: cfg.servicesSubtext,
    serviceCards: SHARED_SERVICE_CARDS.map((c, i) => ({ _key: `svc${i}`, ...c })),

    industriesEyebrow: 'Industries we serve',
    industriesHeading: 'Specialized SEO Solutions for Every Industry',
    industriesParagraphs: cfg.industriesParagraphs,
    industries: SHARED_INDUSTRIES,

    faqHeading: cfg.faqHeading,
    faqs: cfg.faqs,
  }
}

const pages: PageConfig[] = [
  // ── Greater Noida ──────────────────────────────────────────────
  {
    location: 'Greater Noida',
    slug: 'seo-services-greater-noida',
    metaTitle: 'SEO Agency in Greater Noida | High Horse',
    metaDescription: 'Improve your online visibility with SEO services in Greater Noida. Attract organic traffic and reach potential customers with High Horse.',
    heroHeadline: 'Build Your Online Presence with SEO Services in Greater Noida',
    heroHighlight: 'Online Presence',
    heroParagraphs: [
      'Want your business to appear higher on Google and attract more potential customers? High Horse provides result-driven SEO services in Greater Noida to help businesses improve search visibility, attract relevant website traffic, and generate valuable enquiries.',
      'Our SEO strategies combine technical optimization, keyword research, content development, and local search optimization to strengthen your website’s performance and support long-term business growth.',
    ],
    heroPoints: [
      'Strategic Keyword Optimization',
      'Organic Traffic Growth',
      'Performance-Focused SEO',
    ],
    whyHeading: 'Why is High Horse the Right SEO Agency in Greater Noida for Your Business Growth?',
    whyParagraphs: [
      'Greater Noida is home to growing businesses, educational institutions, real estate companies, manufacturers, and emerging brands. As more customers use search engines to discover products and services, businesses need a strong online presence to stay competitive.',
      'At High Horse, we help businesses improve their Google visibility through customized SEO strategies. We focus on understanding your target audience, researching relevant search terms, and optimizing your website to attract qualified traffic. Our approach is designed to strengthen your digital presence and create sustainable opportunities for business growth.',
    ],
    processHeading: 'A Strategic SEO Process Designed for Long-Term Growth',
    processSubtext: 'Our SEO process begins with understanding your business objectives and website performance. We identify relevant keyword opportunities, analyze competitors, resolve technical issues, and optimize your website to improve its organic search performance in Greater Noida.',
    choiceHeading: 'SEO Strategies That Support Your Business Goals',
    choiceSubtext: 'Effective SEO requires more than adding keywords to website pages. It involves understanding search intent, improving website experience, developing useful content, and building search authority.\n\nAt High Horse, we bring these elements together through a structured SEO approach. We develop strategies based on your industry, target audience, and competition to help your business build a stronger online presence.',
    differentiators: [
      'Business-focused SEO planning.',
      'Detailed keyword and competitor research.',
      'Technical website optimization.',
      'Content strategy and on-page improvements.',
      'Local search optimization.',
      'Transparent performance tracking.',
    ],
    servicesHeading: 'Complete SEO Solutions for Better Search Performance',
    servicesSubtext: 'We provide a range of SEO solutions to help businesses improve website performance and organic search visibility. Our services include technical SEO, on-page SEO, off-page SEO, local SEO, ecommerce SEO, content optimization, and AI search optimization.\n\nEach service is planned according to your website’s requirements, industry competition, and business objectives.',
    industriesParagraphs: [
      'High Horse works with businesses across different industries in Greater Noida to improve their search visibility and connect with relevant audiences.',
      'From real estate and education to manufacturing, ecommerce, healthcare, and professional services, we understand that every industry has different search requirements and customer expectations.',
      'Our industry-focused SEO strategies combine relevant keyword targeting, content optimization, and technical improvements to support measurable digital growth.',
    ],
    faqHeading: 'Frequently Asked Questions About SEO Services in Greater Noida',
    faqs: [
      { _key: 'faq1', question: 'How can SEO help businesses in Greater Noida?', answer: 'SEO can help businesses improve their Google rankings, attract relevant organic traffic, and reach people searching for their products or services.' },
      { _key: 'faq2', question: 'Why should I choose an SEO company in Greater Noida?', answer: 'An SEO company can help you plan and implement strategies covering keyword research, technical SEO, content optimization, and search performance tracking.' },
      { _key: 'faq3', question: 'What SEO services does High Horse offer?', answer: 'High Horse offers technical SEO, on-page SEO, off-page SEO, local SEO, ecommerce SEO, content SEO, and AI search optimization.' },
      { _key: 'faq4', question: 'How long does SEO take to deliver results?', answer: 'SEO results depend on your website’s current condition, industry competition, and target keywords. It generally requires consistent optimization over several months.' },
      { _key: 'faq5', question: 'Is local SEO useful for businesses in Greater Noida?', answer: 'Yes. Local SEO helps businesses appear in relevant location-based searches and improve their visibility among nearby potential customers.' },
      { _key: 'faq6', question: 'Can SEO help real estate businesses in Greater Noida?', answer: 'Yes. SEO can help real estate businesses target relevant property-related searches, improve website visibility, and attract potential buyers or investors.' },
      { _key: 'faq7', question: 'How much do SEO services cost in Greater Noida?', answer: 'Pricing depends on your website, industry, competition, and SEO requirements. Contact High Horse to discuss a customized SEO plan.' },
    ],
  },

  // ── Ghaziabad ──────────────────────────────────────────────────
  {
    location: 'Ghaziabad',
    slug: 'seo-services-ghaziabad',
    metaTitle: 'SEO Agency in Ghaziabad | High Horse',
    metaDescription: 'Get strategic SEO services in Ghaziabad to improve search rankings, attract relevant website traffic, and grow your business with High Horse.',
    heroHeadline: 'Improve Your Google Rankings with SEO Services in Ghaziabad',
    heroHighlight: 'Google Rankings',
    heroParagraphs: [
      'Is your website struggling to reach the right audience on Google? High Horse offers strategic SEO services in Ghaziabad to help businesses improve online visibility, attract relevant organic traffic, and create more opportunities for customer enquiries.',
      'We combine technical SEO, keyword research, content optimization, and search performance analysis to build strategies that align with your business goals and support sustainable growth.',
    ],
    heroPoints: [
      'Improve Organic Search Visibility',
      'Target Relevant Search Audiences',
      'Build Sustainable Online Growth',
    ],
    whyHeading: 'Why is High Horse the Right SEO Agency in Ghaziabad for Your Business Growth?',
    whyParagraphs: [
      'Businesses in Ghaziabad operate across various sectors, including manufacturing, real estate, healthcare, education, retail, and professional services. Reaching potential customers online requires more than simply having a website. Your business needs to appear when people search for relevant products and services.',
      'At High Horse, we help businesses strengthen their search presence through customized SEO strategies. From identifying valuable keywords to improving website structure and creating relevant content, we focus on connecting your business with the right audience and building long-term organic visibility.',
    ],
    processHeading: 'A Structured SEO Approach for Consistent Business Growth',
    processSubtext: 'We follow a step-by-step SEO process to evaluate your website, understand your industry, identify search opportunities, and implement improvements that support stronger organic performance in Ghaziabad.',
    choiceHeading: 'Building Search Visibility Through Strategic SEO',
    choiceSubtext: 'Every business has different goals, audiences, and competitors. That’s why we avoid one-size-fits-all SEO strategies and focus on understanding what your website needs to perform better in search results.\n\nHigh Horse combines technical expertise, keyword insights, content planning, and ongoing performance analysis to develop SEO strategies that support your business objectives.',
    differentiators: [
      'Customized strategies based on business requirements.',
      'Industry and competitor research.',
      'Technical SEO improvements.',
      'Search-focused content optimization.',
      'Local SEO and location-based targeting.',
      'Regular performance monitoring.',
    ],
    servicesHeading: 'SEO Solutions to Help Your Business Grow Online',
    servicesSubtext: 'Our SEO services are designed to improve website structure, content relevance, search authority, and organic visibility. We provide technical SEO, on-page optimization, off-page SEO, local SEO, ecommerce SEO, content SEO, and AI search optimization.\n\nWe align each solution with your website’s current performance, target audience, and competitive landscape.',
    industriesParagraphs: [
      'High Horse supports businesses across Ghaziabad’s diverse industries with SEO strategies focused on improving search visibility and reaching relevant customers.',
      'We understand the importance of industry-specific search behaviour, customer intent, and competitive research. Our approach helps businesses identify relevant opportunities and create content that addresses what their audiences are searching for.',
      'From local service providers to established companies, we develop SEO strategies that support stronger online visibility and sustainable growth.',
    ],
    faqHeading: 'Frequently Asked Questions About SEO Services in Ghaziabad',
    faqs: [
      { _key: 'faq1', question: 'Why is SEO important for businesses in Ghaziabad?', answer: 'SEO helps businesses become more visible when potential customers search online for relevant products and services. It can improve organic traffic, brand discovery, and enquiry opportunities.' },
      { _key: 'faq2', question: 'What does an SEO agency in Ghaziabad do?', answer: 'An SEO agency works on keyword research, technical optimization, content improvements, link-building strategies, and performance analysis to improve a website’s organic search presence.' },
      { _key: 'faq3', question: 'What SEO services does High Horse provide in Ghaziabad?', answer: 'Our services include technical SEO, on-page SEO, off-page SEO, local SEO, ecommerce SEO, content optimization, and AI search optimization.' },
      { _key: 'faq4', question: 'Can local SEO help my business attract nearby customers?', answer: 'Yes. Local SEO helps improve visibility for relevant location-based searches through local keyword targeting, Google Business Profile optimization, and business information consistency.' },
      { _key: 'faq5', question: 'How long does it take to improve Google rankings?', answer: 'The timeline depends on your website’s current condition, competition, and SEO goals. SEO requires consistent work and ongoing monitoring.' },
      { _key: 'faq6', question: 'Can SEO help manufacturing companies in Ghaziabad?', answer: 'Yes. SEO can help manufacturing businesses improve visibility for relevant product, service, and industry searches and connect with potential buyers.' },
      { _key: 'faq7', question: 'How can I get an SEO proposal from High Horse?', answer: 'You can contact High Horse to discuss your website, business objectives, target keywords, and SEO requirements. We can then recommend an appropriate strategy.' },
    ],
  },

  // ── Faridabad ──────────────────────────────────────────────────
  {
    location: 'Faridabad',
    slug: 'seo-services-faridabad',
    metaTitle: 'SEO Agency in Faridabad | High Horse',
    metaDescription: 'Grow your online presence with SEO services in Faridabad. Improve organic visibility, reach relevant audiences, and generate business enquiries.',
    heroHeadline: 'Grow Your Business Online with SEO Services in Faridabad',
    heroHighlight: 'Business Online',
    heroParagraphs: [
      'Want more people to discover your business through Google? High Horse provides result-driven SEO services in Faridabad to help businesses improve search rankings, increase organic website traffic, and attract potential customers.',
      'Our SEO strategies focus on understanding your audience, identifying relevant search opportunities, optimizing website performance, and creating content that supports your business goals.',
    ],
    heroPoints: [
      'Improve Google Search Visibility',
      'Attract Relevant Organic Traffic',
      'Generate Quality Business Enquiries',
    ],
    whyHeading: 'Why is High Horse the Right SEO Agency in Faridabad for Your Business Growth?',
    whyParagraphs: [
      'Faridabad has businesses operating across manufacturing, industrial services, healthcare, real estate, education, retail, and other sectors. With customers increasingly using search engines to find products and services, businesses need a well-optimized website to compete effectively online.',
      'At High Horse, we help businesses improve their online presence through strategic SEO services. We focus on understanding your business requirements, researching customer search behaviour, and optimizing your website to reach relevant audiences. Our goal is to build a strong search foundation that supports long-term visibility and business growth.',
    ],
    processHeading: 'Our Step-by-Step SEO Process for Better Search Visibility',
    processSubtext: 'We begin by evaluating your website and understanding your business goals. Our process includes keyword research, competitor analysis, technical improvements, content optimization, and continuous performance monitoring to strengthen your organic search presence in Faridabad.',
    choiceHeading: 'SEO Strategies Built Around Your Business Needs',
    choiceSubtext: 'Improving search performance requires a clear understanding of your industry, target audience, and website requirements. At High Horse, we focus on developing SEO strategies that address these factors rather than relying on generic optimization methods.\n\nFrom technical website improvements to content development and local search strategies, we bring together the essential elements needed to strengthen your online presence.',
    differentiators: [
      'Business-specific SEO strategies.',
      'Detailed keyword research.',
      'Technical website audits and optimization.',
      'Relevant content planning.',
      'Local and organic search optimization.',
      'Performance tracking and reporting.',
    ],
    servicesHeading: 'Comprehensive SEO Services for Stronger Digital Performance',
    servicesSubtext: 'We provide comprehensive SEO solutions to help businesses improve website performance and search visibility. Our services include technical SEO, on-page SEO, off-page SEO, local SEO, ecommerce SEO, content optimization, and AI search optimization.\n\nEach solution is planned to address specific website challenges, target relevant search queries, and support your business’s long-term digital growth.',
    industriesParagraphs: [
      'High Horse works with businesses across Faridabad’s diverse industries to develop SEO strategies that improve search visibility and attract relevant audiences.',
      'Different industries have different customer expectations, buying journeys, and search patterns. We consider these factors when developing keyword strategies, optimizing website content, and identifying opportunities to improve organic performance.',
      'Whether you operate in manufacturing, healthcare, real estate, ecommerce, education, or professional services, our approach focuses on your industry’s specific search requirements.',
    ],
    faqHeading: 'Frequently Asked Questions About SEO Services in Faridabad',
    faqs: [
      { _key: 'faq1', question: 'How can SEO services help businesses in Faridabad?', answer: 'SEO helps businesses improve their visibility in search results, attract relevant website visitors, and reach potential customers who are actively searching for their products or services.' },
      { _key: 'faq2', question: 'Why hire an SEO company in Faridabad?', answer: 'An SEO company can provide expertise in technical SEO, keyword research, content optimization, and search performance monitoring to help improve your website’s organic visibility.' },
      { _key: 'faq3', question: 'What SEO services does High Horse offer?', answer: 'High Horse offers technical SEO, on-page SEO, off-page SEO, local SEO, ecommerce SEO, content SEO, and AI search optimization.' },
      { _key: 'faq4', question: 'Is SEO useful for manufacturing businesses in Faridabad?', answer: 'Yes. SEO can help manufacturers improve visibility for relevant industrial products, services, and business-related searches.' },
      { _key: 'faq5', question: 'How does local SEO help businesses?', answer: 'Local SEO improves the chances of appearing in location-based searches and helps potential customers discover relevant local businesses.' },
      { _key: 'faq6', question: 'How long does it take to see SEO results?', answer: 'SEO timelines vary based on competition, website condition, and target keywords. Consistent optimization and monitoring are important for long-term results.' },
      { _key: 'faq7', question: 'How much does SEO cost in Faridabad?', answer: 'The cost depends on your website size, industry competition, target keywords, and required services. Contact High Horse for a customized proposal.' },
    ],
  },

  // ── Gurugram ───────────────────────────────────────────────────
  {
    location: 'Gurugram',
    slug: 'seo-services-gurugram',
    metaTitle: 'SEO Agency in Gurugram | High Horse',
    metaDescription: 'Strengthen your digital presence with SEO services in Gurugram. Improve search visibility, attract qualified traffic, and support business growth.',
    heroHeadline: 'Drive Digital Growth with SEO Services in Gurugram',
    heroHighlight: 'Digital Growth',
    heroParagraphs: [
      'In a competitive digital marketplace, your business needs more than a website to stand out. High Horse provides strategic SEO services in Gurugram to help businesses improve Google rankings, attract qualified organic traffic, and build a stronger online presence.',
      'From technical SEO and content optimization to keyword research and local search strategies, we create customized solutions designed to improve your website’s search performance and support measurable business growth.',
    ],
    heroPoints: [
      'Strategic Search Engine Optimization',
      'Qualified Organic Traffic',
      'Sustainable Digital Growth',
    ],
    whyHeading: 'Why is High Horse the Right SEO Agency in Gurugram for Your Business Growth?',
    whyParagraphs: [
      'Gurugram has a competitive business environment with startups, technology companies, corporate brands, real estate businesses, and professional service providers. Reaching the right audience requires a focused digital strategy that helps your business stand out in relevant search results.',
      'At High Horse, we help businesses strengthen their search visibility through data-driven SEO strategies. We analyze your website, understand your target market, and identify opportunities to improve organic performance. From technical optimization to content strategy, our approach focuses on attracting relevant audiences and supporting sustainable business growth.',
    ],
    processHeading: 'A Data-Driven SEO Process for Long-Term Results',
    processSubtext: 'Our SEO process combines website analysis, keyword research, competitor insights, technical improvements, and content optimization. We use this structured approach to identify opportunities and improve your website’s organic search performance in Gurugram.',
    choiceHeading: 'A Strategic SEO Partner Focused on Business Performance',
    choiceSubtext: 'Strong SEO performance requires a combination of technical expertise, relevant content, and a clear understanding of customer search intent. At High Horse, we develop customized strategies that align with your business objectives and target audience.\n\nOur approach focuses on improving website performance, building search relevance, and identifying opportunities that can contribute to long-term organic growth.',
    differentiators: [
      'Customized SEO strategies.',
      'Data-driven keyword and competitor research.',
      'Technical SEO and website performance improvements.',
      'Content optimization based on search intent.',
      'Local and organic search strategies.',
      'Transparent performance analysis.',
    ],
    servicesHeading: 'Advanced SEO Solutions for Better Online Visibility',
    servicesSubtext: 'Our SEO solutions cover the key areas required to improve your website’s organic search performance. We provide technical SEO, on-page SEO, off-page SEO, local SEO, ecommerce SEO, content SEO, and AI search optimization.\n\nWe develop strategies based on your business model, website performance, industry competition, and target audience to create a strong foundation for organic growth.',
    industriesParagraphs: [
      'High Horse works with businesses across Gurugram’s diverse industries to improve online visibility and reach relevant customer segments.',
      'We recognize that technology companies, startups, corporate businesses, real estate brands, and ecommerce businesses have different search requirements. Our strategies consider industry competition, search intent, and audience behaviour to create relevant optimization plans.',
      'Through technical improvements, content development, and strategic keyword targeting, we help businesses strengthen their search presence.',
    ],
    faqHeading: 'Frequently Asked Questions About SEO Services in Gurugram',
    faqs: [
      { _key: 'faq1', question: 'Why do businesses in Gurugram need SEO services?', answer: 'SEO helps businesses improve their visibility in search engines, reach relevant audiences, and attract organic website traffic. It can support brand discovery and lead generation.' },
      { _key: 'faq2', question: 'What makes a good SEO agency in Gurugram?', answer: 'A good SEO agency should understand your business objectives, conduct proper keyword and competitor research, improve technical website performance, and provide transparent reporting.' },
      { _key: 'faq3', question: 'What SEO services does High Horse provide?', answer: 'High Horse offers technical SEO, on-page SEO, off-page SEO, local SEO, ecommerce SEO, content optimization, and AI search optimization.' },
      { _key: 'faq4', question: 'Can SEO help B2B companies in Gurugram?', answer: 'Yes. SEO can help B2B businesses target industry-specific searches, improve visibility for relevant solutions, and reach potential business customers.' },
      { _key: 'faq5', question: 'How long does SEO take to work?', answer: 'The timeline depends on your website’s existing performance, industry competition, and optimization requirements. SEO is an ongoing process that requires consistent effort.' },
      { _key: 'faq6', question: 'Is local SEO important for businesses in Gurugram?', answer: 'Yes. Local SEO can help businesses appear for relevant location-based searches and improve their visibility among potential nearby customers.' },
      { _key: 'faq7', question: 'How can I start SEO services with High Horse?', answer: 'Contact High Horse to discuss your website, business goals, target audience, and SEO requirements. We can help you understand the opportunities and recommend a suitable strategy.' },
    ],
  },

  // ── Noida ──────────────────────────────────────────────────────
  {
    location: 'Noida',
    slug: 'seo-services-noida',
    metaTitle: 'SEO Agency in Noida | High Horse',
    metaDescription: 'Get result-driven SEO services in Noida. Improve Google rankings, attract relevant organic traffic, and grow your business with High Horse.',
    heroHeadline: 'Get More Organic Traffic with SEO Services in Noida',
    heroHighlight: 'Organic Traffic',
    heroParagraphs: [
      'Want to improve your website’s visibility and reach customers searching for your services on Google? High Horse offers result-driven SEO services in Noida to help businesses improve organic rankings, attract relevant website visitors, and generate valuable enquiries.',
      'Our approach combines technical SEO, keyword research, content optimization, local SEO, and ongoing performance analysis to strengthen your website’s search presence and support long-term growth.',
    ],
    heroPoints: [
      'Improve Search Engine Rankings',
      'Attract Relevant Website Traffic',
      'Build Long-Term Organic Growth',
    ],
    whyHeading: 'Why is High Horse the Right SEO Agency in Noida for Your Business Growth?',
    whyParagraphs: [
      'Noida has a growing business ecosystem that includes technology companies, startups, ecommerce brands, educational institutions, manufacturing businesses, and professional service providers. In such a competitive environment, businesses need a strong search presence to connect with potential customers.',
      'At High Horse, we help businesses improve their online visibility through customized SEO strategies. We focus on identifying relevant keywords, understanding your audience, optimizing website performance, and developing content that supports your business objectives. Our goal is to help your business attract relevant organic traffic and build sustainable search visibility.',
    ],
    processHeading: 'A Proven SEO Process to Improve Your Website’s Performance',
    processSubtext: 'We follow a structured process to understand your website, analyze search opportunities, and implement improvements that support better organic visibility. From keyword research and technical audits to content optimization and performance monitoring, every step is aligned with your business goals in Noida.',
    choiceHeading: 'Helping Businesses Build a Stronger Presence on Google',
    choiceSubtext: 'SEO requires a clear strategy that connects your website with what potential customers are searching for. At High Horse, we combine search insights, technical optimization, and content planning to help businesses improve their online presence.\n\nWe focus on understanding your business requirements and developing strategies that align with your industry, target audience, and competition. Our approach is built around sustainable search performance rather than short-term ranking promises.',
    differentiators: [
      'Customized SEO strategies for business growth.',
      'Keyword research and competitor analysis.',
      'Technical SEO and website optimization.',
      'Content strategy and on-page improvements.',
      'Local SEO and search visibility.',
      'Ongoing performance monitoring and reporting.',
    ],
    servicesHeading: 'Complete SEO Solutions to Improve Your Search Rankings',
    servicesSubtext: 'High Horse provides comprehensive SEO services to help businesses improve website performance and attract relevant organic traffic. Our services include technical SEO, on-page SEO, off-page SEO, local SEO, ecommerce SEO, content optimization, and AI search optimization.\n\nWe focus on creating strategies that address your website’s requirements, improve search relevance, and support your business’s long-term digital growth.',
    industriesParagraphs: [
      'High Horse works with businesses across Noida’s diverse industries to improve search visibility and connect with relevant audiences.',
      'We understand that every industry has unique search patterns, customer expectations, and competitive challenges. Our SEO strategies are developed around these differences to help businesses target relevant keywords, optimize website content, and improve their organic search performance.',
      'From technology and ecommerce to education, healthcare, real estate, and manufacturing, we focus on creating industry-relevant SEO strategies that support sustainable growth.',
    ],
    faqHeading: 'Frequently Asked Questions About SEO Services in Noida',
    faqs: [
      { _key: 'faq1', question: 'How can SEO services help businesses in Noida?', answer: 'SEO helps businesses improve their visibility in Google search results, attract relevant organic visitors, and reach people searching for their products or services.' },
      { _key: 'faq2', question: 'Why should I hire an SEO agency in Noida?', answer: 'An SEO agency can help you develop a structured strategy covering keyword research, technical optimization, content development, local SEO, and performance monitoring.' },
      { _key: 'faq3', question: 'What SEO services does High Horse offer in Noida?', answer: 'High Horse provides technical SEO, on-page SEO, off-page SEO, local SEO, ecommerce SEO, content optimization, and AI search optimization.' },
      { _key: 'faq4', question: 'Can SEO help technology and IT companies in Noida?', answer: 'Yes. SEO can help technology and IT companies improve visibility for relevant industry searches, attract potential clients, and build their online presence.' },
      { _key: 'faq5', question: 'How long does SEO take to show results?', answer: 'SEO results depend on your website’s current performance, industry competition, and target keywords. Consistent optimization is important for sustainable results.' },
      { _key: 'faq6', question: 'Is local SEO useful for businesses in Noida?', answer: 'Yes. Local SEO helps businesses improve their visibility for relevant location-based searches and makes it easier for potential customers to discover their services.' },
      { _key: 'faq7', question: 'How much do SEO services cost in Noida?', answer: 'SEO pricing depends on website requirements, target keywords, competition, and the scope of work. Contact High Horse for a customized proposal.' },
    ],
  },
]

async function main() {
  for (const cfg of pages) {
    const existing = await client.fetch(
      `*[_type == "serviceLocationPage" && slug.current == $slug][0]{ _id }`,
      { slug: cfg.slug },
    )

    const doc = buildPage(cfg)

    if (existing) {
      const { _type, slug: slugField, ...patchFields } = doc
      await client.patch(existing._id).set(patchFields).commit()
      console.log(`Updated: ${cfg.location} (${existing._id})`)
    } else {
      const created = await client.create(doc)
      console.log(`Created: ${cfg.location} (${created._id})`)
    }
  }

  console.log('\nDone! Pages seeded:')
  for (const cfg of pages) {
    console.log(`  /${cfg.slug}`)
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
