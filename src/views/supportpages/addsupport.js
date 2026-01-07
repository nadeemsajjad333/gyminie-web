import { useEffect, useState } from "react";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";
import {
  AddSupportApi,
  UpdateSupportApi,
  getSupportApi,
} from "../../api/supportpagesapi";

const AddSupport = () => {
  const [heading, setHeading] = useState("Support");
  const [content, setContent] = useState("");
  const [existingId, setExistingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(true);
  const [message, setMessage] = useState("");

  /* ---------- FETCH EXISTING SUPPORT PAGE ---------- */
  useEffect(() => {
    const fetchSupport = async () => {
      try {
        setFetchLoading(true);
        const data = await getSupportApi();

        if (data && Array.isArray(data) && data.length > 0) {
          const page = data[0];
          setExistingId(page.id);
          setHeading(page.heading || "Support");
          setContent(page.content || "");
          setMessage("Existing Support page loaded – you can edit it.");
        } else {
          setMessage("No Support page found. Create a new one.");
        }
      } catch (err) {
        setMessage("Failed to load existing Support page. You can still create one.");
        console.error(err);
      } finally {
        setFetchLoading(false);
      }
    };

    fetchSupport();
  }, []);

  /* ---------- SUBMIT (CREATE / UPDATE) ---------- */
  const handleSubmit = async () => {
    if (!heading.trim() || !content.trim()) {
      setMessage("Please fill in heading and content.");
      return;
    }

    setLoading(true);
    setMessage("");

    const pageData = {
      heading: heading.trim(),
      content,
      type: "support",
    };

    try {
      let result;
      if (existingId) {
        result = await UpdateSupportApi(existingId, pageData);
        setMessage("Support page updated successfully!");
      } else {
        result = await AddSupportApi(pageData);
        if (result.id) setExistingId(result.id);
        setMessage("Support page created successfully!");
      }
      console.log("Success:", result);
    } catch (err) {
      setMessage(err.message || "Failed to save Support page.");
      console.error("Error:", err);
    } finally {
      setLoading(false);
    }
  };

  /* ---------- QUILL CONFIG - MATCHING TERMS & CONDITIONS ---------- */
  const modules = {
    toolbar: [
      [{ header: [1, 2, 3, 4, 5, 6, false] }],             // Headings up to h6
      [{ size: ["small", false, "large", "huge"] }],       // Font size
      ["bold", "italic", "underline", "strike"],           // Basic formatting
      [{ color: [] }, { background: [] }],                 // Text & background color
      [{ script: "sub" }, { script: "super" }],             // Subscript / Superscript
      [{ list: "ordered" }, { list: "bullet" }],           // Lists
      [{ indent: "-1" }, { indent: "+1" }],                 // Indent
      [{ align: [] }],                                     // Text alignment
      ["clean"],                                           // Remove formatting
    ],
  };

  const formats = [
    "header",
    "size",
    "bold",
    "italic",
    "underline",
    "strike",
    "color",
    "background",
    "script",
    "list",
    "bullet",
    "indent",
    "align",
  ];

  /* ---------- RENDER ---------- */
  if (fetchLoading) {
    return (
      <div style={{ textAlign: "center", padding: "50px", fontSize: "18px" }}>
        Loading Support Page...
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "20px" }}>
      <h2>{existingId ? "Edit" : "Add"} Support Page</h2>

      {/* Message */}
      {message && (
        <div
          style={{
            padding: "12px",
            marginBottom: "20px",
            backgroundColor: message.includes("success")
              ? "#d4edda"
              : message.includes("loaded") || message.includes("found")
              ? "#d1ecf1"
              : "#f8d7da",
            color: message.includes("success")
              ? "#155724"
              : message.includes("loaded") || message.includes("found")
              ? "#0c5460"
              : "#721c24",
            borderRadius: "5px",
            border: "1px solid transparent",
          }}
        >
          {message}
        </div>
      )}

      {/* Heading */}
      <div style={{ marginBottom: "20px" }}>
        <label
          style={{ display: "block", marginBottom: "8px", fontWeight: "bold" }}
        >
          Heading
        </label>
        <input
          type="text"
          value={heading}
          onChange={(e) => setHeading(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            fontSize: "16px",
            borderRadius: "4px",
            border: "1px solid #ccc",
          }}
        />
      </div>

      {/* Content */}
      <div style={{ marginBottom: "80px" }}>
        <label
          style={{ display: "block", marginBottom: "8px", fontWeight: "bold" }}
        >
          Content
        </label>
        <ReactQuill
          theme="snow"
          value={content}
          onChange={setContent}
          modules={modules}
          formats={formats}
          style={{ height: "450px" }}  
        />
      </div>

      {/* Submit Button */}
      <button
        onClick={handleSubmit}
        disabled={loading}
        style={{
          padding: "14px 28px",
          fontSize: "16px",
          backgroundColor: "#28a745",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: loading ? "not-allowed" : "pointer",
          opacity: loading ? 0.7 : 1,
        }}
      >
        {loading
          ? "Saving..."
          : existingId
          ? "Update Support Page"
          : "Create Support Page"}
      </button>
    </div>
  );
};

export default AddSupport;