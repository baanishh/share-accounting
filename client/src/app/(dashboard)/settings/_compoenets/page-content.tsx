"use client";

import {
  CommonModal,
  DropDownInput,
  ListingTable,
  TextInputBox,
  TitleBlock,
  useAuth,
} from "@/components";
import { useCallback, useEffect, useState } from "react";
import { ActionProps, Column, FilterDataProps } from "@/components/table";
import FeatherIcon from "@/assets/feather-icon";
import { Button } from "@heroui/react";
import { HeaderDetails } from "@/components/modal";
import { getData } from "@/services/api";
import { ObjectType } from "@/types";
import { useToast } from "@/components/toast";
import { useRouter } from "next/navigation";
import { removeToken } from "@/utils/cookies";

export default function Settings() {
  const { role } = useAuth();
  const initialFormData = {
    method: "",
    id: "",
    username: "",
    password: "",
    role: "Admin",
    isActive: 1,
  };
  const [formData, setFormData] = useState(initialFormData);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [userList, setUserList] = useState<ObjectType[]>([]);
  const [totalPages, setTotalPages] = useState(0);
  const [showLoader, setShowLoader] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showListLoader, setShowListLoader] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isChangePass, setIsChangePass] = useState(false);

  const { showToast } = useToast();
  const router = useRouter();

  const [filterData, setFilterData] = useState<FilterDataProps>({
    order: "DESC",
    order_by: "default",
    search: "",
    page: 1,
    per_page: 10,
  });

  const roleTypeOptions = [
    { key: "Accountant", label: "Accountant" },
    { key: "Admin", label: "Admin" },
  ];

  const statusOptions = [
    { key: "0", label: "Disable" },
    { key: "1", label: "Active" },
  ];

  const fetchUsers = async () => {
    setShowListLoader(true);
    const resposnse = await getData("/admin/users/all", {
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
          username: item.username,
          password: item.password ? "********" : "-",
          role: item.role || "-",
          isActive: item.isActive,
          contractNames:
            Array.isArray(item.contractNames) && item.contractNames.length
              ? item.contractNames.join(", ")
              : "-",
        }),
      );

      setUserList(formattedData);
      setTotalPages(resposnse.meta?.total);
      setShowListLoader(false);
    } else {
      setUserList([]);
      setTotalPages(1);
    }
    setShowListLoader(false);
  };

  useEffect(() => {
    fetchUsers();
  }, [filterData]);

  const handleSubmission = async () => {
    setShowLoader(true);

    if (formData.method === "logout") {
      removeToken();
      router.replace("/login");
      showToast({
        type: "success",
        title: "Success",
        message: "Logged out successfully.",
        duration: 3000,
      });
      setIsModalOpen(false);
      setShowLoader(false);
      return;
    }

    let response;
    let successMessage = "";
    let errorMessage = "";
    const usersPayload = {
      username: formData.username,
      password: formData.password,
      role: formData.role,
      isActive: formData.isActive,
    };
    switch (formData.method) {
      case "insert":
        response = await getData("/admin/users/create", usersPayload);
        successMessage = "User added successfully.";
        errorMessage = "Failed to add user.";
        break;

      case "update":
        response = await getData("/admin/users/update", {
          ...usersPayload,
          id: formData.id,
        });
        successMessage = "User updated successfully.";
        errorMessage = "Failed to update user.";
        break;

      case "delete":
        response = await getData("/admin/users/delete", {
          id: formData.id,
        });
        successMessage = "User deleted successfully.";
        errorMessage = "Failed to delete user.";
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
        fetchUsers();
      } else {
        setFilterData((prev) => ({ ...prev, page: 1 }));
      }
    } else {
      setFormErrors(response?.errors || {});
      setShowLoader(false);
      showToast({
        type: "error",
        title: "Error",
        message: response?.message || errorMessage,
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
    },
    {
      name: "User",
      uid: "username",
      sortable: true,
    },
    {
      name: "Password",
      uid: "password",
      sortable: true,
    },
    {
      name: "Role",
      uid: "role",
      sortable: true,
    },
    {
      name: "Status",
      uid: "isActive",
      sortable: true,
      renderCell: (item) => {
        const config: Record<
          string,
          { bg: string; text: string; dot: string; label: string }
        > = {
          1: {
            bg: "#dcfce7",
            text: "#16a34a",
            dot: "#16a34a",
            label: "Active",
          },
          0: {
            bg: "#fee2e2",
            text: "#dc2626",
            dot: "#dc2626",
            label: "Disable",
          },
        };

        const s = config[item.isActive] ?? {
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

  const handleEdit = (item: ObjectType) => {
    const editItem = userList.find((obj) => obj.id === item.id);
    if (editItem) {
      const newFormData = {
        ...initialFormData,
        method: "update",
        id: String(editItem.id),
        username: String(editItem.username || ""),
        password: "",
        role: String(editItem.role || ""),
        isActive: editItem.isActive === 1 ? 1 : 0,
      };
      setFormData(newFormData);
      setIsModalOpen(true);
    }
  };

  const handleDelete = (item: ObjectType) => {
    const editItem = userList.find((obj) => obj.id === item.id);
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
    tableClass: "max-sm:min-w-[700px]",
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
      {formData.method === "logout" ? (
        <div className="flex flex-col gap-3">
          <p className="text-gray-900 font-bold tracking-wider text-base ">
            Are you sure want to logout
          </p>
        </div>
      ) : formData.method === "delete" ? (
        <div className="flex flex-col gap-3">
          <p className="text-gray-900 font-bold tracking-wider text-base ">
            Are you sure want to delete
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          <TextInputBox
            type="text"
            label="Username"
            value={formData.username}
            isRequired={true}
            onChangeValue={(val) =>
              setFormData((prev) => ({ ...prev, username: val }))
            }
            error={formErrors.username}
          />
          {formData.method === "update" && !isChangePass ? (
            <>
              <Button
                color="success"
                onPress={() => setIsChangePass(true)}
                className={`w-full font-semibold text-base leading-base tracking-wider text-white bg-logoblue rounded-xl`}
              >
                Change Password
              </Button>
            </>
          ) : (
            <TextInputBox
              label={formData.method === "update" ? "New Password" : "Password"}
              value={formData.password}
              isRequired={formData.method === "insert"}
              onChangeValue={(val) =>
                setFormData((prev) => ({ ...prev, password: val }))
              }
              error={formErrors.password}
            />
          )}
          <DropDownInput
            activeDropdown={activeDropdown}
            setActiveDropdown={setActiveDropdown}
            errorElementId="error-property-type"
            isRequired
            options={roleTypeOptions}
            selectedKey={String(formData.role)}
            label="Role (Admin/Accountant)"
            error={formErrors.role}
            onChange={(v) => setFormData((p) => ({ ...p, role: v }))}
          />
          {formData.method !== "insert" && (
            <DropDownInput
              activeDropdown={activeDropdown}
              setActiveDropdown={setActiveDropdown}
              errorElementId="error-property-type"
              isRequired
              options={statusOptions}
              selectedKey={String(formData.isActive)}
              label="Status"
              error={formErrors.isActive}
              onChange={(v) =>
                setFormData((p) => ({ ...p, isActive: Number(v) }))
              }
            />
          )}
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
        {formData.method === "logout" && "Logout"}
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
      case "logout":
        title = `Logout`;
        iconName = `logout`;
        break;
      case "delete":
        title = `Delete User`;
        iconName = `delete-filled`;
        break;
      case "update":
        title = `Update User`;
        iconName = `edit-filled`;
        break;
      case "insert":
        title = `Create User`;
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
        titleClass="hidden"
        subtitle="Configure system preferences and account settings"
        count={totalPages}
      />
      {role !== "Accountant" && (
        <ListingTable
          showLoader={showListLoader}
          columns={columns}
          actions={{
            actions: actions,
          }}
          data={userList}
          uniqueKey={"id"}
          headerButton={[
            {
              label: "Add User",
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
      )}

      <CommonModal
        modalBody={modalBody}
        headerDetails={headerDetails}
        modalFooter={modalFooter}
        isOpen={isModalOpen}
        onOpenChange={(open) => {
          setIsModalOpen(open);
          if (!open) {
            setFormErrors({});
            setIsChangePass(false);
          }
        }}
        headerIconClass="hidden"
      />
    </div>
  );
}
