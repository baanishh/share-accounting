"use client";

import { useEffect, useState } from "react";
import {
  ContractDetailsForm,
  SelectPropertyPage,
  SelectTenantPage,
  SelectUnitsPage,
} from ".";
import { getData } from "@/services/api";
import { ObjectType } from "@/types";
import { PropertyCardProps } from "./property-select-page";
import { TenantCardProps } from "./tenant-select-page";

export interface Unit {
  _id: string;
  property: string;
  unitNumber: string;
  capacity: number;
  occupiedCount: number;
  status: string;
  isDeleted: number;
  createdAt: string;
  updatedAt: string;
}

interface FilterData {
  search: string;
  page: number;
  per_page: number;
  order: "ASC" | "DESC";
  order_by: string;
}

interface UnitFilterData extends FilterData {
  status: string;
}

const defaultFilter: FilterData = {
  search: "",
  page: 1,
  per_page: 10,
  order: "DESC",
  order_by: "id",
};

export default function PageContent() {
  const [tab, setTab] = useState<"tenant" | "property" | "units" | "form">(
    "tenant",
  );
  const [tenantLoading, setTenantLoading] = useState(false);
  const [propertyLoading, setPropertyLoading] = useState(false);
  const [unitLoading, setUnitLoading] = useState(false);
  const [tenantList, setTenantList] = useState<TenantCardProps[]>([]);
  const [propertyList, setPropertyList] = useState<PropertyCardProps[]>([]);
  const [unitList, setUnitList] = useState<Unit[]>([]);
  const [selectedProperty, setSelectedProperty] =
    useState<PropertyCardProps | null>(null);
  const [selectedTenant, setSelectedTenant] = useState<TenantCardProps | null>(
    null,
  );
  const [tenantFilter, setTenantFilter] = useState<FilterData>(defaultFilter);
  const [propertyFilter, setPropertyFilter] =
    useState<FilterData>(defaultFilter);
  const [unitFilter, setUnitFilter] = useState<UnitFilterData>({
    ...defaultFilter,
    order: "ASC",
    order_by: "unitNumber",
    status: "", // vacant/occupied filter
  });
  const [formData, setFormData] = useState({
    tenantName: "",
    tenantEmail: "",
    tenantPhone: "",
    tenantAddress: "",
    tenanatId: "",
    propertyId: "",
    unitIds: [] as (string | number)[],
  });

  const [tenantTotal, setTenantTotal] = useState(0);
  const [propertyTotal, setPropertyTotal] = useState(0);
  const [unitTotal, setUnitTotal] = useState(0);

  useEffect(() => {
    (async () => {
      setTenantLoading(true);
      const res = await getData("/admin/tenants/list", {
        search: tenantFilter.search,
        sort_by: tenantFilter.order_by,
        sort_order: tenantFilter.order,
        page: tenantFilter.page,
        limit: tenantFilter.per_page,
      });
      if (res.success && res.data) {
        setTenantList(
          res.data.map((item: ObjectType) => ({
            id: item._id,
            name: item.fullName,
            email: item.email || "-",
            phone: item.phoneNumber || "-",
            address: item.address || "-",
          })),
        );
        setTenantTotal(res.meta?.total || 0);
      } else {
        setTenantList([]);
        setTenantTotal(0);
      }
      setTenantLoading(false);
    })();
  }, [tenantFilter]);

  useEffect(() => {
    (async () => {
      setPropertyLoading(true);
      const res = await getData("/admin/properties/list", {
        search: propertyFilter.search,
        sort_by: propertyFilter.order_by,
        sort_order: propertyFilter.order,
        page: propertyFilter.page,
        limit: propertyFilter.per_page,
      });
      if (res.success && res.data) {
        setPropertyList(
          res.data.map((item: ObjectType) => ({
            id: item._id,
            name: item.propertyName,
            address: item.location,
            owner: item.ownerName,
            totalUnits: item.totalUnits,
            occupiedUnits: item.rentedUnits,
            vacantUnits: item.vacantUnits,
          })),
        );
        setPropertyTotal(res.meta?.total || 0);
      } else {
        setPropertyList([]);
        setPropertyTotal(0);
      }
      setPropertyLoading(false);
    })();
  }, [propertyFilter]);

  useEffect(() => {
    if (!formData.propertyId) return;
    (async () => {
      setUnitLoading(true);
      const res = await getData("/admin/properties/list/units", {
        property: formData.propertyId,
        search: unitFilter.search,
        sort_by: unitFilter.order_by,
        sort_order: unitFilter.order,
        page: unitFilter.page,
        limit: unitFilter.per_page,
        status: unitFilter.status || "",
      });
      if (res.success && res.data) {
        setUnitList(res.data);
        setUnitTotal(res.meta?.total || 0);
      } else {
        setUnitList([]);
        setUnitTotal(0);
      }
      setUnitLoading(false);
    })();
  }, [formData.propertyId, unitFilter]);

  return (
    <div>
      {tab === "tenant" && (
        <SelectTenantPage
          tenants={tenantList}
          loading={tenantLoading}
          filterData={tenantFilter}
          onFilterChange={setTenantFilter}
          fetchTenants={() => setTenantFilter({ ...tenantFilter })}
          onChoose={(id, newTenant) => {
            const tenant =
              newTenant || tenantList.find((t) => String(t.id) === String(id));
            setSelectedTenant(tenant || null);
            setFormData((prev) => ({
              ...prev,
              tenanatId: String(id),
              tenantName: tenant?.name || "",
              tenantEmail: tenant?.email || "",
              tenantPhone: tenant?.phone || "",
              tenantAddress: tenant?.address || "",
            }));
          }}
          onConfirm={() => setTab("property")}
          totalItems={tenantTotal}
          selectedId={selectedTenant ? String(selectedTenant.id) : null}
        />
      )}
      {tab === "property" && (
        <SelectPropertyPage
          properties={propertyList}
          loading={propertyLoading}
          filterData={propertyFilter}
          onFilterChange={setPropertyFilter}
          setTab={setTab}
          onChoose={(id) => {
            setSelectedProperty(
              propertyList.find((p) => String(p.id) === String(id)) || null,
            );
            setFormData((prev) => ({ ...prev, propertyId: String(id) }));
          }}
          onConfirm={() => setTab("units")}
          totalItems={propertyTotal}
          selectedId={selectedProperty ? String(selectedProperty.id) : null}
        />
      )}
      {tab === "units" && (
        <SelectUnitsPage
          units={unitList}
          loading={unitLoading}
          filterData={unitFilter}
          onFilterChange={setUnitFilter}
          setTab={setTab}
          onChoose={(ids) => {
            setFormData((prev) => ({ ...prev, unitIds: ids }));
            setTab("form");
          }}
          totalItems={unitTotal}
        />
      )}
      {tab === "form" && (
        <ContractDetailsForm
          setTab={setTab}
          propertyDetails={selectedProperty}
          tenantDetails={selectedTenant}
          pageFormData={formData}
        />
      )}
    </div>
  );
}
