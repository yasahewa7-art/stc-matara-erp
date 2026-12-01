"use client";
import React, { useState } from "react";

export default function Home() {
  const [role, setRole] = useState<string | null>(null);
  const [tab, setTab] = useState("dash");
  const [teachers, setTeachers] = useState([
    { id: 1, name: "Mr. H.G. Wijesinghe", sub: "Maths", status: "Present" },
    { id: 2, name: "Mrs. K.L. Jayawardena", sub: "Science", status: "Absent" },
    { id: 3, name: "Mr. P.A. Kumara", sub: "English (Free)", status: "Present" }
  ]);
  const [msgs, setMsgs] = useState(["Principal: Cadet & Band practice at 1:30 PM."]);
  const [txt, setTxt] = useState("");

  if (!role) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#4E2A1E] p-4">
        <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center border-t-8 border-[#38BDF8]">
          <div className="w-20 h-20 mx-auto mb-3 bg-[#4E2A1E] text-[#38BDF8] rounded-full flex items-center justify-center font-bold text-2xl">STC</div>
          <h1 className="text-2xl font-bold text-[#4E2A1E]">ST. THOMAS' COLLEGE</h1>
          <p className="text-xs font-bold text-[#0284C7] mb-6">MATARA • EST. 1844</p>
          <div className="grid grid-cols-2 gap-3">
            {["Principal", "Teacher", "Office", "Parent"].map(r => (
              <button key={r} onClick={() => setRole(r)} className="p-3 rounded-xl bg-[#4E2A1E] hover:bg-[#0284C7] text-white font-bold">
                {r} Login
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-slate-100">
      <aside className="w-56 bg-[#4E2A1E] text-white p-4 flex flex-col justify-between">
        <div>
          <h2 className="font-bold text-lg text-[#38BDF8] mb-1">STC MATARA</h2>
          <p className="text-xs mb-6">Role: {role}</p>
          <div className="space-y-2 text-sm">
            {[
              { id: "dash", n: "Dashboard & Charts" },
              { id: "prof", n: "Students & Teachers" },
              { id: "rel", n: "Auto Relief System" },
              { id: "rep", n: "Report Cards" },
              { id: "spt", n: "Sports, Cadet & Band" },
              { id: "cht", n: "Notice Board" }
            ].map(m => (
              <button key={m.id} onClick={() => setTab(m.id)} className={`w-full text-left px-3 py-2 rounded ${tab === m.id ? "bg-[#0284C7] font-bold" : ""}`}>
                {m.n}
              </button>
            ))}
          </div>
        </div>
        <button onClick={() => setRole(null)} className="bg-red-600 py-2 rounded text-xs font-bold">Logout</button>
      </aside>

      <main className="flex-1 p-6">
        <div className="bg-white p-4 rounded-xl shadow-sm mb-6 border-l-4 border-[#0284C7] flex justify-between">
          <h1 className="font-bold text-[#4E2A1E]">St. Thomas' College Matara - Enterprise ERP</h1>
          <span className="text-xs font-bold text-[#0284C7]">{role} Portal</span>
        </div>

        {tab === "dash" && (
          <div className="space-y-6">
            <div className="grid grid-cols-4 gap-4">
              <div className="bg-white p-4 rounded-xl border-b-4 border-[#4E2A1E]"><p className="text-xs">STUDENTS</p><b className="text-2xl">3,600</b></div>
              <div className="bg-white p-4 rounded-xl border-b-4 border-[#0284C7]"><p className="text-xs">TEACHERS</p><b className="text-2xl">144</b></div>
              <div className="bg-white p-4 rounded-xl border-b-4 border-amber-500"><p className="text-xs">RELIEF</p><b className="text-2xl">Active</b></div>
              <div className="bg-white p-4 rounded-xl border-b-4 border-green-600"><p className="text-xs">SPORTS/CADET</p><b className="text-2xl">24 Units</b></div>
            </div>
            <div className="bg-white p-6 rounded-xl">
              <h3 className="font-bold mb-4">Grade Attendance Overview (%)</h3>
              <div className="space-y-3">
                {[{ g: "Grade 6", v: "95%" }, { g: "Grade 10", v: "89%" }, { g: "Grade 11", v: "96%" }, { g: "A/L", v: "92%" }].map(x => (
                  <div key={x.g}>
                    <div className="flex justify-between text-xs font-bold mb-1"><span>{x.g}</span><span>{x.v}</span></div>
                    <div className="w-full bg-gray-200 h-3 rounded"><div className="bg-[#4E2A1E] h-3 rounded" style={{ width: x.v }}></div></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === "prof" && (
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-xl border-l-4 border-[#4E2A1E]">
              <h3 className="font-bold text-[#4E2A1E]">K.M. Sahan Perera (STC-001)</h3>
              <p className="text-xs text-gray-600">Grade 11-A | Dias House | Senior Cadet & 1st XI Cricket</p>
            </div>
            <div className="bg-white p-4 rounded-xl border-l-4 border-[#0284C7]">
              <h3 className="font-bold text-[#0284C7]">D.R. Kavindu Silva (STC-002)</h3>
              <p className="text-xs text-gray-600">Grade 10-B | Bultjens House | Western Brass Band</p>
            </div>
          </div>
        )}

        {tab === "rel" && (
          <div className="bg-white p-6 rounded-xl space-y-3">
            <h3 className="font-bold text-[#4E2A1E]">Auto Relief Management (Click Status to Toggle)</h3>
            {teachers.map(t => (
              <div key={t.id} className="flex justify-between items-center p-3 border rounded">
                <span><b>{t.name}</b> ({t.sub})</span>
                <button
                  onClick={() => setTeachers(teachers.map(x => x.id === t.id ? { ...x, status: x.status === "Present" ? "Absent" : "Present" } : x))}
                  className={`px-3 py-1 rounded text-xs text-white font-bold ${t.status === "Present" ? "bg-green-600" : "bg-red-600"}`}
                >
                  {t.status}
                </button>
              </div>
            ))}
            <div className="p-3 bg-sky-50 border-l-4 border-[#0284C7] text-sm">
              <b>Auto Assigned Relief:</b> Mr. P.A. Kumara assigned to Absent Teacher's Class.
            </div>
          </div>
        )}

        {tab === "rep" && (
          <div className="bg-white p-6 rounded-xl space-y-4">
            <h3 className="font-bold text-[#4E2A1E]">Term Report Card Preview</h3>
            <div className="p-4 border-2 border-[#4E2A1E] rounded-lg">
              <h4 className="font-bold text-center text-[#4E2A1E]">ST. THOMAS' COLLEGE, MATARA - REPORT CARD</h4>
              <p className="text-sm mt-2">Student: <b>K.M. Sahan Perera</b> | Class: 11-A | Rank: <b>02</b></p>
              <p className="text-xs mt-2">Maths: 88 (A) | Science: 82 (A) | English: 79 (A) | Average: 83%</p>
              <button onClick={() => window.print()} className="mt-4 bg-[#4E2A1E] text-white px-4 py-2 rounded text-xs font-bold">
                Print / Save PDF Report
              </button>
            </div>
          </div>
        )}

        {tab === "spt" && (
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-xl border-t-4 border-[#4E2A1E]"><b>Senior Cadet Platoon</b><p className="text-xs mt-1">MIC: Mr. H.G. Wijesinghe</p></div>
            <div className="bg-white p-4 rounded-xl border-t-4 border-[#0284C7]"><b>Western Brass Band</b><p className="text-xs mt-1">MIC: Mrs. S.M. Ranasinghe</p></div>
            <div className="bg-white p-4 rounded-xl border-t-4 border-amber-600"><b>1st XI Cricket & Rugby</b><p className="text-xs mt-1">MIC: Mr. P.A. Kumara</p></div>
          </div>
        )}

        {tab === "cht" && (
          <div className="bg-white p-6 rounded-xl max-w-lg">
            <h3 className="font-bold mb-3">School Notice Board</h3>
            {msgs.map((m, i) => <div key={i} className="p-2 bg-slate-100 rounded text-sm mb-2">{m}</div>)}
            <div className="flex gap-2 mt-3">
              <input value={txt} onChange={e => setTxt(e.target.value)} className="flex-1 border rounded px-3 py-1 text-sm" placeholder="Message..." />
              <button onClick={() => { if (txt) { setMsgs([...msgs, `${role}: ${txt}`]); setTxt(""); } }} className="bg-[#4E2A1E] text-white px-4 py-1 rounded text-sm">Send</button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
