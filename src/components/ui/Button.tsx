import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import Icon from "./Icon";

type ButtonVariant = "primary" | "secondary" | "ghost" | "on-dark";
type ButtonSize = "md" | "sm";

interface BaseButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  showArrow?: boolean;
  className?: string;
}

type AnchorButtonProps = BaseButtonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type NativeButtonProps = BaseButtonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

export type ButtonProps = AnchorButtonProps | NativeButtonProps;

export default function Button(props: ButtonProps) {
  const {
    children,
    variant = "primary",
    size = "md",
    showArrow = variant === "primary" || variant === "on-dark",
    className = "",
  } = props;

  const classes = [
    "btn",
    `btn--${variant}`,
    size === "sm" ? "btn--sm" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <span className="btn__arrow" aria-hidden="true">
          <Icon name="arrow-right" size={16} />
        </span>
      )}
    </>
  );

  if (typeof props.href === "string") {
    const {
      children: _children,
      variant: _variant,
      size: _size,
      showArrow: _showArrow,
      className: _className,
      ...anchorProps
    } = props;
    void _children;
    void _variant;
    void _size;
    void _showArrow;
    void _className;

    return (
      <a className={classes} {...anchorProps}>
        {content}
      </a>
    );
  }

  const {
    children: _children,
    variant: _variant,
    size: _size,
    showArrow: _showArrow,
    className: _className,
    type = "button",
    ...buttonProps
  } = props;
  void _children;
  void _variant;
  void _size;
  void _showArrow;
  void _className;

  return (
    <button type={type} className={classes} {...buttonProps}>
      {content}
    </button>
  );
}

