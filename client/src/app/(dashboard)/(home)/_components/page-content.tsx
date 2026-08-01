"use client";

import {
  CommonModal,
  DashboardCards,
  DatePicker,
  ListingTable,
  TextInputBox,
} from "@/components";
import { useCallback, useState, useEffect } from "react";
import { ActionProps, Column, FilterDataProps } from "@/components/table";
import FeatherIcon from "@/assets/feather-icon";
import { Button } from "@heroui/react";
import { HeaderDetails } from "@/components/modal";
import DropDownInput from "@/components/dropdown";
import { getData } from "@/services/api";

export default function DashboardPage({ stats }: { stats: any[] }) {
  const [totalPages, setTotalPages] = useState(0);
  const [showLoader, setShowLoader] = useState(false);
  const [value, setValue] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showListLoader, setShowListLoader] = useState(false);

  const [dashboardData, setDashboardData] = useState<any[]>(stats || []);
  const [period, setPeriod] = useState<"monthly" | "yearly">("yearly");

  const fetchStats = useCallback(async (selectedPeriod: string) => {
    setShowLoader(true);
    try {
      const res = await getData("/admin/dashboard/stats", {
        filter: selectedPeriod,
      });
      if (res?.success) {
        setDashboardData(res.data);
      }
    } catch (error) {
      console.error("Failed to fetch stats:", error);
    } finally {
      setShowLoader(false);
    }
  }, []);

  useEffect(() => {
    // Skip initial fetch for yearly since it's provided by SSR stats
    if (period === "monthly") {
      fetchStats("monthly");
    } else if (period === "yearly" && stats) {
      // If switching back to yearly, we can either use initial stats or re-fetch
      // Re-fetching ensures data is fresh
      fetchStats("yearly");
    }
  }, [period, fetchStats, stats]);

  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [dropDownValue, setDropDownValue] = useState("1");

  const [dateRange, setDateRange] = useState({ start: "", end: "" });
  const [dateError, setDateError] = useState("");

  const [filterData, setFilterData] = useState<FilterDataProps>({
    order: "DESC",
    order_by: "default",
    search: "",
    page: 1,
    per_page: 10,
  });

  const showOptions = [
    { key: "1", label: "Show" },
    { key: "0", label: "Hide" },
  ];

  const handleDateChange = (dates: { start: string; end: string }) => {
    setDateRange(dates);
    if (!dates.start || !dates.end) {
      setDateError("Please select both dates");
    } else {
      setDateError("");
    }
  };

  const columns: Column[] = [
    {
      name: "ID",
      uid: "id",
      sortable: true,
      className: "w-[8%] hidden md:table-cell",
    },
    { name: "Alert email", uid: "email", sortable: true, className: "w-[37%]" },
    {
      name: "Alert Amount",
      uid: "amount",
      sortable: true,
      className: "w-[37%] mob-land:hidden",
    },
  ];

  const actions: ActionProps[] = [
    {
      buttonType: "edit",
      label: "Edit Alert",
      onPress: () => [],
    },
    {
      buttonType: "delete",
      label: "Delete Alert",
      onPress: () => [],
    },
  ];

  const fullTableControls = {
    showSearch: true,
    showFilters: false,
    showColumnSelection: true,
    showSorting: true,
    showPagination: true,
  };

  const handleChangeSearchKey = useCallback((value: string) => {
    setFilterData((oldFilterData) => ({
      ...oldFilterData,
      search: value,
      page: 1,
    }));
  }, []);

  const modalBody = (
    <div className="flex flex-col gap-3 px-5 py-9">
      <>
        <TextInputBox
          type="text"
          label="Alert email address"
          value={value}
          isRequired={true}
          onChangeValue={(value) => setValue(value)}
          // error={"rere"}
        />
        <DropDownInput
          activeDropdown={activeDropdown}
          setActiveDropdown={setActiveDropdown}
          // error={formError.country}
          errorElementId="error-country"
          isRequired={true}
          options={showOptions}
          selectedKey={dropDownValue}
          label="Country"
          onChange={(value) => {
            setDropDownValue(value);
          }}
        />

        <DatePicker
          label="Event Date"
          selectedDates={dateRange}
          onChange={handleDateChange}
          // error={dateError}
          errorElementId="error-dates"
          description="Select your event start and end dates"
        />
      </>
    </div>
  );

  const modalFooter = (
    <div className="w-full flex items-center">
      <Button
        color="danger"
        variant="light"
        onPress={() => setIsModalOpen(false)}
        className={`w-full !font-semibold !text-base !leading-base !tracking-wider !text-black rounded-xl`}
      >
        Cancel
      </Button>
      <Button
        color="success"
        onPress={() => {}}
        className={`w-full !font-semibold !text-base !leading-base !tracking-wider !text-white bg-black rounded-xl`}
        // disabled={showLoader}
      >
        {/* {formData.method === "delete" && "Delete"}
        {formData.method === "update" && "Update Alert"}
        {formData.method === "insert" && "Create Alert"} */}
        Add Data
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
        title = `Delete Alert`;
        iconName = `delete-filled`;
        break;
      case "update":
        title = `Update Alert`;
        iconName = `edit-filled`;
        break;
      case "insert":
        title = `Create Alert`;
        iconName = `plus-filled`;
        break;
    }
    return { title, iconName };
  };

  const headerDetails: HeaderDetails = {
    icon: (
      <FeatherIcon
        icon={getHeaderTitle("insert").iconName}
        iconWidth={24}
        iconHeight={24}
        iconFillColor={"#17AA5C"}
      />
    ),
    title: "test title",
  };

  const alertList = [
    {
      id: "1",
      email: "john@example.com",
      amount: "₹10,000",
    },
    {
      id: "2",
      email: "alice@example.com",
      amount: "₹25,500",
    },
    {
      id: "3",
      email: "banish@gmail.com",
      amount: "₹5,200",
    },
    {
      id: "4",
      email: "testuser@mail.com",
      amount: "₹18,000",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-gray-600 mt-1">
            Welcome back! Here's your overview.
          </p>
        </div>
        <div className="flex bg-gray-100 p-1 rounded-xl w-fit">
          <button
            onClick={() => setPeriod("monthly")}
            className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition-all ${
              period === "monthly"
                ? "bg-white text-black shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setPeriod("yearly")}
            className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition-all ${
              period === "yearly"
                ? "bg-white text-black shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            Yearly
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="flex flex-wrap gap-2.5">
        {dashboardData.map((card, index) => (
          <div
            key={index}
            className="w-full md:w-[calc(50%-5px)] lg:w-[calc(25%-7.5px)]"
          >
            <DashboardCards
              title={card.title}
              Value={card.Value}
              trend={card.trend}
              percentage={card.percentage}
              chartData={card.chartData}
              color={card.color}
            />
          </div>
        ))}
      </div>

      {/* Listing table */}
      <div>
        <ListingTable
          showLoader={showListLoader}
          columns={columns}
          actions={{
            className: "w-[18%]",
            actions: actions,
          }}
          data={alertList}
          uniqueKey={"id"}
          headerButton={{
            label: "Add Alert",
            onClick: () => setIsModalOpen(true),
            icon: (
              <FeatherIcon
                icon="add-square"
                iconFillColor="black"
                iconHeight={15}
                iconWidth={15}
              />
            ),
            variant: "solid",
            className: "bg-primary text-white",
          }}
          tableHeaderClass="flex flex-col gap-4 xs-sm:flex-row xs-sm:gap-3"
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
          onOpenChange={setIsModalOpen}
          headerIconClass="hidden"
        />
      </div>
    </div>
  );
}
