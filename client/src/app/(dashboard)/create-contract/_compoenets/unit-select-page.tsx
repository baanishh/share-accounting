"use client";

import FeatherIcon from "@/assets/feather-icon";
import { ListingTable } from "@/components";
import { Column } from "@/components/table";
import { ObjectType } from "@/types";
import { useState, useCallback } from "react";
import { Unit } from "./page-content";
import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Button as NUIButton,
} from "@heroui/react";

interface FilterData {
  search: string;
  page: number;
  per_page: number;
  order: "ASC" | "DESC";
  order_by: string;
  status: string;
}

interface SelectUnitsPageProps {
  units: Unit[];
  onChoose: (ids: (string | number)[]) => void;
  setTab: React.Dispatch<
    React.SetStateAction<"tenant" | "property" | "units" | "form">
  >;
  loading?: boolean;
  filterData: FilterData;
  onFilterChange: (updater: (prev: FilterData) => FilterData) => void;
  totalItems: number;
}

export default function SelectUnitsPage({
  units,
  onChoose,
  setTab,
  loading,
  filterData,
  onFilterChange,
  totalItems,
}: SelectUnitsPageProps) {
  const [selectedIds, setSelectedIds] = useState<(string | number)[]>([]);

  const handleSearchChange = useCallback(
    (search: string) => {
      onFilterChange((prev) => ({ ...prev, search, page: 1 }));
    },
    [onFilterChange],
  );

  const formattedData = units.map((item, index) => ({
    id: item._id,
    slNo: (filterData.page - 1) * filterData.per_page + index + 1,
    unitNumber: item.unitNumber,
    capacity: `${item.capacity} persons`,
    occupiedCount: item.occupiedCount,
    isOccupied: item.status === "2" || item.status === "3" ? 1 : 0,
    status: item.status, // "1", "2" or "3"
  }));

  const handleToggle = (id: string | number) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const vacantFilteredIds = formattedData
    .filter((u) => u.isOccupied === 0)
    .map((u) => u.id);

  const selectedCount = selectedIds.length;

  const columns: Column[] = [
    {
      name: "Select",
      uid: "select",
      sortable: false,
      className: "w-[80px] text-center",
      renderCell: (item: ObjectType) => {
        const isOccupied = item.isOccupied === 1;
        const isSelected = selectedIds.includes(item.id as string | number);
        return (
          <div
            onClick={() =>
              !isOccupied && handleToggle(item.id as string | number)
            }
            className={`flex justify-center items-center ${
              isOccupied ? "cursor-not-allowed opacity-50" : "cursor-pointer"
            }`}
          >
            <div
              className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all ${
                isSelected
                  ? "border-black bg-white"
                  : "border-gray-500 bg-white"
              }`}
            >
              {isSelected && (
                <svg
                  className="w-3.5 h-3.5 text-black"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              )}
            </div>
          </div>
        );
      },
    },
    {
      name: "SL No",
      uid: "slNo",
      sortable: false,
      className: "w-[70px]",
    },
    {
      name: "Unit Number",
      uid: "unitNumber",
      sortable: true,
    },
    {
      name: "Capacity",
      uid: "capacity",
      sortable: true,
    },
    {
      name: "Occupants",
      uid: "occupiedCount",
      sortable: true,
    },
    {
      name: "Status",
      uid: "status",
      sortable: true,
      renderCell: (item: ObjectType) => {
        const config: Record<
          string,
          { bg: string; text: string; dot: string; label: string }
        > = {
          "1": {
            bg: "#dcfce7",
            text: "#16a34a",
            dot: "#16a34a",
            label: "Available",
          },
          "2": {
            bg: "#fee2e2",
            text: "#dc2626",
            dot: "#dc2626",
            label: "Occupied",
          },
          "3": {
            bg: "#eff6ff",
            text: "#2563eb",
            dot: "#2563eb",
            label: "External",
          },
        };

        const s = config[item.status] ?? {
          bg: "#f3f4f6",
          text: "#6b7280",
          dot: "#6b7280",
          label: "Unknown",
        };

        return (
          <span
            style={{
              background: s.bg,
              color: s.text,
              borderRadius: 999,
              padding: "2px 10px",
              fontSize: 12,
              fontWeight: 500,
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              whiteSpace: "nowrap",
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: s.dot,
                flexShrink: 0,
              }}
            />
            {s.label}
          </span>
        );
      },
    },
  ];

  const fullTableControls = {
    showSearch: true,
    showFilters: false,
    showColumnSelection: false,
    showSorting: true,
    showPagination: true,
    tableClass: "min-w-[800px]",
  };

  return (
    <div className="max-w-[1200px] mx-auto px-6 py-8">
      <div className="flex flex-col gap-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setTab("property")}
              className="flex justify-center items-center text-white py-3 px-3 shadow-md bg-logoblue rounded-xl border-none cursor-pointer hover:bg-blue-600 transition-all"
            >
              <FeatherIcon icon="arrow-left" />
            </button>
            <div>
              <h1 className="text-3xl font-bold text-main-text tracking-tight">
                Select Units
              </h1>
              <p className="text-gray-500 mt-1 mb-0">
                {totalItems} units total
              </p>
            </div>
          </div>
        </div>

        <ListingTable
          showLoader={loading}
          columns={columns}
          actions={{ showActionColumn: false }}
          data={formattedData}
          uniqueKey="id"
          onChangeSearchKey={handleSearchChange}
          onSortChange={(order_by, order) =>
            onFilterChange((prev) => ({ ...prev, order_by, order, page: 1 }))
          }
          onPageChange={(page) => onFilterChange((prev) => ({ ...prev, page }))}
          controls={fullTableControls}
          totalPage={totalItems}
          filterData={filterData}
          customHeaderContent={
            <Dropdown
              classNames={{
                trigger: "hover:bg-primary bg-primary",
              }}
            >
              <DropdownTrigger>
                <NUIButton
                  variant="bordered"
                  className="bg-white border border-gray-200 shadow-sm text-gray-600 hover:bg-gray-50 active:scale-95 transition-all font-semibold tracking-wider text-sm rounded-xl flex items-center gap-2 px-4 py-2"
                >
                  <FeatherIcon icon="filter-icon" iconWidth={15} />
                  <span>
                    {!filterData.status
                      ? "All Statuses"
                      : filterData.status === "1"
                        ? "Vacant"
                        : "Occupied"}
                  </span>
                </NUIButton>
              </DropdownTrigger>
              <DropdownMenu
                aria-label="Status Filter"
                closeOnSelect={true}
                selectionMode="single"
                selectedKeys={new Set([filterData.status || "all"])}
                onSelectionChange={(keys) => {
                  const val = Array.from(keys)[0] as string;
                  onFilterChange((prev) => ({
                    ...prev,
                    status: val === "all" ? "" : val,
                    page: 1,
                  }));
                }}
                classNames={{
                  base: "bg-white rounded-xl shadow-lg p-2 border border-gray-100",
                  list: "font-regular",
                }}
                itemClasses={{
                  base: [
                    "bg-white rounded-xl py-2 px-3",
                    "transition-all",
                    "text-gray-600",
                    "hover:bg-gray-100",
                    "data-[hover=true]:bg-gray-100",
                  ],
                }}
              >
                <DropdownItem key="all">All Statuses</DropdownItem>
                <DropdownItem key="1">Vacant</DropdownItem>
                <DropdownItem key="2">Occupied</DropdownItem>
              </DropdownMenu>
            </Dropdown>
          }
          headerButton={[
            ...(selectedCount > 0
              ? [
                  {
                    label: "Confirm",
                    onClick: () => onChoose(selectedIds),
                    className:
                      "bg-black border border-black shadow-sm text-white! hover:bg-blue-600 active:scale-95 transition-all font-semibold",
                  },
                ]
              : []),
          ]}
        />
      </div>
    </div>
  );
}
