import { describe, expect, it } from "vitest";
import { TEMPLATE_TYPES } from "@/types/letter";
import {
  buildGoogleFlowPrompt,
  FLOW_PRESETS,
  FLOW_STYLES,
  GOOGLE_FLOW_URL,
} from "./google-flow";

describe("trợ lý prompt Google Flow", () => {
  it("mỗi dịp đều có 3 gợi ý mẫu và URL trỏ đúng flow.google", () => {
    expect(GOOGLE_FLOW_URL).toBe("https://flow.google");
    expect(FLOW_STYLES.length).toBeGreaterThanOrEqual(4);
    for (const type of TEMPLATE_TYPES) {
      expect(FLOW_PRESETS[type]).toHaveLength(3);
      for (const preset of FLOW_PRESETS[type]) {
        expect(preset.label.trim().length).toBeGreaterThan(2);
        expect(preset.subject.trim().length).toBeGreaterThan(10);
      }
    }
  });

  it("tối ưu bố cục khác nhau cho bản in thiệp và trang web, ưu tiên ý tưởng người dùng", () => {
    const card = buildGoogleFlowPrompt({
      occasion: "confession",
      style: "watercolor",
      subject: "hai ly trà đào trên bàn gỗ",
      target: "card",
    });
    const web = buildGoogleFlowPrompt({
      occasion: "wedding",
      style: "film",
      target: "web",
    });
    expect(card).toContain("hai ly trà đào trên bàn gỗ");
    expect(card).toContain("clean pure white background");
    expect(card).toContain("no text");
    expect(web).toContain("4:3 landscape composition");
    expect(web).toContain("35mm analog film");
  });
});
