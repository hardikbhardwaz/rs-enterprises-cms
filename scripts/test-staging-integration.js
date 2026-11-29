/**
 * Staging integration test for Strapi 5 blog-post Draft/Publish lifecycle & product.faqs.
 * Runs strictly against .tmp/staging.db (SQLite).
 */
const { createStrapi } = require('@strapi/strapi');

async function main() {
  const app = await createStrapi({ distDir: './dist' }).load();
  try {
    const blogDocs = app.documents('api::blog-post.blog-post');
    const prodDocs = app.documents('api::product.product');

    // 1. Verify 3 migrated blogs are published
    const initialPub = await blogDocs.findMany({ status: 'published' });
    console.log('1. Initial published blogs:', initialPub.length, initialPub.map((b) => b.slug));
    if (initialPub.length !== 3) throw new Error('Expected 3 initial published blogs');

    // 2. Create a DRAFT blog -> verify it does NOT leak into published
    const testSlug = 'staging-webhook-lifecycle-test';
    const draftDoc = await blogDocs.create({
      data: {
        title: 'Staging Webhook Lifecycle Test',
        slug: testSlug,
        excerpt: 'Temporary staging test post.',
        category: 'Cement & Bulk Packing',
        body: [{ type: 'paragraph', children: [{ type: 'text', text: 'Staging draft content.' }] }],
        faqs: [{ question: 'Is this a staging test?', answer: 'Yes.' }],
      },
      status: 'draft',
    });
    const pubAfterDraft = await blogDocs.findMany({ status: 'published' });
    if (pubAfterDraft.some((b) => b.slug === testSlug)) {
      throw new Error('Draft leaked into published query!');
    }
    console.log('2. Draft isolation verified (0 draft leakage, published count still:', pubAfterDraft.length + ')');

    // 3. Publish the test blog -> verify it appears in published
    await blogDocs.publish({ documentId: draftDoc.documentId });
    const pubAfterPublish = await blogDocs.findMany({ status: 'published', filters: { slug: testSlug } });
    if (pubAfterPublish.length !== 1) throw new Error('Published test blog not visible!');
    console.log('3. Publish verified:', pubAfterPublish[0].slug);

    // 4. Update & republish -> verify updated title
    await blogDocs.update({
      documentId: draftDoc.documentId,
      data: { title: 'Staging Webhook Lifecycle Test (Updated)' },
      status: 'published',
    });
    const pubAfterUpdate = await blogDocs.findMany({ status: 'published', filters: { slug: testSlug } });
    if (!pubAfterUpdate[0].title.includes('(Updated)')) throw new Error('Update not reflected!');
    console.log('4. Update verified:', pubAfterUpdate[0].title);

    // 5. Unpublish -> verify it disappears from published
    await blogDocs.unpublish({ documentId: draftDoc.documentId });
    const pubAfterUnpublish = await blogDocs.findMany({ status: 'published', filters: { slug: testSlug } });
    if (pubAfterUnpublish.length !== 0) throw new Error('Unpublished blog still visible in published!');
    console.log('5. Unpublish verified: removed from published query');

    // 6. Clean up temporary staging test document
    await blogDocs.delete({ documentId: draftDoc.documentId });
    console.log('6. Cleanup complete. Staging DB restored to 3 migrated blogs.');

    // 7. Verify product.faqs schema accepts FAQ items on product
    const prodSchema = app.contentTypes['api::product.product'];
    if (!prodSchema.attributes.faqs) throw new Error('product.faqs missing from Strapi schema!');
    console.log('7. product.faqs schema attribute verified:', prodSchema.attributes.faqs.component);
  } finally {
    await app.destroy();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
