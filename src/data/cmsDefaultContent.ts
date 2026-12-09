import { SiteCmsContent } from '../types';

export const DEFAULT_CMS_CONTENT: SiteCmsContent = {
  version: 1,
  updatedAt: '2026-12-06T00:00:00.000Z',
  homeSectionOrder: [
    'whyMarketingMatters',
    'businessChallenges',
    'whyChooseTelca',
    'servicesOverview',
    'whoWeWorkWith',
    'approachOverview',
    'trustTransparency',
    'verifiedProof',
    'consultationOffer',
    'faqs',
    'finalCta'
  ],
  homeHero: {
    eyebrow: 'International Digital Marketing Partner',
    headline: 'Clear, Practical Marketing Built Around Your Business.',
    subheadline:
      'We help businesses reach the right customers through planned advertising, clear messaging, creative content, and practical automation — explained in plain language you can rely on.',
    primaryCtaLabel: 'Book a Free Consultation',
    secondaryCtaLabel: 'Explore Services',
    trustNote: 'Ad spend goes directly to platforms. Transparent scope before starting. No unrealistic guarantees.',
    heroImage: '/images/hero_marketing_growth_1793368523521.jpg'
  },
  whyMarketingMatters: {
    enabled: true,
    eyebrow: 'Understanding Digital Growth',
    title: 'Why Marketing Matters for Your Business',
    subtitle:
      'Even a great product or reliable service struggles to grow if potential customers never hear about it or understand how it helps them.',
    closingNote:
      "Good marketing is not just about being seen. It's about reaching the right people with the right message and giving them a reason to take the next step.",
    ctaLabel: 'See How Our Process Works',
    ctaTarget: 'approach',
    items: [
      {
        id: 'wmm_a',
        code: 'A',
        title: 'Helping People Discover Your Business',
        description:
          'Before customers can buy from you or request a quote, they need clear opportunities to find your business while browsing or searching online.'
      },
      {
        id: 'wmm_b',
        code: 'B',
        title: 'Reaching the Right Audience',
        description:
          'Getting thousands of random views rarely leads to sales. Focusing on people who actually need your product or service makes every dollar work harder.'
      },
      {
        id: 'wmm_c',
        code: 'C',
        title: 'Building Trust and Recognition',
        description:
          'Consistent messaging, helpful explanations, and a professional online presence help unfamiliar visitors feel comfortable enough to contact you.'
      },
      {
        id: 'wmm_d',
        code: 'D',
        title: 'Creating More Opportunities',
        description:
          'Structured campaigns help connect your business with interested buyers, creating steady inquiries, conversations, and repeat customer relationships.'
      },
      {
        id: 'wmm_e',
        code: 'E',
        title: 'Making Better Business Decisions',
        description:
          'Tracking clicks, inquiries, and customer responses shows what is actually working so you can refine your budget and messaging based on real behaviour.'
      }
    ]
  },
  whyChooseTelca: {
    enabled: true,
    eyebrow: 'Our Working Approach',
    title: 'Why Choose Telca Marketing?',
    subtitle:
      'We focus on steady, transparent marketing practices designed around how real businesses operate — not short-term hype.',
    closingNote:
      'You always know what we are working on, why a decision is made, and how your marketing budget is being handled.',
    ctaLabel: 'Learn About Our Principles',
    ctaTarget: 'about',
    items: [
      {
        id: 'wct_1',
        code: '01',
        title: 'Business Comes First',
        description:
          'We take time to understand your business, services, customers, and goals before recommending a marketing direction.'
      },
      {
        id: 'wct_2',
        code: '02',
        title: 'Strategy Before Spending',
        description:
          'Advertising should have a clear purpose. We focus on planning the audience, message, offer, and campaign direction before launching campaigns.'
      },
      {
        id: 'wct_3',
        code: '03',
        title: 'Focus on the Right Audience',
        description:
          'We consider who is most likely to need your products or services instead of focusing only on reaching a large number of people.'
      },
      {
        id: 'wct_4',
        code: '04',
        title: 'Clear Communication',
        description:
          'We explain our work, recommendations, and campaign progress in straightforward everyday English you can easily understand.'
      },
      {
        id: 'wct_5',
        code: '05',
        title: 'Continuous Improvement',
        description:
          'Marketing requires ongoing attention. We review campaign performance, identify areas that need improvement, and adjust based on real data.'
      },
      {
        id: 'wct_6',
        code: '06',
        title: 'No One-Size-Fits-All Approach',
        description:
          'Different businesses have different customers, budgets, and sales cycles. We factor those differences into every plan we build.'
      },
      {
        id: 'wct_7',
        code: '07',
        title: 'Transparent Working Relationship',
        description:
          'We keep service scope, management fees, advertising costs, and practical expectations clear from day one.'
      }
    ]
  },
  approach: {
    enabled: true,
    eyebrow: 'How We Work',
    title: 'From Understanding Your Business to Building Your Marketing Strategy',
    subtitle:
      'Whether this is your first time working with a marketing team or you are refining an existing setup, our five-step process keeps everything organized and easy to follow.',
    closingNote:
      'Each stage builds directly on the previous one so your advertising budget is supported by clear research and practical execution.',
    ctaLabel: 'Book a Free Consultation',
    ctaTarget: 'consultation',
    steps: [
      {
        id: 'step_1',
        stepLabel: 'Step 1',
        title: 'Understand',
        summary: 'We learn about your business, services, target customers, and current marketing situation.',
        details:
          'Before suggesting any channel or budget, we look closely at what you sell, your typical customer questions, your profit margins, and where your leads or sales currently come from.'
      },
      {
        id: 'step_2',
        stepLabel: 'Step 2',
        title: 'Plan',
        summary: 'We identify suitable marketing opportunities, choose appropriate platforms, and develop a campaign direction.',
        details:
          'We determine which channels fit your goals best — for example Google Search for active buyers or Meta Ads for customer discovery — along with audience focus and realistic milestones.'
      },
      {
        id: 'step_3',
        stepLabel: 'Step 3',
        title: 'Create',
        summary: 'We prepare campaign messaging, advertising copy, audience direction, and necessary campaign structure.',
        details:
          'We build clear visuals, direct copy written for real buyers, conversion tracking setup, and clean campaign groups so every ad points to the right next step.'
      },
      {
        id: 'step_4',
        stepLabel: 'Step 4',
        title: 'Launch & Monitor',
        summary: 'We launch campaigns and monitor their performance using available data.',
        details:
          'Once live, we check ad spending, click quality, audience responses, and inquiry flow carefully so issues are caught early and budget is directed cleanly.'
      },
      {
        id: 'step_5',
        stepLabel: 'Step 5',
        title: 'Improve',
        summary: 'We review results, identify opportunities for improvement, and adjust the campaign strategy when needed.',
        details:
          'As data accumulates, we pause what underperforms, test clearer headlines or creatives, refine targeting, and explain the updates in plain-language reports.'
      }
    ],
    comparisonTitle: 'Advertising Is Easy. Making It Work for Your Business Requires a Plan.',
    comparisonSubtitle:
      'Many business owners try running boosted posts or ads quickly on their own and feel disappointed when inquiries do not follow. The difference usually comes down to preparation and structure.',
    comparisonRows: [
      {
        id: 'cmp_1',
        aspect: 'Goal & Direction',
        randomApproach: 'Launching ads or boosted posts without defining whether you want inquiries, store sales, or awareness.',
        structuredApproach: 'Choosing a clear business objective first and matching campaign setup to that goal.'
      },
      {
        id: 'cmp_2',
        aspect: 'Audience Focus',
        randomApproach: 'Targeting overly broad groups and paying to show ads to people unlikely to become customers.',
        structuredApproach: 'Defining buyer location, intent, and practical audience signals before spending.'
      },
      {
        id: 'cmp_3',
        aspect: 'Messaging & Visuals',
        randomApproach: 'Using generic slogans that do not explain what problem you solve or why a visitor should respond.',
        structuredApproach: 'Writing clear copy and creative angles that answer buyer concerns simply and honestly.'
      },
      {
        id: 'cmp_4',
        aspect: 'Tracking & Review',
        randomApproach: 'Looking only at likes or impressions without knowing how many real inquiries or sales occurred.',
        structuredApproach: 'Measuring leads, conversion actions, and cost per inquiry to guide ongoing improvements.'
      },
      {
        id: 'cmp_5',
        aspect: 'Follow-Up Process',
        randomApproach: 'Letting incoming inquiries sit unanswered for days while potential customers contact competitors.',
        structuredApproach: 'Using organized inquiry routing and clear follow-up flows so opportunities are handled quickly.'
      }
    ],
    comparisonClosing:
      'Random advertising spends money hoping something works. Structured marketing gives every campaign a clear goal, audience, and improvement path.',
    reportingTitle: 'Clear Communication & Plain-Language Reporting',
    reportingPoints: [
      'Regular updates explaining what ran, what visitors responded to, and what is being adjusted next.',
      'No confusing technical acronyms without clear explanations in everyday business terms.',
      'Direct access to review your live ad accounts, spending, and lead logs whenever you need clarity.'
    ]
  },
  strategyDifference: {
    enabled: true,
    eyebrow: 'Tailored Planning',
    title: 'Your Business Is Different. Your Marketing Should Be Too.',
    subtitle:
      'Two companies can spend the exact same budget and get completely different outcomes because their customers, timing, and offers are different.',
    closingNote:
      "That's why our focus is on selecting the right combination of services and strategies for your business — not pushing unnecessary services.",
    ctaLabel: 'Discuss Your Situation',
    ctaTarget: 'consultation',
    factors: [
      {
        id: 'sd_1',
        title: 'Industry & Niche',
        description: 'A dental clinic, a software firm, and a retail clothing brand attract buyers in very different ways.'
      },
      {
        id: 'sd_2',
        title: 'Business Size & Capacity',
        description: 'Your marketing volume should match what your team can realistically respond to and fulfill.'
      },
      {
        id: 'sd_3',
        title: 'Available Budget',
        description: 'Smaller budgets need tight focus on one or two priority channels rather than spreading funds thin.'
      },
      {
        id: 'sd_4',
        title: 'Customer Buying Behaviour',
        description: 'Some buyers purchase impulsively on Instagram; others research carefully on Google Search for weeks.'
      },
      {
        id: 'sd_5',
        title: 'Local & Regional Competition',
        description: 'How crowded your market is directly influences ad costs, creative quality needs, and positioning.'
      },
      {
        id: 'sd_6',
        title: 'Sales Process',
        description: 'Online checkout stores need different funnel tracking than service firms that close leads by phone.'
      },
      {
        id: 'sd_7',
        title: 'Location & Market Scope',
        description: 'Marketing in one neighborhood or city requires different messaging than targeting multiple countries.'
      },
      {
        id: 'sd_8',
        title: 'Primary Business Goals',
        description: 'Consistent monthly inquiries, brand credibility, and seasonal product launches each require a distinct plan.'
      }
    ]
  },
  marketingOptionsGuide: {
    enabled: true,
    eyebrow: 'Plain-Language Guide',
    title: 'Understanding Your Marketing Options',
    subtitle:
      'If digital marketing terms sometimes feel confusing, here is a simple explanation of what each core service actually does and when it makes sense for your business.',
    disclaimerNote:
      'Not every business needs every service at once. During your free consultation, we help clarify which option fits your stage and goals best.',
    ctaLabel: 'Compare Service Pricing',
    ctaTarget: 'pricing',
    options: [
      {
        id: 'opt_paid_ads',
        name: 'Paid Advertising (Meta, Google, LinkedIn & TikTok)',
        targetPageId: 'service-paid-advertising',
        whatItIs:
          'Paying platforms like Google or Meta (Facebook & Instagram) to show your offer to specific audiences or people actively searching for what you sell.',
        howItWorks:
          'We research who needs your service, create focused ads, set up tracking so real inquiries are counted, and refine spending weekly.',
        problemAddressed:
          'Slow organic growth or waiting passively for referrals when you need steady visibility and inquiries sooner.',
        whoBenefits:
          'Local services, online stores, and B2B companies with a clear offer and capacity to handle new customers.',
        whatToUnderstandFirst:
          'Ad spend is paid directly to the ad platform (like Google or Meta) separately from our management fee, and results improve as campaigns gather real data.'
      },
      {
        id: 'opt_creative',
        name: 'Creative & Content Production',
        targetPageId: 'service-creative-production',
        whatItIs:
          'Designing clear ad graphics, edited short-form videos, product visuals, and sales materials that explain your offer quickly.',
        howItWorks:
          'We turn your product benefits and customer questions into clean static visuals and short video edits built for mobile feeds.',
        problemAddressed:
          'Ads and social pages being ignored because visuals look rushed, cluttered, or unclear about what you actually provide.',
        whoBenefits:
          'Businesses running paid ads or upgrading how professional their brand looks across social platforms and websites.',
        whatToUnderstandFirst:
          'Good creative focuses on clarity and buyer relevance—it is meant to communicate value clearly, not just win design awards.'
      },
      {
        id: 'opt_social',
        name: 'Social Media Management',
        targetPageId: 'service-social-media',
        whatItIs:
          'Planning, designing, and publishing consistent posts on your official profiles (such as Instagram, Facebook, or LinkedIn) while keeping channels active.',
        howItWorks:
          'We organize a monthly content calendar, prepare educational and trust-building posts for your approval, and schedule them consistently.',
        problemAddressed:
          'Inactive or outdated social profiles that make potential customers question whether a business is active or trustworthy.',
        whoBenefits:
          'Businesses wanting a credible, consistent public presence when prospective clients check their profiles before reaching out.',
        whatToUnderstandFirst:
          'Organic social media builds familiarity and credibility steadily over time; for fast lead volume, it works best alongside paid advertising.'
      },
      {
        id: 'opt_email',
        name: 'Email Marketing & Retention',
        targetPageId: 'service-email-marketing',
        whatItIs:
          'Sending helpful automated follow-ups and clean newsletters to subscribers and past buyers who have already shown interest in your business.',
        howItWorks:
          'We connect automated welcome, inquiry follow-up, and re-engagement emails so people stay connected without manual effort.',
        problemAddressed:
          'Losing potential customers who were interested today but not ready to buy yet, or past customers forgetting to reorder.',
        whoBenefits:
          'Online stores, service providers, and consultancies with existing customer lists or steady website sign-ups.',
        whatToUnderstandFirst:
          'Email works best when messages are helpful and respectful rather than sending repetitive discount blasts.'
      },
      {
        id: 'opt_ai',
        name: 'AI & Business Automation',
        targetPageId: 'service-ai-automation',
        whatItIs:
          'Connecting your website forms, spreadsheets, CRM tools, WhatsApp/email alerts, and scheduling workflows so repetitive admin happens automatically.',
        howItWorks:
          'Using practical workflow tools like n8n, new inquiries trigger instant notifications, organize records, and prompt timely follow-up.',
        problemAddressed:
          'Leads slipping through the cracks, slow reply times, and team hours lost copying contact details between tools.',
        whoBenefits:
          'Growing teams receiving regular inquiries who want faster response times and tidy customer records.',
        whatToUnderstandFirst:
          'Automation works best when mapped cleanly around your real follow-up routine rather than overcomplicating simple tasks.'
      }
    ]
  },
  whoWeWorkWith: {
    enabled: true,
    eyebrow: 'Who We Help',
    title: 'Marketing Support for Businesses at Different Stages',
    subtitle:
      'Whether you are setting up structured marketing for the first time or looking to organize existing campaigns, we tailor our support to your current stage.',
    ctaLabel: 'See Pricing & Packages',
    ctaTarget: 'pricing',
    stages: [
      {
        id: 'stage_small',
        title: 'Small & Growing Businesses',
        description:
          'Practical plans focused on attracting steady local or regional inquiries without wasting limited monthly budget.'
      },
      {
        id: 'stage_local',
        title: 'Local Service Providers',
        description:
          'Helping clinics, trades, real estate, and professional offices show up when nearby customers actively search for help.'
      },
      {
        id: 'stage_ecom',
        title: 'E-Commerce & Product Brands',
        description:
          'Combining product ads, short-form creative visuals, and automated email follow-up to reach shoppers and encourage repeat orders.'
      },
      {
        id: 'stage_b2b',
        title: 'B2B Companies & Advisories',
        description:
          'Clear positioning, LinkedIn or search visibility, and fast lead routing for higher-value business services.'
      },
      {
        id: 'stage_startup',
        title: 'Startups & New Businesses',
        description:
          'Helping new founders test messaging, validate customer interest, and build reliable marketing foundations step by step.'
      }
    ]
  },
  trustTransparency: {
    enabled: true,
    eyebrow: 'How We Earn Trust',
    title: 'Clear Expectations. Honest Communication. Transparent Marketing.',
    subtitle:
      'Trust is built through clear scope, direct ownership, and honest reporting — never exaggerated claims.',
    closingNote:
      'Every partnership starts with clear documentation of what is included, what is separate, and how we will communicate progress.',
    ctaLabel: 'Explore Pricing Clarity',
    ctaTarget: 'pricing',
    pillars: [
      {
        id: 'tp_1',
        title: 'No Guaranteed Sales Myths',
        description:
          'Marketing outcomes depend on market demand, pricing, offer strength, and follow-up. We never make false guarantees of overnight revenue; we guarantee disciplined work and honest adjustments.'
      },
      {
        id: 'tp_2',
        title: 'Separate Management Fees & Ad Spend',
        description:
          'You pay advertising platforms (Meta, Google, LinkedIn, TikTok) directly from your own billing method. Our management fee is clearly stated upfront.'
      },
      {
        id: 'tp_3',
        title: 'Full Account Ownership',
        description:
          'Your ad accounts, analytics, creative assets, and audience data remain yours. You can log in and inspect spending and performance anytime.'
      },
      {
        id: 'tp_4',
        title: 'Plain-English Reporting',
        description:
          'We explain campaign numbers in clear everyday business language so you know what happened, why it matters, and what we are improving next.'
      },
      {
        id: 'tp_5',
        title: 'Honest Channel Recommendations',
        description:
          'If a particular platform or service is not right for your current stage or budget, we will tell you honestly instead of upselling unnecessary work.'
      },
      {
        id: 'tp_6',
        title: 'Flexible Month-to-Month Clarity',
        description:
          'We aim to earn continued trust every month through clear communication and steady attention rather than locking you into rigid long-term contracts.'
      }
    ]
  },
  whatToExpect: {
    enabled: true,
    eyebrow: 'Client Experience',
    title: 'What Can You Expect From Working With Us?',
    subtitle:
      'Before starting any partnership, you deserve a straightforward picture of how day-to-day collaboration works.',
    honestNote:
      'While we bring structured strategy, creative preparation, and continuous tracking, final commercial outcomes also depend on your product pricing, website clarity, market demand, and how promptly inquiries are handled.',
    points: [
      {
        id: 'wte_1',
        title: 'Structured Discovery Call',
        description: 'We review your business, existing marketing, goals, and budget before suggesting any package.'
      },
      {
        id: 'wte_2',
        title: 'Clear Written Scope',
        description: 'Deliverables, timelines, and management fees are confirmed clearly in writing before work begins.'
      },
      {
        id: 'wte_3',
        title: 'Clean Tracking Setup',
        description: 'We ensure forms, inquiries, or store purchases are properly tracked so decisions rely on real data.'
      },
      {
        id: 'wte_4',
        title: 'Direct Communication',
        description: 'You can reach our team directly via email or WhatsApp for straightforward updates without agency runaround.'
      },
      {
        id: 'wte_5',
        title: 'Scheduled Performance Reviews',
        description: 'You receive clear summaries showing budget spent, leads or actions generated, and upcoming adjustments.'
      },
      {
        id: 'wte_6',
        title: 'Ongoing Refinements',
        description: 'Campaigns are monitored regularly so weak ads are replaced and promising angles get room to perform.'
      }
    ]
  },
  pricingClarity: {
    includedTitle: "What's Included in Management Packages",
    includedItems: [
      'Strategy planning & audience direction tailored to your offer',
      'Campaign setup, ad structure, and targeting configuration',
      'Ad copywriting and custom creatives as specified in your tier',
      'Conversion tracking & analytics review support',
      'Ongoing bid/budget pacing and creative optimization',
      'Plain-language reporting and strategy reviews'
    ],
    notIncludedTitle: "What's Paid Separately / Not Included",
    notIncludedItems: [
      'Direct advertising spend paid to Meta, Google, TikTok, or LinkedIn',
      'Third-party software subscriptions (CRM, Shopify, Klaviyo, Mailchimp)',
      'External AI usage/API tokens unless specified in a custom agreement',
      'Physical product photography or on-location video shoots',
      'Full custom website rebuilds unless scoped separately'
    ],
    adSpendExplainerTitle: 'Advertising Budget vs. Management Fee — Explained Simply',
    adSpendExplainerBody:
      'Many business owners ask whether our monthly fee includes the cost of running ads on Google or Facebook. Keeping them separate protects your transparency and budget control:',
    managementFeeExplainer:
      'This pays Telca Marketing for research, strategy, ad creation, conversion tracking setup, daily monitoring, and ongoing campaign optimization.',
    adBudgetExplainer:
      'This is the money paid directly to Meta, Google, LinkedIn, or TikTok to display your ads. You stay in control of your card, billing limits, and pause access at all times.'
  },
  consultationOffer: {
    enabled: true,
    eyebrow: 'Start With Clarity',
    title: "Not Sure Where to Start? Let's Talk About Your Business.",
    subtitle:
      'Book a free 30-minute consultation to talk through your goals, existing marketing challenges, and which practical next steps make the most sense for your business.',
    ctaLabel: 'Book Your Free Consultation',
    ctaTarget: 'consultation',
    reassuranceNote: 'Zero obligation and zero high-pressure sales scripts — just an honest conversation about your business.',
    points: [
      'Discuss your products, target customers, and growth priorities in plain language.',
      'Get honest feedback on whether Paid Ads, Creative, Social Media, Email, or Automation makes sense right now.',
      'Understand realistic budget expectations (including both ad spend and management scope) before making any commitment.'
    ]
  },
  businessAuditOffer: {
    enabled: true,
    eyebrow: 'Complimentary Review',
    title: 'Get a Clearer Picture of Your Current Marketing.',
    subtitle:
      'Already running ads or managing social profiles, but unsure why inquiries are slow? Request a complimentary Marketing Review to spot clear gaps and opportunities.',
    ctaLabel: 'Request Free Business Audit',
    ctaTarget: 'audit',
    whatWeReview: [
      'Clarity of your current website or landing page messaging for first-time visitors',
      'Public social media profile consistency and positioning',
      'High-level ad structure or lead-capture flow bottlenecks you share with us',
      'Practical recommendations for clearer next steps'
    ],
    scopeLimitationsTitle: 'Clear Scope & Limitations',
    scopeLimitations: [
      'This review provides a focused high-level assessment and practical observations — not a full campaign rebuild or paid setup.',
      'Deep technical website coding, multi-month content creation, or live ad management require an approved service scope.',
      'Reviews are prepared based on publicly visible assets and the business context you provide in the form.'
    ]
  },
  verifiedProof: {
    enabled: true,
    eyebrow: 'Integrity & Credibility',
    title: 'Verified Client Work & Our Standards',
    subtitle:
      'We only publish real client reviews, case studies, or credentials after formal client verification and written permission.',
    emptyStateTitle: 'Committed to Real Proof — Never Placeholder Praise',
    emptyStateBody:
      'You will never see invented five-star quotes, fabricated logos, or made-up revenue claims here. As client partnerships authorize public sharing, verified feedback and documented case studies appear in this space. Until then, explore our transparent strategy concepts in Our Work or speak with us directly.',
    ctaLabel: 'View Concept Frameworks',
    ctaTarget: 'work',
    items: []
  },
  aboutContent: {
    heroHeadline: 'Your Growth Is Our Focus.',
    heroSubheadline:
      'Telca Marketing helps growing and established businesses across the US, UK, UAE, Australia, and international markets build clearer, more structured digital marketing — without technical jargon or empty promises.',
    whoWeAreTitle: 'A Straightforward Partner Built Around Real Business Needs',
    whoWeAreParagraphs: [
      'Many business owners find digital marketing frustrating because it is often presented either as confusing technical jargon or flashy visuals that do not actually bring in inquiries.',
      'Telca Marketing was created to provide a clear, dependable alternative: combining practical strategy, direct creative messaging, and organized follow-up automation so marketing genuinely supports your business goals.'
    ],
    missionStatement:
      'We help businesses attract the right audience, generate quality inquiries, support sales growth, and organize their marketing operations through planned advertising, clear creative content, and practical automation.',
    philosophyTitle: 'Our Marketing Philosophy',
    philosophyBody:
      'Strategy should always come before spending. Whether you invest $300 or $10,000 a month in advertising, your audience, message, tracking, and follow-up process should be clear before a campaign goes live.'
  },
  resourcesContent: {
    headerEyebrow: 'Marketing Education & Guides',
    headerTitle: 'Learn How Digital Marketing Works — Without the Jargon.',
    headerSubtitle:
      'Practical guides, platform comparisons, and clear answers to the most common questions business owners ask before investing in marketing.',
    comparisonTitle: 'Meta Ads vs. Google Ads — Which Fits Your Business?',
    comparisonSubtitle:
      'One of the first decisions for most businesses is choosing where to advertise first. Here is a simple way to compare both platforms.',
    metaAdsSummary: {
      bestFor: 'Visual products, lifestyle services, new offers, and reaching buyers before they actively search.',
      howItWorks: 'Places image and short video ads inside Facebook and Instagram feeds while people browse.',
      whenToChoose: 'Choose Meta Ads when customers recognize a need once they see a clear visual or relatable offer.'
    },
    googleAdsSummary: {
      bestFor: 'High-intent services (clinics, legal, B2B, trades) and buyers actively searching for specific solutions right now.',
      howItWorks: 'Displays your business in Google Search results the moment someone types what you provide.',
      whenToChoose: 'Choose Google Ads when customers already know what they need and are comparing providers on Google.'
    }
  },
  homepageFaqLimit: 4,
  faqs: [
    {
      id: 'faq_1',
      category: 'General',
      showOnHome: true,
      question: '1. Why is digital marketing important for my business?',
      answer:
        'Digital marketing helps potential customers discover your business online, understand what you offer, and contact or buy from you — instead of relying only on word-of-mouth or chance visibility.'
    },
    {
      id: 'faq_2',
      category: 'General',
      showOnHome: true,
      question: '2. I have never done paid advertising before — where should I start?',
      answer:
        'Start with clarity, not spending. Begin with a single core offer, identify who needs it most, and book a free consultation with us so we can recommend one practical starting channel aligned with your budget.'
    },
    {
      id: 'faq_3',
      category: 'Pricing & Budgets',
      showOnHome: true,
      question: '3. How much budget do I need to start marketing?',
      answer:
        'Your total monthly cost has two separate parts: our management fee (starting from $199–$349 depending on the service) and the advertising budget paid directly to platforms like Meta or Google. Many businesses begin comfortably with a focused test budget rather than spending heavily upfront.'
    },
    {
      id: 'faq_4',
      category: 'Pricing & Budgets',
      showOnHome: true,
      question: '4. Is advertising spend included in your service fee?',
      answer:
        'No. Advertising spend is paid directly from your own billing method to Meta, Google, TikTok, or LinkedIn. Our fee covers strategy, creative work, tracking setup, and continuous campaign management.'
    },
    {
      id: 'faq_5',
      category: 'Expectations',
      showOnHome: false,
      question: '5. How long does it take to see results from marketing?',
      answer:
        'Paid advertising typically starts gathering clicks and inquiry data within the first few weeks, while stronger optimization takes consistent testing over 60–90 days. Organic social media and brand recognition build steadily over a longer period.'
    },
    {
      id: 'faq_6',
      category: 'Expectations',
      showOnHome: false,
      question: '6. Can you guarantee leads or sales?',
      answer:
        'No ethical marketing agency can guarantee exact sales figures because conversions also depend on your pricing, market competition, website experience, and follow-up speed. What we do guarantee is disciplined campaign structure, transparent reporting, and continuous optimization based on real data.'
    },
    {
      id: 'faq_7',
      category: 'Strategy & Channels',
      showOnHome: false,
      question: "7. Which platform is better for my business — Meta Ads or Google Ads?",
      answer:
        'Google Ads works best when people are already searching for what you sell (for example, urgent services or specific solutions). Meta Ads (Facebook & Instagram) works well for showing visual products or offers to interested audiences who were not actively searching yet.'
    },
    {
      id: 'faq_8',
      category: 'Strategy & Channels',
      showOnHome: false,
      question: '8. Do I need all marketing services at once?',
      answer:
        'Not at all. In fact, starting with one or two focused services that match your immediate goal is usually smarter than spreading budget across every channel.'
    },
    {
      id: 'faq_9',
      category: 'General',
      showOnHome: false,
      question: "9. What happens if I don't know which service my business needs?",
      answer:
        'That is completely normal. You can book a free 30-minute consultation where we listen to your business goals and give you an honest recommendation on where to focus first.'
    },
    {
      id: 'faq_10',
      category: 'Expectations',
      showOnHome: false,
      question: '10. Will I understand what you are doing with my campaigns?',
      answer:
        'Yes. We explain our plans, metrics, and changes in plain English without confusing jargon, and you maintain direct access to your own ad accounts at all times.'
    },
    {
      id: 'faq_11',
      category: 'General',
      showOnHome: false,
      question: '11. What makes Telca Marketing different from random freelancers or other agencies?',
      answer:
        'We combine clear strategy planning before spending, transparent separation of fees and ad budget, direct account ownership, and practical follow-up systems — without aggressive sales tactics or fake promises.'
    },
    {
      id: 'faq_12',
      category: 'General',
      showOnHome: false,
      question: '12. How do I get started with Telca Marketing?',
      answer:
        'Click "Book a Free Consultation" or "Request Free Audit" anywhere on the site, or send us a message on WhatsApp. After a quick review, we schedule a brief call to discuss practical next steps.'
    }
  ]
};
