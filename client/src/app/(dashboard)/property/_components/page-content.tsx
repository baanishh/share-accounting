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
import DropDownInput from "@/components/dropdown";
import { useRouter } from "next/navigation";
import { ObjectType } from "@/types";
import { getData } from "@/services/api";
import { useToast } from "@/components/toast";
import { downloadPdf } from "@/utils/download-pdf";

export default function PropertyPage() {
  const initialFormData = {
    property_name: "",
    property_type: "0",
    location: "",
    total_units: "",
    external_units: "",
    description: "",
    method: "",
    id: "",
    rented_units: 0,
    add_units: "",
  };
  const [formData, setFormData] = useState(initialFormData);
  const [propertyList, setPropertyList] = useState<ObjectType[]>([]);
  const [totalPages, setTotalPages] = useState(0);
  const [showLoader, setShowLoader] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showListLoader, setShowListLoader] = useState(false);
  const [formErrors, setFormErrors] = useState<ObjectType>({});
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [showExternalUnitsField, setShowExternalUnitsField] = useState(false);

  const router = useRouter();
  const { showToast } = useToast();

  const [filterData, setFilterData] = useState<FilterDataProps>({
    order: "DESC",
    order_by: "default",
    search: "",
    page: 1,
    per_page: 10,
  });

  const propertyTypeOptions = [
    { key: "0", label: "Labour Camp" },
    { key: "1", label: "Studio" },
    { key: "2", label: "Villa - 1 BHK" },
    { key: "3", label: "Villa - 2 BHK" },
    { key: "4", label: "Villa - Studio" },
    { key: "5", label: "Flat - 1 BHK" },
    { key: "6", label: "Flat - 2 BHK" },
    { key: "7", label: "Flat - Studio" },
  ];

  const propertyTypeMap: Record<string, string> = {
    0: "Labour Camp",
    1: "Studio",
    2: "Villa - 1 BHK",
    3: "Villa - 2 BHK",
    4: "Villa - Studio",
    5: "Flat - 1 BHK",
    6: "Flat - 2 BHK",
    7: "Flat - Studio",
  };

  const fetchProperty = useCallback(async () => {
    setShowListLoader(true);
    const response = await getData("/admin/properties/list", {
      search: filterData.search,
      sort_by: filterData.order_by,
      sort_order: filterData.order,
      page: filterData.page,
      limit: filterData.per_page,
    });

    if (response.success && response.data) {
      const formattedData = response.data.map(
        (item: ObjectType, index: number) => ({
          ...item,
          id: item._id,
          slNo: (filterData.page - 1) * filterData.per_page + index + 1,
        }),
      );
      setPropertyList(formattedData);
      setTotalPages(response.meta?.total);
      setShowListLoader(false);
    } else if (response.false) {
      const errorMap: ObjectType = {};
      (response?.errors ?? []).forEach(
        (err: { field: string; message: string }) => {
          errorMap[err.field] = err.message;
        },
      );
      setPropertyList([]);
      setTotalPages(1);
    }
    setShowListLoader(false);
  }, [
    filterData.search,
    filterData.order,
    filterData.order_by,
    filterData.page,
    filterData.per_page,
  ]);

  useEffect(() => {
    fetchProperty();
  }, [fetchProperty]);

  const columns: Column[] = [
    {
      name: "SL No",
      uid: "slNo",
      sortable: false,
    },
    {
      name: "Property",
      uid: "propertyName",
      sortable: true,
    },
    {
      name: "Type",
      uid: "propertyType",
      sortable: true,
      renderCell: (item: ObjectType) =>
        propertyTypeMap[item.propertyType] || "-",
    },
    {
      name: "Location",
      uid: "location",
      sortable: true,
    },
    {
      name: "Units",
      uid: "totalUnits",
      sortable: true,
    },
    {
      name: "Rented",
      uid: "rentedUnits",
      sortable: true,
    },
    {
      name: "Vaccant",
      uid: "vacantUnits",
      sortable: true,
    },
  ];

  const handleEdit = (item: ObjectType) => {
    const editItem = propertyList.find((obj) => obj.id === item.id);
    if (editItem) {
      const newFormData = {
        ...initialFormData,
        method: "update",
        id: String(editItem.id),
        property_name: String(editItem.propertyName || ""),
        property_type: String(editItem.propertyType || "0"),
        location: String(editItem.location || ""),
        total_units: String(editItem.totalUnits || ""),
        external_units: String(editItem.externalUnits || "0"),
        description: String(editItem.description || ""),
        rented_units: Number(editItem.rentedUnits || 0),
      };
      setFormData(newFormData);
      setShowExternalUnitsField(Number(editItem.externalUnits || 0) > 0);
      setIsModalOpen(true);
    }
  };

  const handleDelete = (item: ObjectType) => {
    const editItem = propertyList.find((obj) => obj.id === item.id);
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
      buttonType: "analytics",
      label: "Units",
      isLink: true,
      linkHref: (item: ObjectType) => {
        return `property/${item._id}`;
      },
    },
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
    tableClass: "max-ipad:min-w-[1000px]",
  };

  const handleSubmission = async () => {
    setShowLoader(true);
    let response;
    let successMessage = "";
    let errorMessage = "";
    const propertyPayload = {
      property_name: formData.property_name,
      property_type: formData.property_type,
      location: formData.location,
      total_units: formData.total_units,
      external_units: formData.external_units,
      description: formData.description,
    };
    switch (formData.method) {
      case "insert":
        response = await getData("/admin/properties/create", propertyPayload);
        successMessage = "Property added successfully.";
        errorMessage = "Failed to add property.";
        break;

      case "update":
        response = await getData("/admin/properties/update", {
          ...propertyPayload,
          id: String(formData.id),
          total_units:
            Number(formData.rented_units) > 0
              ? String(
                  Number(formData.total_units) +
                    Number(formData.add_units || 0),
                )
              : formData.total_units,
          external_units: formData.external_units,
        });
        successMessage = "Property updated successfully.";
        errorMessage = "Failed to update property.";
        break;

      case "delete":
        if (!formData.id) {
          console.error("Property ID missing");
          setShowLoader(false);
          return;
        }
        response = await getData("/admin/properties/delete", {
          id: formData.id,
        });
        successMessage = "Property deleted successfully.";
        errorMessage = "Failed to delete property.";
        break;

      default:
        setShowLoader(false);
        return;
    }

    if (response?.success) {
      setIsModalOpen(false);
      setFormErrors({});
      setFormData(initialFormData);
      if (filterData.page === 1) {
        fetchProperty();
      } else {
        setFilterData((prev) => ({ ...prev, page: 1 }));
      }
      showToast({
        type: "success",
        title: "Success",
        message: successMessage,
        duration: 4000,
      });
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

  const handleChangeSearchKey = useCallback((value: string) => {
    setFilterData((oldFilterData) => ({
      ...oldFilterData,
      search: value,
      page: 1,
    }));
  }, []);

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setFormErrors({});
  };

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
            label="Property Name"
            value={String(formData.property_name)}
            isRequired
            error={formErrors.property_name}
            onChangeValue={(v) =>
              setFormData((p) => ({ ...p, property_name: v }))
            }
          />
          <DropDownInput
            activeDropdown={activeDropdown}
            setActiveDropdown={setActiveDropdown}
            errorElementId="error-property-type"
            isRequired
            options={propertyTypeOptions}
            selectedKey={String(formData.property_type)}
            label="Property Type"
            error={formErrors.location}
            onChange={(v) => setFormData((p) => ({ ...p, property_type: v }))}
          />
          <TextInputBox
            label="Location"
            value={String(formData.location)}
            isRequired
            error={formErrors.location}
            onChangeValue={(v) => setFormData((p) => ({ ...p, location: v }))}
          />
          {Number(formData.rented_units) > 0 ? (
            <div className="flex flex-col gap-2">
              <span className="text-sm text-gray-500">
                Total Units: {formData.total_units}
              </span>
              <TextInputBox
                label="Add More Units"
                type="number"
                value={String(formData.add_units ?? "")}
                error={formErrors.total_units}
                onChangeValue={(v) =>
                  setFormData((p) => ({ ...p, add_units: v }))
                }
              />
            </div>
          ) : (
            <TextInputBox
              label="Total Units"
              type="number"
              value={String(formData.total_units)}
              isRequired
              error={formErrors.total_units}
              onChangeValue={(v) =>
                setFormData((p) => ({ ...p, total_units: v }))
              }
            />
          )}
          {!showExternalUnitsField ? (
            <Button
              variant="bordered"
              onPress={() => setShowExternalUnitsField(true)}
              className="bg-white border border-gray-200 shadow-sm text-gray-700 hover:bg-gray-50 active:scale-95 transition-all font-semibold tracking-wider text-sm rounded-xl flex items-center gap-2 px-4 py-2.5 w-full justify-center"
            >
              <FeatherIcon icon="facilities-plus" iconWidth={14} iconHeight={14} iconStrokeColor="#374151" />
              <span>Add External Units</span>
            </Button>
          ) : (
            <div className="flex items-center gap-2">
              <div className="flex-1">
                <TextInputBox
                  label="External Units"
                  type="number"
                  value={String(formData.external_units)}
                  error={formErrors.external_units}
                  onChangeValue={(v) =>
                    setFormData((p) => ({ ...p, external_units: v }))
                  }
                />
              </div>
              <Button
                variant="light"
                color="danger"
                onPress={() => {
                  setShowExternalUnitsField(false);
                  setFormData((p) => ({ ...p, external_units: "0" }));
                }}
                className="text-red-500 font-semibold text-sm hover:bg-transparent active:scale-95 transition-all px-2 py-1 h-auto"
              >
                Remove
              </Button>
            </div>
          )}
          <TextInputBox
            label="Description"
            value={String(formData.description)}
            onChangeValue={(v) =>
              setFormData((p) => ({ ...p, description: v }))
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
        onPress={handleCloseModal}
        className={`w-full font-semibold text-base leading-base tracking-wider text-black rounded-xl`}
      >
        Cancel
      </Button>
      <Button
        color="success"
        onPress={handleSubmission}
        className={`flex w-full font-semibold text-base leading-base tracking-wider text-white bg-logoblue rounded-xl`}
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
        title = `Delete Property`;
        iconName = `delete-filled`;
        break;
      case "update":
        title = `Update Property`;
        iconName = `edit-filled`;
        break;
      case "insert":
        title = `Create Property`;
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
        // title="Property"
        titleClass="hidden"
        subtitle="Manage and organize all property records efficiently"
        count={totalPages}
      />
      <div>
        <ListingTable
          showLoader={showListLoader}
          columns={columns}
          actions={{
            actions: actions,
          }}
          data={propertyList}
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
                  iconStrokeColor="#000"
                  iconHeight={15}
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
                  "admin/properties/download",
                  {
                    search: "",
                    sort_by: "createdAt",
                    sort_order: "DESC",
                  },
                  `property-report-${new Date().toISOString().split("T")[0]}.xlsx`,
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
              label: "Add Property",
              onClick: () => {
                setFormData({ ...initialFormData, method: "insert" });
                setShowExternalUnitsField(false);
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
          showDashedBars={true}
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
            if (!open) handleCloseModal();
            else setIsModalOpen(true);
          }}
          headerIconClass="hidden"
        />
      </div>
    </div>
  );
}
