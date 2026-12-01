"use client";
import React, { useState } from "react";

export default function Home() {
  const [role, setRole] = useState<string | null>(null);
  const [students, setStudents] = useState(["STC-001: K.M. Sahan Perera (11-A)", "STC-002: D.R. Kavindu Silva (10-B)"]);
  const [name, setName] = useState("");
  const [absent, setAbsent] = useState(false);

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
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="bg-[#4E2A1E] text-white p-5 flex justify-between items-center border-b-4 border-[#38BDF8]">
          <div>
            <h1 className="font-bold text-lg">ST. THOMAS' COLLEGE, MATARA - ERP</h1>
            <p className="text-xs text-[#38BDF8]">Active Portal: {role}</p>
          </div>
          <button onClick={() => setRole(null)} className="bg-red-600 px-4 py-1.5 rounded text-xs font-bold">Logout</button>
        </div>

        <div className="p-6">
          {role === "Principal" && (
            <div className="space-y-4">
              <h2 className="font-bold text-lg text-[#4E2A1E]">Principal Executive Overview</h2>
              <div className="grid grid-cols-3 gap-4">
                <div className="p-4 bg-amber-50 rounded-xl border-l-4 border-[#4E2A1E]"><p className="text-xs">TOTAL STUDENTS</p><b className="text-2xl">3,600</b></div>
                <div className="p-4 bg-sky-50 rounded-xl border-l-4 border-[#0284C7]"><p className="text-xs">ACADEMIC STAFF</p><b className="text-2xl">144</b></div>
                <div className="p-4 bg-green-50 rounded-xl border-l-4 border-green-600"><p className="text-xs">CADET & SPORTS</p><b className="text-2xl">24 Units</b></div>
              </div>
              <div className="p-4 border rounded-xl">
                <p className="font-bold text-sm mb-2">Daily Attendance: Grade 11 (96%) | Grade 10 (91%) | A/L (94%)</p>
                <div className="w-full bg-gray-200 h-3 rounded"><div className="bg-[#4E2A1E] h-3 rounded w-[94%]"></div></div>
              </div>
            </div>
          )}

          {role === "Teacher" && (
            <div className="space-y-4">
              <h2 className="font-bold text-lg text-[#0284C7]">Teacher Portal - Mr. H.G. Wijesinghe (Maths & Cadet MIC)</h2>
              <div className="p-4 bg-sky-50 rounded-xl flex justify-between items-center">
                <span>Status: <b>{absent ? "On Leave (Relief Assigned to Mr. Kumara)" : "Present in School"}</b></span>
                <button onClick={() => setAbsent(!absent)} className="bg-[#4E2A1E] text-white px-3 py-1.5 rounded text-xs font-bold">Toggle Leave / Auto Relief</button>
              </div>
              <div className="p-4 border rounded-xl text-sm">
                <b>Today's Timetable:</b> Period 1: Grade 11-A | Period 3: Grade 10-B | Period 5: Cadet Practice
              </div>
            </div>
          )}

          {role === "Office" && (
            <div className="space-y-4">
              <h2 className="font-bold text-lg text-[#4E2A1E]">Office Admin - Student Registration</h2>
              <div className="flex gap-2">
                <input value={name} onChange={e => setName(e.target.value)} placeholder="Enter Student Name & Class..." className="flex-1 border p-2 rounded text-sm" />
                <button onClick={() => { if (name) { setStudents([...students, `STC-00${students.length + 1}: ${name}`]); setName(""); } }} className="bg-[#0284C7] text-white px-4 py-2 rounded text-sm font-bold">+ Add Student</button>
              </div>
              <div className="border rounded-xl p-4 space-y-2">
                {students.map((s, i) => <div key={i} className="text-sm border-b pb-1">{s}</div>)}
              </div>
            </div>
          )}

          {role === "Parent" && (
            <div className="space-y-4">
              <h2 className="font-bold text-lg text-[#0284C7]">Parent Portal - Child Progress</h2>
              <div className="p-4 border-2 border-[#4E2A1E] rounded-xl">
                <h3 className="font-bold text-[#4E2A1E]">Student: K.M. Sahan Perera (Grade 11-A | Dias House)</h3>
                <p className="text-sm mt-2">Today Attendance: <b className="text-green-600">Present (07:25 AM)</b></p>
                <p className="text-sm mt-1">Term Exam Marks: Maths 88 (A) | Science 82 (A) | English 79 (A) | Rank: <b>02</b></p>
                <p className="text-sm mt-1">Activities: Senior Cadet Platoon, 1st XI Cricket</p>
                <button onClick={() => window.print()} className="mt-4 bg-[#4E2A1E] text-white px-4 py-2 rounded text-xs font-bold">Print / Download Report Card</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
