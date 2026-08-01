"use client";

import FeatherIcon from "@/assets/feather-icon";
import { CommonModal, TextInputBox, ListingTable } from "@/components";
import { HeaderDetails } from "@/components/modal";
import { getData } from "@/services/api";
import { Button } from "@heroui/react";
import { useState, useCallback } from "react";
import { Column } from "@/components/table";
import { ObjectType } from "@/types";

export interface TenantCardProps {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  isOnline?: boolean;
  onChoose?: (id: string, tenant?: TenantCardProps) => void;
}

interface FilterData {
  search: string;
  page: number;
  per_page: number;
  order: "ASC" | "DESC";
  order_by: string;
}

interface SelectTenantPageProps {
  tenants: TenantCardProps[];
  loading?: boolean;
  filterData: FilterData;
  onFilterChange: (updater: (prev: FilterData) => FilterData) => void;
  onChoose?: (id: string, tenant?: TenantCardProps) => void;
  fetchTenants: () => void;
  totalItems: number;
  selectedId: string | null;
  onConfirm: () => void;
}

const defaultForm = { full_name: "", phone_number: "", address: "", email: "" };

export default function SelectTenantPage({
  tenants,
  loading,
  filterData,
  onFilterChange,
  onChoose,
  fetchTenants,
  totalItems,
  selectedId,
  onConfirm,
}: SelectTenantPageProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showLoader, setShowLoader] = useState(false);
  const [formData, setFormData] = useState(defaultForm);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const handleClose = () => {
    setIsModalOpen(false);
    setFormErrors({});
    setFormData(defaultForm);
  };

  const handleAddTenant = async () => {
    setShowLoader(true);
    const result = await getData("/admin/tenants/register", formData);
    if (result.success) {
      handleClose();

      const newTenant: TenantCardProps = {
        id: result._id,
        name: formData.full_name,
        email: formData.email,
        phone: formData.phone_number,
        address: formData.address,
      };

      fetchTenants();
      onChoose?.(result._id, newTenant);
    } else {
      const formattedErrors: Record<string, string> = {};

      result.errors?.forEach((err: { field: string; message: string }) => {
        formattedErrors[err.field] = err.message;
      });

      setFormErrors(formattedErrors);
    }
    setShowLoader(false);
  };

  const field = (label: string, key: keyof typeof defaultForm) => (
    <TextInputBox
      type="text"
      label={label}
      value={formData[key]}
      isRequired
      onChangeValue={(val) => setFormData((prev) => ({ ...prev, [key]: val }))}
      error={formErrors[key]}
    />
  );

  const headerDetails: HeaderDetails = {
    icon: (
      <FeatherIcon
        icon="plus-filled"
        iconWidth={24}
        iconHeight={24}
        iconFillColor="#17AA5C"
      />
    ),
    title: "Add Tenant",
  };

  const formattedData = tenants.map((item, index) => ({
    id: item.id,
    slNo: (filterData.page - 1) * filterData.per_page + index + 1,
    fullName: item.name,
    email: item.email,
    phoneNumber: item.phone,
    address: item.address,
  }));

  const columns: Column[] = [
    {
      name: "Select",
      uid: "select",
      sortable: false,
      className: "w-[80px] text-center",
      renderCell: (item: ObjectType) => (
        <div
          onClick={() =>
            onChoose?.(String(item.id), {
              id: String(item.id),
              name: String(item.fullName || ""),
              email: String(item.email || ""),
              phone: String(item.phoneNumber || ""),
              address: String(item.address || ""),
            })
          }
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
      name: "Full Name",
      uid: "fullName",
      sortable: true,
    },
    {
      name: "Email",
      uid: "email",
      sortable: true,
      renderCell: (item: ObjectType) => (
        <span style={{ wordBreak: "break-all" }}>{item.email}</span>
      ),
    },
    {
      name: "Phone",
      uid: "phoneNumber",
      sortable: true,
    },
    {
      name: "Address",
      uid: "address",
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
    <div className="min-h-screen">
      <div className="flex flex-col gap-6 max-w-[1200px] mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-main-text tracking-tight">
              Select Tenant
            </h1>
            <p className="text-gray-500 mt-1 mb-0">
              {totalItems} members registered
            </p>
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
          headerButton={[
            {
              label: "New Tenant",
              onClick: () => setIsModalOpen(true),
              icon: (
                <FeatherIcon
                  icon="add-square"
                  iconFillColor="#000"
                  iconWidth={16}
                />
              ),
              className:
                "bg-white border border-gray-200 shadow-sm text-cblack! hover:bg-gray-50 active:scale-95 transition-all",
            },
            ...(selectedId
              ? [
                  {
                    label: "Confirm",
                    onClick: onConfirm,
                    className:
                      "bg-black border border-black shadow-sm text-white! hover:bg-blue-600 active:scale-95 transition-all font-semibold",
                  },
                ]
              : []),
          ]}
        />
      </div>

      <CommonModal
        isOpen={isModalOpen}
        onOpenChange={(open) => {
          if (!open) {
            handleClose();
          } else {
            setIsModalOpen(true);
          }
        }}
        headerDetails={headerDetails}
        headerIconClass="hidden"
        modalBody={
          <div className="flex flex-col gap-3">
            {field("Full Name", "full_name")}
            {field("Email", "email")}
            {field("Phone Number", "phone_number")}
            {field("Address", "address")}
          </div>
        }
        modalFooter={
          <div className="w-full flex items-center">
            <Button
              color="danger"
              variant="light"
              onPress={handleClose}
              className="w-full font-semibold! text-base! tracking-wider! text-black! rounded-xl"
            >
              Cancel
            </Button>
            <Button
              color="success"
              onPress={handleAddTenant}
              className="w-full font-semibold! text-base! tracking-wider! text-white! bg-black rounded-xl"
            >
              Add Tenant
              {showLoader && (
                <FeatherIcon
                  icon="theme-loader"
                  iconHeight={22}
                  iconWidth={22}
                  iconStrokeColor="#FFFFFF"
                />
              )}
            </Button>
          </div>
        }
      />
    </div>
  );
}
