import { describe, expect, it } from "vitest";
import { blankLetter } from "@/lib/editor/defaults";
import { useEditorStore } from "@/lib/editor/store";
import { draftQrUrl } from "@/lib/render/qr";
import { createReadyLetterFromTemplate, samplePreviewId, TEMPLATE_LIBRARY } from "@/lib/templates";

describe("QR bản in thử mở đúng trang xem thử", () => {
  it.each(TEMPLATE_LIBRARY.map((t) => [t.id, t.type] as const))(
    "mẫu %s mở /xem-thu/%s",
    (id, type) => {
      expect(draftQrUrl("https://x.dev", samplePreviewId(id, type))).toBe(`https://x.dev/xem-thu/${id}`);
    },
  );

  it("không có mẫu, mẫu lạ hoặc khác dịp: về trang mẫu mặc định của dịp", () => {
    expect(samplePreviewId(null, "holiday")).toBe("holiday");
    expect(samplePreviewId("khong-co", "holiday")).toBe("holiday");
    expect(samplePreviewId("holiday-tet-red", "wedding")).toBe("wedding");
  });

  it("store nhớ mẫu khi tạo thư, quên khi mở thư khác", () => {
    const { load } = useEditorStore.getState();
    load(createReadyLetterFromTemplate("holiday-tet-red"), undefined, "holiday-tet-red");
    expect(useEditorStore.getState().sampleId).toBe("holiday-tet-red");
    load(blankLetter(), { id: "a", slug: "b" });
    expect(useEditorStore.getState().sampleId).toBeNull();
  });
});
