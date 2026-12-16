import { PropsWithHTMLAttributesAndRef } from '@consta/uikit/__internal__/src/utils/types/PropsWithHTMLAttributes';

export type MegaMenuBoxProps = PropsWithHTMLAttributesAndRef<
  {
    offset?: number;
    isOpen?: boolean;
    onClickOutside?: (event: MouseEvent) => void;
    onEsc?: (event: KeyboardEvent) => void;
    anchorRef?: React.RefObject<HTMLElement | null>;
    maxContentWidth?: number;
  },
  HTMLDivElement
>;
