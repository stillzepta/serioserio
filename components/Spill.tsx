"use client";

import Link from "next/link";
import {
  type ButtonHTMLAttributes,
  type ComponentProps,
  type MouseEventHandler,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";

type SpillVariant = "white" | "ink" | "coral" | "outline" | "text";

type SpillCommonProps = {
  children: ReactNode;
  variant?: SpillVariant;
  arrow?: string;
  showArrow?: boolean;
  loading?: boolean;
  success?: boolean;
  className?: string;
};

type SpillLinkProps = SpillCommonProps &
  Omit<ComponentProps<typeof Link>, "href" | "children" | "className" | "ref"> & {
    href: string;
    onClick?: MouseEventHandler<HTMLAnchorElement>;
  };

type SpillButtonProps = SpillCommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className" | "ref"> & {
    href?: never;
  };

type SpillProps = SpillLinkProps | SpillButtonProps;

export default function Spill(props: SpillProps) {
  const variant = props.variant ?? "white";
  const showArrow = props.showArrow !== false && variant !== "outline";
  const magnetic = variant === "white" || variant === "ink" || variant === "coral";
  const moveMagnet = magnetic
    ? (event: ReactPointerEvent<HTMLElement>) => {
        if (
          !window.matchMedia("(min-width: 768px) and (hover: hover) and (pointer: fine)").matches ||
          window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
          event.currentTarget.style.transform = "";
          return;
        }

        const rect = event.currentTarget.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width - 0.5) * 10;
        const y = ((event.clientY - rect.top) / rect.height - 0.5) * 8;
        event.currentTarget.style.transform = `translate(${x}px, ${y}px)`;
      }
    : undefined;
  const clearMagnet = magnetic
    ? (event: ReactPointerEvent<HTMLElement>) => {
        event.currentTarget.style.transform = "";
      }
    : undefined;

  const {
    children,
    arrow = "↗",
    className = "",
    loading,
    success,
  } = props;
  const classes = [
    variant === "text" ? "tlink" : "spill",
    variant !== "white" && variant !== "text" ? variant : "",
    loading ? "ld" : "",
    success ? "ok" : "",
    className,
  ].filter(Boolean).join(" ");

  function content() {
    if (variant === "text") {
      return (
        <>
          {children}
          {showArrow && <><span> </span><span className="ch" aria-hidden="true">{arrow}</span></>}
        </>
      );
    }

    return (
      <>
        <span className="lbl">
          <span>{children}</span>
          <span aria-hidden="true">{children}</span>
        </span>
        {showArrow && <span className="ch" aria-hidden="true">{arrow}</span>}
      </>
    );
  }

  if ("href" in props && props.href !== undefined) {
    const {
      href,
      children: _children,
      variant: _variant,
      arrow: _arrow,
      showArrow: _showArrow,
      loading: _loading,
      success: _success,
      className: _className,
      ...linkProps
    } = props;
    return (
      <Link
        {...linkProps}
        href={href}
        className={classes}
        onPointerMove={moveMagnet}
        onPointerLeave={clearMagnet}
      >
        {content()}
      </Link>
    );
  }

  const {
    href: _href,
    children: _children,
    variant: _variant,
    arrow: _arrow,
    showArrow: _showArrow,
    loading: _loading,
    success: _success,
    className: _className,
    ...buttonProps
  } = props;
  return (
    <button
      {...buttonProps}
      className={classes}
      onPointerMove={moveMagnet}
      onPointerLeave={clearMagnet}
    >
      {content()}
    </button>
  );
}
