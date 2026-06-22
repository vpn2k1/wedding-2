import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { AdminConsole } from "@/app/components/admin-console";
import { copy, isLocale, pageMetadata } from "@/app/lib/content";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, "admin");
}

export default async function AdminPage({ params }: PageProps) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) notFound();
  const locale = localeParam;

  return (
    <main id="main-content">
      <section className="page-hero">
        <p className="section-kicker">CMS</p>
        <h1>{copy[locale].pages.admin.headline}</h1>
        <p>
          {locale === "en"
            ? "This demo uses localStorage for add, publish/draft toggle, and delete. Replace it with a CMS adapter for production content, media upload, roles, and audit logs."
            : "Bản demo dùng localStorage để thêm, đổi publish/draft và xoá. Khi production, thay bằng CMS adapter để quản lý nội dung, upload ảnh, phân quyền và audit log."}
        </p>
      </section>
      <section className="section-pad">
        <AdminConsole />
      </section>
    </main>
  );
}
