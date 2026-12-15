import './VerticalMenu.css';

import { Transition, TransitionGroupNode } from '@consta/uikit/Transition';
import { useDebounce } from '@consta/uikit/useDebounce';
import { useFlag } from '@consta/uikit/useFlag';
import { useMutableRef } from '@consta/uikit/useMutableRef';
import { useRefs } from '@consta/uikit/useRefs';
import React, { forwardRef, useCallback, useEffect, useState } from 'react';

import { getItemClick } from '##/helpers/getItemClick';
import { cn } from '##/utils/bem';

import { withDefaultGetters } from './helpers';
import {
  VerticalMenuComponent,
  VerticalMenuDefaultItem,
  VerticalMenuLevel as VerticalMenuLevelType,
  VerticalMenuProps,
} from './types';
import { VerticalMenuLevel } from './VerticalMenuLevel/VerticalMenuLevel';

export const cnVerticalMenu = cn('VerticalMenu');

const VerticalMenuRender = (
  props: VerticalMenuProps,
  ref: React.Ref<HTMLDivElement>,
) => {
  const {
    items,
    className,
    getItemActive,
    getItemHref,
    getItemLabel,
    getItemOnClick,
    getItemTarget,
    getItemSubMenu,
    header,
    onItemClick,
    getItemGroup,
    footer,
    ...otherProps
  } = withDefaultGetters(props);

  const [levels, setLevels] = useState<
    Array<VerticalMenuLevelType<VerticalMenuDefaultItem>>
  >([{ items, id: '0' }]);
  const [animationBack, setAnimationBack] = useFlag();

  const levelRefs = useRefs<HTMLDivElement>(levels.length);

  const disableAnimationBack = useDebounce(setAnimationBack.off, 250);

  const addLevel = useCallback(
    (level: VerticalMenuLevelType<(typeof items)[number]>) =>
      setLevels((l) => {
        const newLevels = Array.from(l);
        newLevels.push(level);
        return newLevels;
      }),
    [],
  );

  const removeLevel = useCallback(() => {
    setAnimationBack.on();
    setLevels((l) => {
      const newLevels = Array.from(l);
      newLevels.pop();
      return newLevels;
    });
    disableAnimationBack();
  }, []);

  const getItemSubMenuRef = useMutableRef(getItemSubMenu);
  const getItemLabelRef = useMutableRef(getItemLabel);

  useEffect(() => {
    // обновляем уровни при смене items
    const keys = levels[levels.length - 1].id.split('-').slice(1);

    let id = '0';

    const newLevels: Array<VerticalMenuLevelType<VerticalMenuDefaultItem>> = [
      { items, id },
    ];

    keys.forEach((index) => {
      const item = newLevels[newLevels.length - 1].items[Number(index)];

      if (!item) {
        return;
      }

      const levelItems = getItemSubMenuRef.current(item);
      const levelLabel = getItemLabelRef.current(item);
      id = `${id}-${index}`;

      if (!levelItems) {
        return;
      }

      newLevels.push({ items: levelItems, label: levelLabel, id });
    });

    setLevels(newLevels);
  }, [items]);

  return (
    <div
      {...otherProps}
      className={cnVerticalMenu({ animationBack }, [className])}
      ref={ref}
    >
      <TransitionGroupNode>
        {levels.map((level, index) => {
          const levelNum = index + 1;
          if (levelNum >= levels.length) {
            return (
              <Transition key={levelNum} timeout={250}>
                {(animate, appear) => {
                  return (
                    <VerticalMenuLevel
                      ref={levelRefs[index]}
                      id={level.id}
                      items={level.items}
                      label={level.label}
                      addLevel={addLevel}
                      removeLevel={removeLevel}
                      className={cnVerticalMenu('Level', {
                        current: levelNum === levels.length,
                        animate,
                        appear,
                      })}
                      key={levelNum}
                      header={index === 0 && header}
                      footer={index === 0 && footer}
                      getItemActive={getItemActive}
                      getItemHref={getItemHref}
                      getItemLabel={getItemLabel}
                      getItemOnClick={(menuItem) =>
                        getItemClick(menuItem, getItemOnClick, onItemClick)
                      }
                      getItemTarget={getItemTarget}
                      getItemSubMenu={getItemSubMenu}
                      getItemGroup={getItemGroup}
                    />
                  );
                }}
              </Transition>
            );
          }
          return null;
        })}
      </TransitionGroupNode>
    </div>
  );
};

export const VerticalMenu = forwardRef(
  VerticalMenuRender,
) as VerticalMenuComponent;

export * from './types';
