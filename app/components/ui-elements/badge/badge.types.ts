import type { ReactNode } from 'react';

export enum BadgeVariant {
  DEFAULT = 'default',
  COMPACT = 'compact',
}

export type BadgeProps = {
  children: ReactNode;
  variant?: BadgeVariant;
};
