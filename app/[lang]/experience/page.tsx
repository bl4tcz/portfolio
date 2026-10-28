import { redirect } from "next/navigation";

interface IRedirectPageProps {
  params: Promise<{ lang: string }>;
}

// The site is a single page now; keep old links working.
export default async function RedirectPage({ params }: IRedirectPageProps) {
  const { lang } = await params;
  redirect(`/${lang}#experience`);
}
