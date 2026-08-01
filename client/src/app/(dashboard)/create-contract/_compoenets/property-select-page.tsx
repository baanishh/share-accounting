"use client";

import FeatherIcon from "@/assets/feather-icon";
import { ListingTable } from "@/components";
import { Column } from "@/components/table";
import { ObjectType } from "@/types";
import { useCallback } from "react";

export interface PropertyCardProps {
  id: string | number;
  name: string;
  address: string;
  owner?: string;
  totalUnits: number;
  occupiedUnits: number | string;
  units?: ObjectType[];
  onChoose?: (id: string | number) => void;
}

interface FilterData {
  search: string;
  page: number;
  per_page: number;
  order: "ASC" | "DESC";
  order_by: string;
}

export interface SelectPropertyPageProps {
  properties: PropertyCardProps[];
  loading?: boolean;
  filterData: FilterData;
  onFilterChange: (updater: (prev: FilterData) => FilterData) => void;
  onChoose?: (id: string | number) => void;
  setTab: React.Dispatch<
    React.SetStateAction<"tenant" | "property" | "units" | "form">
  >;
  totalItems: number;
  selectedId: string | null;
  onConfirm: () => void;
}

export default function SelectPropertyPage({
  properties,
  loading,
  filterData,
  onFilterChange,
  onChoose,
  setTab,
  totalItems,
  selectedId,
  onConfirm,
}: SelectPropertyPageProps) {
  const formattedData = properties.map((item, index) => {
    const total = item.totalUnits || 0;
    const occupied =
      typeof item.occupiedUnits === "string"
        ? parseInt(item.occupiedUnits)
        : item.occupiedUnits || 0;
    const vacant = total - occupied;
    return {
      id: item.id,
      slNo: (filterData.page - 1) * filterData.per_page + index + 1,
      propertyName: item.name,
      location: item.address,
      totalUnits: total,
      occupiedUnits: occupied,
      vacantUnits: vacant,
    };
  });

  const columns: Column[] = [
    {
      name: "Select",
      uid: "select",
      sortable: false,
      className: "w-[80px] text-center",
      renderCell: (item: ObjectType) => (
        <div
          onClick={() => onChoose?.(item.id as string | number)}
          className="flex justify-center items-center cursor-pointer"
        >
          <div
            className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all ${
              selectedId === String(item.id)
                ? "border-black bg-white"
                : "border-gray-500 bg-white"
            }`}
          >
            {selectedId === String(item.id) && (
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
      ),
    },
    {
      name: "SL No",
      uid: "slNo",
      sortable: false,
      className: "w-[70px]",
    },
    {
      name: "Property Name",
      uid: "propertyName",
      sortable: true,
    },
    {
      name: "Location",
      uid: "location",
      sortable: true,
    },
    {
      name: "Total Units",
      uid: "totalUnits",
      sortable: true,
    },
    {
      name: "Occupied Units",
      uid: "occupiedUnits",
      sortable: true,
    },
    {
      name: "Vacant Units",
      uid: "vacantUnits",
      sortable: true,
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
  const handleSearchChange = useCallback(
    (search: string) => {
      onFilterChange((prev) => ({ ...prev, search, page: 1 }));
    },
    [onFilterChange],
  );
  return (
    <div className="max-w-[1200px] mx-auto px-6 py-8">
      <div className="flex flex-col gap-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setTab("tenant")}
              className="flex justify-center items-center text-white py-3 px-3 shadow-md bg-logoblue rounded-xl border-none cursor-pointer hover:bg-blue-600 transition-all"
            >
              <FeatherIcon icon="arrow-left" />
            </button>
            <div>
              <h1 className="text-3xl font-bold text-main-text tracking-tight">
                Select Property
              </h1>
              <p className="text-gray-500 mt-1 mb-0">
                {totalItems} properties found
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
          headerButton={
            selectedId
              ? [
                  {
                    label: "Confirm",
                    onClick: onConfirm,
                    className:
                      "bg-black border border-black shadow-sm text-white! hover:bg-blue-600 active:scale-95 transition-all font-semibold",
                  },
                ]
              : undefined
          }
        />
      </div>
    </div>
  );
}
