import { BASE_API_FASTAPI } from "../config";
import { getTaskHeaders } from "./types/task";

export interface ContractEntity {
  id: string;
  contract_number?: string;
  customer_id?: string | null;
  customer_name?: string;
  customer_address?: string;
  customer_phone?: string;
  customer_tax_code?: string;
  customer_representative?: string;
  customer_representative_title?: string;
  project_id?: string | null;
  project_name?: string;
  quotation_id?: string | null;
  date?: string;
  vendor_representative?: string;
  qlkd_approver_name?: string;
  pgd_approver_name?: string;
  scale?: string;
  size?: string;
  currency?: string;
  total_value?: string | number;
  vat_percent?: string | number;
  total_after_tax?: string | number;
  status?: string;
  approval_status?: string;
  notes?: string;
  created_date?: string;
  updated_date?: string;
  [key: string]: unknown;
}

export type ContractPayload = Partial<Omit<ContractEntity, "id" | "created_date" | "updated_date">>;

async function requestContract<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_API_FASTAPI}${path}`, {
    ...init,
    headers: {
      ...getTaskHeaders(),
      ...(init?.headers || {}),
    },
  });

  if (!res.ok) {
    const err = (await res.json().catch(() => ({}))) as {
      detail?: string | { msg?: string }[];
      message?: string;
    };
    const msg = Array.isArray(err?.detail)
      ? err.detail.map((d) => d.msg || "").filter(Boolean).join(", ")
      : err?.detail || err?.message || `Lỗi ${res.status}`;
    throw new Error(msg);
  }

  if (res.status === 204) return undefined as T;
  return res.json().catch(() => null as T);
}

/** Lấy danh sách hợp đồng: GET /api/v1/entities/Contract */
export async function getContracts(limit = 200): Promise<ContractEntity[]> {
  const data = await requestContract<
    ContractEntity[] | { items?: ContractEntity[]; data?: ContractEntity[] }
  >(`/api/v1/entities/Contract?limit=${limit}`, { method: "GET" });

  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.items)) return data.items;
  if (Array.isArray(data?.data)) return data.data;
  return [];
}

type WrappedContractResponse = ContractEntity | { data?: ContractEntity; item?: ContractEntity };

function unwrapContractEntity(res: WrappedContractResponse): ContractEntity {
  if (res && typeof res === "object") {
    if ("data" in res && res.data && typeof res.data === "object") {
      return res.data as ContractEntity;
    }
    if ("item" in res && res.item && typeof res.item === "object") {
      return res.item as ContractEntity;
    }
  }
  return res as ContractEntity;
}

/** Lấy chi tiết hợp đồng: GET /api/v1/entities/Contract/{Contract_id} */
export async function getContractById(id: string): Promise<ContractEntity> {
  const data = await requestContract<WrappedContractResponse>(
    `/api/v1/entities/Contract/${encodeURIComponent(id)}`,
    { method: "GET" }
  );
  return unwrapContractEntity(data);
}

/** Tạo mới hợp đồng: POST /api/v1/entities/Contract */
export async function createContract(payload: ContractPayload): Promise<ContractEntity> {
  const data = await requestContract<WrappedContractResponse>("/api/v1/entities/Contract", {
    method: "POST",
    body: JSON.stringify(payload),
  });
  return unwrapContractEntity(data);
}

/** Cập nhật hợp đồng: PUT /api/v1/entities/Contract/{Contract_id} */
export async function updateContract(
  id: string,
  payload: ContractPayload
): Promise<ContractEntity> {
  const data = await requestContract<WrappedContractResponse>(
    `/api/v1/entities/Contract/${encodeURIComponent(id)}`,
    {
      method: "PUT",
      body: JSON.stringify(payload),
    }
  );
  return unwrapContractEntity(data);
}

/** Xóa một hợp đồng: DELETE /api/v1/entities/Contract/{Contract_id} */
export async function deleteContract(id: string): Promise<void> {
  await requestContract<void>(`/api/v1/entities/Contract/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}

/** Xóa nhiều hợp đồng: DELETE /api/v1/entities/Contract */
export async function deleteManyContracts(ids: string[]): Promise<void> {
  await requestContract<void>("/api/v1/entities/Contract", {
    method: "DELETE",
    body: JSON.stringify({ ids }),
  });
}

/** Tạo hàng loạt hợp đồng: POST /api/v1/entities/Contract/bulk */
export async function bulkCreateContracts(payloads: ContractPayload[]): Promise<ContractEntity[]> {
  const data = await requestContract<
    ContractEntity[] | { items?: ContractEntity[]; data?: ContractEntity[] }
  >("/api/v1/entities/Contract/bulk", {
    method: "POST",
    body: JSON.stringify(payloads),
  });

  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.items)) return data.items;
  if (Array.isArray(data?.data)) return data.data;
  return [];
}

/** Khôi phục hợp đồng: PUT /api/v1/entities/Contract/{Contract_id}/restore */
export async function restoreContract(id: string): Promise<ContractEntity> {
  return requestContract<ContractEntity>(
    `/api/v1/entities/Contract/${encodeURIComponent(id)}/restore`,
    { method: "PUT" }
  );
}
