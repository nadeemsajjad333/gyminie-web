// src/views/banner/BannerList.jsx
import { cilPlus, cilTrash } from "@coreui/icons";
import CIcon from "@coreui/icons-react";
import {
    CBadge,
    CButton,
    CCard,
    CCardBody,
    CContainer,
    CForm,
    CFormInput,
    CFormSelect,
    CFormSwitch,
    CImage,
    CInputGroup,
    CInputGroupText,
    CModal,
    CModalBody,
    CModalHeader,
    CModalTitle,
    CSpinner,
    CTable,
    CTableBody,
    CTableDataCell,
    CTableHead,
    CTableHeaderCell,
    CTableRow,
} from "@coreui/react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { FaEdit } from "react-icons/fa";
import { addBannerApi, deleteBannerApi, getBannerListApi, updateBannerApi } from "../../api/bannerApi";
import { useToast } from "../../utils/ToastContext";

const BASE_URL = "https://dev-api.gyminine.com/storage/";

const BannerList = () => {
    const { showToast } = useToast();

    const [banners, setBanners] = useState([]);
    const [filterStatus, setFilterStatus] = useState("all");
    const [addModal, setAddModal] = useState(false);
    const [editModal, setEditModal] = useState(false);
    const [deleteModal, setDeleteModal] = useState(false);
    const [bannerToDelete, setBannerToDelete] = useState(null);
    const [editingBanner, setEditingBanner] = useState(null);

    const [imagePreview, setImagePreview] = useState("");
    const [selectedFile, setSelectedFile] = useState(null);
    const [status, setStatus] = useState("active");
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);

    const filteredBanners = useMemo(() => {
        if (filterStatus === "all") return banners;
        return banners.filter(b => b.status === filterStatus);
    }, [banners, filterStatus]);

    // Fetch banners
    const fetchBanners = useCallback(async () => {
        setFetching(true);
        try {
            const res = await getBannerListApi();
            const mapped = res.map(b => ({
                ...b,
                image_url: BASE_URL + b.image
            }));
            setBanners(mapped);
        } catch (err) {
            showToast("Failed to load banners", "danger");
        } finally {
            setFetching(false);
        }
    }, []);

    useEffect(() => {
        fetchBanners();
    }, [fetchBanners]);

    // Open Add Modal
    const openAddModal = () => {
        setSelectedFile(null);
        setImagePreview("");
        setStatus("active");
        setAddModal(true);
    };

    // Open Edit Modal
    const openEditModal = (banner) => {
        setEditingBanner(banner);
        setSelectedFile(null);
        setImagePreview(banner.image_url);
        setStatus(banner.status);
        setEditModal(true);
    };

    // Handle file change (for both add & edit)
    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setSelectedFile(file);
        const reader = new FileReader();
        reader.onloadend = () => setImagePreview(reader.result);
        reader.readAsDataURL(file);
    };

    // Add Banner
    const handleAdd = async (e) => {
        e.preventDefault();
        if (!selectedFile) return showToast("Please select an image", "danger");

        setLoading(true);
        const formData = new FormData();
        formData.append("image", selectedFile);
        formData.append("status", status);

        try {
            await addBannerApi(formData);
            showToast("Banner added!", "success");
            setAddModal(false);
            fetchBanners();
        } catch (err) {
            showToast(err.message || "Failed to add", "danger");
        } finally {
            setLoading(false);
        }
    };

    // Update Banner (image + status)
    const handleUpdate = async (e) => {
        e.preventDefault();
        if (!editingBanner) return;

        setLoading(true);
        const formData = new FormData();
        if (selectedFile) formData.append("image", selectedFile);
        formData.append("status", status);

        try {
            const res = await updateBannerApi(editingBanner.id, formData);
            showToast("Banner updated!", "success");
            setEditModal(false);
            fetchBanners();
        } catch (err) {
            showToast(err.message || "Failed to update", "danger");
        } finally {
            setLoading(false);
        }
    };

    // Toggle Status Only (via switch)
    const toggleStatus = async (banner) => {
        const newStatus = banner.status === "active" ? "inactive" : "active";
        const formData = new FormData();
        formData.append("status", newStatus);

        try {
            await updateBannerApi(banner.id, formData);
            showToast(`Status changed to ${newStatus.toUpperCase()}`, "info");
            fetchBanners();
        } catch (err) {
            showToast("Failed to update status", "danger");
        }
    };

    // Delete
    const confirmDelete = (banner) => {
        setBannerToDelete(banner);
        setDeleteModal(true);
    };

    const handleDelete = async () => {
        if (!bannerToDelete) return;
        try {
            await deleteBannerApi(bannerToDelete.id);
            showToast("Banner deleted!", "success");
            fetchBanners();
        } catch (err) {
            showToast("Failed to delete", "danger");
        } finally {
            setDeleteModal(false);
            setBannerToDelete(null);
        }
    };

    return (
        <CContainer className="mt-4">
            {/* Header */}
            <CCard className="mb-4 shadow-sm">
                <CCardBody>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                        <h4>Banner Management</h4>
                        <CButton color="primary" onClick={openAddModal}>
                            <CIcon icon={cilPlus} className="me-2" />
                            Add Banner
                        </CButton>
                    </div>
                    <div className="d-flex gap-3 align-items-center">
                        <span>Filter:</span>
                        <CFormSelect style={{ width: "auto" }} value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
                            <option value="all">All</option>
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                        </CFormSelect>
                    </div>
                </CCardBody>
            </CCard>

            {/* Table */}
            <CCard className="shadow-sm">
                <CCardBody>
                    {fetching ? (
                        <div className="text-center py-5"><CSpinner color="primary" /></div>
                    ) : (
                        <CTable hover responsive>
                            <CTableHead>
                                <CTableRow>
                                    <CTableHeaderCell>Preview</CTableHeaderCell>
                                    <CTableHeaderCell>Status</CTableHeaderCell>
                                    <CTableHeaderCell>Active</CTableHeaderCell>
                                    <CTableHeaderCell>Actions</CTableHeaderCell>
                                </CTableRow>
                            </CTableHead>
                            <CTableBody>
                                {filteredBanners.length === 0 ? (
                                    <CTableRow>
                                        <CTableDataCell colSpan={4} className="text-center text-muted py-5">
                                            No banners found.
                                        </CTableDataCell>
                                    </CTableRow>
                                ) : (
                                    filteredBanners.map((banner) => (
                                        <CTableRow key={banner.id} align="middle">
                                            <CTableDataCell>
                                                <CImage src={banner.image_url} rounded style={{ width: "200px", height: "66px", objectFit: "cover" }} />
                                            </CTableDataCell>
                                            <CTableDataCell>
                                                <CBadge color={banner.status === "active" ? "success" : "secondary"}>
                                                    {banner.status.toUpperCase()}
                                                </CBadge>
                                            </CTableDataCell>
                                            <CTableDataCell>
                                                <CFormSwitch
                                                    size="lg"
                                                    color="success"
                                                    checked={banner.status === "active"}
                                                    onChange={() => toggleStatus(banner)}
                                                />
                                            </CTableDataCell>
                                            <CTableDataCell>
                                                <CButton size="sm" color="warning" className="me-2" onClick={() => openEditModal(banner)}>
                                                    <FaEdit />
                                                </CButton>
                                                <CButton size="sm" color="danger" onClick={() => confirmDelete(banner)}>
                                                    <CIcon icon={cilTrash} />
                                                </CButton>
                                            </CTableDataCell>
                                        </CTableRow>
                                    ))
                                )}
                            </CTableBody>
                        </CTable>
                    )}
                </CCardBody>
            </CCard>

            {/* Add Modal */}
            <CModal visible={addModal} onClose={() => setAddModal(false)} size="lg">
                <CModalHeader closeButton><CModalTitle>Add Banner</CModalTitle></CModalHeader>
                <CModalBody>
                    <CForm onSubmit={handleAdd}>
                        <div className="text-center mb-4">
                            {imagePreview && <CImage src={imagePreview} rounded style={{ maxHeight: "300px", width: "100%", objectFit: "cover" }} />}
                        </div>
                        <CInputGroup className="mb-3">
                            <CInputGroupText>Image</CInputGroupText>
                            <CFormInput type="file" accept="image/*" onChange={handleFileChange} required />
                        </CInputGroup>
                        <CInputGroup className="mb-4">
                            <CInputGroupText>Status</CInputGroupText>
                            <CFormSelect value={status} onChange={(e) => setStatus(e.target.value)}>
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                            </CFormSelect>
                        </CInputGroup>
                        <div className="d-flex justify-content-end gap-2">
                            <CButton color="secondary" onClick={() => setAddModal(false)}>Cancel</CButton>
                            <CButton color="primary" type="submit" disabled={loading || !selectedFile}>
                                {loading ? <>Uploading... <CSpinner size="sm" /></> : "Add Banner"}
                            </CButton>
                        </div>
                    </CForm>
                </CModalBody>
            </CModal>

            {/* Edit Modal */}
            <CModal visible={editModal} onClose={() => setEditModal(false)} size="lg">
                <CModalHeader closeButton><CModalTitle>Edit Banner</CModalTitle></CModalHeader>
                <CModalBody>
                    <CForm onSubmit={handleUpdate}>
                        <div className="text-center mb-4">
                            <CImage src={imagePreview} rounded style={{ maxHeight: "300px", width: "100%", objectFit: "cover" }} />
                            {selectedFile && <small className="text-success">New image selected</small>}
                        </div>
                        <CInputGroup className="mb-3">
                            <CInputGroupText>Change Image</CInputGroupText>
                            <CFormInput type="file" accept="image/*" onChange={handleFileChange} />
                        </CInputGroup>
                        <CInputGroup className="mb-4">
                            <CInputGroupText>Status</CInputGroupText>
                            <CFormSelect value={status} onChange={(e) => setStatus(e.target.value)}>
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                            </CFormSelect>
                        </CInputGroup>
                        <div className="d-flex justify-content-end gap-2">
                            <CButton color="secondary" onClick={() => setEditModal(false)}>Cancel</CButton>
                            <CButton color="primary" type="submit" disabled={loading}>
                                {loading ? <>Updating... <CSpinner size="sm" /></> : "Update Banner"}
                            </CButton>
                        </div>
                    </CForm>
                </CModalBody>
            </CModal>

            {/* Delete Modal */}
            <CModal visible={deleteModal} onClose={() => setDeleteModal(false)}>
                <CModalHeader closeButton><CModalTitle>Delete Banner?</CModalTitle></CModalHeader>
                <CModalBody>
                    {bannerToDelete && (
                        <>
                            <p>Are you sure you want to delete this banner?</p>
                            <CImage src={bannerToDelete.image_url} rounded style={{ width: "100%", maxHeight: "200px", objectFit: "cover" }} />
                        </>
                    )}
                </CModalBody>
                <div className="d-flex justify-content-end gap-2 p-3">
                    <CButton color="secondary" onClick={() => setDeleteModal(false)}>Cancel</CButton>
                    <CButton color="danger" onClick={handleDelete}>Delete</CButton>
                </div>
            </CModal>
        </CContainer>
    );
};

export default BannerList;