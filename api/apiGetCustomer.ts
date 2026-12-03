import { BASE_API_FASTAPI } from "../config";
import { API_ROUTE } from "../const/apiRouter";
import { KhachHangItem } from "../components/Administration/tabs/KhachHang";

export interface CustomerRecord {
  id?: string; _id?: string; code?: string; name?: string; customer_name?: string;
  phone?: string; contact_person?: string; email?: string; customer_type?: string; notes?: string;
  [key: string]: any;
}

function getHeaders(): HeadersInit {
  const token = typeof window !== "undefined" ? localStorage.getItem("access_token") : null;
  const apiKey = (typeof window !== "undefined" ? localStorage.getItem("api_key") : null) || process.env.NEXT_PUBLIC_API_KEY || "";
  return { "Content-Type": "application/json", ...(apiKey ? { "X-API-Key": apiKey } : {}), ...(token ? { Authorization: `Bearer ${token}` } : {}) };
}

function getErrorMessage(body: any, fallback: string): string {
  const detail = Array.isArray(body?.detail) ? body.detail.map((item: any) => item?.msg || item).join(", ") : body?.detail;
  return String(detail || body?.message || fallback);
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  if (!BASE_API_FASTAPI) throw new Error("Thi?u c?u h?nh NEXT_PUBLIC_FASTAPI_API.");
  const res = await fetch(`${BASE_API_FASTAPI}${path}`, { ...init, headers: { ...getHeaders(), ...init?.headers }, cache: "no-store" });
  const body = await res.json().catch(() => null);
  if (!res.ok) throw new Error(getErrorMessage(body, `Y?u c?u th?t b?i (HTTP ${res.status})`));
  return body as T;
}

function mapCustomerRecord(record: CustomerRecord, index: number): KhachHangItem {
  return {
    ...record,
    id: String(record.id ?? record._id ?? `customer-${index + 1}`),
    ma: String(record.code ?? record.ma ?? record.customer_code ?? ""),
    ten: String(record.name ?? record.customer_name ?? record.ten ?? ""),
    nguoiLienHe: String(record.contact_person ?? record.nguoiLienHe ?? ""),
    dienThoai: String(record.phone ?? record.dienThoai ?? ""),
    email: String(record.email ?? ""),
    loai: (record.customer_type ?? record.loai ?? "Ti?m n?ng") as KhachHangItem["loai"],
    ghiChu: String(record.notes ?? record.ghiChu ?? ""),
    daiDienHoTen: String(record.legal_representative ?? record.daiDienHoTen ?? ""),
    daiDienChucDanh: String(record.representative_title ?? record.daiDienChucDanh ?? ""),
    diaChi: String(record.address ?? record.diaChi ?? ""),
    maSoThue: String(record.tax_code ?? record.maSoThue ?? ""),
    nguonKhachHang: String(record.source ?? record.nguonKhachHang ?? ""),
    soTaiKhoan: String(record.bank_account ?? record.soTaiKhoan ?? ""),
    nganHang: String(record.bank_name ?? record.nganHang ?? ""),
  };
}

function toCustomerPayload(customer: Omit<KhachHangItem, "id"> | KhachHangItem): CustomerRecord {
  return {
    code: customer.ma, name: customer.ten, contact_person: customer.nguoiLienHe,
    phone: customer.dienThoai, email: customer.email, customer_type: customer.loai, notes: customer.ghiChu,
    legal_representative: customer.daiDienHoTen, representative_title: customer.daiDienChucDanh,
    address: customer.diaChi, tax_code: customer.maSoThue, source: customer.nguonKhachHang,
    bank_account: customer.soTaiKhoan, bank_name: customer.nganHang,
  };
}

export async function getCustomerList(limit = 500): Promise<KhachHangItem[]> {
  const query = new URLSearchParams({ limit: String(limit) });
  const json = await request<any>(`${API_ROUTE.CUSTOMER_LIST}?${query}`);
  const records = Array.isArray(json) ? json : json?.items ?? json?.data ?? json?.results ?? [];
  if (!Array.isArray(records)) throw new Error("API kh?ch h?ng tr? v? d? li?u kh?ng h?p l?.");
  return records.map(mapCustomerRecord);
}

export async function createCustomer(customer: Omit<KhachHangItem, "id">): Promise<KhachHangItem> {
  const payload = toCustomerPayload(customer);
  const record = await request<CustomerRecord>(API_ROUTE.CUSTOMER_CREATE, { method: "POST", body: JSON.stringify(payload) });
  return mapCustomerRecord({ ...payload, ...record }, 0);
}

export async function updateCustomer(id: string, customer: KhachHangItem): Promise<KhachHangItem> {
  const path = API_ROUTE.CUSTOMER_UPDATE_BY_ID.replace("{Customer_id}", encodeURIComponent(id));
  const payload = toCustomerPayload(customer);
  const record = await request<CustomerRecord>(path, { method: "PUT", body: JSON.stringify(payload) });
  return mapCustomerRecord({ ...payload, ...record, id: record?.id ?? id }, 0);
}

export async function deleteCustomer(id: string): Promise<void> {
  const path = API_ROUTE.CUSTOMER_DELETE_BY_ID.replace("{Customer_id}", encodeURIComponent(id));
  await request<unknown>(path, { method: "DELETE" });
}
