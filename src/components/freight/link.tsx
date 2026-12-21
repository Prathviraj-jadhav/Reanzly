import Link from "next/link";
import type { ComponentProps } from "react";
import { freightHref } from "./routes";

type Props = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

export function FreightLink({ href, ...props }: Props) {
  return <Link href={freightHref(href)} {...props} />;
}
