import Link from "next/link";
import { notFound } from "next/navigation";
const docs: Record<string, { title: string; text: string; code?: string }> = {
  "": { title: "Tài liệu", text: "Thiết kế dự kiến của API XKAIS. API chưa hoạt động." },
  quickstart: { title: "Bắt đầu nhanh", text: "Tạo API key, đặt vào biến môi trường rồi gọi Chat Completions.", code: `from openai import OpenAI
client = OpenAI(api_key="XKAIS_API_KEY", base_url="https://YOUR-DOMAIN/api/v1")
r = client.chat.completions.create(model="demo/atlas-mini", messages=[{"role":"user","content":"Xin chào"}])
print(r.choices[0].message.content)` },
  api: { title: "Tổng quan API", text: "Ba endpoint đầu tiên.", code: `GET  /api/v1/models
POST /api/v1/chat/completions
POST /api/v1/messages` },
  authentication: { title: "Xác thực", text: "Gửi khoá qua header. Giữ khoá ở server, không đưa vào mã chạy trên trình duyệt.", code: `Authorization: Bearer $XKAIS_API_KEY` },
};
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(docs).map(k => ({ slug: k ? [k] : [] }));
export default async function Page({ params }: { params: Promise<{ slug?: string[] }> }) {
  const d = docs[(await params).slug?.join("/") ?? ""];
  if (!d) notFound();
  return <>
    <nav className="mb-8 flex flex-wrap gap-2">{Object.entries(docs).map(([k,v]) => <Link key={k} className="btn" href={k ? `/docs/${k}` : "/docs"}>{v.title}</Link>)}</nav>
    <h1>{d.title}</h1><p>{d.text}</p>{d.code && <pre><code>{d.code}</code></pre>}
  </>;
}