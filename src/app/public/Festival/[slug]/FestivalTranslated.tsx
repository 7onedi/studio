"use client";

import { useLanguage } from "@/app/providers/LanguageProvider";
import { ArticleBody } from '@blocks/ArticleBody';
import FestivalContributors from '@blocks/FestivalContributors';

function getLocalized(child: any, field: string, locale: string) {
  if (locale === 'uk') return child[field];
  return child[`${field}_${locale}`] || child[`${field}_en`] || child[field];
}

export function FestivalTranslatedTitle({ child }: { child: any }) {
  const { locale } = useLanguage();
  return <>{getLocalized(child, 'title', locale)}</>;
}

export function FestivalTranslatedBody({ child }: { child: any }) {
  const { locale } = useLanguage();
  const localized = getLocalized(child, 'body', locale);
  const body = localized?.blocks?.length ? localized : child.body;

  if (!body?.blocks?.length) return null;

  return <ArticleBody blocks={body.blocks as any[]} />;
}

export function FestivalTranslatedContributors({ child }: { child: any }) {
  const { locale } = useLanguage();
  const own = locale === 'uk' ? child.body : child[`body_${locale}`];
  const list = own?.contributors?.length
    ? own.contributors
    : child.body_en?.contributors;

  if (!list?.length) return null;

  return (
    <div className="mt-4 lg:mt-48">
      <FestivalContributors reviews={list} />
    </div>
  );
}