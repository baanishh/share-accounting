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
import { useRouter } from "next/navigation";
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

  const router = useRouter();
  const { showToast } = useToast();

  const [filterData, setFilterData] = useState<FilterDataProps>({
    order: "DESC",
    order_by: "default",
    search: "",
    page: 1,
    per_page: 10,
  });

  const fetchTenants = async () => {
    setShowListLoader(true);
    const resposnse = await getData("/admin/tenants/list", {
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
          fullName: item.fullName,
          email: item.email || "-",
          phoneNumber: item.phoneNumber || "-",
          address: item.address || "",
          totalContracts: item.totalContracts || "-",
          contractNames:
            Array.isArray(item.contractNames) && item.contractNames.length
              ? item.contractNames
              : [],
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
      setFormErrors({});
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
      className: "w-[7%]",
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
      renderCell: (item: ObjectType) => {
        return <span style={{ wordBreak: "break-all" }}>{item.email}</span>;
      },
    },
    {
      name: "Phone",
      uid: "phoneNumber",
      sortable: true,
    },
    {
      name: "No of CTR",
      uid: "totalContracts",
      sortable: true,
      className: "!break-all",
    },
    {
      name: "Contracts",
      uid: "contractNames",
      sortable: true,
      renderCell: (item: ObjectType) => {
        if (!Array.isArray(item.contractNames) || !item.contractNames.length) {
          return <span>-</span>;
        }

        return (
          <div className="flex flex-col">
            {item.contractNames.map((name: string, index: number) => (
              <span key={index}>
                {index + 1}. {name}
              </span>
            ))}
          </div>
        );
      },
    },
  ];

  const handleEdit = (item: ObjectType) => {
    const editItem = tenantList.find((obj) => obj.id === item.id);
    if (editItem) {
      const newFormData = {
        ...initialFormData,
        method: "update",
        id: String(editItem.id),
        full_name: String(editItem.fullName || ""),
        phone_number: String(editItem.phoneNumber || ""),
        address: String(editItem.address || ""),
        email: String(editItem.email || ""),
      };
      setFormData(newFormData);
      setIsModalOpen(true);
    }
  };

  const handleDelete = (item: ObjectType) => {
    const editItem = tenantList.find((obj) => obj.id === item.id);
    if (editItem) {
      setFormData({
        ...initialFormData,
        method: "delete",
        id: String(editItem.id),
      });
      setIsModalOpen(true);
    }
  };

  const actions: ActionProps[] = [
    {
      buttonType: "edit",
      label: "Edit",
      onPress: handleEdit,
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
    tableClass: "max-laptop:min-w-[800px]",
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
          <p className="text-gray-900 font-bold tracking-wider text-base">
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
            type="number"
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
        className={`w-full font-semibold text-base leading-base tracking-wider text-white bg-logoblue hover:bg-blue-300 rounded-xl`}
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
        // title="Tenant"
        titleClass="hidden"
        subtitle="Manage tenant profiles and lease information"
        count={totalPages}
      />
      <ListingTable
        showLoader={showListLoader}
        columns={columns}
        actions={{
          actions: actions,
          className: "w-[10%]",
        }}
        data={tenantList}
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
                // iconFillColor="#000000"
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
                "admin/tenants/download",
                {
                  search: "",
                  sort_by: "createdAt",
                  sort_order: "DESC",
                },
                `tenant_report_${new Date().toISOString().split("T")[0]}.xlsx`,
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
          {
            label: "Add Tenant",
            onClick: () => {
              setFormData({ ...initialFormData, method: "insert" });
              setIsModalOpen(true);
            },
            icon: (
              <FeatherIcon
                icon="add-square"
                iconWidth={15}
                iconHeight={15}
                iconFillColor="#000"
              />
            ),
            className:
              "bg-white border border-gray-200 shadow-sm text-cblack! hover:bg-gray-50 active:scale-95 transition-all",
          },
        ]}
        tableHeaderClass="flex flex-col gap-4 ipad:!flex-row ipad:gap-3"
        headerButtonsWrapperClass="xs:flex-row flex-col xs:gap-2"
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
