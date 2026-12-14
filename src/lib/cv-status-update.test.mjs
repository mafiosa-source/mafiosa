import { afterEach, expect, mock, test } from "bun:test";

const update = mock(() => query);
const eq = mock(() => query);
const select = mock(() => query);
const single = mock(async () => ({ data: { status: "Cancelled" }, error: null }));
const query = { update, eq, select, single };
const from = mock(() => query);

mock.module("@/integrations/supabase/client", () => ({ supabase: { from } }));
const { updateCandidateStatus } = await import("./cv-management.ts");

afterEach(() => {
  for (const fn of [from, update, eq, select, single]) fn.mockClear();
});

test("quick CV status change updates only status for the selected candidate", async () => {
  for (const status of ["Available", "Reserved", "Deployed", "Cancelled"]) {
    single.mockResolvedValueOnce({ data: { status }, error: null });
    expect(await updateCandidateStatus("selected-candidate", status)).toBe(status);
    expect(from).toHaveBeenLastCalledWith("candidates");
    expect(update).toHaveBeenLastCalledWith({ status });
    expect(eq).toHaveBeenLastCalledWith("id", "selected-candidate");
    expect(select).toHaveBeenLastCalledWith("status");
  }
});

test("quick CV status change does not report success when access is denied or no row is returned", async () => {
  for (const code of ["42501", "PGRST116"]) {
    const error = new Error(code);
    single.mockResolvedValueOnce({ data: null, error });
    await expect(updateCandidateStatus("selected-candidate", "Cancelled")).rejects.toThrow(code);
  }
});