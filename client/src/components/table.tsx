"use client";

import React, {
  HTMLAttributeAnchorTarget,
  useEffect,
  useState,
  useId,
  useRef,
} from "react";

import {
  Input,
  Button as NUIButton,
  Link as NUILink,
  DropdownTrigger,
  Dropdown,
  DropdownMenu,
  DropdownItem,
  Chip,
  Pagination,
  Tooltip,
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
} from "@heroui/react";
import FeatherIcon from "@/assets/feather-icon";
import { ObjectType } from "@/types";
import Button, { OverlayPlacement } from "./button";
import LinkButton from "./link-button";
import { useDelay, useWindowSize } from "@/hooks";
import Link from "next/link";
import FilterDatePicker from "./year-month-picker";

export type Column = {
  name: string;
  uid: string;
  sortable?: boolean;
  hideOnInitialLoad?: boolean;
  values?: { [key: string]: ObjectType };
  renderCell?: (item: ObjectType) => React.ReactNode;
  className?: string | undefined;
  minWidth?: string | undefined;
  width?: string | undefined;
  nameWrapperClass?: string | undefined;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode | ((item: ObjectType) => React.ReactNode);
  headerStartIcon?: React.ReactNode;
  headerEndIcon?: React.ReactNode;
  isStatus?: boolean;
  tooltip?: string;
  iconProps?: {
    parentClassName?: string;
    style?: React.CSSProperties;
    color?: string;
    contentClassName?: string;
  };
  renderHeader?: () => React.ReactNode;
  headerReloadKey?: string | undefined;
};

export type ActionProps = {
  buttonType:
    | "featured"
    | "duplicate"
    | "view"
    | "edit"
    | "delete"
    | "analytics"
    | "add"
    | "share"
    | "download"
    | "user"
    | "cancel"
    | "downloadOutlined"
    | "qrCode"
    | "circleTick"
    | "circleClose"
    | "reply"
    | "mail"
    | "calendar"
    | "accept"
    | "decline";
  label: string;
  isFilled?: (item: ObjectType) => boolean;
  displayCondition?: (item: ObjectType) => boolean;
  renderHtml?: (item: ObjectType) => React.ReactNode;
  isLink?: boolean | undefined;
  target?: HTMLAttributeAnchorTarget | undefined;
  linkHref?: (item: ObjectType) => string | undefined;
  onPress?: (item: ObjectType) => void;
  disabled?: (item: ObjectType) => boolean;
  disabledTooltip?: string;
  iconClassName?: string | undefined;
  iconWrapperClass?: string | undefined;
};

export type HeaderButton = {
  label: string;
  onClick: () => void;
  icon?: React.ReactNode;
  variant?: "solid" | "bordered" | "light";
  className?: string;
  buttonsWrapperClass?: string | undefined;
  isDisabled?: boolean | undefined;
  description?: string | undefined;
  showButtonLoader?: boolean | undefined;
  tooltip?: string | undefined;
  tooltipPlacement?: OverlayPlacement | undefined;
};

export type LinkButtons = {
  href?: "";
  label: string;
  onClick: () => void;
  icon?: React.ReactNode;
  variant?: "solid" | "bordered" | "light";
  className?: string;
};

export type TableControls = {
  showSearch?: boolean;
  showFilters?: boolean;
  showColumnSelection?: boolean;
  showSorting?: boolean;
  showDate?: boolean;
  showPagination?: boolean;
  showTitle?: boolean;
  searchWrapperClass?: string;
  filterButtonClass?: string;
  columnSelectionButtonClass?: string;
  columnIcon?: string;
  sortButtonClass?: string;
  tableClass?: string | undefined;
  theadClass?: string;
  tbodyClass?: string;
};

export type FilterDataProps = {
  order_by: string;
  order: "ASC" | "DESC";
  filter_by?: string;
  search: string;
  page: number;
  per_page: number;
  date?: string;
};

export type TableControlClassNames = {
  searchWrapper?: string;
  filterClassName?: string;
  columnClassname?: string;
  sortClassname?: string;
  controlsWrapperClassName?: string;
  columnBaseClass?: string;
};

export type DynamicTableProps = {
  label?: string | undefined;
  showLoader?: boolean | undefined;
  columns: Column[];
  actions: {
    width?: string | undefined;
    className?: string | undefined;
    showActionColumn?: boolean | undefined;
    actions?: ActionProps[];
    actionRenderKey?: string;
  };
  data: ObjectType[];
  filterData: FilterDataProps;
  totalPage?: number;
  controls?: TableControls;
  titleText?: React.ReactNode;
  headerButton?: HeaderButton | HeaderButton[];
  linkButtons?: LinkButtons;
  uniqueKey?: string;
  rowClassName?: (item: ObjectType) => string | undefined;
  onChangeSearchKey?: (value: string) => void;
  onFilterUpdate?: (filter_by: string) => void;
  onSortChange?: (order_by: string, order: "ASC" | "DESC") => void;
  onPageChange?: (page: number) => void;
  onStatusChange?: (item: ObjectType) => void;
  headerButtonsWrapperClass?: string;
  tableHeaderClass?: string | undefined;
  showDashedBars?: boolean | undefined;
  controlClassNames?: TableControlClassNames;
  emptyContent?: React.ReactNode;
  showStatusDot?: boolean | ((item: ObjectType, column: Column) => boolean);
  wrapperClass?: string | undefined;
  onDateFilter?: (dates: { start: string; end: string }) => void;
  yearMonthOnly?: boolean;
  singleDate?: boolean;
  customHeaderContent?: React.ReactNode;
};

const DynamicTable: React.FC<DynamicTableProps> = ({
  label = "Listing Table",
  showLoader = true,
  columns,
  actions,
  data,
  filterData,
  totalPage = 0,
  controls = {
    showSearch: true,
    showFilters: true,
    showColumnSelection: true,
    showSorting: true,
    showDate: false,
    showPagination: true,
    showTitle: false,
    searchWrapperClass: ``,
    filterButtonClass: ``,
    columnSelectionButtonClass: ``,
    columnIcon: "column-icon",
    tableClass: ``,
    theadClass: ``,
    tbodyClass: ``,
  },
  titleText,
  headerButton,
  linkButtons,
  uniqueKey,
  rowClassName,

  onChangeSearchKey,
  onFilterUpdate,
  onSortChange,
  onPageChange,
  onStatusChange,
  headerButtonsWrapperClass,
  tableHeaderClass,
  showDashedBars = false,
  controlClassNames,
  emptyContent = null,
  showStatusDot = true,
  wrapperClass = ``,
  onDateFilter,
  yearMonthOnly = false,
  singleDate = false,
  customHeaderContent,
}) => {
  const primary = "#000000";
  const getColumnStyle = (column: Column): React.CSSProperties => {
    const style: React.CSSProperties = {};

    if (column.className) {
      const classes = column.className.split(/\s+/);
      classes.forEach((cls) => {
        const cleanCls = cls.replace(/!$/, "");

        // Handle min-width (arbitrary or standard)
        if (cleanCls.startsWith("min-w-[")) {
          style.minWidth = cleanCls.slice(7, -1);
        } else if (/^min-w-\d+$/.test(cleanCls)) {
          const num = parseInt(cleanCls.split("-")[2], 10);
          style.minWidth = `${num * 0.25}rem`;
        }

        // Handle width (arbitrary or standard)
        if (cleanCls.startsWith("w-[")) {
          const val = cleanCls.slice(3, -1);
          style.width = val;
          if (!style.minWidth) {
            style.minWidth = val;
          }
        } else if (/^w-\d+$/.test(cleanCls)) {
          const num = parseInt(cleanCls.split("-")[1], 10);
          const remValue = `${num * 0.25}rem`;
          style.width = remValue;
          if (!style.minWidth) {
            style.minWidth = remValue;
          }
        }
      });
    }

    // Explicit attributes take priority
    if (column.minWidth) {
      style.minWidth = column.minWidth;
    }
    if (column.width) {
      style.width = column.width;
      style.minWidth = column.width;
    }

    return style;
  };
  const [searchKey, setSearchKey] = useState("");
  const searchValue = useDelay(searchKey, 1000);
  const [clickedTooltips, setClickedTooltips] = useState<{
    [key: string]: boolean;
  }>({});
  const [reloadKey, setReloadKey] = useState(0);
  const reactId = useId();
  const { width } = useWindowSize();
  const [dateFilterOpen, setDateFilterOpen] = useState(false);
  const [dateFilterValue, setDateFilterValue] = useState({
    start: "",
    end: "",
  });
  const dateFilterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = () => {
      if (Object.keys(clickedTooltips).length > 0) {
        setClickedTooltips({});
        setReloadKey(reloadKey + 1);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [clickedTooltips, reloadKey]);

  const [visibleColumns, setVisibleColumns] = useState<Set<string>>(
    new Set(
      columns
        .filter((col) => col.hideOnInitialLoad !== true)
        .map((col) => col.uid),
    ),
  );

  const headerButtons = React.useMemo(() => {
    if (!headerButton) return undefined;
    return Array.isArray(headerButton) ? headerButton : [headerButton];
  }, [headerButton]);

  useEffect(() => {
    if (onChangeSearchKey) {
      onChangeSearchKey(searchValue);
    }
  }, [searchValue, onChangeSearchKey]);

  const renderCell = (item: ObjectType, column: Column): React.ReactNode => {
    const isEmpty = item[column.uid] === "";
    const shouldShowDash = showDashedBars && isEmpty;

    if (shouldShowDash) {
      return <span className="text-gray-400">-</span>;
    }

    if (column.renderCell) {
      return column.renderCell(item);
    }
    if (column.uid === "linkType" && column.values) {
      return (
        <span className="font-regular text-sm leading-sm tracking-wider text-[#455245]">
          {column.values[item.linkType]?.name || item.linkType}
        </span>
      );
    }
    if (column.uid === "status" || column.isStatus) {
      const valueKey = item[column.uid];
      let statusText = "Active";
      let color: string = "default";
      let isDisabled = "false";

      if (column.values && valueKey in column.values) {
        const value = column.values[valueKey];
        statusText = String(value?.name || "Active");
        color = String(value?.color || "default");
        isDisabled = String(value?.isDisabled || "false");
      } else {
        statusText = String(valueKey || "Active");
      }

      const isClickable = onStatusChange && isDisabled === "false";
      if (item && item.isEditable === "0") {
        return "-";
      }

      const shouldShowDot =
        typeof showStatusDot === "function"
          ? showStatusDot(item, column)
          : showStatusDot;

      const dot_color_class =
        color === "success"
          ? "bg-green-500"
          : color === "danger"
            ? "bg-red-500"
            : color === "black"
              ? "bg-[#000000]"
              : color === "purple"
                ? "!bg-purple-500"
                : color === "gray-500"
                  ? "bg-[#455245]"
                  : "";

      if (item?.isClosed && item.isClosed === 1 && item.status === 1) {
        return (
          <div className="mr-4">
            <Chip
              className="capitalize bg-[#EF8B001A] border-none!"
              color="warning"
              size="sm"
              variant="dot"
              classNames={{
                base: "px-2 py-0.5 h-[auto] flex justify-center items-center gap-1 cursor-default",
                content:
                  "!font-regular font-xs leading-[14.7px] tracking-wider px-0 text-[#EF8B00]",
                dot: "ml-0 !w-[5px] !h-[5px] bg-[#EF8B00]",
              }}
            >
              Closed
            </Chip>
          </div>
        );
      }

      return (
        <div className="mr-4">
          <Tooltip
            content={column.tooltip}
            isDisabled={!column.tooltip}
            showArrow={Boolean(column.tooltip)}
            placement="top"
            classNames={{
              base: "text-gray-900 font-regular tracking-wider text-base",
            }}
            disableAnimation={true}
            delay={100}
            closeDelay={0}
          >
            <Chip
              className={`capitalize border-none ${
                color === "success"
                  ? "bg-green-100"
                  : color === "danger"
                    ? "bg-red-100"
                    : color === "black" || color === "gray-500"
                      ? "bg-[#AEB5A84D]"
                      : color === "purple"
                        ? "bg-purple-100"
                        : "bg-transparent"
              }`}
              // color={
              //   color as
              //     | "warning"
              //     | "default"
              //     | "primary"
              //     | "secondary"
              //     | "success"
              //     | "danger"
              // }
              size="sm"
              variant={shouldShowDot ? "dot" : "flat"}
              data-test-id={`table-status-chip-${item[uniqueKey || "id"]}`}
              classNames={{
                base: `px-2 py-0.5 h-auto flex justify-center items-center gap-1 ${isClickable ? "cursor-pointer" : "cursor-default"}`,
                content: `!font-regular font-xs leading-[14.7px] tracking-wider px-0 ${
                  color === "success"
                    ? "text-green-500"
                    : color === "danger"
                      ? "text-red-500"
                      : color === "black"
                        ? "text-[#000000]"
                        : color === "gray-500"
                          ? "text-[#455245]"
                          : color === "purple"
                            ? "text-purple-500"
                            : ""
                }`,
                dot: showStatusDot
                  ? `ml-0 !w-[5px] !h-[5px] ${dot_color_class}`
                  : ``,
              }}
              style={
                {
                  "--dot-bg": color === "black" ? "#000000" : undefined,
                } as React.CSSProperties
              }
              onClick={() => {
                if (onStatusChange && isClickable) {
                  onStatusChange(item);
                }
              }}
            >
              {statusText}
            </Chip>
          </Tooltip>
        </div>
      );
    }

    return (
      <div
        className={`flex items-center gap-1 ${column.iconProps?.parentClassName}`}
      >
        {column.startIcon && <span>{column.startIcon}</span>}
        <span className={`${column.iconProps?.contentClassName}`}>
          {item[column.uid]}
        </span>
        {column.endIcon && (
          <span>
            {typeof column.endIcon === "function"
              ? column.endIcon(item)
              : column.endIcon}
          </span>
        )}
      </div>
    );
  };

  const ActionIcons: {
    [key in
      | "featured"
      | "duplicate"
      | "edit"
      | "view"
      | "delete"
      | "analytics"
      | "add"
      | "share"
      | "download"
      | "user"
      | "cancel"
      | "downloadOutlined"
      | "qrCode"
      | "circleTick"
      | "circleClose"
      | "reply"
      | "mail"
      | "calendar"
      | "accept"
      | "decline"]: { stroke: string; filled: string; disabled?: string };
  } = {
    analytics: {
      stroke: "analytics-01",
      filled: "analytics-01",
      disabled: "analytics-free",
    },
    featured: { stroke: "star-stroke", filled: "star-solid" },
    duplicate: { stroke: "copy-stroke", filled: "copy-solid" },
    edit: {
      stroke: "edit-stroke",
      filled: "edit-solid",
      disabled: "disable-edit",
    },
    add: { stroke: "add-stroke", filled: "add-square" },
    view: { stroke: "eye-open-stroke", filled: "eye-open-solid" },
    delete: {
      stroke: "delete-icon",
      filled: "delete-solid",
      disabled: "disable-delete",
    },
    share: { stroke: "share-05", filled: "share-05" },
    download: { stroke: "download", filled: "download" },
    user: { stroke: "user-group-01", filled: "user-group-01" },
    cancel: { stroke: "cancel-01", filled: "cancel-01" },
    downloadOutlined: {
      stroke: "download-outlined-table",
      filled: "download-outlined-table",
    },
    qrCode: { stroke: "qr-stroke-icon", filled: "qr-stroke-icon" },
    circleTick: { stroke: "circle-tick-icon", filled: "circle-tick-icon" },
    circleClose: { stroke: "circle-close-icon", filled: "circle-close-icon" },
    reply: { stroke: "reply", filled: "reply" },
    mail: { stroke: "mail-send-01", filled: "mail-send-01" },
    calendar: { stroke: "calendar-01", filled: "calendar-01" },
    decline: { stroke: "reject-btn", filled: "reject-btn" },
    accept: { stroke: "approve-btn", filled: "approve-btn" },
  };

  const renderActionCell = (
    item: ObjectType,
    action: ActionProps,
  ): React.ReactNode => {
    if (action.renderHtml) {
      return action.renderHtml(item);
    }
    const isDisabled =
      typeof action.disabled === "function"
        ? action.disabled(item)
        : action.disabled;

    let iconType: "stroke" | "filled" | "disabled" = "stroke";
    if (typeof action.isFilled !== "undefined" && action.isFilled(item)) {
      iconType = "filled";
    } else if (isDisabled && ActionIcons[action.buttonType].disabled) {
      iconType = "disabled";
    }

    const iconName = ActionIcons[action.buttonType][iconType];

    if (!iconName) {
      return null;
    }

    const iconClass = action.iconClassName || "";

    return (
      <FeatherIcon
        icon={iconName}
        iconWidth={17}
        iconHeight={17}
        iconFillColor={iconType === "filled" ? primary : undefined}
        iconStrokeColor={
          isDisabled ? "#455245" : iconType === "stroke" ? "#455245" : undefined
        }
        parentClass={iconClass}
      />
    );
  };

  const renderSortArrow = (columnUid: string) => {
    const column = columns.find((col) => col.uid === columnUid);
    if (!column?.sortable) return null;
    if (filterData.order_by === columnUid) {
      return (
        <span className="ml-1 inline-block">
          {filterData.order === "ASC" ? (
            <FeatherIcon icon="arrow-down" iconWidth={17} />
          ) : (
            <FeatherIcon icon="arrow-up" iconWidth={17} />
          )}
        </span>
      );
    }
    return (
      <span className="ml-1 inline-block text-gray-400">
        <FeatherIcon icon="arrow-down" iconStrokeColor="#000" iconWidth={17} />
      </span>
    );
  };

  const page_count = Math.ceil(totalPage / filterData.per_page);

  const TableHeaderCells = () => {
    const ReturnHeaderCells = columns
      .filter((column) => visibleColumns.has(column.uid))
      .map((column) => {
        const isSortable = column.sortable === true;

        const handleSort = () => {
          if (isSortable && onSortChange) {
            onSortChange(
              column.uid,
              filterData.order_by === column.uid && filterData.order === "ASC"
                ? "DESC"
                : "ASC",
            );
          }
        };

        if (column.uid === "all" && column.renderHeader) {
          return (
            <TableColumn
              key={`h-col-${column.uid}-${column.headerReloadKey || ""}`}
              className={`bg-primary h-12 ${column.className}`}
              style={getColumnStyle(column)}
            >
              <div className="flex items-center gap-2">
                {column.renderHeader()}
              </div>
            </TableColumn>
          );
        }
        return (
          <TableColumn
            key={`h-col-${column.uid}`}
            className={`bg-primary h-12 ${isSortable ? "cursor-pointer select-none" : ""} ${column.className}`}
            style={getColumnStyle(column)}
            data-test-id={`table-header-${column.uid}`}
          >
            <div
              onClick={handleSort}
              onTouchEnd={handleSort}
              className={`flex items-center ${column.nameWrapperClass} ${column.headerStartIcon ? "gap-[4px]" : ""}`}
            >
              <span className="font-semibold text-sm leading-sm wrap-break-word tracking-wider text-black-800">
                {column.name}
              </span>
              {column.headerEndIcon ? (
                <span className="ml-1 flex items-center">
                  {column.headerEndIcon}
                </span>
              ) : (
                renderSortArrow(column.uid)
              )}
            </div>
          </TableColumn>
        );
      });
    if (actions.showActionColumn !== false) {
      ReturnHeaderCells.push(
        <TableColumn
          key={`h-col-actions-${actions.actionRenderKey || ""}`}
          className={`bg-primary h-12 text-right pr-5 ${actions.className}`}
          style={
            actions.width
              ? { width: actions.width, minWidth: actions.width }
              : undefined
          }
        >
          <span className="font-semibold text-sm leading-sm wrap-break-word tracking-wider text-black-800">
            Actions
          </span>
        </TableColumn>,
      );
    }

    return ReturnHeaderCells;
  };

  const TableBodyCells = (item: ObjectType, rowIndex: number) => {
    const rowId =
      uniqueKey && item[uniqueKey] !== undefined
        ? item[uniqueKey]
        : `row-${rowIndex}`;
    const ReturnBodyCells = columns
      .filter((column) => visibleColumns.has(column.uid))
      .map((column) => {
        return (
          <TableCell
            key={`col-${rowId}-${column.uid}-${reloadKey}`}
            className={`font-regular text-sm [&>span]:leading-[1.6]! tracking-wider text-[#455245] ${column.className}`}
            style={getColumnStyle(column)}
          >
            {renderCell(item, column)}
          </TableCell>
        );
      });
    if (actions.showActionColumn !== false) {
      ReturnBodyCells.push(
        <TableCell
          key={`col-${rowId}-actions`}
          className={`${actions.className}`}
          style={
            actions.width
              ? { width: actions.width, minWidth: actions.width }
              : undefined
          }
        >
          <div className="flex justify-end gap-0">
            {actions.actions?.map((action) => {
              const isDisabled =
                typeof action.displayCondition !== "undefined" &&
                !action.displayCondition(item);
              const isActionDisabled =
                typeof action.disabled === "function" && action.disabled(item);
              if (isDisabled) {
                return null;
              }
              const tooltipKey = `${item.id}-${action.buttonType}`;
              const ButtonContainer = ({
                action,
                children,
                iconWrapperClass = ``,
              }: {
                action: ActionProps;
                children: React.ReactNode;
                iconWrapperClass?: string | undefined;
              }) => {
                if (action.isLink) {
                  return (
                    <NUILink
                      className={`w-[17px] h-[17px] p-1.5 min-w-[29px] min-h-[29px] hover:bg-[#d4d4d866] rounded-md ${
                        isDisabled ? "pointer-events-none opacity-50 " : ""
                      } ${iconWrapperClass}`}
                      as={Link}
                      href={action.linkHref ? action.linkHref(item) : ""}
                      target={action.target}
                      data-test-id={`table-action-link-${action.buttonType}-${item[uniqueKey || "id"]}`}
                    >
                      {children}
                    </NUILink>
                  );
                } else {
                  return (
                    <NUIButton
                      isIconOnly
                      className={`w-[17px] h-[17px] p-1.5 min-w-[29px] min-h-[29px] hover:bg-[#d4d4d866] rounded-md ${
                        isDisabled ? "pointer-events-none opacity-0 " : ""
                      } ${iconWrapperClass}`}
                      variant="light"
                      data-testid={`table-action-${action.buttonType}-${item[uniqueKey || "id"]}`}
                      onPress={() => {
                        if (!isDisabled && action.onPress) {
                          action.onPress(item);
                        }

                        if (
                          isActionDisabled &&
                          width &&
                          width <= 1024 &&
                          !actions.actionRenderKey
                        ) {
                          setClickedTooltips((prev) => ({
                            ...prev,
                            [tooltipKey]: true,
                          }));
                          setReloadKey(reloadKey + 1);
                          setTimeout(() => {
                            setClickedTooltips((prev) => ({
                              ...prev,
                              [tooltipKey]: false,
                            }));
                            setReloadKey(reloadKey + 1);
                          }, 1000);
                        }
                      }}
                    >
                      {children}
                    </NUIButton>
                  );
                }
              };

              return (
                <React.Fragment
                  key={`body-action-${action.buttonType}-${rowId}`}
                >
                  <Tooltip
                    classNames={{
                      base: "text-gray-900 bg-white rounded-lg",
                      content:
                        "font-regular text-xs leading-[14.7px] tracking-wider text-gray-900",
                    }}
                    disableAnimation={true}
                    delay={100}
                    isDisabled={isDisabled}
                    closeDelay={0}
                    content={
                      isActionDisabled ? action.disabledTooltip : action.label
                    }
                    isOpen={clickedTooltips[tooltipKey]}
                  >
                    <div>
                      <ButtonContainer
                        action={action}
                        iconWrapperClass={action.iconWrapperClass}
                      >
                        {renderActionCell(item, action)}
                      </ButtonContainer>
                    </div>
                  </Tooltip>
                </React.Fragment>
              );
            })}
          </div>
        </TableCell>,
      );
    }
    return ReturnBodyCells;
  };

  return (
    <div className={`flex flex-col gap-5 ${wrapperClass}`}>
      {/* Search and Controls */}
      {(controls.showSearch ||
        controls.showFilters ||
        controls.showColumnSelection ||
        controls.showSorting ||
        controls.showDate ||
        controls.showTitle ||
        headerButton ||
        linkButtons ||
        customHeaderContent) && (
        <div
          className={`flex items-center gap-1 sm-mob:flex-wrap ${tableHeaderClass} ${(controls.showSearch || controls.showFilters || controls.showColumnSelection || controls.showSorting || controls.showDate || controls.showTitle || headerButton || linkButtons || customHeaderContent) && "justify-between"} ${(controls.showSearch || controls.showFilters || controls.showColumnSelection || controls.showSorting || controls.showTitle) && !(headerButton || linkButtons || customHeaderContent) && "justify-start"} ${!(controls.showSearch || controls.showFilters || controls.showColumnSelection || controls.showSorting || controls.showTitle) && (headerButton || linkButtons || customHeaderContent) && "justify-end"} mob:max-w-full `}
        >
          {(controls.showSearch ||
            controls.showFilters ||
            controls.showColumnSelection ||
            controls.showSorting ||
            controls.showDate ||
            controls.showTitle) && (
            <div className="flex items-center gap-3 ipad:gap-1 w-full flex-1 sm-mob:flex-auto">
              {controls.showTitle && (
                <div className={`w-full mob:w-full mob:!max-w-full`}>
                  {titleText}
                </div>
              )}
              {controls.showSearch && (
                <div
                  className={`max-w-full w-full xs:max-w-[364px] ${controls.searchWrapperClass}`}
                >
                  <Input
                    variant="bordered"
                    isClearable
                    className="w-full min-h-[32px] font-regular text-base tracking-wider leading-base"
                    placeholder={`Search`}
                    value={searchKey}
                    onValueChange={(value) => {
                      setSearchKey(value);
                    }}
                    startContent={
                      <FeatherIcon
                        icon="search"
                        iconWidth={20}
                        iconStrokeColor="#898F8A"
                      />
                    }
                    classNames={{
                      base: "w-full max-w-full text-gray-600",
                      input:
                        "border-none focus:outline-none shadow-none ipad:pl-2.5 ipad:pr-0 min-w-[25px]",
                      inputWrapper:
                        "border-0 focus-within:border-1 focus-within:!border-[#898F8A] transition-all shadow-none rounded-[12px] bg-primary !hover:bg-light-green w-full w-full max-w-full ",
                      innerWrapper: "shadow-none flex",
                      mainWrapper: "shadow-none",
                      label: "font-regular text-base text-gray-600",
                    }}
                  />
                </div>
              )}
              {/* {controls.showFilters && onFilterUpdate && (
                <Dropdown
                  classNames={{
                    trigger: `hover:bg-primary bg-primary mob-land:hidden ${controlClassNames?.filterClassName}`,
                    content: `${controlClassNames?.columnBaseClass}`,
                  }}
                >
                  <DropdownTrigger>
                    <NUIButton
                      variant="bordered"
                      className={`border-none font-degular-regular tracking-wider text-sm leading-sm min-w-[97px] text-gray-600 ${controls.filterButtonClass}`}
                      data-test-id="table-filter-button"
                    >
                      <FeatherIcon icon="filter-icon" iconWidth={15} />
                      <span className="pt-[3px]">Filter</span>
                    </NUIButton>
                  </DropdownTrigger>
                  <DropdownMenu
                    aria-label="Search columns"
                    closeOnSelect={true}
                    selectionMode="single"
                    selectedKeys={
                      typeof filterData.filter_by !== "undefined"
                        ? [filterData.filter_by]
                        : []
                    }
                    onSelectionChange={(keys) => {
                      const key = Array.from(keys).join("##00##");
                      onFilterUpdate(key);
                    }}
                    classNames={{
                      list: "font-degular-regular",
                    }}
                    itemClasses={{
                      base: [
                        "transition-opacity",
                        "data-[hover=true]:bg-light-green",
                        "text-gray-600",
                        "data-[selectable=true]:focus:bg-light-green",
                        "data-[pressed=true]:opacity-70",
                        "data-[focus-visible=true]:bg-light-green",
                      ],
                    }}
                  >
                    <>
                      <DropdownItem
                        className=""
                        classNames={{
                          base: "",
                          wrapper: "",
                          title: "",
                        }}
                        key="default"
                      >
                        All
                      </DropdownItem>
                      {columns
                        .filter((column) => column.uid !== "all")
                        .map((column) => (
                          <DropdownItem key={column.uid}>
                            {column.name}
                          </DropdownItem>
                        ))}
                    </>
                  </DropdownMenu>
                </Dropdown>
              )} */}
              {controls.showColumnSelection && (
                <Dropdown
                  classNames={{
                    trigger: `hover:bg-primary bg-primary mob-land:hidden ${controlClassNames?.columnClassname}`,
                    content: `${controlClassNames?.columnBaseClass}`,
                  }}
                >
                  <DropdownTrigger>
                    <NUIButton
                      variant="bordered"
                      data-test-id="table-column-selector-button"
                      className={`border-none font-semibold tracking-wider text-sm leading-sm min-w-[97px] text-gray-600 flex justify-center items-center rounded-xl ${controls.columnSelectionButtonClass}`}
                    >
                      <FeatherIcon
                        icon={(controls.columnIcon as string) || "column-icon"}
                        iconWidth={15}
                      />
                      <span>Columns</span>
                    </NUIButton>
                  </DropdownTrigger>
                  <DropdownMenu
                    aria-label="Column Selection"
                    closeOnSelect={false}
                    selectionMode="multiple"
                    selectedKeys={visibleColumns}
                    onSelectionChange={(keys) => {
                      setVisibleColumns(new Set(Array.from(keys).map(String)));
                    }}
                    classNames={{
                      base: "bg-white rounded-xl shadow-lg p-2",
                      list: "font-regular",
                    }}
                    itemClasses={{
                      base: [
                        "bg-white rounded-xl py-1",
                        "transition-opacity",
                        "text-gray-600",
                      ],
                    }}
                  >
                    {columns.map((column) => (
                      <DropdownItem key={column.uid}>
                        {column.name}
                      </DropdownItem>
                    ))}
                  </DropdownMenu>
                </Dropdown>
              )}
              {/* {controls.showSorting && onSortChange && (
                <Dropdown
                  classNames={{
                    trigger: `hover:bg-primary bg-primary mob-land:hidden ${controlClassNames?.sortClassname}`,
                    content: `${controlClassNames?.columnBaseClass}`,
                  }}
                >
                  <DropdownTrigger>
                    <NUIButton
                      variant="bordered"
                      data-test-id="table-sort-button"
                      className="border-none font-semibold tracking-wider text-sm leading-sm min-w-[68px] text-gray-600 flex justify-center items-center rounded-xl"
                    >
                      <FeatherIcon icon="sort-icon" iconWidth={15} />
                      <span>Sort</span>
                    </NUIButton>
                  </DropdownTrigger>
                  <DropdownMenu
                    aria-label="Search columns"
                    closeOnSelect={true}
                    selectionMode="single"
                    selectedKeys={
                      typeof filterData.order_by !== "undefined"
                        ? [filterData.order_by]
                        : []
                    }
                    onSelectionChange={(keys) => {
                      const key = Array.from(keys).join("##00##");
                      onSortChange(key, "DESC");
                    }}
                    classNames={{
                      base: "bg-white rounded-xl shadow-lg p-2",
                      list: "font-regular",
                    }}
                    itemClasses={{
                      base: [
                        "transition-opacity py-1",
                        "data-[hover=true]:bg-light-green",
                        "text-gray-600",
                        "data-[selectable=true]:focus:bg-light-green",
                        "data-[pressed=true]:opacity-70",
                        "data-[focus-visible=true]:bg-light-green",
                      ],
                    }}
                  >
                    <>
                      <DropdownItem
                        className=""
                        classNames={{
                          base: "",
                          wrapper: "",
                          title: "",
                        }}
                        key="default"
                      >
                        All
                      </DropdownItem>
                      {columns
                        .filter(
                          (column) =>
                            column.sortable === true && column.uid !== "all",
                        )
                        .map((column) => (
                          <DropdownItem key={column.uid}>
                            {column.name}
                          </DropdownItem>
                        ))}
                    </>
                  </DropdownMenu>
                </Dropdown>
              )} */}
              {controls.showDate && onDateFilter && (
                <FilterDatePicker
                  value={filterData.date || ""}
                  onChange={(val) => onDateFilter({ start: val, end: val })}
                />
              )}
            </div>
          )}
          {((headerButtons && headerButtons.length > 0) || linkButtons || customHeaderContent) && (
            <div
              className={`flex ml-auto items-center gap-4 sm-mob:justify-center sm-mob:mr-auto max-xs:w-full max-xs:flex-col max-xs:gap-2 ${headerButtonsWrapperClass}`}
            >
              {customHeaderContent}
              {linkButtons && (
                <LinkButton
                  href=""
                  onClick={linkButtons?.onClick}
                  className={`flex justify-center items-center rounded-xl max-xs:w-full ${linkButtons?.className}`}
                  endContent={linkButtons?.icon}
                  data-test-id="table-link-button"
                >
                  {linkButtons?.label}
                </LinkButton>
              )}

              {headerButtons?.map((btn, index) => (
                <div
                  key={index}
                  className={`flex flex-col items-center justify-center rounded-xl max-xs:w-full ${btn.buttonsWrapperClass}`}
                >
                  <Button
                    className={`ml-auto rounded-xl flex justify-center items-center max-xs:w-full max-xs:ml-0 ${btn.className}`}
                    onClick={btn.onClick}
                    isDisable={btn.isDisabled}
                    showLoader={btn.showButtonLoader}
                    tooltipContent={btn.tooltip}
                    showToolTip={Boolean(btn.tooltip)}
                    tooltipPlacement={btn.tooltipPlacement}
                    data-test-id={`table-header-button-${index}`}
                  >
                    <span
                      className={`font-semibold ${
                        btn.className
                          ?.split(" ")
                          .filter(
                            (c) =>
                              c.startsWith("text-") ||
                              c.startsWith("hover:text-"),
                          )
                          .join(" ") || "text-gray-600"
                      }`}
                    >
                      {btn.label}
                    </span>
                    {btn.icon}
                  </Button>
                  {btn.description && (
                    <p className="font-regular tracking-wider text-xs text-gray-300 text-center">
                      {btn.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
      <Table
        aria-label={label}
        className=""
        classNames={{
          base: "[&>div]:p-0 [&>div]:shadow-none",
          thead: `[&_th]:bg-[#e6e5e6] [&_th]:text-cblack [&_th]:relative [&_th]:before:absolute [&_th]:before:inset-0 [&_th]:before:shadow-table-header-shadow [&_th]:before:pointer-events-none [&>tr:first-child>th:first-child]:rounded-ss-xl [&>tr:first-child>th:last-child]:rounded-se-xl [&>tr:last-child]:border-b-0 [&>tr:last-child]:h-2.5 [&>tr:first-child>th:first-child]:shadow-table-head-first [&>tr:first-child>th:last-child]:shadow-table-head-last ${controls.tbodyClass}`,
          tbody: `[&[data-loading=true]]:min-h-[250px] [&[data-loading=true]]:rounded-xl [&[data-loading=true]]:overflow-hidden [&_tr]:border-spacing-0 [&_td]:bg-primary [&_td]:text-gray-600 [&>tr:last-child>td:first-child]:rounded-es-xl [&>tr:last-child>td:last-child]:rounded-ee-xl relative ${controls.tbodyClass}`,
          wrapper: "overflow-x-scroll horizontal-theme-scroll",
          table: `[&_thead]:block [&_tbody]:block [&_tr]:table [&_tr]:w-full [&_tr]:table-fixed ${controls.tableClass}`,
          loadingWrapper: "min-h-[250px] w-full bg-red-500",
        }}
        bottomContent={(() => {
          const showPaginationElement =
            controls.showPagination && page_count > 1;
          const showTotalCountElement =
            totalPage !== undefined && totalPage > 10;

          if (!showPaginationElement && !showTotalCountElement) {
            2;
            return null;
          }

          return (
            <div className="flex items-center justify-between w-full">
              {showPaginationElement ? (
                <Pagination
                  isCompact={true}
                  showControls
                  variant="flat"
                  showShadow
                  color="danger"
                  page={filterData.page}
                  total={page_count}
                  onChange={(pageNumber) => {
                    if (onPageChange) {
                      onPageChange(pageNumber);
                    }
                  }}
                  size="sm"
                  classNames={{
                    wrapper: "p-[2px] bg-primary rounded-lg gap-1",
                    item: " [&[data-active=true]]:!bg-gray-500 [&[data-active=true]]:!text-white !w-[30px] !min-w-[30px] !h-[30px] !bg-transparent !border-none !rounded-lg !flex !justify-center !items-center !font-regular !text-sm !leading-sm !tracking-wider !shadow-none !text-gray-800",
                    prev: "!w-[30px] !min-w-[30px] !h-[30px] !bg-transparent !border-none !rounded-lg !flex !justify-center !items-center !font-regular !text-sm !leading-sm !tracking-wider !shadow-none !text-gray-800",
                    next: "!w-[30px] !min-w-[30px] !h-[30px] !bg-transparent !border-none !rounded-lg !flex !justify-center !items-center !font-regular !text-sm !leading-sm !tracking-wider !shadow-none !text-gray-800",
                    cursor:
                      "!w-[30px] !min-w-[30px] !h-[30px] !bg-gray-500 !border-none !rounded-lg !flex !justify-center !items-center !font-regular !text-sm !leading-sm !tracking-wider !shadow-none !text-white",
                    base: "p-0 m-0",
                  }}
                />
              ) : (
                <div />
              )}
              {showTotalCountElement && (
                <span className="text-sm pr-2">
                  Total:{"   "}
                  <span className="font-bold text-black">{totalPage}</span>
                  {"   "}
                  {totalPage === 1 ? "item" : "items"}
                </span>
              )}
            </div>
          );
        })()}
        bottomContentPlacement="outside"
      >
        <TableHeader>{TableHeaderCells()}</TableHeader>
        <TableBody
          emptyContent={
            <div className="flex flex-col items-center justify-center py-12">
              <p className="mt-4 text-gray-500 text-sm">No records found</p>
            </div>
          }
          items={(() => {
            const itemsWithSpacers: (ObjectType & {
              __isSpacerRow?: string;
              __spacerId?: string;
            })[] = [];
            let spacerCounter = 0;

            (data ?? []).forEach((item, index) => {
              itemsWithSpacers.push(item);
              if (
                item.isAdminEmail &&
                index < data.length - 1 &&
                data[index + 1].isAdminEmail
              ) {
                itemsWithSpacers.push({
                  __isSpacerRow: "true",
                  __spacerId: `spacer-${spacerCounter++}`,
                });
              }
            });

            return itemsWithSpacers;
          })()}
          loadingContent={
            <div
              style={{
                minHeight: "200px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "100%",
              }}
            >
              <FeatherIcon
                icon="theme-loader"
                iconWidth={32}
                iconHeight={32}
                iconStrokeColor={primary}
              />
            </div>
          }
          loadingState={showLoader ? "loading" : "idle"}
        >
          {(item: ObjectType) => {
            if (item.__isSpacerRow === "true") {
              const spacerId = item.__spacerId || reactId;
              const totalCells =
                columns.filter((col) => visibleColumns.has(col.uid)).length + 1;
              const cells = Array.from({ length: totalCells }).map(
                (_, index) => {
                  const hideOnMobile = index >= 2 ? "mob-land:!hidden" : "";
                  return (
                    <TableCell
                      key={`spacer-cell-${index}-${spacerId}`}
                      className={`!h-3 p-0 bg-transparent ${hideOnMobile}`}
                    >
                      <div></div>
                    </TableCell>
                  );
                },
              );
              return (
                <TableRow key={`empty-row-${spacerId}`} className="!h-3">
                  {cells}
                </TableRow>
              );
            }

            const customRowClass = rowClassName ? rowClassName(item) : "";
            const index = data.indexOf(item);
            const uniqueKeyValue =
              uniqueKey && item[uniqueKey] !== undefined
                ? item[uniqueKey]
                : index;
            return (
              <TableRow
                key={`row-${uniqueKeyValue}-${index}-${reloadKey}`}
                className={`${customRowClass}`}
              >
                {TableBodyCells(item, index)}
              </TableRow>
            );
          }}
        </TableBody>
      </Table>
    </div>
  );
};

export default DynamicTable;
