/**
 * Idempotent Strapi 5 migration script for the 3 existing R.S. Enterprises blogs.
 * Preserves exact slugs, titles, SEO metadata, FAQs, comparison tables, and product relations.
 *
 * Usage (staging SQLite only — NEVER run against production without explicit approval):
 *   DATABASE_CLIENT=sqlite DATABASE_FILENAME=.tmp/staging.db node scripts/migrate-blogs.js
 */

const { createStrapi } = require('@strapi/strapi');

const BLOGS_TO_MIGRATE = [
  {
    slug: 'how-to-choose-cement-bag-packing-machine',
    title: 'How to Choose the Right Cement Bag Packing Machine for Your Manufacturing Plant',
    category: 'Cement & Bulk Packing',
    readTime: '7 min read',
    excerpt:
      'Selecting the right cement bag packing machine directly impacts plant dispatch speed, bag weight accuracy, and dust-free operation. Here is how plant engineers evaluate spout count, feeding technology, and upstream integration.',
    heroImageAlt: 'R.S. Enterprises Valve Type Cement Bag Packing Machine',
    authorName: 'R.S. Enterprises',
    body: [
      {
        type: 'heading',
        level: 2,
        children: [{ type: 'text', text: '1. Match Spout Configuration to Your Target Bags-Per-Hour (BPH)' }],
      },
      {
        type: 'paragraph',
        children: [
          {
            type: 'text',
            text: 'The first engineering decision when specifying a cement bagging machine is required hourly dispatch capacity. Undersizing creates truck-loading bottlenecks at the packing house, while oversizing increases capital cost and compressed air consumption unnecessarily.',
          },
        ],
      },
      {
        type: 'paragraph',
        children: [
          {
            type: 'text',
            text: 'R.S. Enterprises manufactures stationary impeller-based Valve Type Packers in three modular configurations so grinding units and clinker-packing plants can scale output cleanly:',
          },
        ],
      },
      {
        type: 'heading',
        level: 2,
        children: [{ type: 'text', text: '2. Why Impeller Valve Type Packers Are Standard for Cement' }],
      },
      {
        type: 'paragraph',
        children: [
          {
            type: 'text',
            text: 'Ordinary Portland Cement (OPC), Portland Pozzolana Cement (PPC), and fly ash are aerated, fine powders that flow rapidly when fluidized. A Valve Type Packer uses a high-speed rotating impeller inside a wear-resistant casing to propel material through the filling spout into a self-sealing valve bag.',
          },
        ],
      },
      {
        type: 'list',
        format: 'unordered',
        children: [
          { type: 'list-item', children: [{ type: 'text', text: 'Self-sealing valve bags eliminate downstream stitching or heat-sealing stations.' }] },
          { type: 'list-item', children: [{ type: 'text', text: 'Electronic load-cell weighing with coarse/fine cutoff maintains consistent 50 kg bag weights.' }] },
          { type: 'list-item', children: [{ type: 'text', text: 'Pneumatic bag clamping and automatic bag ejection reduce operator fatigue and spillage.' }] },
        ],
      },
      {
        type: 'heading',
        level: 2,
        children: [{ type: 'text', text: '3. Verify Upstream Silo, Aeration, and Weigh Feeder Integration' }],
      },
      {
        type: 'paragraph',
        children: [
          {
            type: 'text',
            text: 'Cement should feed from an Industrial Storage Silo (10–50 MT or larger plant silos) fitted with fluidizing aeration pads and level indicators, through a rotary airlock or controlled feeder into the packer surge bin. For blended cements or drymix formulations, an upstream Belt Weigh Feeder (5–80 TPH) ensures accurate proportioning before bagging.',
          },
        ],
      },
      {
        type: 'heading',
        level: 2,
        children: [{ type: 'text', text: '4. Evaluate Spare Parts Availability and Serviceability' }],
      },
      {
        type: 'paragraph',
        children: [
          {
            type: 'text',
            text: 'Cement is abrasive. Impeller blades, shaft seals, filling spouts, and pneumatic cylinders experience continuous wear. Always verify that OEM replacement parts—including hardened impeller blades, Festo/Shavo pneumatic valves, and calibrated load cells—are stocked by the manufacturer for rapid dispatch across India.',
          },
        ],
      },
    ],
    comparisonTables: [
      {
        afterHeading: '1. Match Spout Configuration to Your Target Bags-Per-Hour (BPH)',
        headers: ['Model', 'Spout Configuration', 'Output Capacity', 'Typical Plant Fit'],
        rows: [
          ['RSIP-001', 'Single Spout Valve Packer', '300 – 350 Bags / Hr', 'Mini cement plants, fly ash & putty units'],
          ['RSIP-001.2', 'Double Spout Valve Packer', '600 – 700 Bags / Hr', 'Mid-size cement & drymix bagging lines'],
          ['RSIP-001.3', 'Triple Spout Valve Packer', '900 – 1,050 Bags / Hr', 'High-throughput cement dispatch terminals'],
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the output capacity of a 2-spout cement bag packing machine?',
        answer:
          'A Double Spout Valve Type Packer (Model RSIP-001.2) typically delivers 600 to 700 bags per hour for standard 50 kg cement bags, depending on material aeration and operator bag-placement rhythm.',
      },
      {
        question: 'What bag type is used with a cement valve packer?',
        answer:
          'Valve-type cement packers use laminated or woven PP/HDPE valve bags or multi-wall kraft paper valve bags with an internal self-closing sleeve.',
      },
      {
        question: 'Can R.S. Enterprises supply a complete cement packing plant?',
        answer:
          'Yes. R.S. Enterprises engineers turnkey cement packing plants including silos, aeration systems, bucket elevators, valve packers, bag conveyors, and dust collection.',
      },
    ],
    relatedProductSlugs: ['valve-type-packer', 'industrial-silo'],
    relatedPostSlugs: ['open-mouth-packer-vs-valve-type-packer', 'types-of-powder-bag-packing-machines-applications'],
    seo: {
      metaTitle: 'How to Choose a Cement Bag Packing Machine | Engineering Guide | R.S. Enterprises',
      metaDescription:
        'Complete engineering guide to selecting a cement bag packing machine: spout capacity (300–1050 BPH), impeller vs screw feeding, load-cell accuracy, silo integration & dust control.',
      canonicalURL: 'https://www.rsesolution.com/blog/how-to-choose-cement-bag-packing-machine',
    },
  },
  {
    slug: 'open-mouth-packer-vs-valve-type-packer',
    title: 'Open Mouth Packer vs Valve Type Packer: Complete Comparison',
    category: 'Machine Comparisons',
    readTime: '6 min read',
    excerpt:
      'Choosing between an Open Mouth Bagging Machine and a Valve Type Packer is one of the most consequential decisions in bulk packaging. This technical comparison breaks down bag format, powder vs granular handling, speed, and total line cost.',
    heroImageAlt: 'R.S. Enterprises Open Mouth Bagging Machine',
    authorName: 'R.S. Enterprises',
    body: [
      {
        type: 'heading',
        level: 2,
        children: [{ type: 'text', text: '1. Core Architectural Difference: Bag Format & Sealing' }],
      },
      {
        type: 'paragraph',
        children: [
          {
            type: 'text',
            text: 'The fundamental difference lies in the bag itself. A Valve Type Packer fills pre-closed bags through a small corner valve sleeve; once filled and discharged, internal material pressure seals the valve shut.',
          },
        ],
      },
      {
        type: 'paragraph',
        children: [
          {
            type: 'text',
            text: 'An Open Mouth Packer fills bags that are completely open at the top. After weighing and release, the filled bag travels on a slat conveyor through an Industrial Bag Stitching Machine (such as the 81000 H4 / ST 1200/B3 double-row chain stitch system) or heat sealer to close the top.',
          },
        ],
      },
      {
        type: 'heading',
        level: 2,
        children: [{ type: 'text', text: '2. Side-by-Side Technical Comparison' }],
      },
      {
        type: 'heading',
        level: 2,
        children: [{ type: 'text', text: '3. When to Choose a Valve Type Packer' }],
      },
      {
        type: 'paragraph',
        children: [
          {
            type: 'text',
            text: 'Choose a Valve Type Packer when packing fine, aerated dry powders at high speed where dust control and palletizing neatness matter. Valve bags stack into compact, brick-like pallets without protruding stitched ears, making them standard for cement, wall putty, and gypsum.',
          },
        ],
      },
      {
        type: 'heading',
        level: 2,
        children: [{ type: 'text', text: '4. When to Choose an Open Mouth Packer' }],
      },
      {
        type: 'paragraph',
        children: [
          {
            type: 'text',
            text: 'Choose an Open Mouth Packer when handling granular materials, coarse blends (up to 2 mm particle size), or multi-product lines where open-mouth PP/HDPE bags are more economical or locally available.',
          },
        ],
      },
    ],
    comparisonTables: [
      {
        afterHeading: '2. Side-by-Side Technical Comparison',
        headers: ['Parameter', 'Valve Type Packer (RSIP-001 Series)', 'Open Mouth Packer (RSIPOM-001 Series)'],
        rows: [
          ['Bag Type', 'Self-sealing Valve Bag (PP/HDPE/Paper)', 'Open Mouth Bag (Woven PP, HDPE, Paper, Jute)'],
          ['Available Spouts', '1 Spout, 2 Spout, 3 Spout', 'Single Spout, Double Spout'],
          ['Output Capacity', '300–350 / 600–700 / 900–1,050 BPH', '240–300 / 480–600 BPH'],
          ['Filling Range', '20 – 50 kg', '20 – 50 kg'],
          ['Weighing Accuracy', 'Electronic Load Cell', '±0.5% Standard Deviation'],
          ['Best Materials', 'Cement, Fly Ash, Wall Putty, Gypsum', 'Ready Mix, Tile Adhesive, Fertilizers, Chemicals'],
          ['Post-Fill Closing', 'Self-sealing (No stitching needed)', 'Requires Bag Stitching Machine & Conveyor'],
        ],
      },
    ],
    faqs: [
      {
        question: 'Which is faster: an Open Mouth Packer or a Valve Type Packer?',
        answer:
          'Valve Type Packers generally achieve higher per-spout speeds (300–350 BPH per spout, up to 1,050 BPH on 3-spout models) compared to Open Mouth Packers (240–300 BPH single spout, 480–600 BPH double spout).',
      },
      {
        question: 'Do I need a stitching machine with an Open Mouth Packer?',
        answer:
          'Yes. Open-mouth bags require top closure after filling, typically via a heavy-duty bag stitching machine mounted over a synchronized slat conveyor.',
      },
    ],
    relatedProductSlugs: ['valve-type-packer', 'open-mouth-packer', 'stitching-machine'],
    relatedPostSlugs: ['how-to-choose-cement-bag-packing-machine', 'types-of-powder-bag-packing-machines-applications'],
    seo: {
      metaTitle: 'Open Mouth Packer vs Valve Type Packer | Complete Comparison | R.S. Enterprises',
      metaDescription:
        'Compare Open Mouth Packer vs Valve Type Packer: bag types, feeding mechanism, BPH output (240–1050 BPH), material suitability & stitching requirements for industrial plants.',
      canonicalURL: 'https://www.rsesolution.com/blog/open-mouth-packer-vs-valve-type-packer',
    },
  },
  {
    slug: 'types-of-powder-bag-packing-machines-applications',
    title: 'Different Types of Powder Bag Packing Machines and Their Applications',
    category: 'Powder Packaging Engineering',
    readTime: '7 min read',
    excerpt:
      'Not all industrial powders behave the same inside a hopper. Matching the feeding mechanism—impeller, twin screw, or net-weighing auger—to powder flowability prevents bridging, dust leakage, and weight drift.',
    heroImageAlt: 'R.S. Enterprises Twin Screw Powder Bag Packing Machine',
    authorName: 'R.S. Enterprises',
    body: [
      {
        type: 'heading',
        level: 2,
        children: [{ type: 'text', text: '1. Why Powder Flow Characteristics Dictate Machine Selection' }],
      },
      {
        type: 'paragraph',
        children: [
          {
            type: 'text',
            text: 'Industrial powders vary widely in bulk density, moisture sensitivity, particle size, and cohesiveness. Selecting the right powder bag packing machine means matching the feeder geometry to the powder behavior.',
          },
        ],
      },
      {
        type: 'heading',
        level: 2,
        children: [{ type: 'text', text: '2. Impeller Valve Type Packers (Aerated & Free-Flowing Powders)' }],
      },
      {
        type: 'paragraph',
        children: [
          {
            type: 'text',
            text: 'Impeller packers fluidize powder in a small chamber and fling it into a valve bag at high velocity. They are the workhorse for cement, fly ash, gypsum powder, and high-volume mineral powders where 300 to 1,050 bags/hour throughput is required.',
          },
        ],
      },
      {
        type: 'heading',
        level: 2,
        children: [{ type: 'text', text: '3. Twin Screw Packers (Cohesive & Non-Free-Flowing Powders)' }],
      },
      {
        type: 'paragraph',
        children: [
          {
            type: 'text',
            text: 'When powders contain polymers, cellulose ethers, or ultra-fine fillers—such as Wall Putty, Tile Adhesives, Skim Coats, and Specialty Chemical Powders—a Single Head Twin Screw Packer (Model RSSHTSG) uses positive-displacement dual augers to meter material steadily into 20–50 kg bags at 140–240 bags/hour with ±50–75 gm accuracy.',
          },
        ],
      },
      {
        type: 'heading',
        level: 2,
        children: [{ type: 'text', text: '4. Open Mouth & Screw Net Bagging Machines (20–50 kg Bulk Lines)' }],
      },
      {
        type: 'paragraph',
        children: [
          {
            type: 'text',
            text: 'For plants packing into open-mouth PP/HDPE bags, two proven architectures exist: gross-weighing Open Mouth Packers (RSIPOM-001 / RSIPOM-001.2, 240–600 BPH) and Screw Net Bagging Machines (RSSNB-001 / RSSNB-001.2, 240–600 BPH for 20–40 kg bags).',
          },
        ],
      },
    ],
    comparisonTables: [
      {
        afterHeading: '4. Open Mouth & Screw Net Bagging Machines (20–50 kg Bulk Lines)',
        headers: ['Machine Type', 'Target Materials', 'Output Range', 'Accuracy'],
        rows: [
          ['Valve Type Packer', 'Cement, Fly Ash, Gypsum, Putty', '300 – 1,050 BPH', 'Electronic Load Cell'],
          ['Twin Screw Packer (RSSHTSG)', 'Wall Putty, Tile Adhesive, Fine Chemicals', '140 – 240 BPH', '±50 – 75 gm'],
          ['Open Mouth Packer', 'Ready Mix, Chemicals, Fertilizers', '240 – 600 BPH', '±0.5% Std Dev'],
          ['Screw Net Bagging Machine', 'Free-flowing Powders, Minerals, Fertilizers', '240 – 600 BPH', '±50 – 75 gm'],
        ],
      },
    ],
    faqs: [
      {
        question: 'Which packing machine is best for wall putty and tile adhesive?',
        answer:
          'For cohesive, polymer-modified wall putty and tile adhesives, a Twin Screw Packer (RSSHTSG) or Valve Type Packer is preferred depending on formulation flowability and target BPH. For open-mouth bags, the RSIPOM-001 Open Mouth Packer is widely used.',
      },
      {
        question: 'Can one machine pack both cement and fly ash?',
        answer:
          'Yes. A Valve Type Packer is engineered to handle both cement and fly ash efficiently using electronic load-cell cutoff.',
      },
    ],
    relatedProductSlugs: ['twin-screw-packer', 'valve-type-packer', 'screw-net-bagging-machine'],
    relatedPostSlugs: ['how-to-choose-cement-bag-packing-machine', 'open-mouth-packer-vs-valve-type-packer'],
    seo: {
      metaTitle: 'Types of Powder Bag Packing Machines & Applications | R.S. Enterprises',
      metaDescription:
        'Guide to industrial powder bag packing machines: Impeller Valve Packers, Twin Screw Packers, Open Mouth Packers & Screw Net Weighers for wall putty, tile adhesive, fly ash, gypsum & chemicals.',
      canonicalURL: 'https://www.rsesolution.com/blog/types-of-powder-bag-packing-machines-applications',
    },
  },
];

async function main() {
  const app = await createStrapi({ distDir: './dist' }).load();
  try {
    const blogDocs = app.documents('api::blog-post.blog-post');
    const prodDocs = app.documents('api::product.product');
    const slugToDocId = new Map();

    // Pass 1: Create or update all 3 blog posts
    for (const item of BLOGS_TO_MIGRATE) {
      const existing = await blogDocs.findMany({ filters: { slug: item.slug }, limit: 1 });
      const relatedProducts = [];
      for (const pSlug of item.relatedProductSlugs) {
        const prods = await prodDocs.findMany({ filters: { slug: pSlug }, limit: 1 });
        if (prods[0]?.documentId) relatedProducts.push(prods[0].documentId);
      }

      const data = {
        title: item.title,
        slug: item.slug,
        excerpt: item.excerpt,
        category: item.category,
        readTime: item.readTime,
        heroImageAlt: item.heroImageAlt,
        authorName: item.authorName,
        body: item.body,
        comparisonTables: item.comparisonTables,
        faqs: item.faqs,
        relatedProducts,
        seo: item.seo,
      };

      let doc;
      if (existing.length > 0) {
        doc = await blogDocs.update({ documentId: existing[0].documentId, data, status: 'published' });
        console.log('Updated & published:', item.slug);
      } else {
        doc = await blogDocs.create({ data, status: 'published' });
        console.log('Created & published:', item.slug);
      }
      slugToDocId.set(item.slug, doc.documentId);
    }

    // Pass 2: Link relatedPosts self-relations
    for (const item of BLOGS_TO_MIGRATE) {
      const docId = slugToDocId.get(item.slug);
      const relatedPosts = item.relatedPostSlugs.map((s) => slugToDocId.get(s)).filter(Boolean);
      if (docId && relatedPosts.length > 0) {
        await blogDocs.update({ documentId: docId, data: { relatedPosts }, status: 'published' });
      }
    }
    console.log('Migration complete: 3 blogs published in Strapi.');
  } finally {
    await app.destroy();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
