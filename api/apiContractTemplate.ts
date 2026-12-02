import { BASE_API_FASTAPI } from "../config";
import { getTaskHeaders } from "./types/task";

export interface ContractTemplateEntity {
  id: string;
  template_name?: string;
  contract_language?: string;
  description?: string;
  content_vi?: string;
  content_en?: string;
  terms_conditions_json?: string;
  created_by_name?: string;
  usage_count?: string | number;
  is_system?: boolean;
  created_date?: string;
  updated_date?: string;
  [key: string]: unknown;
}

export type ContractTemplatePayload = Partial<
  Omit<ContractTemplateEntity, "id" | "created_date" | "updated_date">
>;

type WrappedTemplateResponse =
  | ContractTemplateEntity
  | { data?: ContractTemplateEntity; item?: ContractTemplateEntity };

function unwrapTemplateEntity(res: WrappedTemplateResponse): ContractTemplateEntity {
  if (res && typeof res === "object") {
    if ("data" in res && res.data && typeof res.data === "object") {
      return res.data as ContractTemplateEntity;
    }
    if ("item" in res && res.item && typeof res.item === "object") {
      return res.item as ContractTemplateEntity;
    }
  }
  return res as ContractTemplateEntity;
}

async function requestContractTemplate<T>(path: string, init?: RequestInit): Promise<T> {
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

/** Lấy danh sách mẫu hợp đồng: GET /api/v1/entities/ContractTemplate */
export async function getContractTemplates(limit = 200): Promise<ContractTemplateEntity[]> {
  const data = await requestContractTemplate<
    ContractTemplateEntity[] | { items?: ContractTemplateEntity[]; data?: ContractTemplateEntity[] }
  >(`/api/v1/entities/ContractTemplate?limit=${limit}`, { method: "GET" });

  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.items)) return data.items;
  if (Array.isArray(data?.data)) return data.data;
  return [];
}

/** Lấy chi tiết mẫu hợp đồng: GET /api/v1/entities/ContractTemplate/{ContractTemplate_id} */
export async function getContractTemplateById(id: string): Promise<ContractTemplateEntity> {
  const data = await requestContractTemplate<WrappedTemplateResponse>(
    `/api/v1/entities/ContractTemplate/${encodeURIComponent(id)}`,
    { method: "GET" }
  );
  return unwrapTemplateEntity(data);
}

/** Tạo mới mẫu hợp đồng: POST /api/v1/entities/ContractTemplate */
export async function createContractTemplate(
  payload: ContractTemplatePayload
): Promise<ContractTemplateEntity> {
  const data = await requestContractTemplate<WrappedTemplateResponse>(
    "/api/v1/entities/ContractTemplate",
    {
      method: "POST",
      body: JSON.stringify(payload),
    }
  );
  return unwrapTemplateEntity(data);
}

/** Cập nhật mẫu hợp đồng: PUT /api/v1/entities/ContractTemplate/{ContractTemplate_id} */
export async function updateContractTemplate(
  id: string,
  payload: ContractTemplatePayload
): Promise<ContractTemplateEntity> {
  const data = await requestContractTemplate<WrappedTemplateResponse>(
    `/api/v1/entities/ContractTemplate/${encodeURIComponent(id)}`,
    {
      method: "PUT",
      body: JSON.stringify(payload),
    }
  );
  return unwrapTemplateEntity(data);
}

/** Xóa một mẫu hợp đồng: DELETE /api/v1/entities/ContractTemplate/{ContractTemplate_id} */
export async function deleteContractTemplate(id: string): Promise<void> {
  await requestContractTemplate<void>(
    `/api/v1/entities/ContractTemplate/${encodeURIComponent(id)}`,
    { method: "DELETE" }
  );
}

/** Xóa nhiều mẫu hợp đồng: DELETE /api/v1/entities/ContractTemplate */
export async function deleteManyContractTemplates(ids: string[]): Promise<void> {
  await requestContractTemplate<void>("/api/v1/entities/ContractTemplate", {
    method: "DELETE",
    body: JSON.stringify({ ids }),
  });
}

/** Khôi phục mẫu hợp đồng: PUT /api/v1/entities/ContractTemplate/{ContractTemplate_id}/restore */
export async function restoreContractTemplate(id: string): Promise<ContractTemplateEntity> {
  return requestContractTemplate<ContractTemplateEntity>(
    `/api/v1/entities/ContractTemplate/${encodeURIComponent(id)}/restore`,
    { method: "PUT" }
  );
}
