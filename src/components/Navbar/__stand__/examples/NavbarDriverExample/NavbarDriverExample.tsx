import './NavbarDriverExample.css';

import { IconAlert } from '@consta/icons/IconAlert';
import { IconBag } from '@consta/icons/IconBag';
import { IconChatFilled } from '@consta/icons/IconChatFilled';
import { IconDataNull } from '@consta/icons/IconDataNull';
import { IconDocFilled } from '@consta/icons/IconDocFilled';
import { IconHamburger } from '@consta/icons/IconHamburger';
import { IconSendMessage } from '@consta/icons/IconSendMessage';
import { IconSun } from '@consta/icons/IconSun';
import { IconTrash } from '@consta/icons/IconTrash';
import { IconWarning } from '@consta/icons/IconWarning';
import { Example } from '@consta/stand';
import { Button } from '@consta/uikit/Button';
import { cnMixSpace } from '@consta/uikit/MixSpace';
import { Transition } from '@consta/uikit/Transition';
import { useClickOutside } from '@consta/uikit/useClickOutside';
import { useFlag } from '@consta/uikit/useFlag';
import { User } from '@consta/uikit/User';
import React, { useRef } from 'react';

import { cn } from '##/utils/bem';

import {
  cnNavbarMixDriverLeftAnimate,
  cnNavbarMixDriverRightAnimate,
  cnNavbarMixFadeAnimate,
  Navbar,
  NavbarRail,
} from '../../..';

const menu = [
  {
    label: 'Входящие',
    icon: IconDataNull,
    status: 'warning',
    active: true,
  },
  {
    label: 'Отправленные',
    icon: IconSendMessage,
  },
  {
    label: 'Черновики',
    icon: IconDocFilled,
  },
  {
    label: 'Удаленные',
    icon: IconTrash,
  },
  {
    label: 'Спам',
    icon: IconWarning,

    status: 'warning',
  },
  {
    label: 'Беседы',
    icon: IconChatFilled,
  },
  {
    label: 'Система',
    icon: IconAlert,
  },
];

const cnNavbarDriverFadeExample = cn('NavbarDriverFadeExample');

export const NavbarDriverFadeExample = () => {
  const [open, setOpen] = useFlag();

  return (
    <Example col={1}>
      <div
        className={cnNavbarDriverFadeExample({ open })}
        onMouseEnter={setOpen.on}
        onMouseLeave={setOpen.off}
      >
        <Transition in={!open} unmountOnExit timeout={300}>
          {(animate) => (
            <NavbarRail
              className={cnNavbarMixFadeAnimate({ animate, menu: 'rail' })}
              getItemLabel={() => undefined}
              items={menu}
            />
          )}
        </Transition>
        <Transition in={open} unmountOnExit timeout={300}>
          {(animate) => (
            <Navbar
              className={cnNavbarMixFadeAnimate({ animate, menu: 'drawer' })}
              items={menu}
            />
          )}
        </Transition>
      </div>
    </Example>
  );
};

const menuExampleDriver = [
  {
    label: 'Входящие',
    icon: IconDataNull,
    status: 'warning',
    active: true,
    subMenu: [
      { label: 'Работа', icon: IconBag, counter: 20 },
      { label: 'Личное', icon: IconSun, counter: 30 },
      { label: 'Прочее', icon: IconDocFilled, counter: 50 },
    ],
  },
  {
    label: 'Отправленные',
    icon: IconSendMessage,
  },
  {
    label: 'Черновики',
    icon: IconDocFilled,
  },
  {
    label: 'Удаленные',
    icon: IconTrash,
  },
  {
    label: 'Спам',
    icon: IconWarning,

    status: 'warning',
  },
  {
    label: 'Беседы',
    icon: IconChatFilled,
  },
  {
    label: 'Система',
    icon: IconAlert,
  },
];

const cnNavbarDriverRightExample = cn('NavbarDriverRightExample');

export const NavbarDriverRightExample = () => {
  const [open, setOpen] = useFlag();
  const ref = useRef<HTMLDivElement>(null);

  useClickOutside({
    isActive: open,
    ignoreClicksInsideRefs: [ref],
    handler: setOpen.off,
  });

  return (
    <Example col={1}>
      <div ref={ref} className={cnNavbarDriverRightExample({ open })}>
        <Transition in={!open} unmountOnExit timeout={300}>
          {(animate) => (
            <div
              className={cnNavbarDriverRightExample('Rail', [
                cnNavbarMixDriverRightAnimate({ animate, menu: 'rail' }),
              ])}
            >
              <Button
                className={cnMixSpace({ mH: 'xs', mV: 'm' })}
                iconLeft={IconHamburger}
                view="clear"
                onClick={setOpen.on}
                onlyIcon
              />
              <NavbarRail
                getItemLabel={() => undefined}
                items={menuExampleDriver}
                getItemTooltip={(item) => item.label}
              />
            </div>
          )}
        </Transition>
        <Transition in={open} unmountOnExit timeout={300}>
          {(animate) => (
            <div
              className={cnNavbarDriverRightExample('drawer', [
                cnNavbarMixDriverRightAnimate({ animate, menu: 'drawer' }),
              ])}
            >
              <User
                className={cnNavbarDriverRightExample('User', [
                  cnMixSpace({ mV: 'm' }),
                ])}
                /* cspell:disable-next-line */
                name="Петр Уснувкин"
                info="Главный звездочет"
                size="l"
              />
              <Navbar items={menuExampleDriver} />
            </div>
          )}
        </Transition>
      </div>
    </Example>
  );
};

const cnNavbarDriverLeftExample = cn('NavbarDriverLeftExample');

export const NavbarDriverLeftExample = () => {
  const [open, setOpen] = useFlag();
  const ref = useRef<HTMLDivElement>(null);

  useClickOutside({
    isActive: open,
    ignoreClicksInsideRefs: [ref],
    handler: setOpen.off,
  });

  return (
    <Example col={1}>
      <div ref={ref} className={cnNavbarDriverLeftExample({ open })}>
        <Transition in={!open} unmountOnExit timeout={300}>
          {(animate) => (
            <div
              className={cnNavbarDriverLeftExample('Rail', [
                cnNavbarMixDriverLeftAnimate({ animate, menu: 'rail' }),
              ])}
            >
              <Button
                className={cnMixSpace({ mH: 'xs', mV: 'm' })}
                iconLeft={IconHamburger}
                view="clear"
                onClick={setOpen.on}
                onlyIcon
              />
              <NavbarRail
                getItemLabel={() => undefined}
                items={menuExampleDriver}
                getItemTooltip={(item) => item.label}
                tooltipProps={{ direction: 'leftCenter' }}
              />
            </div>
          )}
        </Transition>
        <Transition in={open} unmountOnExit timeout={300}>
          {(animate) => (
            <div
              className={cnNavbarDriverLeftExample('drawer', [
                cnNavbarMixDriverLeftAnimate({ animate, menu: 'drawer' }),
              ])}
            >
              <User
                className={cnNavbarDriverLeftExample('User', [
                  cnMixSpace({ mV: 'm' }),
                ])}
                /* cspell:disable-next-line */
                name="Петр Уснувкин"
                info="Главный звездочет"
                size="l"
              />
              <Navbar items={menuExampleDriver} />
            </div>
          )}
        </Transition>
      </div>
    </Example>
  );
};
