import type { Metadata } from "next";
import { WRAPPED_YEAR, parseBreads } from "./breads";
import Story from "./story";

const title = `Your ${WRAPPED_YEAR} Bread, Wrapped`;
const description =
  "A year of bread knowledge, analyzed far more closely than it deserved.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/wrapped" },
  openGraph: { type: "website", url: "/wrapped", title, description },
  twitter: { card: "summary", title, description },
};

export default async function WrappedPage({
  searchParams,
}: PageProps<"/wrapped">) {
  const { breads } = await searchParams;
  return <Story count={parseBreads(breads)} />;
}
