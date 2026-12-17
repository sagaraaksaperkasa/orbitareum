"use client";

import { useId, useRef, type KeyboardEvent } from "react";
import Image from "next/image";
import { SearchOutlined } from "@ant-design/icons";
import { Flex, Grid, Input, Tag } from "antd";
import {
  services,
  servicesCopy,
  type ExplorerItem,
} from "@/constants/services";
import { ServiceDetail } from "./ServiceDetail";
import { ServiceIcon } from "./ServiceIcon";
import { ServiceListItem } from "./ServiceListItem";
import { getVisibleItems, useServices } from "./ServicesContext";
import styles from "./Services.module.css";

export function ServicesExplorer() {
  const { activeId, setActiveId, query, setQuery, explorerRef } = useServices();
  const listId = useId();
  const detailRef = useRef<HTMLDivElement>(null);
  const screens = Grid.useBreakpoint();
  const visibleItems = getVisibleItems(query);
  const activeItem = visibleItems.find((item) => item.id === activeId);
  const visibleServices = visibleItems.filter(
    (item) => item.kind === "layanan",
  );
  const visibleActions = visibleItems.filter((item) => item.kind === "aksi");
  const optionId = (id: string) => `${listId}-${id}`;

  function updateQuery(nextQuery: string) {
    const nextItems = getVisibleItems(nextQuery);
    setQuery(nextQuery);
    if (!nextItems.some((item) => item.id === activeId)) {
      setActiveId(nextItems[0]?.id ?? "");
    }
  }

  function selectItem(item: ExplorerItem, scrollToDetail = false) {
    setActiveId(item.id);
    if (scrollToDetail && !screens.md) {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      detailRef.current?.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });
    }
  }

  function handleKeyboard(event: KeyboardEvent<HTMLDivElement>) {
    const target = event.target as HTMLElement;
    if (
      !target.closest(`[id="${listId}"]`) &&
      target.getAttribute("data-services-search") !== "true"
    ) {
      return;
    }
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      if (visibleItems.length === 0) return;
      event.preventDefault();
      const index = visibleItems.findIndex((item) => item.id === activeId);
      const step = event.key === "ArrowDown" ? 1 : -1;
      const nextIndex =
        (index + step + visibleItems.length) % visibleItems.length;
      setActiveId(visibleItems[nextIndex].id);
    } else if (event.key === "Enter" && activeItem) {
      event.preventDefault();
      window.location.assign(
        activeItem.cta?.href ?? servicesCopy.consultationHref,
      );
    }
  }

  function selectShortcut(item: ExplorerItem) {
    if (!visibleItems.some((visible) => visible.id === item.id)) {
      setQuery("");
    }
    selectItem(item, true);
  }

  return (
    <div className={styles.explorer} onKeyDown={handleKeyboard}>
      <div ref={explorerRef} className={styles.panel}>
        <Flex align="center" className={styles.searchBar}>
          <Input
            aria-label={servicesCopy.searchPlaceholder}
            aria-controls={listId}
            aria-activedescendant={
              activeItem ? optionId(activeItem.id) : undefined
            }
            data-services-search="true"
            className={styles.searchInput}
            variant="borderless"
            prefix={<SearchOutlined />}
            placeholder={servicesCopy.searchPlaceholder}
            value={query}
            onChange={(event) => updateQuery(event.target.value)}
          />
          <Tag className={styles.servicesTag}>{servicesCopy.allServices}</Tag>
        </Flex>

        <div className={styles.panelBody}>
          <div
            id={listId}
            role="listbox"
            aria-label={servicesCopy.listLabel}
            aria-activedescendant={
              activeItem ? optionId(activeItem.id) : undefined
            }
            tabIndex={0}
            className={styles.list}
          >
            {visibleServices.length > 0 && (
              <div role="group" aria-label={servicesCopy.servicesGroup}>
                <div className={styles.groupLabel}>
                  {servicesCopy.servicesGroup}
                </div>
                {visibleServices.map((item) => (
                  <ServiceListItem
                    key={item.id}
                    item={item}
                    optionId={optionId(item.id)}
                    active={item.id === activeId}
                    onSelect={(selected) => selectItem(selected, true)}
                  />
                ))}
              </div>
            )}
            {visibleActions.length > 0 && (
              <div
                role="group"
                aria-label={servicesCopy.actionsGroup}
                className={
                  visibleServices.length > 0 ? styles.actionGroup : undefined
                }
              >
                <div className={styles.groupLabel}>
                  {servicesCopy.actionsGroup}
                </div>
                {visibleActions.map((item) => (
                  <ServiceListItem
                    key={item.id}
                    item={item}
                    optionId={optionId(item.id)}
                    active={item.id === activeId}
                    onSelect={(selected) => selectItem(selected, true)}
                  />
                ))}
              </div>
            )}
            {visibleItems.length === 0 && (
              <p className={styles.empty}>{servicesCopy.noResults(query)}</p>
            )}
          </div>

          <div ref={detailRef} className={styles.detail} aria-live="polite">
            {activeItem && (
              <ServiceDetail key={activeItem.id} item={activeItem} />
            )}
          </div>
        </div>

        <Flex align="center" justify="space-between" className={styles.footer}>
          <Image
            src="/logo.webp"
            alt={servicesCopy.brandName}
            width={603}
            height={90}
            className={styles.footerLogo}
          />
          <div className={styles.keyboardHints}>
            <a href={activeItem?.cta?.href ?? servicesCopy.consultationHref}>
              {servicesCopy.consultation} <kbd>↵</kbd>
            </a>
            <span>
              {servicesCopy.keyboardActions} <kbd>↑</kbd> <kbd>↓</kbd>
            </span>
          </div>
        </Flex>
      </div>

      <Flex
        justify="center"
        className={styles.shortcuts}
        aria-label={servicesCopy.shortcutsLabel}
      >
        {services.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-label={item.title}
            aria-pressed={item.id === activeId}
            className={styles.shortcutButton}
            onClick={() => selectShortcut(item)}
          >
            <ServiceIcon
              icon={item.icon}
              accent={item.accent}
              size="shortcut"
            />
          </button>
        ))}
      </Flex>
    </div>
  );
}
