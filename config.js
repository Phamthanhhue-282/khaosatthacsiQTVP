/**
 * Cấu hình chung & Định nghĩa cấu trúc Phiếu khảo sát
 * Chương trình đào tạo trình độ Thạc sĩ ngành Quản trị văn phòng
 * Học viện Hành chính và Quản trị công
 */

const APP_CONFIG = {
  ORG_NAME: "HỌC VIỆN HÀNH CHÍNH VÀ QUẢN TRỊ CÔNG",
  SUB_NAME: "KHẢO SÁT NHU CẦU ĐÀO TẠO THẠC SĨ QUẢN TRỊ VĂN PHÒNG",
  SLOGAN: "KIẾN TẠO TRI THỨC – ĐỔI MỚI SÁNG TẠO – TRÁCH NHIỆM QUỐC GIA",
  // Dán URL Web App của Google Apps Script sau khi triển khai (xem hướng dẫn trong README.md hoặc trang Quản trị)
  // Nếu để trống, hệ thống tự động lưu & thống kê dữ liệu qua LocalStorage trên trình duyệt để dùng thử ngay.
  APPS_SCRIPT_URL: "https://script.google.com/macros/s/AKfycby1RlROGgJAxjX-m43e5XqeU8myN14i2eIididk-MnpyG7bUdJkLO4YHi-VPTbiD9bI/exec",
  ADMIN_USER: "admin",
  ADMIN_PASS: "apagqtvp2026",
  STORAGE_KEY_RESPONSES: "qtvp_survey_responses_v1",
  STORAGE_KEY_HASHES: "qtvp_survey_submitted_hashes_v1",
  STORAGE_KEY_SCRIPT_URL: "qtvp_apps_script_url_override"
};

function getEffectiveAppsScriptUrl() {
  try {
    const override = localStorage.getItem(APP_CONFIG.STORAGE_KEY_SCRIPT_URL);
    if (override && override.trim().startsWith("https://")) {
      return override.trim();
    }
  } catch (_) {}
  return (APP_CONFIG.APPS_SCRIPT_URL || "").trim();
}

const GENERAL_INFO_FIELDS = [
  { id: "fullName", label: "1. Họ và tên", shortLabel: "Họ và tên", elementId: "q_fullName" },
  { id: "birthYear", label: "2. Năm sinh", shortLabel: "Năm sinh", elementId: "q_birthYear" },
  { id: "address", label: "3. Địa chỉ", shortLabel: "Địa chỉ", elementId: "q_address" },
  { id: "education", label: "4. Trình độ chuyên môn", shortLabel: "Trình độ chuyên môn", elementId: "q_education" },
  { id: "major", label: "5. Chuyên ngành đào tạo", shortLabel: "Chuyên ngành", elementId: "q_major" },
  { id: "workField", label: "6. Lĩnh vực công tác", shortLabel: "Lĩnh vực công tác", elementId: "q_workField" },
  { id: "jobTitle", label: "7. Chức vụ công tác", shortLabel: "Chức vụ công tác", elementId: "q_jobTitle" },
  { id: "organization", label: "8. Cơ quan, tổ chức đang công tác", shortLabel: "Cơ quan/Tổ chức", elementId: "q_organization" }
];

const SURVEY_QUESTIONS = [
  {
    id: "Q1",
    code: "Câu 1",
    type: "single",
    text: "Anh/Chị có đang học tập hoặc đang thực hiện công việc liên quan đến lĩnh vực Quản trị văn phòng không?",
    options: [
      { value: "Có liên quan", label: "Có liên quan" },
      { value: "Ít liên quan", label: "Ít liên quan" },
      { value: "Không liên quan", label: "Không liên quan" }
    ]
  },
  {
    id: "Q2",
    code: "Câu 2",
    type: "single",
    text: "Theo Anh/Chị, kiến thức chuyên sâu về Quản trị văn phòng có thực sự cần thiết cho công việc hiện tại hoặc trong tương lai của bản thân Anh/Chị?",
    options: [
      { value: "Rất cần thiết", label: "Rất cần thiết" },
      { value: "Ít cần thiết", label: "Ít cần thiết" },
      { value: "Không cần thiết", label: "Không cần thiết" }
    ]
  },
  {
    id: "Q3",
    code: "Câu 3",
    type: "single",
    text: "Anh/Chị vui lòng cho biết nhu cầu học Thạc sĩ Quản trị văn phòng của bản thân mình hoặc của các nhân sự trong cơ quan, tổ chức của Anh/Chị?",
    options: [
      { value: "Có nhu cầu ngay", label: "Có nhu cầu ngay" },
      { value: "Có nhu cầu trong tương lai", label: "Có nhu cầu trong tương lai" },
      { value: "Không có nhu cầu", label: "Không có nhu cầu" }
    ]
  },
  {
    id: "Q4",
    code: "Câu 4",
    type: "multiple",
    hint: "Có thể chọn nhiều lý do",
    text: "Lý do Anh/Chị chọn hoặc sẽ chọn học Thạc sĩ Quản trị văn phòng (có thể chọn nhiều lý do)?",
    options: [
      { value: "Nâng cao năng lực bản thân", label: "Nâng cao năng lực bản thân" },
      { value: "Đáp ứng yêu cầu công việc", label: "Đáp ứng yêu cầu công việc" },
      { value: "Đổi công việc", label: "Đổi công việc" },
      { value: "Mục khác", label: "Mục khác", isOther: true, otherPlaceholder: "Nhập lý do khác của Anh/Chị..." }
    ]
  },
  {
    id: "Q5",
    code: "Câu 5",
    type: "single",
    text: "Trong thời gian tới Học viện Hành chính và Quản trị công sẽ đào tạo trình độ thạc sĩ ngành Quản trị văn phòng, mức độ quan tâm của Anh/Chị là:",
    layout: "stack",
    options: [
      { value: "Sẽ đăng ký học", label: "Sẽ đăng ký học" },
      {
        value: "Giới thiệu cho người thân hoặc các cơ quan, tổ chức, doanh nghiệp cử nhân sự tham gia học tập",
        label: "Giới thiệu cho người thân hoặc các cơ quan, tổ chức, doanh nghiệp cử nhân sự tham gia học tập"
      },
      { value: "Không quan tâm", label: "Không quan tâm" }
    ]
  },
  {
    id: "Q6",
    code: "Câu 6",
    type: "single",
    text: "Nếu có nhu cầu học chương trình đào tạo trình độ thạc sĩ Quản trị văn phòng, Anh/Chị có chọn Học viện Hành chính và Quản trị công để theo học hay không?",
    options: [
      { value: "Có", label: "Có" },
      { value: "Sẽ tìm hiểu thêm", label: "Sẽ tìm hiểu thêm" },
      { value: "Không", label: "Không" }
    ]
  },
  {
    id: "Q7",
    code: "Câu 7",
    type: "multiple",
    hint: "Có thể chọn nhiều đối tượng",
    text: "Theo Anh/Chị, vị trí việc làm nào dưới đây có thể cần người làm việc có trình độ thạc sĩ Quản trị văn phòng (có thể chọn nhiều đối tượng)?",
    options: [
      { value: "Hành chính - Tổng hợp", label: "Hành chính - Tổng hợp" },
      { value: "Tổng hợp - Truyền thông", label: "Tổng hợp - Truyền thông" },
      { value: "Hành chính", label: "Hành chính" },
      { value: "Vị trí khác", label: "Vị trí khác", isOther: true, otherPlaceholder: "Nhập vị trí việc làm khác..." }
    ]
  }
];
