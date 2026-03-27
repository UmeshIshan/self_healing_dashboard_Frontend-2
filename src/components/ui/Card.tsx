import React from 'react';
/*
 Card — a reusable white box used to group related content on a page.
*/
import { motion, HTMLMotionProps } from 'framer-motion';
interface CardProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  noPadding?: boolean;
}
export function Card({
  children,
  className = '',
  noPadding = false,
  ...props
}: CardProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 10
      }}
      animate={{
        opacity: 1,
        y: 0
      }}
      className={`bg-white rounded-xl border border-slate-200 shadow-sm ${noPadding ? '' : 'p-6'} ${className}`}
      {...props}>

      {children}
    </motion.div>);

}