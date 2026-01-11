import { useEffect, useState } from "react";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";
import {
    AddPrivacyPolicyApi,
    UpdatePrivacyPolicyApi,
    getPrivacyApi,
} from "../../api/supportpagesapi";

const AddPrivacyPolicy = () => {
    const [heading, setHeading] = useState("Privacy Policy");
    const [content, setContent] = useState("");
    const [existingId, setExistingId] = useState(null);
    const [loading, setLoading] = useState(false);
    const [fetchLoading, setFetchLoading] = useState(true);
    const [message, setMessage] = useState("");

    /* ---------- FETCH EXISTING PRIVACY POLICY ---------- */
    useEffect(() => {
        const fetchPrivacy = async () => {
            try {
                setFetchLoading(true);
                const data = await getPrivacyApi();
console.log('data',JSON.stringify(data))
                if (data && Array.isArray(data) && data.length > 0) {
                    const page = data[0];
                    setExistingId(page.id);
                    setHeading(page.heading || "Privacy Policy");
                    setContent(page.content || "");
                    setMessage("Existing Privacy Policy loaded – you can edit it.");
                } else {
                    setMessage("No Privacy Policy found. Create a new one.");
                }
            } catch (err) {
                setMessage("Failed to load existing policy. You can still create one.");
                console.error(err);
            } finally {
                setFetchLoading(false);
            }
        };

        fetchPrivacy();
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
            type: "privacy",
        };

        try {
            let result;
            if (existingId) {
                result = await UpdatePrivacyPolicyApi(existingId, pageData);
                setMessage("Privacy Policy updated successfully!");
            } else {
                result = await AddPrivacyPolicyApi(pageData);
                if (result.id) setExistingId(result.id);
                setMessage("Privacy Policy created successfully!");
            }
            console.log("Success:", result);
        } catch (err) {
            setMessage(err.message || "Failed to save Privacy Policy.");
            console.error("Error:", err);
        } finally {
            setLoading(false);
        }
    };

    /* ---------- QUILL CONFIG - MATCHING TERMS & SUPPORT ---------- */
    const modules = {
        toolbar: [
            [{ header: [1, 2, 3, 4, 5, 6, false] }],             // Headings up to h6
            [{ size: ["small", false, "large", "huge"] }],       // Font size
            ["bold", "italic", "underline", "strike"],           // Basic formatting
            [{ color: [] }, { background: [] }],                 // Text & background color
            [{ script: "sub" }, { script: "super" }],             // Subscript / Superscript
            [{ list: "ordered" }, { list: "bullet" }],           // Lists
            [{ indent: "-1" }, { indent: "+1" }],                 // Indent
            [{ align: [] }],                                     // Alignment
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
                Loading Privacy Policy...
            </div>
        );
    }

    return (
        <div style={{ maxWidth: "900px", margin: "0 auto", padding: "20px" }}>
            <h2>{existingId ? "Edit" : "Add"} Privacy Policy</h2>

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
                        ? "Update Privacy Policy"
                        : "Create Privacy Policy"}
            </button>
        </div>
    );
};

export default AddPrivacyPolicy;