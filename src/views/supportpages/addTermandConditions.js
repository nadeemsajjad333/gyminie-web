import { useEffect, useState } from "react";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";
import {
    AddTermConditionApi,
    UpdateTermConditionApi,
    getTermsApi,
} from "../../api/supportpagesapi";

const AddTermCondition = () => {
    const [heading, setHeading] = useState("Terms & Conditions");
    const [content, setContent] = useState("");
    const [existingId, setExistingId] = useState(null);
    const [loading, setLoading] = useState(false);
    const [fetchLoading, setFetchLoading] = useState(true);
    const [message, setMessage] = useState("");

    useEffect(() => {
        const fetchTerms = async () => {
            try {
                setFetchLoading(true);
                const data = await getTermsApi();

                if (data && Array.isArray(data) && data.length > 0) {
                    const termsPage = data[0];
                    setExistingId(termsPage.id);
                    setHeading(termsPage.heading || "Terms & Conditions");
                    setContent(termsPage.content || "");
                    setMessage("Existing Terms & Conditions loaded. You can now edit it.");
                } else {
                    setMessage("No Terms & Conditions found. Create a new one.");
                }
            } catch (err) {
                setMessage("Failed to load existing terms. You can create a new one.");
                console.error(err);
            } finally {
                setFetchLoading(false);
            }
        };

        fetchTerms();
    }, []);

    const handleSubmit = async () => {
        if (!heading.trim() || !content.trim()) {
            setMessage("Please fill in heading and content.");
            return;
        }

        setLoading(true);
        setMessage("");

        const pageData = {
            heading: heading.trim(),
            content: content,
            type: "terms",
        };

        try {
            let result;
            if (existingId) {
                result = await UpdateTermConditionApi(existingId, pageData);
                setMessage("Terms & Conditions updated successfully!");
            } else {
                result = await AddTermConditionApi(pageData);
                if (result.id) {
                    setExistingId(result.id);
                }
                setMessage("Terms & Conditions created successfully!");
            }
            console.log("Success:", result);
        } catch (err) {
            setMessage(err.message || "Failed to save Terms & Conditions.");
            console.error("Error:", err);
        } finally {
            setLoading(false);
        }
    };

    // Cleaned toolbar - only keeping the options you're currently using
    const modules = {
        toolbar: [
            [{ header: [1, 2, 3, 4, 5, 6, false] }],             // Headings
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

    // Only include formats that match the toolbar options above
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

    if (fetchLoading) {
        return (
            <div style={{ textAlign: "center", padding: "50px", fontSize: "18px" }}>
                Loading Terms & Conditions...
            </div>
        );
    }

    return (
        <div style={{ maxWidth: "900px", margin: "0 auto", padding: "20px" }}>
            <h2>{existingId ? "Edit" : "Add"} Terms & Conditions</h2>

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

            <div style={{ marginBottom: "20px" }}>
                <label style={{ display: "block", marginBottom: "8px", fontWeight: "bold" }}>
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

            <div style={{ marginBottom: "80px" }}>
                <label style={{ display: "block", marginBottom: "8px", fontWeight: "bold" }}>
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
                        ? "Update Terms & Conditions"
                        : "Create Terms & Conditions"}
            </button>
        </div>
    );
};

export default AddTermCondition;