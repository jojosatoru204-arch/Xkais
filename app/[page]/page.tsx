import { notFound } from "next/navigation";
const pages: Record<string, [string, string[]]> = {
  about: ["Giới thiệu", ["XKAIS là dự án xây một nền tảng AI hợp nhất: một tài khoản, một API key, nhiều model.","Hiện đây là bản demo cá nhân."]],
  features: ["Tính năng", ["Đang có: trang công khai, danh mục mẫu, tài liệu dự kiến.","Sắp có: đăng nhập, dashboard, API key, gateway, theo dõi mức dùng, chat và tạo ảnh."]],
  terms: ["Điều khoản", ["Bản nháp, chưa được luật sư xem.","Trang chỉ để demo, không cung cấp dịch vụ trả phí và không bảo đảm hoạt động liên tục."]],
  privacy: ["Quyền riêng tư", ["Bản nháp, chưa được luật sư xem.","Mã của bản demo không có form đăng ký hay công cụ theo dõi. Nhà cung cấp hosting có thể ghi log truy cập."]],
  contact: ["Liên hệ", []],
};
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(pages).map(page => ({ page }));
export async function generateMetadata({ params }: { params: Promise<{ page: string }> }) { return { title: pages[(await params).page]?.[0] }; }
export default async function Page({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params;
  const data = pages[page];
  if (!data) notFound();
  const mail = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
  return <><h1>{data[0]}</h1>{data[1].map(t => <p key={t}>{t}</p>)}
    {page === "contact" && (mail ? <p><a className="btn primary" href={`mailto:${mail}`}>Gửi email</a></p> : <p>Chưa cấu hình email liên hệ.</p>)}</>;
}