import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'tertiary';

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-accent-yellow text-deep-purple border-2 border-deep-purple shadow-[0_4px_0_#351078] hover:-translate-y-0.5 hover:shadow-[0_6px_0_#351078] active:translate-y-0.5 active:shadow-[0_2px_0_#351078] focus-visible:outline-accent-yellow',
  secondary:
    'bg-warm-cream text-deep-purple border-2 border-deep-purple shadow-[0_4px_0_#351078] hover:bg-cloud-white hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-[0_2px_0_#351078] focus-visible:outline-accent-yellow',
  tertiary:
    'bg-light-tertiary text-light-on-tertiary border-2 border-deep-purple shadow-[0_4px_0_#351078] hover:-translate-y-0.5 hover:shadow-[0_6px_0_#351078] active:translate-y-0.5 active:shadow-[0_2px_0_#351078] focus-visible:outline-royal-purple',
};

const BASE_CLASSES =
  'inline-flex items-center justify-center gap-2 rounded-[8px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 transition-transform duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer';

interface BaseProps {
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
}

type ActionLinkProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    as: 'a';
  };

type ActionButtonElementProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    as?: 'button';
  };

export function ActionButton(props: ActionLinkProps | ActionButtonElementProps) {
  const { variant = 'primary', className = '', children } = props;
  const combinedClassName = `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${className}`;

  if (props.as === 'a') {
    const { as: _as, variant: _v, className: _c, children: _ch, ...anchorProps } = props;
    return (
      <a className={combinedClassName} {...anchorProps}>
        {children}
      </a>
    );
  }

  const { as: _as, variant: _v, className: _c, children: _ch, type = 'button', ...buttonProps } = props;
  return (
    <button type={type} className={combinedClassName} {...buttonProps}>
      {children}
    </button>
  );
}
