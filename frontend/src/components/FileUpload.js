import React, { useState } from "react";
import axios from "axios";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  ArcElement,
  PointElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

import { Bar, Pie, Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  ArcElement,
  PointElement,
  Title,
  Tooltip,
  Legend
);

function FileUpload() {

  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);

  const handleFileChange = (e) => setFile(e.target.files[0]);

  const handleUpload = async () => {

    if (!file) return alert("Please select a file");

    const formData = new FormData();
    formData.append("logfile", file);

    try {

      const res = await axios.post(
        "http://localhost:8001/upload",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      setResult(res.data);

    } catch (err) {

      console.error(err);
      alert("Upload failed");

    }
  };

  const downloadExcel = (type) => {
    window.open(`http://localhost:8001/download/${type}`);
  };

  /* PROFESSIONAL COLOR PALETTE */

  const colors = [
    "#4C78A8",
    "#F58518",
    "#54A24B",
    "#E45756",
    "#72B7B2",
    "#B279A2"
  ];

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom"
      }
    }
  };

  /* CHART DATA */

  const errorFrequencyData = result
    ? {
        labels: Object.keys(result.error_frequency),
        datasets: [
          {
            label: "Error Frequency",
            data: Object.values(result.error_frequency),
            backgroundColor: colors,
            borderRadius: 5
          }
        ]
      }
    : null;

  const serviceDistributionData = result
    ? {
        labels: Object.keys(result.service_error_distribution),
        datasets: [
          {
            data: Object.values(result.service_error_distribution),
            backgroundColor: colors
          }
        ]
      }
    : null;

  const timelineData = result
    ? {
        labels: Object.keys(result.error_timeline),
        datasets: [
          {
            label: "Errors Over Time",
            data: Object.values(result.error_timeline),
            borderColor: "#4C78A8",
            backgroundColor: "rgba(76,120,168,0.2)",
            tension: 0.4
          }
        ]
      }
    : null;

  return (
    <div
      style={{
        fontFamily: "Arial",
        background: "#f4f6f8",
        minHeight: "100vh",
        padding: "40px"
      }}
    >

      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>
        Log Analyzer Dashboard
      </h1>

      {/* Upload Box */}

      <div
        style={{
          background: "#fff",
          padding: "20px",
          borderRadius: "10px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          maxWidth: "800px",
          margin: "auto"
        }}
      >

        <input type="file" onChange={handleFileChange} />

        <button
          onClick={handleUpload}
          style={{
            marginLeft: "10px",
            padding: "8px 15px",
            background: "#4C78A8",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          Analyze Log
        </button>

      </div>

      {result && (

        <div style={{ maxWidth: "1000px", margin: "40px auto" }}>

          {/* SUMMARY CARDS */}

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4,1fr)",
              gap: "15px",
              marginBottom: "30px"
            }}
          >

            <Card title="Total Logs" value={result.total_logs} />

            <Card title="Errors" value={result.total_errors} color="#E45756" />

            <Card title="Warnings" value={result.total_warnings} color="#F58518" />

            <Card title="Info" value={result.total_info} color="#54A24B" />

          </div>

          {/* CHARTS GRID */}

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "20px"
            }}
          >

            <Section title="Error Frequency">

              <div style={{ height: "260px" }}>
                {errorFrequencyData && (
                  <Bar data={errorFrequencyData} options={chartOptions} />
                )}
              </div>

            </Section>

            <Section title="Service Error Distribution">

              <div style={{ height: "260px" }}>
                {serviceDistributionData && (
                  <Pie data={serviceDistributionData} options={chartOptions} />
                )}
              </div>

            </Section>

          </div>

          {/* TIMELINE */}

          <Section title="Error Timeline">

            <div style={{ height: "260px" }}>
              {timelineData && (
                <Line data={timelineData} options={chartOptions} />
              )}
            </div>

          </Section>

          {/* ROOT CAUSE */}

          <Section title="Root Cause Analysis">

            {Object.entries(result.root_cause_analysis).map(([k, v], i) => (
              <p key={i}>
                <b>{k.replace(/_/g, " ")}</b>: {v}
              </p>
            ))}

          </Section>

          {/* DOWNLOAD */}

          <Section title="Download Reports">

            <button style={btn} onClick={() => downloadExcel("summary")}>
              Summary
            </button>

            <button style={btn} onClick={() => downloadExcel("errorFrequency")}>
              Error Frequency
            </button>

            <button style={btn} onClick={() => downloadExcel("serviceDistribution")}>
              Service Distribution
            </button>

            <button style={btn} onClick={() => downloadExcel("timeline")}>
              Timeline
            </button>

            <button style={btn} onClick={() => downloadExcel("rootCause")}>
              Root Cause
            </button>

            <button style={btn} onClick={() => downloadExcel("errorPatterns")}>
              Error Patterns
            </button>

          </Section>

        </div>

      )}

    </div>
  );
}

const btn = {
  padding: "8px 14px",
  margin: "5px",
  border: "none",
  borderRadius: "5px",
  background: "#28a745",
  color: "white",
  cursor: "pointer"
};

function Card({ title, value, color }) {
  return (
    <div
      style={{
        background: "#fff",
        padding: "20px",
        borderRadius: "10px",
        textAlign: "center",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
      }}
    >
      <h3>{title}</h3>
      <p style={{ fontSize: "20px", color: color || "black" }}>{value}</p>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div
      style={{
        background: "#fff",
        padding: "20px",
        borderRadius: "10px",
        marginBottom: "20px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
      }}
    >
      <h3>{title}</h3>
      {children}
    </div>
  );
}

export default FileUpload;