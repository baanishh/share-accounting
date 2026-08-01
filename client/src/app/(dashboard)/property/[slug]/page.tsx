import PageContent from "./_components/page-content";

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug: ctr_id } = (await params) || "";

  return <PageContent ctrId={ctr_id} />;
}
