import PageContent from "./_components/page-content";

export default async function Invoice({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug: ctr_id } = (await params) || "";

  return <PageContent ctrId={ctr_id} />;
}
