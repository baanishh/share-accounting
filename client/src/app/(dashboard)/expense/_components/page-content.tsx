"use client";

import {
  ListingTable,
  TitleBlock,
  CommonModal,
  TextInputBox,
  DatePicker,
  DropDownInput,
} from "@/components";
import { useCallback, useEffect, useState } from "react";
import { ActionProps, Column, FilterDataProps } from "@/components/table";
import { getData } from "@/services/api";
import { ObjectType } from "@/types";
import { Button } from "@heroui/react";
import FeatherIcon from "@/assets/feather-icon";
import { HeaderDetails } from "@/components/modal";
import { useToast } from "@/components/toast";
import { downloadPdf } from "@/utils/download-pdf";

export default function ExpensePage() {
  const initialFormData = {
    method: "", // "insert-property" | "insert-other" | "update-other" | "delete-other"
    id: "",
    property: "",
    description: "",
    amount: "",
    date: "",
  };

  const [activeTab, setActiveTab] = useState<"property" | "other">("property");
  const [expenseList, setExpenseList] = useState<ObjectType[]>([]);
  const [totalPages, setTotalPages] = useState(0);
  const [showListLoader, setShowListLoader] = useState(false);
  const [showLoader, setShowLoader] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState(initialFormData);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [dateRange, setDateRange] = useState({ start: "", end: "" });
  const [properties, setProperties] = useState<
    { key: string; label: string }[]
  >([]);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const { showToast } = useToast();

  const [filterData, setFilterData] = useState<FilterDataProps>({
    order: "DESC",
    order_by: "default",
    search: "",
    page: 1,
    per_page: 10,
    date: "",
  });

  // Fetch properties for the dropdown select
  const fetchPropertiesList = async () => {
    const response = await getData("/admin/properties/list", {
      search: "",
      sort_by: "propertyName",
      sort_order: "ASC",
      page: 1,
      limit: 1000,
    });
    if (response.success && response.data) {
      setProperties(
        response.data.map((p: any) => ({
          key: p._id,
          label: p.propertyName,
        })),
      );
    }
  };

  useEffect(() => {
    fetchPropertiesList();
  }, []);

  // Reset filter when switching tabs
  useEffect(() => {
    setFilterData({
      order: "DESC",
      order_by: "default",
      search: "",
      page: 1,
      per_page: 10,
      date: "",
    });
  }, [activeTab]);

  const fetchExpenses = async () => {
    setShowListLoader(true);
    if (activeTab === "property") {
      const response = await getData("/admin/expense/property-expense", {
        search: filterData.search,
        sort_by: filterData.order_by,
        sort_order: filterData.order,
        page: filterData.page,
        limit: filterData.per_page,
        date: filterData.date ?? "",
      });

      if (response.success && response.data) {
        const formattedData = response.data.map(
          (item: ObjectType, index: number) => ({
            id: item._id,
            slNo: (filterData.page - 1) * filterData.per_page + index + 1,
            propertyName: item.propertyName,
            totalUnits: item.totalUnits || "0",
            totalExpense: item.totalExpense || "0",
          }),
        );
        setExpenseList(formattedData);
        setTotalPages(response.meta?.total || 1);
      } else {
        setExpenseList([]);
        setTotalPages(1);
      }
    } else {
      const response = await getData("/admin/expense/list", {
        property_id: "other",
        search: filterData.search,
        sort_by:
          filterData.order_by === "default" ? "date" : filterData.order_by,
        sort_order: filterData.order,
        page: filterData.page,
        limit: filterData.per_page,
        date: filterData.date ?? "",
      });

      if (response.success && response.data) {
        const formattedData = response.data.map(
          (item: ObjectType, index: number) => ({
            id: item._id,
            slNo: (filterData.page - 1) * filterData.per_page + index + 1,
            description: item.description || "-",
            amount: item.amount || "-",
            date: item.date ? String(item.date).split("T")[0] : "-",
          }),
        );
        setExpenseList(formattedData);
        setTotalPages(response.meta?.total || 1);
      } else {
        setExpenseList([]);
        setTotalPages(1);
      }
    }
    setShowListLoader(false);
  };

  useEffect(() => {
    fetchExpenses();
  }, [filterData, activeTab]);

  const handleSubmission = async () => {
    setShowLoader(true);
    let response;
    let successMessage = "";
    let errorMessage = "";

    const expensePayload: any = {
      description: formData.description,
      amount: Number(formData.amount),
      date: formData.date,
    };

    if (formData.method === "insert-property") {
      expensePayload.property = formData.property;
    } else if (formData.method === "update-other") {
      expensePayload.property = null;
    }

    switch (formData.method) {
      case "insert-property":
      case "insert-other":
        response = await getData("/admin/expense/create", expensePayload);
        successMessage = "Expense added successfully.";
        errorMessage = "Failed to add expense.";
        break;

      case "update-other":
        response = await getData("/admin/expense/update", {
          id: formData.id,
          ...expensePayload,
        });
        successMessage = "Expense updated successfully.";
        errorMessage = "Failed to update expense.";
        break;

      case "delete-other":
        response = await getData("/admin/expense/delete", {
          id: formData.id,
        });
        successMessage = "Expense deleted successfully.";
        errorMessage = "Failed to delete expense.";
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
      fetchExpenses();
    } else {
      setFormErrors(response?.errors || {});
      showToast({
        type: "error",
        title: "Error",
        message: errorMessage,
        duration: 4000,
      });
    }
    setShowLoader(false);
  };

  const columns: Column[] =
    activeTab === "property"
      ? [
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
            name: "No Of Units",
            uid: "totalUnits",
            sortable: true,
          },
          {
            name: "Total Expense",
            uid: "totalExpense",
            sortable: true,
          },
        ]
      : [
          {
            name: "SL No",
            uid: "slNo",
            sortable: false,
          },
          {
            name: "Description",
            uid: "description",
            sortable: true,
          },
          {
            name: "Date",
            uid: "date",
            sortable: true,
          },
          {
            name: "Amount",
            uid: "amount",
            sortable: true,
          },
        ];

  const actions: ActionProps[] =
    activeTab === "property"
      ? [
          {
            buttonType: "view",
            label: "View",
            isLink: true,
            linkHref: (item: ObjectType) => `expense/${item.id}`,
          },
        ]
      : [
          {
            buttonType: "edit",
            label: "Edit",
            onPress: (item) => {
              const d = String(item.date || "").split("T")[0];
              setFormData({
                method: "update-other",
                id: String(item.id),
                property: "",
                description: String(item.description) || "",
                amount: String(item.amount || ""),
                date: d,
              });
              setDateRange({ start: d, end: d });
              setIsModalOpen(true);
            },
          },
          {
            buttonType: "delete",
            label: "Delete",
            onPress: (item) => {
              setFormData({
                method: "delete-other",
                id: String(item.id),
                property: "",
                description: "",
                amount: "",
                date: "",
              });
              setIsModalOpen(true);
            },
          },
        ];

  const handleChangeSearchKey = useCallback((value: string) => {
    setFilterData((prev) => ({
      ...prev,
      search: value,
      page: 1,
    }));
  }, []);

  const headerTitleDetails = (method: string) => {
    let title = "";
    let iconName = "";
    switch (method) {
      case "delete-other":
        title = "Delete Expense";
        iconName = "delete-filled";
        break;
      case "update-other":
        title = "Update Expense";
        iconName = "edit-filled";
        break;
      case "insert-property":
      case "insert-other":
        title = "Create Expense";
        iconName = "plus-filled";
        break;
    }
    return { title, iconName };
  };

  const headerDetails: HeaderDetails = {
    icon: (
      <FeatherIcon
        icon={headerTitleDetails(formData.method).iconName || "plus-filled"}
        iconWidth={24}
        iconHeight={24}
        iconFillColor={"#17AA5C"}
      />
    ),
    title: headerTitleDetails(formData.method).title,
  };

  const modalBody = (
    <>
      {formData.method === "delete-other" ? (
        <div className="flex flex-col gap-3">
          <p className="text-gray-900 font-bold tracking-wider text-base">
            Are you sure want to delete this expense?
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {formData.method === "insert-property" && (
            <DropDownInput
              activeDropdown={activeDropdown}
              setActiveDropdown={setActiveDropdown}
              error={formErrors.property}
              isRequired={true}
              options={properties}
              selectedKey={formData.property}
              label="Select Property"
              onChange={(value) => {
                setFormData((prev) => ({ ...prev, property: value }));
              }}
            />
          )}
          <TextInputBox
            type="number"
            label="Amount"
            value={formData.amount}
            isRequired={true}
            error={formErrors.amount}
            onChangeValue={(val) =>
              setFormData((prev) => ({ ...prev, amount: val }))
            }
          />
          <TextInputBox
            type="text"
            label="Description"
            value={formData.description}
            isRequired={true}
            error={formErrors.description}
            onChangeValue={(val) =>
              setFormData((prev) => ({ ...prev, description: val }))
            }
          />
          <DatePicker
            singleDate
            label="Date"
            error={formErrors.date}
            selectedDates={dateRange}
            onChange={(dates) => {
              setDateRange(dates);
              setFormData((prev) => ({ ...prev, date: dates.start }));
            }}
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
        className={`w-full font-semibold text-base leading-base tracking-wider text-white bg-black rounded-xl`}
        disabled={showLoader}
      >
        {formData.method === "delete-other" && "Delete"}
        {formData.method === "update-other" && "Update"}
        {formData.method.startsWith("insert") && "Create"}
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

  const headerButton = [
    {
      label: "Export",
      onClick: () => {
        if (activeTab === "property") {
          downloadPdf(
            "admin/expense/property-expense-download",
            {
              search: filterData.search,
              sort_by:
                filterData.order_by === "default"
                  ? "propertyName"
                  : filterData.order_by,
              sort_order: filterData.order,
              date: filterData.date ?? "",
            },
            `property_wise_expenses_${new Date().toISOString().split("T")[0]}.xlsx`,
          );
        } else {
          downloadPdf(
            "admin/expense/download",
            {
              search: filterData.search,
              sort_by:
                filterData.order_by === "default"
                  ? "date"
                  : filterData.order_by,
              sort_order: filterData.order,
              property_id: "other",
              date: filterData.date ?? "",
            },
            `other_expenses_${new Date().toISOString().split("T")[0]}.xlsx`,
          );
        }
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
      label: "Add Expense",
      onClick: () => {
        const today = new Date().toISOString().split("T")[0];
        setFormData({
          ...initialFormData,
          method: activeTab === "property" ? "insert-property" : "insert-other",
          date: today,
        });
        setDateRange({ start: today, end: today });
        setIsModalOpen(true);
      },
      icon: (
        <FeatherIcon
          icon="add-square"
          iconWidth={15}
          iconHeight={15}
          iconFillColor="#fff"
        />
      ),
      className:
        "bg-white border border-gray-200 shadow-sm text-cblack! hover:bg-gray-50 active:scale-95 transition-all",
    },
  ];

  return (
    <div className="flex flex-col gap-5">
      <TitleBlock
        titleClass="hidden"
        subtitle={
          activeTab === "property"
            ? "Manage property expenses"
            : "Manage general other expenses"
        }
        count={totalPages}
      />

      {/* Tabs */}
      <div className="flex gap-1 bg-white rounded-2xl p-1.5 shadow-sm border border-slate-100 mb-2 overflow-x-auto w-fit">
        <button
          onClick={() => setActiveTab("property")}
          className={`min-w-[80px] text-sm font-semibold px-4 py-2 rounded-xl transition-all whitespace-nowrap ${
            activeTab === "property"
              ? "bg-logoblue text-white shadow-sm"
              : "text-slate-500 hover:text-slate-700 hover:bg-slate-50"
          }`}
        >
          Property Wise Expenses
        </button>
        <button
          onClick={() => setActiveTab("other")}
          className={`min-w-[80px] text-sm font-semibold px-4 py-2 rounded-xl transition-all whitespace-nowrap ${
            activeTab === "other"
              ? "bg-logoblue text-white shadow-sm"
              : "text-slate-500 hover:text-slate-700 hover:bg-slate-50"
          }`}
        >
          Other Expenses
        </button>
      </div>

      <ListingTable
        key={activeTab}
        showLoader={showListLoader}
        columns={columns}
        actions={{
          className: activeTab === "property" ? "w-[12%]" : "w-[18%]",
          actions: actions,
        }}
        data={expenseList}
        uniqueKey="id"
        onChangeSearchKey={handleChangeSearchKey}
        controls={{
          showSearch: true,
          showFilters: false,
          showColumnSelection: true,
          showSorting: true,
          showPagination: true,
          showDate: true,
          tableClass: "max-sm:min-w-[700px]",
        }}
        onDateFilter={(dates) =>
          setFilterData((prev) => ({ ...prev, date: dates.start, page: 1 }))
        }
        totalPage={totalPages}
        filterData={filterData}
        onSortChange={(order_by: string, order: "ASC" | "DESC") => {
          setFilterData((prev) => ({ ...prev, order, order_by, page: 1 }));
        }}
        onPageChange={(page) => {
          setFilterData((prev) => ({ ...prev, page }));
        }}
        headerButton={headerButton}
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
