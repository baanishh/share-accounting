"use client";

import {
  CommonModal,
  DatePicker,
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

export default function ExpenseDetialsPage({ prtyId }: { prtyId: string }) {
  const initialFormData = {
    method: "",
    id: "",
    description: "",
    amount: "",
    date: "",
  };
  const [formData, setFormData] = useState(initialFormData);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [expenseList, setExpenseList] = useState<ObjectType[]>([]);
  const [totalPages, setTotalPages] = useState(0);
  const [showLoader, setShowLoader] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showListLoader, setShowListLoader] = useState(false);
  const [dateRange, setDateRange] = useState({ start: "", end: "" });
  const { showToast } = useToast();

  const [filterData, setFilterData] = useState<FilterDataProps>({
    order: "DESC",
    order_by: "default",
    search: "",
    page: 1,
    per_page: 10,
    date: "",
  });

  const fetchTenants = async () => {
    setShowListLoader(true);
    const resposnse = await getData(`/admin/expense/list`, {
      property_id: `${prtyId}`,
      search: filterData.search,
      sort_by: filterData.order_by,
      sort_order: filterData.order,
      page: filterData.page,
      limit: filterData.per_page,
      date: String(filterData.date),
    });

    if (resposnse.success && resposnse.data) {
      const formattedData = resposnse.data.map(
        (item: ObjectType, index: number) => ({
          id: item._id,
          slNo: (filterData.page - 1) * filterData.per_page + index + 1,
          description: item.description || "-",
          amount: item.amount || "-",
          date: item.date || "-",
        }),
      );

      setExpenseList(formattedData);
      setTotalPages(resposnse.meta?.total);
      setShowListLoader(false);
    } else {
      setExpenseList([]);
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
    const expensePayload = {
      property: prtyId,
      description: formData.description,
      amount: Number(formData.amount),
      date: formData.date,
    };
    switch (formData.method) {
      case "insert":
        response = await getData("/admin/expense/create", expensePayload);
        successMessage = "Tenant added successfully.";
        errorMessage = "Failed to add tenant.";
        break;

      case "update":
        response = await getData("/admin/expense/update", {
          id: formData.id,
          ...expensePayload,
        });
        successMessage = "Expense updated successfully.";
        errorMessage = "Failed to update expense.";
        break;

      case "delete":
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
      name: "Description",
      uid: "description",
      sortable: true,
      className: "hidden md:table-cell",
    },
    {
      name: "Date",
      uid: "date",
      sortable: true,
      className: "hidden md:table-cell",
    },
    {
      name: "Amount",
      uid: "amount",
      sortable: true,
      className: "hidden md:table-cell",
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
        const d = String(item.date || "").split("T")[0];

        setFormData({
          ...initialFormData,
          method: "update",
          id: String(item.id),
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
    showDate: true,
    showPagination: true,
    onDateFilter: (dates: { start: string; end: string }) =>
      setFilterData((prev) => ({ ...prev, date: dates.start, page: 1 })),
  };

  const handleDateChange = (dates: { start: string; end: string }) => {
    setDateRange(dates);

    setFormData((prev) => ({
      ...prev,
      date: dates.start,
    }));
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
            onChange={handleDateChange}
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
        title = `Delete Expense`;
        iconName = `delete-filled`;
        break;
      case "update":
        title = `Update Expense`;
        iconName = `edit-filled`;
        break;
      case "insert":
        title = `Create Expense`;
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
        title="Expense Overview"
        subtitle="View and organize all expenses."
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
        data={expenseList}
        uniqueKey={"id"}
        headerButton={[
          {
            label: "Export",
            onClick: () => {
              downloadPdf(
                "admin/expense/download",
                {
                  search: filterData.search,
                  sort_by:
                    filterData.order_by === "default"
                      ? "date"
                      : filterData.order_by,
                  sort_order: filterData.order,
                  property_id: prtyId,
                  date: filterData.date ?? "",
                },
                `expense_report_${new Date().toISOString().split("T")[0]}.xlsx`,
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
            label: "Add Expense",
            onClick: () => {
              const today = new Date().toISOString().split("T")[0];
              setFormData({
                ...initialFormData,
                method: "insert",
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
