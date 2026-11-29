import type { Schema, Struct } from '@strapi/strapi';

export interface ElementsCapabilityCard extends Struct.ComponentSchema {
  collectionName: 'components_elements_capability_cards';
  info: {
    description: 'Manufacturing capability or engineering competency';
    displayName: 'Capability Card';
    icon: 'cog';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'>;
    number: Schema.Attribute.String;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ElementsClientLogoItem extends Struct.ComponentSchema {
  collectionName: 'components_elements_client_logo_items';
  info: {
    description: 'Client logo entry with dimensions and industry';
    displayName: 'Client Logo Item';
    icon: 'picture';
  };
  attributes: {
    alt: Schema.Attribute.String;
    displayOrder: Schema.Attribute.Integer;
    height: Schema.Attribute.Integer;
    industry: Schema.Attribute.String;
    logo: Schema.Attribute.Media<'images'>;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    row: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<1>;
    slug: Schema.Attribute.String & Schema.Attribute.Required;
    width: Schema.Attribute.Integer;
  };
}

export interface ElementsCompanyValueItem extends Struct.ComponentSchema {
  collectionName: 'components_elements_company_value_items';
  info: {
    description: 'Value strip item in About section';
    displayName: 'Company Value Item';
    icon: 'shield';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    icon: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ElementsContactDetail extends Struct.ComponentSchema {
  collectionName: 'components_elements_contact_details';
  info: {
    description: 'Corporate telephone, email, or facility coordinates';
    displayName: 'Contact Detail';
    icon: 'phone';
  };
  attributes: {
    href: Schema.Attribute.String;
    icon: Schema.Attribute.String;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    value: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ElementsCta extends Struct.ComponentSchema {
  collectionName: 'components_elements_ctas';
  info: {
    description: 'Call to action button or link';
    displayName: 'Call To Action';
    icon: 'cursor';
  };
  attributes: {
    isExternal: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    label: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Request a Quote'>;
    url: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'/contact'>;
    variant: Schema.Attribute.Enumeration<['primary', 'secondary', 'outline']> &
      Schema.Attribute.DefaultTo<'primary'>;
  };
}

export interface ElementsEditorialStatement extends Struct.ComponentSchema {
  collectionName: 'components_elements_editorial_statements';
  info: {
    description: 'Purpose, Vision, Mission, or Values card';
    displayName: 'Editorial Statement';
    icon: 'quote';
  };
  attributes: {
    icon: Schema.Attribute.String;
    isHighlighted: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    lines: Schema.Attribute.JSON;
    text: Schema.Attribute.Text;
  };
}

export interface ElementsEngineeringBenefit extends Struct.ComponentSchema {
  collectionName: 'components_elements_engineering_benefits';
  info: {
    description: 'Benefit card in Why Choose section';
    displayName: 'Engineering Benefit';
    icon: 'check';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    icon: Schema.Attribute.String;
    sortOrder: Schema.Attribute.Integer;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ElementsEngineeringValue extends Struct.ComponentSchema {
  collectionName: 'components_elements_engineering_values';
  info: {
    description: 'Value strip item with icon and 2-line label';
    displayName: 'Engineering Value Item';
    icon: 'check';
  };
  attributes: {
    iconName: Schema.Attribute.String;
    line1: Schema.Attribute.String & Schema.Attribute.Required;
    line2: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ElementsFinalCtaHighlight extends Struct.ComponentSchema {
  collectionName: 'components_elements_final_cta_highlights';
  info: {
    description: 'Support highlight item below final CTA';
    displayName: 'Final CTA Highlight';
    icon: 'check';
  };
  attributes: {
    description: Schema.Attribute.String & Schema.Attribute.Required;
    icon: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ElementsFooterColumn extends Struct.ComponentSchema {
  collectionName: 'components_elements_footer_columns';
  info: {
    description: 'Categorized footer link list';
    displayName: 'Footer Column';
    icon: 'bulletList';
  };
  attributes: {
    links: Schema.Attribute.Component<'elements.nav-item', true>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ElementsHeroCapability extends Struct.ComponentSchema {
  collectionName: 'components_elements_hero_capabilities';
  info: {
    description: 'Quick link strip item on hero slide';
    displayName: 'Hero Capability';
    icon: 'bulletList';
  };
  attributes: {
    href: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'/products'>;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ElementsHeroSlide extends Struct.ComponentSchema {
  collectionName: 'components_elements_hero_slides';
  info: {
    description: 'Rotating homepage banner slide';
    displayName: 'Hero Slide';
    icon: 'picture';
  };
  attributes: {
    badgeSubtitle: Schema.Attribute.String;
    badgeTitle: Schema.Attribute.String;
    badgeUrl: Schema.Attribute.String;
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    desktopImage: Schema.Attribute.Media<'images'>;
    eyebrow: Schema.Attribute.String;
    index: Schema.Attribute.String;
    mobileImage: Schema.Attribute.Media<'images'>;
    primaryCta: Schema.Attribute.Component<'elements.cta', false>;
    secondaryCta: Schema.Attribute.Component<'elements.cta', false>;
    sideCaption: Schema.Attribute.String;
    sideLabels: Schema.Attribute.JSON;
    titleHighlight: Schema.Attribute.String;
    titleLine1: Schema.Attribute.String & Schema.Attribute.Required;
    titleLine2: Schema.Attribute.String;
    video: Schema.Attribute.Media<'videos'>;
  };
}

export interface ElementsIndustryItem extends Struct.ComponentSchema {
  collectionName: 'components_elements_industry_items';
  info: {
    description: 'Industry served card';
    displayName: 'Industry Item';
    icon: 'briefcase';
  };
  attributes: {
    applications: Schema.Attribute.JSON;
    heroImage: Schema.Attribute.Media<'images'>;
    icon: Schema.Attribute.String;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    relatedProducts: Schema.Attribute.JSON;
    relatedSolutions: Schema.Attribute.JSON;
    shortDescription: Schema.Attribute.Text;
    slug: Schema.Attribute.String & Schema.Attribute.Required;
    sortOrder: Schema.Attribute.Integer;
    thumbnail: Schema.Attribute.Media<'images'>;
  };
}

export interface ElementsIndustryTrustPoint extends Struct.ComponentSchema {
  collectionName: 'components_elements_industry_trust_points';
  info: {
    description: 'Trust strip point in industries section';
    displayName: 'Industry Trust Point';
    icon: 'award';
  };
  attributes: {
    icon: Schema.Attribute.String;
    label: Schema.Attribute.String;
    stat: Schema.Attribute.String;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface ElementsMachineryCategory extends Struct.ComponentSchema {
  collectionName: 'components_elements_machinery_categories';
  info: {
    description: 'Category showcase card in Our Machinery Range';
    displayName: 'Machinery Category Card';
    icon: 'cube';
  };
  attributes: {
    ctaText: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Explore Range'>;
    description: Schema.Attribute.Text;
    href: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'/products'>;
    image: Schema.Attribute.Media<'images'>;
    items: Schema.Attribute.JSON;
    number: Schema.Attribute.String;
    order: Schema.Attribute.Integer;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ElementsNavItem extends Struct.ComponentSchema {
  collectionName: 'components_elements_nav_items';
  info: {
    description: 'Navigation menu link';
    displayName: 'Navigation Item';
    icon: 'link';
  };
  attributes: {
    href: Schema.Attribute.String & Schema.Attribute.Required;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    order: Schema.Attribute.Integer;
  };
}

export interface ElementsProcessStep extends Struct.ComponentSchema {
  collectionName: 'components_elements_process_steps';
  info: {
    description: 'Turnkey engineering lifecycle phase or operational step';
    displayName: 'Process Step';
    icon: 'arrowRight';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    icon: Schema.Attribute.String;
    stepNumber: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ElementsProductVariant extends Struct.ComponentSchema {
  collectionName: 'components_elements_product_variants';
  info: {
    description: 'Machine spout configuration or operational model variant';
    displayName: 'Product Variant';
    icon: 'layer';
  };
  attributes: {
    capacityBph: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images'>;
    spoutCount: Schema.Attribute.Integer;
    valveSizes: Schema.Attribute.String;
    variantName: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ElementsRightAdvantage extends Struct.ComponentSchema {
  collectionName: 'components_elements_right_advantages';
  info: {
    description: 'Advantage item in Why Choose section';
    displayName: 'Right Column Advantage';
    icon: 'bulletList';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    icon: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ElementsSocialLink extends Struct.ComponentSchema {
  collectionName: 'components_elements_social_links';
  info: {
    description: 'Official corporate social profile link';
    displayName: 'Social Link';
    icon: 'share';
  };
  attributes: {
    label: Schema.Attribute.String;
    platform: Schema.Attribute.Enumeration<
      ['linkedin', 'youtube', 'instagram', 'facebook', 'twitter']
    > &
      Schema.Attribute.Required;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ElementsSpecRow extends Struct.ComponentSchema {
  collectionName: 'components_elements_spec_rows';
  info: {
    description: 'Technical engineering parameter and value';
    displayName: 'Specification Row';
    icon: 'bulletList';
  };
  attributes: {
    notes: Schema.Attribute.String;
    parameter: Schema.Attribute.String & Schema.Attribute.Required;
    standard: Schema.Attribute.String;
    value: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ElementsStatItem extends Struct.ComponentSchema {
  collectionName: 'components_elements_stat_items';
  info: {
    description: 'Numeric telemetry or achievement metric';
    displayName: 'Stat Item';
    icon: 'chartBubble';
  };
  attributes: {
    labelLine1: Schema.Attribute.String & Schema.Attribute.Required;
    labelLine2: Schema.Attribute.String;
    numericTarget: Schema.Attribute.Integer;
    staticValue: Schema.Attribute.String;
    suffix: Schema.Attribute.String;
  };
}

export interface ElementsTurnkeyCtaPoint extends Struct.ComponentSchema {
  collectionName: 'components_elements_turnkey_cta_points';
  info: {
    description: 'Bottom strip trust point in turnkey section';
    displayName: 'Turnkey CTA Point';
    icon: 'bulletList';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    icon: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ElementsTurnkeyShowcase extends Struct.ComponentSchema {
  collectionName: 'components_elements_turnkey_showcases';
  info: {
    description: 'Plant showcase card in Turnkey section';
    displayName: 'Turnkey Solution Showcase';
    icon: 'layer';
  };
  attributes: {
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images'>;
    number: Schema.Attribute.String;
    slug: Schema.Attribute.String & Schema.Attribute.Required;
    systems: Schema.Attribute.JSON;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ElementsValuePillar extends Struct.ComponentSchema {
  collectionName: 'components_elements_value_pillars';
  info: {
    description: 'Founder section pillar';
    displayName: 'Value Pillar';
    icon: 'star';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    icon: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsAboutSection extends Struct.ComponentSchema {
  collectionName: 'components_sections_about_sections';
  info: {
    description: 'Comprehensive editorial about section on homepage';
    displayName: 'About Section';
    icon: 'file';
  };
  attributes: {
    capabilities: Schema.Attribute.Component<'elements.capability-card', true>;
    ctaPrimary: Schema.Attribute.Component<'elements.cta', false>;
    ctaSecondary: Schema.Attribute.Component<'elements.cta', false>;
    description: Schema.Attribute.Text;
    eyebrow: Schema.Attribute.String;
    founderAuthor: Schema.Attribute.String;
    founderDesignation: Schema.Attribute.String;
    founderQuote: Schema.Attribute.Text;
    founderVideoStoryDuration: Schema.Attribute.String;
    founderVideoStoryLabel: Schema.Attribute.String;
    founderVideoStoryUrl: Schema.Attribute.String;
    headingHighlight: Schema.Attribute.String;
    headingPart1: Schema.Attribute.String;
    headingPart2: Schema.Attribute.String;
    headingPart3: Schema.Attribute.String;
    heroImage: Schema.Attribute.Media<'images'>;
    metrics: Schema.Attribute.Component<'elements.stat-item', true>;
    statements: Schema.Attribute.Component<
      'elements.editorial-statement',
      true
    >;
    tagline: Schema.Attribute.JSON;
    valueStrip: Schema.Attribute.Component<'elements.company-value-item', true>;
  };
}

export interface SectionsClientsMarquee extends Struct.ComponentSchema {
  collectionName: 'components_sections_clients_marquees';
  info: {
    description: 'Dual-row client logo marquee';
    displayName: 'Client Logo Marquee Section';
    icon: 'carousel';
  };
  attributes: {
    clientLogos: Schema.Attribute.Component<'elements.client-logo-item', true>;
    eyebrow: Schema.Attribute.String;
    supportingText: Schema.Attribute.String;
  };
}

export interface SectionsFinalCtaSection extends Struct.ComponentSchema {
  collectionName: 'components_sections_final_cta_sections';
  info: {
    description: 'Full-width closing call to action';
    displayName: 'Final CTA Section';
    icon: 'paperPlane';
  };
  attributes: {
    backgroundImage: Schema.Attribute.Media<'images'>;
    description: Schema.Attribute.Text;
    eyebrow: Schema.Attribute.String;
    heading: Schema.Attribute.String;
    headingHighlight: Schema.Attribute.String;
    highlights: Schema.Attribute.Component<
      'elements.final-cta-highlight',
      true
    >;
    primaryCta: Schema.Attribute.Component<'elements.cta', false>;
    secondaryCta: Schema.Attribute.Component<'elements.cta', false>;
  };
}

export interface SectionsFounderSection extends Struct.ComponentSchema {
  collectionName: 'components_sections_founder_sections';
  info: {
    description: 'Founder story, portrait, quote and leadership pillars';
    displayName: 'Founder Section';
    icon: 'user';
  };
  attributes: {
    cta: Schema.Attribute.Component<'elements.cta', false>;
    eyebrow: Schema.Attribute.String;
    founderImage: Schema.Attribute.Media<'images'>;
    heading: Schema.Attribute.String;
    headingHighlight: Schema.Attribute.String;
    metrics: Schema.Attribute.Component<'elements.stat-item', true>;
    paragraphs: Schema.Attribute.JSON;
    quoteAuthor: Schema.Attribute.String;
    quoteDesignation: Schema.Attribute.String;
    quoteText: Schema.Attribute.Text;
    taglineLine1: Schema.Attribute.String;
    taglineLine2: Schema.Attribute.String;
    valuePillars: Schema.Attribute.Component<'elements.value-pillar', true>;
  };
}

export interface SectionsIndustriesSection extends Struct.ComponentSchema {
  collectionName: 'components_sections_industries_sections';
  info: {
    description: 'Industries We Serve catalogue and trust strip';
    displayName: 'Industries Section';
    icon: 'dashboard';
  };
  attributes: {
    accentScript: Schema.Attribute.String;
    cta: Schema.Attribute.Component<'elements.cta', false>;
    description: Schema.Attribute.Text;
    eyebrow: Schema.Attribute.String;
    heading: Schema.Attribute.String;
    headingHighlight: Schema.Attribute.String;
    heroVisual: Schema.Attribute.Media<'images'>;
    heroVisualTagline: Schema.Attribute.JSON;
    industries: Schema.Attribute.Component<'elements.industry-item', true>;
    trustPoints: Schema.Attribute.Component<
      'elements.industry-trust-point',
      true
    >;
  };
}

export interface SectionsMachineryRange extends Struct.ComponentSchema {
  collectionName: 'components_sections_machinery_ranges';
  info: {
    description: 'Our Product Range carousel and engineering value strip';
    displayName: 'Machinery Range Section';
    icon: 'grid';
  };
  attributes: {
    categories: Schema.Attribute.Component<'elements.machinery-category', true>;
    cta: Schema.Attribute.Component<'elements.cta', false>;
    eyebrow: Schema.Attribute.String;
    headingHighlight: Schema.Attribute.String;
    headingPart1: Schema.Attribute.String;
    headingPart2: Schema.Attribute.String;
    leftDescription: Schema.Attribute.Text;
    stats: Schema.Attribute.Component<'elements.stat-item', true>;
    supportingCopy: Schema.Attribute.Text;
    values: Schema.Attribute.Component<'elements.engineering-value', true>;
    watermark: Schema.Attribute.String;
  };
}

export interface SectionsTurnkeySection extends Struct.ComponentSchema {
  collectionName: 'components_sections_turnkey_sections';
  info: {
    description: 'From Concept to Complete Plant 6-stage journey & showcases';
    displayName: 'Turnkey Solutions Section';
    icon: 'server';
  };
  attributes: {
    capabilities: Schema.Attribute.Component<'elements.capability-card', true>;
    ctaPrimary: Schema.Attribute.Component<'elements.cta', false>;
    ctaSecondary: Schema.Attribute.Component<'elements.cta', false>;
    ctaStripButton: Schema.Attribute.Component<'elements.cta', false>;
    ctaStripPoints: Schema.Attribute.Component<
      'elements.turnkey-cta-point',
      true
    >;
    description: Schema.Attribute.Text;
    eyebrow: Schema.Attribute.String;
    heading: Schema.Attribute.String;
    headingHighlight: Schema.Attribute.String;
    heroVisual: Schema.Attribute.Media<'images'>;
    projectStages: Schema.Attribute.Component<'elements.process-step', true>;
    solutions: Schema.Attribute.Component<'elements.turnkey-showcase', true>;
  };
}

export interface SectionsWhyChooseSection extends Struct.ComponentSchema {
  collectionName: 'components_sections_why_choose_sections';
  info: {
    description: 'Why Choose R.S. Enterprises section';
    displayName: 'Why Choose Section';
    icon: 'thumbUp';
  };
  attributes: {
    advantages: Schema.Attribute.Component<'elements.right-advantage', true>;
    benefits: Schema.Attribute.Component<'elements.engineering-benefit', true>;
    ctaBandDescription: Schema.Attribute.Text;
    ctaBandEyebrow: Schema.Attribute.String;
    ctaBandHeading: Schema.Attribute.String;
    ctaBandPrimaryCta: Schema.Attribute.Component<'elements.cta', false>;
    ctaBandSecondaryCta: Schema.Attribute.Component<'elements.cta', false>;
    ctaBandTrustPoints: Schema.Attribute.JSON;
    ctaBandVisual: Schema.Attribute.Media<'images'>;
    description: Schema.Attribute.Text;
    eyebrow: Schema.Attribute.String;
    heading: Schema.Attribute.String;
    headingHighlight: Schema.Attribute.String;
    machineryVisual: Schema.Attribute.Media<'images'>;
    rightColumnEyebrow: Schema.Attribute.String;
  };
}

export interface SharedFaqItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_faq_items';
  info: {
    description: 'Question and answer pair for machine and blog FAQ sections';
    displayName: 'FAQ Item';
    icon: 'question';
  };
  attributes: {
    answer: Schema.Attribute.Text & Schema.Attribute.Required;
    question: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    description: 'Search engine optimization and social sharing metadata';
    displayName: 'SEO';
    icon: 'search';
  };
  attributes: {
    canonicalURL: Schema.Attribute.String;
    keywords: Schema.Attribute.Text;
    metaDescription: Schema.Attribute.Text & Schema.Attribute.Required;
    metaTitle: Schema.Attribute.String & Schema.Attribute.Required;
    ogImage: Schema.Attribute.Media<'images'>;
    preventIndexing: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'elements.capability-card': ElementsCapabilityCard;
      'elements.client-logo-item': ElementsClientLogoItem;
      'elements.company-value-item': ElementsCompanyValueItem;
      'elements.contact-detail': ElementsContactDetail;
      'elements.cta': ElementsCta;
      'elements.editorial-statement': ElementsEditorialStatement;
      'elements.engineering-benefit': ElementsEngineeringBenefit;
      'elements.engineering-value': ElementsEngineeringValue;
      'elements.final-cta-highlight': ElementsFinalCtaHighlight;
      'elements.footer-column': ElementsFooterColumn;
      'elements.hero-capability': ElementsHeroCapability;
      'elements.hero-slide': ElementsHeroSlide;
      'elements.industry-item': ElementsIndustryItem;
      'elements.industry-trust-point': ElementsIndustryTrustPoint;
      'elements.machinery-category': ElementsMachineryCategory;
      'elements.nav-item': ElementsNavItem;
      'elements.process-step': ElementsProcessStep;
      'elements.product-variant': ElementsProductVariant;
      'elements.right-advantage': ElementsRightAdvantage;
      'elements.social-link': ElementsSocialLink;
      'elements.spec-row': ElementsSpecRow;
      'elements.stat-item': ElementsStatItem;
      'elements.turnkey-cta-point': ElementsTurnkeyCtaPoint;
      'elements.turnkey-showcase': ElementsTurnkeyShowcase;
      'elements.value-pillar': ElementsValuePillar;
      'sections.about-section': SectionsAboutSection;
      'sections.clients-marquee': SectionsClientsMarquee;
      'sections.final-cta-section': SectionsFinalCtaSection;
      'sections.founder-section': SectionsFounderSection;
      'sections.industries-section': SectionsIndustriesSection;
      'sections.machinery-range': SectionsMachineryRange;
      'sections.turnkey-section': SectionsTurnkeySection;
      'sections.why-choose-section': SectionsWhyChooseSection;
      'shared.faq-item': SharedFaqItem;
      'shared.seo': SharedSeo;
    }
  }
}
