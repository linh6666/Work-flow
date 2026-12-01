import { BASE_API_FASTAPI } from "../config";
import { getTaskHeaders } from "./types/task";

export interface CreateWorkReportPayload {
  form_id?: string;
  project_id: string;
  project_name?: string;
  department?: string;
  task_uid?: string;
  task_index?: number;
  task_name?: string;
  reporter_id?: string;
  reporter_name?: string;
  report_datetime?: string;
  actual_hours?: number;
  quantity_done?: number;
  quantity_unit?: string;
  quality_rating?: string;
  description?: string;
  photo_urls?: string;
  status?: string;
  task_status?: string;
  task_progress?: number;
  task_assignee?: string;
  task_planned_hours?: number;
  task_start_date?: string;
  task_end_date?: string;
  task_notes?: string;
}

export async function createWorkReport(payload: CreateWorkReportPayload): Promise<unknown> {
  const url = `${BASE_API_FASTAPI}/api/v1/entities/DeptWorkReport`;

  const res = await fetch(url, {
    method: "POST",
    headers: getTaskHeaders(),
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const err = (await res.json().catch(() => ({}))) as { detail?: string | { msg?: string }[]; message?: string };
    const msg = Array.isArray(err?.detail)
      ? err.detail.map((d) => d.msg || "").join(", ")
      : err?.detail || err?.message || `Lỗi ${res.status}`;
    throw new Error(msg);
  }

  return res.json();
}

export interface DeptWorkReportItem {
  id?: string;
  DeptWorkReport_id?: string;
  _id?: string;
  project_id?: string;
  task_uid?: string;
  report_datetime?: string;
  actual_hours?: number | string;
  reporter_name?: string;
  task_assignee?: string;
  quantity_done?: number | string;
  task_progress?: number | string;
  status?: string;
  description?: string;
  quality_rating?: string;
  task_name?: string;
  task_status?: string;
  task_planned_hours?: number | string;
  task_planned_quantity?: number | string;
  quantity_planned?: number | string;
  task_start_date?: string;
  task_end_date?: string;
  task_notes?: string;
  photo_urls?: string | string[];
}

/** Fetch project reports to count records by task_uid. */
export async function getDeptWorkReports(projectId: string, limit = 1000): Promise<DeptWorkReportItem[]> {
  const searchParams = new URLSearchParams({
    q: JSON.stringify({ project_id: projectId }),
    limit: String(limit),
  });
  const url = `${BASE_API_FASTAPI}/api/v1/entities/DeptWorkReport?${searchParams.toString()}`;
  const res = await fetch(url, {
    method: "GET",
    headers: getTaskHeaders(),
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch work reports (HTTP ${res.status})`);
  }

  const data = await res.json();
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.items)) return data.items;
  if (Array.isArray(data?.data)) return data.data;
  return [];
}

export async function getDeptWorkReportById(id: string): Promise<DeptWorkReportItem> {
  const url = `${BASE_API_FASTAPI}/api/v1/entities/DeptWorkReport/${encodeURIComponent(id)}`;
  const res = await fetch(url, {
    method: "GET",
    headers: getTaskHeaders(),
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch work report (HTTP ${res.status})`);
  }

  const data = await res.json();
  return (data?.data && typeof data.data === "object" ? data.data : data?.item || data) as DeptWorkReportItem;
}

export async function updateDeptWorkReport(id: string, payload: Partial<CreateWorkReportPayload>): Promise<unknown> {
  const res = await fetch(`${BASE_API_FASTAPI}/api/v1/entities/DeptWorkReport/${encodeURIComponent(id)}`, {
    method: "PUT",
    headers: getTaskHeaders(),
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const error = await res.json().catch(() => ({}));
    throw new Error(error?.detail || error?.message || `Không thể cập nhật báo cáo (HTTP ${res.status})`);
  }
  return res.json().catch(() => null);
}

export async function deleteDeptWorkReport(id: string): Promise<void> {
  const res = await fetch(`${BASE_API_FASTAPI}/api/v1/entities/DeptWorkReport/${encodeURIComponent(id)}`, {
    method: "DELETE",
    headers: getTaskHeaders(),
  });
  if (!res.ok) {
    const error = await res.json().catch(() => ({}));
    throw new Error(error?.detail || error?.message || `Không thể xóa báo cáo (HTTP ${res.status})`);
  }
}
