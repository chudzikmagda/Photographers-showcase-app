import styles from './badge.module.scss';
import type { BadgeProps } from './badge.types';
import { BadgeVariant } from './badge.types';

const Badge: React.FC<BadgeProps> = ({ children, variant = BadgeVariant.DEFAULT }) => (
  <span className={`${styles.badge} ${styles[`badge--${variant}`]}`}>{children}</span>
);

export default Badge;
