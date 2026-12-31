export const models = [
  { id: "demo/atlas-mini", kind: "Chat", ctx: "128K", price: "Miễn phí (demo)" },
  { id: "demo/atlas-pro", kind: "Suy luận, lập trình", ctx: "256K", price: "$1 / $4 mỗi 1M token (demo)" },
  { id: "demo/lens", kind: "Đọc ảnh", ctx: "128K", price: "$0.5 / $2 mỗi 1M token (demo)" },
];
export const plans = [["Free","$0","$0"],["Pro","$8","$80"],["Max","$25","$250"],["Ultra","$90","$900"],["Enterprise","Liên hệ","Liên hệ"]];
export const Models = () => <div className="grid3">{models.map(m => <div key={m.id} className="card"><span className="tag">Demo</span><h3 className="mt-2 break-all">{m.id}</h3><p className="mute">{m.kind}. Ngữ cảnh {m.ctx}.</p><p>{m.price}</p></div>)}</div>;
export const Plans = () => <div className="grid3">{plans.map(([n,m,y]) => <div key={n} className="card"><h3>{n}</h3><p className="text-2xl">{m}{m.startsWith("$") && <span className="mute text-sm"> / tháng</span>}</p><p className="mute">{y.startsWith("$") ? `${y} / năm` : "Báo giá theo nhu cầu"}</p></div>)}</div>;