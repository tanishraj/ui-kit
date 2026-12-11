import {
  addGap,
  addPadding,
  addResponsiveClass,
  createLayoutStyles,
} from '../Box/Box.helpers';
import { flexDirectionClasses, flexStyles } from './Flex.styles';
import type { FlexOwnProps } from './types';

type FlexLayoutProps = {
  [Key in Exclude<keyof FlexOwnProps, 'children' | 'className' | 'style'>]?:
    | FlexOwnProps[Key]
    | undefined;
};

/** Classes and inline variables for a flex container. Shared by Flex and Stack. */
export const getFlexLayout = ({
  direction,
  gap,
  gapX,
  gapY,
  align,
  justify,
  wrap,
  inline = false,
  padding,
  paddingX,
  paddingY,
}: FlexLayoutProps) => {
  const layout = createLayoutStyles();

  layout.classNames.push(flexStyles({ inline, align, justify, wrap }));
  addResponsiveClass(layout, direction, flexDirectionClasses);
  addGap(layout, { gap, gapX, gapY });
  addPadding(layout, { padding, paddingX, paddingY });

  return layout;
};
