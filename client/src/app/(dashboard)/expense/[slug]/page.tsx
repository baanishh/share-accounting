import PageContent from "./_components/page-content";

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug: prtyId } = (await params) || "";

  return <PageContent prtyId={prtyId} />;
}
