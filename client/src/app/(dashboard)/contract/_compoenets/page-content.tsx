"use client";

import { ListingTable, TitleBlock, CommonModal } from "@/components";
import { useCallback, useEffect, useState } from "react";
import { ActionProps, Column, FilterDataProps } from "@/components/table";
import FeatherIcon from "@/assets/feather-icon";
import { getData } from "@/services/api";
import { ObjectType } from "@/types";
import { downloadPdf } from "@/utils/download-pdf";
import { useRouter } from "next/navigation";
import { Button } from "@heroui/react";
import { HeaderDetails } from "@/components/modal";
import { useToast } from "@/components/toast";

interface ContractItem {
  units: ObjectType;
  _id: string;
  property: {
    ownerName: string;
    propertyName: string;
    propertyType: number;
    location: string;
  };
  tenant: {
    email: string;
    phoneNumber: string;
    fullName: string;
    ownerName: string;
  };
  startDate: string;
  endDate: string;
  rentAmount: number;
  securityDeposit: number;
  facilities: string[];
  contractName: string;
}

export default function ContractPage() {
  const [contracts, setContracts] = useState([]);
  const [totalPages, setTotalPages] = useState(0);
  const [showListLoader, setShowListLoader] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ id: "" });
  const [showLoader, setShowLoader] = useState(false);
  const { showToast } = useToast();

  const router = useRouter();

  const [filterData, setFilterData] = useState<FilterDataProps>({
    order: "DESC",
    order_by: "default",
    search: "",
    page: 1,
    per_page: 10,
    date: new Date().toISOString().slice(0, 7),
  });

  const FACILITY_MAP: Record<string, string> = {
    "0": "Bunk Bed",
    "1": "Mattress",
    "2": "Pillow",
    "3": "Bedsheet",
    "4": "Gas and Stove",
  };

  const fetchContracts = async () => {
    setShowListLoader(true);

    const response = await getData("/admin/contract/list", {
      search: filterData.search,
      sort_by: filterData.order_by,
      sort_order: filterData.order,
      page: filterData.page,
      limit: filterData.per_page,
      date: filterData.date ?? "",
    });

    if (response.success && response.data) {
      const formattedData = response.data.map(
        (item: ContractItem, index: number) => ({
          slNo: (filterData.page - 1) * filterData.per_page + index + 1,
          id: item._id,
          propertyName: item.property?.propertyName ?? "—",
          propertyType:
            item.property?.propertyType === 1 ? "Residential" : "Commercial",
          location: item.property?.location ?? "—",
          ownerName: item.property?.ownerName ?? "—",
          fullName: item.tenant?.fullName ?? "—",
          tenantEmail: item.tenant?.email ?? "—",
          tenantPhone: item.tenant?.phoneNumber ?? "—",
          startDate: item.startDate
            ? new Date(item.startDate).toLocaleDateString()
            : "—",
          endDate: item.endDate
            ? new Date(item.endDate).toLocaleDateString()
            : "—",
          rentAmount: item.rentAmount ?? 0,
          securityDeposit: item.securityDeposit ?? 0,
          totalUnits: item.units?.length ?? 0,
          facilities: item.facilities ?? [],
          contractName: item.contractName ?? "-",
        }),
      );

      setContracts(formattedData);
      setTotalPages(response.meta?.total);
    } else {
      setContracts([]);
      setTotalPages(1);
    }

    setShowListLoader(false);
  };

  useEffect(() => {
    fetchContracts();
  }, [filterData]);

  const columns: Column[] = [
    {
      name: "Sl No",
      uid: "slNo",
      sortable: true,
    },
    {
      name: "Contract",
      uid: "contractName",
      sortable: true,
    },
    {
      name: "Property Name",
      uid: "propertyName",
      sortable: true,
    },
    {
      name: "Tenant",
      uid: "fullName",
      sortable: true,
    },
    {
      name: "Facilities",
      uid: "facilities",
      sortable: true,
      renderCell: (item) => {
        const facilities = Array.isArray(item.facilities)
          ? item.facilities
          : [];
        return (
          <div className="whitespace-normal wrap-break-word line-clamp-none">
            {facilities
              .map((f: string) => FACILITY_MAP[f.trim()])
              .filter(Boolean)
              .join(", ") || "-"}
          </div>
        );
      },
    },
    {
      name: "Start Date",
      uid: "startDate",
      sortable: true,
    },
    {
      name: "End Date",
      uid: "endDate",
      sortable: true,
    },
    {
      name: "Rent Amount",
      uid: "rentAmount",
      sortable: true,
      renderCell: (item) => {
        return `AED ${Number(item.rentAmount || 0).toLocaleString("en-AE", {
          minimumFractionDigits: 2,
        })}`;
      },
    },
    {
      name: "Total Units",
      uid: "totalUnits",
      sortable: true,
    },
  ];

  const handleDelete = (item: ObjectType) => {
    setFormData({ id: String(item.id) });
    setIsModalOpen(true);
  };

  const handleSubmission = async () => {
    setShowLoader(true);
    const response = await getData("/admin/contract/delete", {
      contract_id: formData.id,
    });

    if (response?.success) {
      showToast({
        type: "success",
        title: "Success",
        message: "Contract deleted successfully.",
        duration: 4000,
      });
      setIsModalOpen(false);
      setFormData({ id: "" });
      if (filterData.page === 1) {
        fetchContracts();
      } else {
        setFilterData((prev) => ({ ...prev, page: 1 }));
      }
    } else {
      showToast({
        type: "error",
        title: "Error",
        message: response?.message || "Failed to delete contract.",
        duration: 4000,
      });
    }
    setShowLoader(false);
  };

  const actions: ActionProps[] = [
    {
      buttonType: "edit",
      label: "Edit",
      isLink: true,
      linkHref: (item: ObjectType) => {
        return `contract/${item.id}`;
      },
    },
    {
      buttonType: "downloadOutlined",
      label: "Download",
      onPress: (item: ObjectType) => {
        downloadPdf(
          "admin/contract/generate/pdf",
          { contract_id: String(item.id) },
          "contract.pdf",
        );
      },
    },
    {
      buttonType: "delete",
      label: "Delete",
      onPress: handleDelete,
    },
  ];

  const fullTableControls = {
    showSearch: true,
    showFilters: false,
    showColumnSelection: true,
    showSorting: true,
    showPagination: true,
    showDate: true,
    tableClass: "max-laptop:min-w-[1000px]",
  };

  const handleChangeSearchKey = useCallback((value: string) => {
    setFilterData((oldFilterData) => ({
      ...oldFilterData,
      search: value,
      page: 1,
    }));
  }, []);

  const modalBody = (
    <div className="flex flex-col gap-3">
      <p className="text-gray-900 font-bold tracking-wider text-base">
        Are you sure you want to delete this contract? This will also delete all associated payment records and vacate the assigned units.
      </p>
    </div>
  );

  const modalFooter = (
    <div className="w-full flex items-center gap-2">
      <Button
        color="danger"
        variant="light"
        onPress={() => {
          setIsModalOpen(false);
          setFormData({ id: "" });
        }}
        className="w-full font-semibold text-base leading-base tracking-wider text-black rounded-xl"
      >
        Cancel
      </Button>
      <Button
        color="success"
        onPress={handleSubmission}
        className="w-full font-semibold text-base leading-base tracking-wider text-white bg-logoblue rounded-xl"
        disabled={showLoader}
      >
        Delete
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
  );

  const headerDetails: HeaderDetails = {
    icon: (
      <FeatherIcon
        icon="delete-filled"
        iconWidth={24}
        iconHeight={24}
        iconFillColor="#17AA5C"
      />
    ),
    title: "Delete Contract",
  };

  return (
    <div className="flex flex-col gap-5">
      <TitleBlock
        // title="Contract"
        titleClass="hidden"
        subtitle="Manage lease agreements and tenant contracts"
        count={totalPages}
      />
      <ListingTable
        showLoader={showListLoader}
        columns={columns}
        actions={{
          actions: actions,
          width: "100px",
        }}
        data={contracts}
        uniqueKey={"id"}
        headerButton={[
          {
            label: "Create Contract",
            onClick: () => {
              router.push("/create-contract");
            },
            icon: (
              <FeatherIcon
                icon="create-contract"
                iconWidth={15}
                iconHeight={15}
                // iconFillColor=""
              />
            ),
            className:
              "bg-white border border-gray-200 shadow-sm text-cblack! hover:bg-gray-50 active:scale-95 transition-all",
            tooltip: "Create Contract",
          },
          {
            label: "Export",
            onClick: () => {
              downloadPdf(
                "admin/contract/download",
                {
                  search: filterData.search,
                  sort_by: filterData.order_by,
                  sort_order: filterData.order,
                  date: filterData.date ?? "",
                },
                `contract-report-${new Date().toISOString().split("T")[0]}.xlsx`,
              );
            },
            icon: (
              <FeatherIcon
                icon="download"
                iconWidth={15}
                iconHeight={15}
                iconStrokeColor="#000"
              />
            ),
            className:
              "bg-white border border-gray-200 shadow-sm text-cblack! hover:bg-gray-50 active:scale-95 transition-all",
          },
        ]}
        tableHeaderClass="flex flex-col gap-4 ipad:!flex-row ipad:gap-3"
        onDateFilter={(dates) =>
          setFilterData((prev) => ({ ...prev, date: dates.start, page: 1 }))
        }
        onChangeSearchKey={handleChangeSearchKey}
        controls={fullTableControls}
        totalPage={totalPages}
        filterData={filterData}
        onSortChange={(order_by: string, order: "ASC" | "DESC") => {
          setFilterData((prev) => ({
            ...prev,
            order: order,
            order_by: order_by,
            page: 1,
          }));
        }}
        onPageChange={(page) => {
          setFilterData((prev) => ({
            ...prev,
            page: page,
          }));
        }}
      />

      <CommonModal
        modalBody={modalBody}
        headerDetails={headerDetails}
        modalFooter={modalFooter}
        isOpen={isModalOpen}
        onOpenChange={(open) => {
          setIsModalOpen(open);
          if (!open) {
            setFormData({ id: "" });
          }
        }}
        headerIconClass="hidden"
      />
    </div>
  );
}
