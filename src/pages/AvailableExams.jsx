
import { useState } from "react";

function AvailableExams({ onBack, onStartExam }) {
  const [search, setSearch] = useState("");

  const exams = [
    { id: 1, title: "UPSC Civil Services", subject: "IAS, IPS & IFS", duration: "30 Minutes", marks: 20, color: "#6366f1" },
    { id: 2, title: "UPSC NDA", subject: "National Defence Academy", duration: "30 Minutes", marks: 20, color: "#0ea5e9" },
    { id: 3, title: "UPSC CDS", subject: "Combined Defence Services", duration: "30 Minutes", marks: 20, color: "#f97316" },
    { id: 4, title: "SSC CGL", subject: "Combined Graduate Level", duration: "30 Minutes", marks: 20, color: "#16a34a" },
    { id: 5, title: "SSC CHSL", subject: "Combined Higher Secondary Level", duration: "30 Minutes", marks: 20, color: "#9333ea" },
    { id: 6, title: "SSC MTS", subject: "Multi Tasking Staff", duration: "30 Minutes", marks: 20, color: "#db2777" },
    { id: 7, title: "SSC GD Constable", subject: "General Duty Constable", duration: "30 Minutes", marks: 20, color: "#0891b2" },
    { id: 8, title: "RRB NTPC", subject: "Railway Non Technical Popular Categories", duration: "30 Minutes", marks: 20, color: "#ca8a04" },
    { id: 9, title: "RRB Group D", subject: "Railway Group D", duration: "30 Minutes", marks: 20, color: "#4f46e5" },
    { id: 10, title: "RRB ALP", subject: "Assistant Loco Pilot", duration: "30 Minutes", marks: 20, color: "#dc2626" },
    { id: 11, title: "IBPS PO", subject: "Bank Probationary Officer", duration: "30 Minutes", marks: 20, color: "#0d9488" },
    { id: 12, title: "IBPS Clerk", subject: "Bank Clerk Examination", duration: "30 Minutes", marks: 20, color: "#7c3aed" },
    { id: 13, title: "SBI PO", subject: "State Bank Probationary Officer", duration: "30 Minutes", marks: 20, color: "#ea580c" },
    { id: 14, title: "SBI Clerk", subject: "State Bank Clerk Examination", duration: "30 Minutes", marks: 20, color: "#2563eb" },
    { id: 15, title: "OPSC", subject: "Odisha Public Service Commission", duration: "30 Minutes", marks: 20, color: "#059669" },
    { id: 16, title: "OSSC CGL", subject: "Odisha Staff Selection Commission", duration: "30 Minutes", marks: 20, color: "#be123c" },
    { id: 17, title: "OSSSC RI / ARI / Amin", subject: "Odisha Revenue & Field Services", duration: "30 Minutes", marks: 20, color: "#7e22ce" },
    { id: 18, title: "Odisha Police Constable", subject: "Odisha Police Recruitment", duration: "30 Minutes", marks: 20, color: "#0284c7" },
    { id: 19, title: "Odisha Police SI", subject: "Sub Inspector Examination", duration: "30 Minutes", marks: 20, color: "#65a30d" },
    { id: 20, title: "Defence Agniveer", subject: "Indian Army Agniveer", duration: "30 Minutes", marks: 20, color: "#c026d3" }
  ];

  const filteredExams = exams.filter((exam) =>
    exam.title.toLowerCase().includes(search.toLowerCase()) ||
    exam.subject.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f1f5f9",
      padding: "30px"
    }}>
      <h1 style={{ color: "#4338ca" }}>ExamFlow</h1>

      <button onClick={onBack} style={{
        marginTop: "20px",
        padding: "10px 20px",
        background: "#4338ca",
        color: "white",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer"
      }}>
        ← Back to Dashboard
      </button>

      <h2 style={{ marginTop: "30px", color: "#1e293b" }}>
        Government Job Exams
      </h2>

      <p style={{ color: "#64748b", marginTop: "8px" }}>
        Prepare for Indian Government Job Competitive Examinations.
      </p>

      <input
        type="text"
        placeholder="Search Government Exams..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "100%",
          maxWidth: "400px",
          padding: "13px",
          marginTop: "22px",
          border: "1px solid #cbd5e1",
          borderRadius: "8px",
          fontSize: "15px"
        }}
      />

      <p style={{ marginTop: "20px", color: "#475569" }}>
        Showing {filteredExams.length} of 20 Exams
      </p>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
        gap: "20px",
        marginTop: "20px"
      }}>
        {filteredExams.map((exam) => (
          <div key={exam.id} style={{
            background: "white",
            padding: "22px",
            borderRadius: "14px",
            borderTop: `5px solid ${exam.color}`,
            boxShadow: "0 3px 12px rgba(0,0,0,0.07)"
          }}>
            <h3 style={{ color: "#1e293b" }}>
              {exam.id}. {exam.title}
            </h3>

            <p style={{ color: "#64748b", marginTop: "10px" }}>
              {exam.subject}
            </p>

            <p style={{ marginTop: "15px" }}>
              ⏱️ {exam.duration}
            </p>

            <p style={{ marginTop: "8px" }}>
              📝 {exam.marks} Marks
            </p>

            <button
              onClick={() => onStartExam(exam)}
              style={{
                width: "100%",
                marginTop: "18px",
                padding: "12px",
                background: exam.color,
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer"
              }}
            >
              Start Exam
            </button>
          </div>
        ))}
      </div>

      {filteredExams.length === 0 && (
        <p style={{ marginTop: "25px", color: "#dc2626" }}>
          No exams found!
        </p>
      )}
    </div>
  );
}

export default AvailableExams;
