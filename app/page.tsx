import Link from "next/link";
import { Models, Plans } from "@/lib/data";
const code = `curl $XKAIS_URL/api/v1/chat/completions \
  -H "Authorization: Bearer $XKAIS_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"demo/atlas-mini","messages":[{"role":"user","content":"Xin chào"}]}'`;
const features = [["Một API","Định dạng OpenAI và Anthropic cùng một khoá."],["Kiểm soát chi phí","Hạn mức riêng cho từng API key."],["Minh bạch","Xem giá trước khi gọi và token sau khi gọi."]];
const faq = [["XKAIS đã gọi được model thật chưa?","Chưa. Đây là bản demo giao diện."],["Có thu tiền không?","Không. Mọi mức giá đều là số mẫu."]];
export default function Home() {
  return (<>
    <h1>One Platform. Infinite Intelligence.</h1>
    <p className="mute">Một nơi để chọn model, gọi API và theo dõi mức dùng. Đang phát triển.</p>
    <p className="flex flex-wrap gap-3"><Link className="btn primary" href="/models">Xem model</Link><Link className="btn" href="/docs/quickstart">Đọc hướng dẫn</Link></p>
    <h2>Gọi API (thiết kế dự kiến, chưa hoạt động)</h2><pre><code>{code}</code></pre>
    <h2>Tính năng đang xây</h2><div className="grid3">{features.map(([t,d]) => <div className="card" key={t}><h3>{t}</h3><p className="mute">{d}</p></div>)}</div>
    <h2>Model</h2><Models />
    <h2>Bảng giá mẫu</h2><Plans />
    <h2>Hỏi đáp</h2>{faq.map(([q,a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
  </>);
}