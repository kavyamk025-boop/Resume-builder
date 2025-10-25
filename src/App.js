import React, { useState, useRef } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import "./index.css";

export default function App() {
  const resumeRef = useRef();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    linkedin: "",
    github: "",
    objective: "",
    education: "",
    technicalSkills: "",
    softSkills: "",
    languages: "",
    hobbies: "",
    projects: "",
    experience: "",
    dob: "",
    nationality: "",
    marital: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  };

  const downloadPDF = async () => {
    const element = resumeRef.current;
    const canvas = await html2canvas(element, { scale: 2, useCORS: true });
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const imgProps = pdf.getImageProperties(imgData);
    const imgHeight = (imgProps.height * pageWidth) / imgProps.width;

    if (imgHeight < pageHeight) {
      pdf.addImage(imgData, "PNG", 0, 0, pageWidth, imgHeight);
    } else {
      let position = 0;
      while (position < imgProps.height) {
        const pageCanvas = document.createElement("canvas");
        const ctx = pageCanvas.getContext("2d");
        pageCanvas.width = canvas.width;
        pageCanvas.height = Math.min(canvas.height - position, canvas.width * (pageHeight / pageWidth));
        ctx.drawImage(
          canvas,
          0,
          position,
          canvas.width,
          pageCanvas.height,
          0,
          0,
          pageCanvas.width,
          pageCanvas.height
        );
        const pageData = pageCanvas.toDataURL("image/png");
        pdf.addImage(pageData, "PNG", 0, 0, pageWidth, (pageCanvas.height * pageWidth) / pageCanvas.width);
        position += pageCanvas.height;
        if (position < canvas.height) pdf.addPage();
      }
    }

    pdf.save(`${form.name || "resume"}.pdf`);
  };

  return (
    <div className="resume-builder">
      <header className="header">
        <h1>Resume Ready</h1>
        <button className="download" onClick={downloadPDF}>Download PDF</button>
      </header>

      <div className="builder">
        {/* LEFT SIDE FORM */}
        <div className="form-section">
          <h2>Enter Your Information</h2>
          {Object.keys(form).map((key) => (
            <div key={key} className="input-group">
              <label>{key.replace(/([A-Z])/g, " $1").toUpperCase()}</label>
              {key.includes("objective") ||
              key.includes("education") ||
              key.includes("technical") ||
              key.includes("soft") ||
              key.includes("experience") ? (
                <textarea name={key} value={form[key]} onChange={handleChange} />
              ) : (
                <input name={key} value={form[key]} onChange={handleChange} />
              )}
            </div>
          ))}
        </div>

        {/* RIGHT SIDE RESUME PREVIEW */}
        <div className="resume-preview" ref={resumeRef}>
          <h1 className="res-name">{form.name || "Your Name"}</h1>
          <p className="res-contact">
            {form.email && <>✉️ {form.email} · </>}
            {form.phone && <>📞 {form.phone} · </>}
            {form.linkedin && <>🔗 {form.linkedin} · </>}
            {form.github && <>💻 {form.github}</>}
          </p>
          <p className="res-address">{form.address}</p>

          <section>
            <h3>Career Objective</h3>
            <p>{form.objective}</p>
          </section>

          <section>
            <h3>Education</h3>
            <p>{form.education}</p>
          </section>

          <section>
            <h3>Technical Skills</h3>
            <p>{form.technicalSkills}</p>
          </section>

          <section>
            <h3>Soft Skills</h3>
            <p>{form.softSkills}</p>
          </section>

          <section>
            <h3>Languages</h3>
            <p>{form.languages}</p>
          </section>

          <section>
            <h3>Hobbies</h3>
            <p>{form.hobbies}</p>
          </section>

          <section>
            <h3>Projects</h3>
            <p>{form.projects}</p>
          </section>

          <section>
            <h3>Experience</h3>
            <p>{form.experience}</p>
          </section>

          <section>
            <h3>Personal Information</h3>
            <ul>
              <li><b>Date of Birth:</b> {form.dob}</li>
              <li><b>Nationality:</b> {form.nationality}</li>
              <li><b>Marital Status:</b> {form.marital}</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
