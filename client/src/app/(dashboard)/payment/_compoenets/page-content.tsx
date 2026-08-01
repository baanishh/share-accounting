"use client";

import {
  CommonModal,
  ListingTable,
  TextInputBox,
  TitleBlock,
} from "@/components";
import { useCallback, useEffect, useState } from "react";
import { ActionProps, Column, FilterDataProps } from "@/components/table";
import FeatherIcon from "@/assets/feather-icon";
import { Button } from "@heroui/react";
import { HeaderDetails } from "@/components/modal";
import { getData } from "@/services/api";
import { ObjectType } from "@/types";
import { useToast } from "@/components/toast";
import { downloadPdf } from "@/utils/download-pdf";

export default function TenantPage() {
  const initialFormData = {
    method: "",
    id: "",
    full_name: "",
    phone_number: "",
    address: "",
    email: "",
  };
  const [formData, setFormData] = useState(initialFormData);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [tenantList, setTenantList] = useState<ObjectType[]>([]);
  const [totalPages, setTotalPages] = useState(0);
  const [showLoader, setShowLoader] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showListLoader, setShowListLoader] = useState(false);

  const { showToast } = useToast();

  const [filterData, setFilterData] = useState<FilterDataProps>({
    order: "DESC",
    order_by: "default",
    search: "",
    page: 1,
    per_page: 10,
    date: new Date().toISOString().slice(0, 7),
  });

  const fetchTenants = async () => {
    setShowListLoader(true);
    const resposnse = await getData("/admin/payment/list", {
      search: filterData.search,
      sort_by: filterData.order_by,
      sort_order: filterData.order,
      page: filterData.page,
      limit: filterData.per_page,
      date: filterData.date ?? "",
    });

    if (resposnse.success && resposnse.data) {
      const formattedData = resposnse.data.map(
        (item: ObjectType, index: number) => ({
          contractId: item.contractId,
          slNo: (filterData.page - 1) * filterData.per_page + index + 1,
          contractLabel: item.contractLabel || "-",
          tenantName: item.tenantName || "-",
          property: item.propertyName || "-",
          month: item.month || "",
          amount: item.amount || "",
          dueDate: item.dueDate || "",
          paidDate: item.paidDate || "",
          status: item.status || "",
        }),
      );

      setTenantList(formattedData);
      setTotalPages(resposnse.meta?.total);
      setShowListLoader(false);
    } else {
      setTenantList([]);
      setTotalPages(1);
    }
    setShowListLoader(false);
  };

  useEffect(() => {
    fetchTenants();
  }, [filterData]);

  const handleSubmission = async () => {
    setShowLoader(true);
    let response;
    let successMessage = "";
    let errorMessage = "";
    const tenantPayload = {
      full_name: formData.full_name,
      phone_number: formData.phone_number,
      address: formData.address,
      email: formData.email,
    };
    switch (formData.method) {
      case "insert":
        response = await getData("/admin/tenants/register", tenantPayload);
        successMessage = "Tenant added successfully.";
        errorMessage = "Failed to add tenant.";
        break;

      case "update":
        response = await getData("/admin/tenants/update", {
          ...tenantPayload,
          id: formData.id,
        });
        successMessage = "Tenant updated successfully.";
        errorMessage = "Failed to update tenant.";
        break;

      case "delete":
        response = await getData("/admin/tenants/delete", {
          id: formData.id,
        });
        successMessage = "Tenant deleted successfully.";
        errorMessage = "Failed to delete tenant.";
        break;
    }

    if (response?.success) {
      showToast({
        type: "success",
        title: "Success",
        message: successMessage,
        duration: 4000,
      });
      setIsModalOpen(false);
      setFormData(initialFormData);
      if (filterData.page === 1) {
        fetchTenants();
      } else {
        setFilterData((prev) => ({ ...prev, page: 1 }));
      }
    } else {
      setFormErrors(response?.errors || {});
      setShowLoader(false);
      showToast({
        type: "error",
        title: "Error",
        message: errorMessage,
        duration: 4000,
      });
    }
    setShowLoader(false);
  };

  const columns: Column[] = [
    {
      name: "SL No",
      uid: "slNo",
      sortable: false,
      className: "w-[8%]",
    },
    {
      name: "Contract",
      uid: "contractLabel",
      sortable: true,
      className: "w-[12%]",
    },
    {
      name: "Tenant",
      uid: "tenantName",
      sortable: true,
      className: "w-[10%]",
    },
    {
      name: "Property",
      uid: "property",
      sortable: true,
      className: "w-[15%]",
    },
    {
      name: "Month",
      uid: "month",
      sortable: true,
      className: "w-[10%]",
    },
    {
      name: "Amount",
      uid: "amount",
      sortable: true,
      className: "whitespace-nowrap w-[10%]",
      // renderCell: (item) =>
      //   `AED ${Number(item.amount || 0).toLocaleString("en-AE", {
      //     minimumFractionDigits: 2,
      //     maximumFractionDigits: 2,
      //   })}`,
    },
    {
      name: "Due Date",
      uid: "dueDate",
      sortable: true,
      className: "whitespace-nowrap w-[10%]",

      renderCell: (item) =>
        item.dueDate
          ? new Date(item.dueDate).toLocaleDateString("en-GB", {
              day: "2-digit",
              month: "short",
            })
          : "-",
    },
    {
      name: "Paid Date",
      uid: "paidDate",
      className: "whitespace-nowrap w-[10%]",

      sortable: true,
      renderCell: (item) =>
        item.paidDate
          ? new Date(item.paidDate).toLocaleDateString("en-GB", {
              day: "2-digit",
              month: "short",
            })
          : "-",
    },
    {
      name: "Status",
      uid: "status",
      className: "whitespace-nowrap w-[10%]",

      sortable: true,
      renderCell: (item) => {
        const config: Record<
          string,
          { bg: string; text: string; dot: string; label: string }
        > = {
          "0": {
            bg: "#fee2e2",
            text: "#dc2626",
            dot: "#dc2626",
            label: "Unpaid",
          },
          "1": {
            bg: "#dcfce7",
            text: "#16a34a",
            dot: "#16a34a",
            label: "Paid",
          },
          "2": {
            bg: "#fee2e2",
            text: "#dc2626",
            dot: "#dc2626",
            label: "Overdue",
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

  const actions: ActionProps[] = [
    {
      buttonType: "edit",
      label: "Edit",
      isLink: true,
      linkHref: (item: ObjectType) => {
        return `contract/${item.contractId}`;
      },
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
    <>
      {formData.method === "delete" ? (
        <div className="flex flex-col gap-3">
          <p className="text-gray-900 font-bold tracking-wider text-base ">
            Are you sure want to delete
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          <TextInputBox
            type="text"
            label="Full Name"
            value={formData.full_name}
            isRequired={true}
            onChangeValue={(val) =>
              setFormData((prev) => ({ ...prev, full_name: val }))
            }
            error={formErrors.full_name}
          />
          <TextInputBox
            type="text"
            label="Email"
            value={formData.email}
            isRequired={true}
            onChangeValue={(val) =>
              setFormData((prev) => ({ ...prev, email: val }))
            }
            error={formErrors.email}
          />
          <TextInputBox
            type="text"
            label="Phone Number"
            value={formData.phone_number}
            isRequired={true}
            onChangeValue={(val) =>
              setFormData((prev) => ({ ...prev, phone_number: val }))
            }
            error={formErrors.phone_number}
          />
          <TextInputBox
            type="text"
            label="Address"
            value={formData.address}
            isRequired={true}
            onChangeValue={(val) =>
              setFormData((prev) => ({ ...prev, address: val }))
            }
            error={formErrors.address}
          />
        </div>
      )}
    </>
  );

  const modalFooter = (
    <div className="w-full flex items-center">
      <Button
        color="danger"
        variant="light"
        onPress={() => {
          setIsModalOpen(false);
          setFormErrors({});
          setFormData(initialFormData);
        }}
        className={`w-full font-semibold text-base leading-base tracking-wider text-black rounded-xl`}
      >
        Cancel
      </Button>
      <Button
        color="success"
        onPress={handleSubmission}
        className={`w-full font-semibold text-base leading-base tracking-wider text-white bg-logoblue rounded-xl`}
        disabled={showLoader}
      >
        {formData.method === "delete" && "Delete"}
        {formData.method === "update" && "Update"}
        {formData.method === "insert" && "Create"}
        {showLoader && (
          <FeatherIcon
            icon="theme-loader"
            iconHeight={22}
            iconWidth={22}
            iconStrokeColor={"#FFFFFF"}
          />
        )}
      </Button>
    </div>
  );

  const getHeaderTitle = (method: string) => {
    let title = ``;
    let iconName = "";
    switch (method) {
      case "delete":
        title = `Delete Tenant`;
        iconName = `delete-filled`;
        break;
      case "update":
        title = `Update Tenant`;
        iconName = `edit-filled`;
        break;
      case "insert":
        title = `Create Tenant`;
        iconName = `plus-filled`;
        break;
    }
    return { title, iconName };
  };

  const headerDetails: HeaderDetails = {
    icon: (
      <FeatherIcon
        icon={getHeaderTitle(formData.method).iconName}
        iconWidth={24}
        iconHeight={24}
        iconFillColor={"#17AA5C"}
      />
    ),
    title: getHeaderTitle(formData.method).title,
  };

  return (
    <div className="flex flex-col gap-5">
      <TitleBlock
        // title="Payment"
        titleClass="hidden"
        subtitle="Manage rent payments, deposits, and transaction records"
        count={totalPages}
      />
      <ListingTable
        showLoader={showListLoader}
        columns={columns}
        actions={{
          actions: actions,
          className: "w-[8%]",
        }}
        data={tenantList}
        uniqueKey={"id"}
        headerButton={[
          {
            label: "Export",
            onClick: () => {
              downloadPdf(
                "admin/payment/download",
                {
                  search: filterData.search,
                  sort_by: filterData.order_by,
                  sort_order: filterData.order,
                  date: filterData.date ?? "",
                },
                `payment-report-${new Date().toISOString().split("T")[0]}.xlsx`,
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
        onChangeSearchKey={handleChangeSearchKey}
        controls={fullTableControls}
        totalPage={totalPages}
        filterData={filterData}
        onDateFilter={(dates) =>
          setFilterData((prev) => ({ ...prev, date: dates.start, page: 1 }))
        }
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
            setFormErrors({});
          }
        }}
        headerIconClass="hidden"
      />
    </div>
  );
}
