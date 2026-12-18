"use client";

import {
  RiArrowDownSLine,
  RiArrowLeftSLine,
  RiArrowRightSLine,
  RiArrowUpSLine,
} from "@remixicon/react";

import RowGrid, {
  GridItem,
  useVerticalBlockLayout,
} from "@/components/client/layout/RowGrid";
import Link from "@/components/ui/Link";
import { useMobile } from "@/hooks/use-mobile";
import { createArray } from "@/lib/client/create-array";
import Clickable from "@/ui/Clickable";

interface PaginationNavProps {
  currentPage: number;
  totalPages: number;
  basePath: string;
}

export default function PaginationNav({
  currentPage,
  totalPages,
  basePath,
}: PaginationNavProps) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  const isMobile = useMobile();
  const isVertical = useVerticalBlockLayout();

  if (isVertical) {
    if (totalPages < 2) return null;

    const pageHref = (page: number) =>
      page === 1 ? basePath : `${basePath}/page/${page}`;
    const linkClass =
      "inline-flex min-h-11 items-center gap-1 rounded border border-border px-3 hover:bg-muted";

    return (
      <nav
        aria-label="文章分页"
        className="flex flex-wrap items-center justify-center gap-3 pb-4"
      >
        {currentPage > 1 && (
          <Link href={pageHref(currentPage - 1)} className={linkClass}>
            <RiArrowLeftSLine aria-hidden="true" /> 上一页
          </Link>
        )}
        <div className="flex flex-wrap items-center justify-center gap-1">
          {pages
            .filter(
              (page) => page >= currentPage - 4 && page <= currentPage + 5,
            )
            .map((page) =>
              page === currentPage ? (
                <span
                  key={page}
                  aria-current="page"
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded bg-primary text-primary-foreground"
                >
                  {page}
                </span>
              ) : (
                <Link
                  key={page}
                  href={pageHref(page)}
                  aria-label={`第 ${page} 页`}
                  className={`${linkClass} min-w-11 justify-center`}
                >
                  {page}
                </Link>
              ),
            )}
        </div>
        {currentPage < totalPages && (
          <Link href={pageHref(currentPage + 1)} className={linkClass}>
            下一页 <RiArrowRightSLine aria-hidden="true" />
          </Link>
        )}
      </nav>
    );
  }

  return (
    <RowGrid className="text-2xl">
      <GridItem
        areas={[1]}
        mobileAreas={[1]}
        width={1}
        height={1 / 12}
        fixedHeight
        className="flex items-center justify-center bg-primary text-primary-foreground"
      >
        {currentPage > 1 ? (
          <Clickable>
            <Link
              href={
                currentPage === 2
                  ? `${basePath}`
                  : `${basePath}/page/${currentPage - 1}`
              }
            >
              {isMobile ? (
                <RiArrowLeftSLine size={"1.5em"} />
              ) : (
                <RiArrowUpSLine size={"1.5em"} />
              )}
            </Link>
          </Clickable>
        ) : (
          <Clickable disabled={true}>
            {isMobile ? (
              <RiArrowLeftSLine size={"1.5em"} />
            ) : (
              <RiArrowUpSLine size={"1.5em"} />
            )}
          </Clickable>
        )}
      </GridItem>
      {createArray(2, 11).map((pageNum) => (
        <GridItem
          key={pageNum}
          areas={[pageNum]}
          mobileAreas={[pageNum]}
          width={1}
          height={1 / 12}
          fixedHeight
          className="flex items-center justify-center"
        >
          {pages[totalPages - 1] && pages[currentPage - 1 + (pageNum - 6)] ? (
            <Clickable>
              <Link
                href={
                  currentPage - 6 + pageNum === 1
                    ? `${basePath}`
                    : `${basePath}/page/${currentPage - 6 + pageNum}`
                }
                className={
                  currentPage === currentPage - 6 + pageNum
                    ? "text-primary"
                    : ""
                }
              >
                {pages[currentPage - 1 + (pageNum - 6)]}
              </Link>
            </Clickable>
          ) : (
            <span className="text-muted-foreground">-</span>
          )}
        </GridItem>
      ))}
      <GridItem
        areas={[12]}
        mobileAreas={[12]}
        width={1}
        height={1 / 12}
        fixedHeight
        className="flex items-center justify-center bg-primary text-primary-foreground"
      >
        {currentPage === totalPages ? (
          <Clickable disabled={true}>
            {isMobile ? (
              <RiArrowRightSLine size={"1.5em"} />
            ) : (
              <RiArrowDownSLine size={"1.5em"} />
            )}
          </Clickable>
        ) : (
          <Clickable>
            <Link href={`${basePath}/page/${currentPage + 1}`}>
              {isMobile ? (
                <RiArrowRightSLine size={"1.5em"} />
              ) : (
                <RiArrowDownSLine size={"1.5em"} />
              )}
            </Link>
          </Clickable>
        )}
      </GridItem>
    </RowGrid>
  );
}
