import { BASE_API_FASTAPI } from "../config";
import { API_ROUTE } from "../const/apiRouter";
import { KhachHangItem } from "../components/Administration/tabs/KhachHang";

export interface CustomerRecord {
  id: string;
  _id?: string;
  code?: string;
  customer_code?: string;
  name?: string;
  customer_name?: string;
  phone?: string;
  contact_person?: string;
  email?: string;
  customer_type?: string;
  notes?: string;
  ma?: string;
  ten?: string;
  nguoiLienHe?: string;
  dienThoai?: string;
  loai?: string;
  ghiChu?: string;
  daiDienHoTen?: string;
  daiDienChucDanh?: string;
  diaChi?: string;
  maSoThue?: string;
  nguonKhachHang?: string;
  soTaiKhoan?: string;
  nganHang?: string;
  legal_representative?: string;
  legal_representative_title?: string;
  representative_title?: string;
  address?: string;
  tax_code?: string;
  source?: string;
  bank_account?: string;
  bank_name?: string;
}

type CustomerPayload = Omit<CustomerRecord, "id">;

function getHeaders(): HeadersInit {
  const token = typeof window !== "undefined" ? localStorage.getItem("access_token") : null;
  const apiKey = (typeof window !== "undefined" ? localStorage.getItem("api_key") : null) || process.env.NEXT_PUBLIC_API_KEY || "";
  return { "Content-Type": "application/json", ...(apiKey ? { "X-API-Key": apiKey } : {}), ...(token ? { Authorization: `Bearer ${token}` } : {}) };
}

function getErrorMessage(body: unknown, fallback: string): string {
  const record = typeof body === "object" && body !== null ? body as Record<string, unknown> : {};
  const rawDetail = record.detail;
  const detail = Array.isArray(rawDetail)
    ? rawDetail.map(item => typeof item === "object" && item !== null && "msg" in item
      ? String((item as Record<string, unknown>).msg)
      : String(item)).join(", ")
    : rawDetail;
  return String(detail || record.message || fallback);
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

function toCustomerPayload(customer: Omit<KhachHangItem, "id"> | KhachHangItem): CustomerPayload {
  return {
    code: customer.ma, name: customer.ten, contact_person: customer.nguoiLienHe,
    phone: customer.dienThoai, email: customer.email, customer_type: customer.loai, notes: customer.ghiChu,
    legal_representative: customer.daiDienHoTen, representative_title: customer.daiDienChucDanh,
    address: customer.diaChi, tax_code: customer.maSoThue, source: customer.nguonKhachHang,
    bank_account: customer.soTaiKhoan, bank_name: customer.nganHang,
  };
}

export async function getCustomerList(limit = 500): Promise<CustomerRecord[]> {
  const query = new URLSearchParams({ limit: String(limit) });
  const response = await request<unknown>(`${API_ROUTE.CUSTOMER_LIST}?${query}`);
  const envelope = typeof response === "object" && response !== null ? response as Record<string, unknown> : {};
  const records = Array.isArray(response) ? response : envelope.items ?? envelope.data ?? envelope.results ?? [];
  if (!Array.isArray(records)) throw new Error("API kh?ch h?ng tr? v? d? li?u kh?ng h?p l?.");
  return records.map((record, index) => {
    if (typeof record !== "object" || record === null) {
      throw new Error("API khách hàng trả về bản ghi không hợp lệ.");
    }
    const customer = record as CustomerRecord;
    return { ...customer, id: String(customer.id ?? customer._id ?? `customer-${index + 1}`) };
  });
}

export async function getCustomerItems(limit = 500): Promise<KhachHangItem[]> {
  const records = await getCustomerList(limit);
  return records.map(mapCustomerRecord);
}

export async function createCustomer(customer: Omit<KhachHangItem, "id">): Promise<KhachHangItem> {
  const payload = toCustomerPayload(customer);
  const record = await request<CustomerRecord>(API_ROUTE.CUSTOMER_CREATE, { method: "POST", body: JSON.stringify(payload) });
  return mapCustomerRecord({ ...payload, ...record, id: String(record.id ?? record._id ?? "") }, 0);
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
