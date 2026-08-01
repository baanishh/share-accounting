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

export default function Units({ ctrId }: { ctrId: string }) {
  const initialFormData = {
    method: "",
    id: "",
    full_name: "",
    phone_number: "",
    address: "",
    email: "",
    capacity: "",
  };
  const [formData, setFormData] = useState(initialFormData);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [unitList, setUnitList] = useState<ObjectType[]>([]);
  const [totalPages, setTotalPages] = useState(0);
  const [showLoader, setShowLoader] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showListLoader, setShowListLoader] = useState(false);

  const { showToast } = useToast();

  const [filterData, setFilterData] = useState<FilterDataProps>({
    order: "ASC",
    order_by: "default",
    search: "",
    page: 1,
    per_page: 10,
  });

  const fetchTenants = async () => {
    setShowListLoader(true);
    const resposnse = await getData(`/admin/properties/list/units`, {
      property: `${ctrId}`,
      search: filterData.search,
      sort_by: filterData.order_by,
      sort_order: filterData.order,
      page: filterData.page,
      limit: filterData.per_page,
    });

    if (resposnse.success && resposnse.data) {
      const formattedData = resposnse.data.map(
        (item: ObjectType, index: number) => ({
          id: item._id,
          slNo: (filterData.page - 1) * filterData.per_page + index + 1,
          unitNumber: item.unitNumber,
          capacity: item.capacity,
          occupiedCount: item.occupiedCount,
          status: item.status,
          tenantName: item.tenantName || "-",
        }),
      );

      setUnitList(formattedData);
      setTotalPages(resposnse.meta?.total);
      setShowListLoader(false);
    } else {
      setUnitList([]);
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
        response = await getData("/admin/properties/update/unit/occupancy", {
          unit_id: formData.id,
          capacity: Number(formData.capacity),
        });
        successMessage = "Occupancy updated successfully.";
        errorMessage = "Failed to update occupancy.";
        break;

      case "delete":
        response = await getData("/admin/properties/delete/unit", {
          unit_id: formData.id,
        });
        successMessage = "Unit deleted successfully.";
        errorMessage = "Failed to delete unit.";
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
      name: "Sl No",
      uid: "slNo",
      className: "w-[8%]",
    },
    {
      name: "Unit No",
      uid: "unitNumber",
      sortable: true,
    },
    {
      name: "Capacity",
      uid: "capacity",
      sortable: true,
    },
    {
      name: "Status",
      uid: "status",
      sortable: true,
      renderCell: (item) => {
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
    {
      name: "Tenant",
      uid: "tenantName",
      sortable: true,
    },
  ];

  const handleDelete = (item: ObjectType) => {
    if (item.status === "2") return;
    setFormData({
      ...initialFormData,
      method: "delete",
      id: String(item.id),
    });
    setIsModalOpen(true);
  };

  const actions: ActionProps[] = [
    {
      buttonType: "edit",
      label: "Edit",
      onPress: (item) => {
        setFormData({
          ...initialFormData,
          method: "update",
          id: String(item.id),
          capacity: String(item.capacity ?? ""),
        });
        setIsModalOpen(true);
      },
      disabled: (item: ObjectType) => item.status === "3",
      disabledTooltip: "External units cannot be edited",
    },
    {
      buttonType: "delete",
      label: "Delete",
      onPress: handleDelete,
      disabled: (item: ObjectType) => item.status === "2",
      disabledTooltip: "Cannot delete",
      // displayCondition(item) {
      //   return item.status === "1";
      // },
    },
  ];

  const fullTableControls = {
    showSearch: true,
    showFilters: false,
    showColumnSelection: true,
    showSorting: true,
    showPagination: true,
    tableClass: "max-sm:min-w-[1000px]",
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
            type="number"
            label="Capacity"
            value={formData.capacity}
            isRequired={true}
            onChangeValue={(val) =>
              setFormData((prev) => ({ ...prev, capacity: val }))
            }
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
        title = `Delete Unit`;
        iconName = `delete-filled`;
        break;
      case "update":
        title = `Update Occupancy`;
        iconName = `edit-filled`;
        break;
      case "insert":
        title = `Create Unit`;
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
        title="Units"
        subtitle="View and organize all units within the property."
        count={totalPages}
        backBtn
      />
      <ListingTable
        showLoader={showListLoader}
        columns={columns}
        actions={{
          className: "w-[18%]",
          actions: actions,
        }}
        data={unitList}
        uniqueKey={"id"}
        // headerButton={[
        //   {
        //     label: "Export",
        //     onClick: () => {
        //       downloadPdf(
        //         "admin/tenants/download",
        //         {
        //           search: "",
        //           sort_by: "createdAt",
        //           sort_order: "DESC",
        //         },
        //         `tenant_report_${new Date().toISOString().split("T")[0]}.xlsx`,
        //       );
        //     },
        //     icon: (
        //       <FeatherIcon
        //         icon="download"
        //         iconWidth={15}
        //         iconHeight={15}
        //         iconStrokeColor="#fff"
        //       />
        //     ),
        //     className: "bg-logoblue text-white!",
        //   },
        //   {
        //     label: "Add Units",
        //     onClick: () => {
        //       setFormData({ ...initialFormData, method: "insert" });
        //       setIsModalOpen(true);
        //     },
        //     icon: (
        //       <FeatherIcon
        //         icon="add-square"
        //         iconWidth={15}
        //         iconHeight={15}
        //         iconFillColor="#fff"
        //       />
        //     ),
        //     className: "bg-logoblue text-white!",
        //   },
        // ]}
        tableHeaderClass="flex flex-col gap-4 ipad:!flex-row ipad:gap-3"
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
            setFormErrors({});
          }
        }}
        headerIconClass="hidden"
      />
    </div>
  );
}
