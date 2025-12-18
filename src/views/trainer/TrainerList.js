// import React, { useState, useMemo, useEffect } from "react";
// import {
//   CCard,
//   CCardBody,
//   CCol,
//   CContainer,
//   CFormInput,
//   CFormSelect,
//   CRow,
//   CTable,
//   CTableBody,
//   CTableDataCell,
//   CTableHead,
//   CTableHeaderCell,
//   CTableRow,
//   CPagination,
//   CPaginationItem,
//   CModal,
//   CModalHeader,
//   CModalTitle,
//   CModalBody,
//   CModalFooter,
//   CButton,
// } from "@coreui/react";
// import "../../scss/style.scss";
// import ConfirmationModal from "../../components/ConfirmationModal";
// import { FaEdit, FaTrash } from "react-icons/fa";
// import {
//   deleteTrainerApi,
//   getTrainerListApi,
//   updateTrainerApi,
// } from "../../api/trainerApi";
// import AddTrainer from "./AddTrainerModal";
// import { useToast } from "../../utils/ToastContext";
// import { useNavigate } from "react-router-dom";
// import CIcon from "@coreui/icons-react";
// import { cilUserFollow } from "@coreui/icons";
// import Loading from "../../components/Loading";

// const TrainerList = () => {
//   const { showToast } = useToast();
//   const navigate = useNavigate();
//   const specializations = [
//     "All",
//     "Strength Training",
//     "Cardio Fitness",
//     "Yoga",
//     "CrossFit",
//     "Weightlifting",
//     "Pilates",
//     "Zumba",
//   ];

//   const [trainers, setTrainers] = useState([]);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [loading, setLoading] = useState(false);

//   // Search Filters
//   const [filters, setFilters] = useState({
//     name: "",
//     email: "",
//     phone_number: "",
//     specialization: "All",
//     experience_years: "",
//     bio: "",
//   });
//   const [appliedFilters, setAppliedFilters] = useState({ ...filters });

//   // Sorting State
//   const [sortConfig, setSortConfig] = useState({ key: null, direction: null });

//   // Modal states
//   const [updateModalVisible, setUpdateModalVisible] = useState(false);
//   const [deleteModalVisible, setDeleteModalVisible] = useState(false);
//   const [addModalVisible, setAddModalVisible] = useState(false);
//   const [selectedTrainer, setSelectedTrainer] = useState(null);
//   const [updateForm, setUpdateForm] = useState({});
//   const [isUpdateDisabled, setIsUpdateDisabled] = useState(true);

//   const itemsPerPage = 5;

//   // Fetch trainers
//   const fetchTrainers = async () => {
//     setLoading(true);
//     try {
//       const res = await getTrainerListApi();
//       setTrainers(res.data);
//     } catch (err) {
//       console.error("Error fetching trainers:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchTrainers();
//   }, []);
  
//    useEffect(() => {
//     const totalPages = Math.ceil(trainers.length / itemsPerPage)
//     if (currentPage > totalPages) {
//       setCurrentPage(totalPages || 1)
//     }
//   }, [trainers, itemsPerPage, currentPage])

//   // Helper for Nested Sorting
//   const getValue = (trainer, key) => {
//     switch (key) {
//       case "name":
//         return trainer.user?.name?.toLowerCase() || "";
//       case "email":
//         return trainer.user?.email?.toLowerCase() || "";
//       case "phone_number":
//         return trainer.phone_number || "";
//       case "specialization":
//         return trainer.specialization || "";
//       case "experience_years":
//         return Number(trainer.experience_years) || 0;
//       case "bio":
//         return trainer.bio?.toLowerCase() || "";
//       default:
//         return "";
//     }
//   };

//   const handleSort = (key) => {
//     setSortConfig((prev) => {
//       if (prev.key === key) {
//         if (prev.direction === "asc") return { key, direction: "desc" };
//         if (prev.direction === "desc") return { key: null, direction: null };
//         return { key, direction: "asc" };
//       }
//       return { key, direction: "asc" };
//     });
//   };

//   // Filtering + Sorting
//   const filteredData = useMemo(() => {
//     let data = trainers.filter((trainer) => {
//       const { name, email, phone_number, specialization, experience_years, bio } =
//         appliedFilters;

//       return (
//         (!name ||
//           trainer.user?.name
//             ?.toLowerCase()
//             .includes(name.trim().toLowerCase())) &&
//         (!email ||
//           trainer.user?.email
//             ?.toLowerCase()
//             .includes(email.trim().toLowerCase())) &&
//         (!phone_number ||
//           trainer.phone_number?.toLowerCase().includes(phone_number.trim().toLowerCase())) &&
//         (specialization === "All" ||
//           trainer.specialization === specialization) &&
//         (!experience_years ||
//           String(trainer.experience_years) === experience_years) &&
//         (!bio ||
//           trainer.bio?.toLowerCase().includes(bio.trim().toLowerCase()))
//       );
//     });

//     if (sortConfig.key && sortConfig.direction) {
//       data.sort((a, b) => {
//         const valA = getValue(a, sortConfig.key);
//         const valB = getValue(b, sortConfig.key);
//         if (valA < valB) return sortConfig.direction === "asc" ? -1 : 1;
//         if (valA > valB) return sortConfig.direction === "asc" ? 1 : -1;
//         return 0;
//       });
//     }

//     return data;
//   }, [trainers, appliedFilters, sortConfig]);

//   const totalPages = Math.ceil(filteredData.length / itemsPerPage);
//   const paginatedData = filteredData.slice(
//     (currentPage - 1) * itemsPerPage,
//     currentPage * itemsPerPage
//   );

//   // Search/Reset Handlers
//   const handleSearch = () => {
//     setAppliedFilters({ ...filters });
//     setCurrentPage(1);
//   };

//   const handleReset = () => {
//     const resetFilters = {
//       name: "",
//       email: "",
//       phone_number: "",
//       specialization: "All",
//       experience_years: "",
//       bio: "",
//     };
//     setFilters(resetFilters);
//     setAppliedFilters(resetFilters);
//     setCurrentPage(1);
//   };

//   const getSortArrow = (key) => {
//     if (sortConfig.key !== key) return "↕"; // Neutral (not selected)
//     if (!sortConfig.direction) return "↕";  // Neutral (reset state)
//     return sortConfig.direction === "asc" ? "↑" : "↓";
//   };
//   // Modals
//   const handleCloseAddModel = () => {
//     setAddModalVisible(false);
//     fetchTrainers();
//   };

//   const handleOpenUpdateModal = (trainer) => {
//     setSelectedTrainer(trainer);
//     setUpdateForm({
//       id: trainer.id,
//       bio: trainer.bio || "",
//       specialization: trainer.specialization || "",
//       experience_years: trainer.experience_years || "",
//       name: trainer.user?.name || "",
//       email: trainer.user?.email || "",
//       phone_number: trainer.phone_number || "",
//       user_id: trainer.user_id,
//     });
//     setIsUpdateDisabled(true);
//     setUpdateModalVisible(true);
//   };

//   const handleUpdateChange = (field, value) => {
//     setUpdateForm((prev) => {
//       const newForm = { ...prev, [field]: value };
//       setIsUpdateDisabled(
//         JSON.stringify(newForm) === JSON.stringify(selectedTrainer)
//       );
//       return newForm;
//     });
//   };

//   const handleUpdateSubmit = async () => {
//     try {
//       const resp = await updateTrainerApi(selectedTrainer.id, updateForm);
//       showToast(resp.message, "success");
//       setTrainers((prev) =>
//         prev.map((t) => (t.id === selectedTrainer.id ? resp.trainer : t))
//       );
//       setUpdateModalVisible(false);
//     } catch (err) {
//       console.error("Error updating trainer:", err);
//     }
//   };

//   const handleOpenDeleteModal = (trainer) => {
//     setSelectedTrainer(trainer);
//     setDeleteModalVisible(true);
//   };

//   const handleDelete = async () => {
//     try {
//       const resp = await deleteTrainerApi(selectedTrainer.id);
//       showToast(resp.message, "success");
//       setTrainers((prev) => prev.filter((t) => t.id !== selectedTrainer.id));
//       setDeleteModalVisible(false);
//     } catch (err) {
//       console.error("Error deleting trainer:", err);
//     }
//   };

//   return (
//     <CContainer className="mt-4">
//       {/* 🔹 Search Filters */}
//       <CCard className="mb-4 shadow-sm">
//         <CCardBody>
//             <CRow className="mb-3">
//               <CCol md={4}>
//                 <CFormInput
//                   label="Name"
//                   placeholder="Search Name"
//                   value={filters.name}
//                   onChange={(e) =>
//                     setFilters((prev) => ({ ...prev, name: e.target.value }))
//                   }
//                 />
//               </CCol>
//               <CCol md={4}>
//                 <CFormInput
//                   label="Email"
//                   placeholder="Search Email"
//                   value={filters.email}
//                   onChange={(e) =>
//                     setFilters((prev) => ({ ...prev, email: e.target.value }))
//                   }
//                 />
//               </CCol>
//               <CCol md={4}>
//                 <CFormInput
//                   label="Phone"
//                   placeholder="Search Phone"
//                   value={filters.phone_number}
//                   onChange={(e) =>
//                     setFilters((prev) => ({ ...prev, phone_number: e.target.value }))
//                   }
//                 />
//               </CCol>
//             </CRow>
//             <CRow className="mb-3">
//               <CCol md={4}>
//                 <CFormSelect
//                   label="Specialization"
//                   value={filters.specialization}
//                   onChange={(e) =>
//                     setFilters((prev) => ({
//                       ...prev,
//                       specialization: e.target.value,
//                     }))
//                   }
//                 >
//                   {specializations.map((spec, idx) => (
//                     <option key={idx} value={spec}>
//                       {spec}
//                     </option>
//                   ))}
//                 </CFormSelect>
//               </CCol>
//               <CCol md={4}>
//                 <CFormInput
//                   label="Experience Years"
//                   placeholder="Search Experience Year"
//                   type="number"
//                   value={filters.experience_years}
//                   onChange={(e) =>
//                     setFilters((prev) => ({
//                       ...prev,
//                       experience_years: e.target.value,
//                     }))
//                   }
//                 />
//               </CCol>
//               <CCol md={4}>
//                 <CFormInput
//                   label="Bio"
//                   placeholder="Search Bio"
//                   value={filters.bio}
//                   onChange={(e) =>
//                     setFilters((prev) => ({ ...prev, bio: e.target.value }))
//                   }
//                 />
//               </CCol>
//             </CRow>
//             <CRow>
//               <CCol>
//                 <CButton color="primary" className="me-2" onClick={handleSearch}>
//                   Search
//                 </CButton>
//                 <CButton color="secondary" className="me-2" onClick={handleReset}>
//                   Reset
//                 </CButton>
//               </CCol>
//               <CCol className="d-flex justify-content-end">
//                 <CButton
//                   color="primary"
//                   variant="outline"
//                   onClick={() => setAddModalVisible(true)}
//                 >
//                   <CIcon icon={cilUserFollow} className="me-2" />
//                   Add Trainer
//                 </CButton>
//               </CCol>
//             </CRow>
//         </CCardBody>
//       </CCard>

//       {/* 🔹 Table */}
//       <CCard className="shadow-sm border-0">
//         <CCardBody>
//           {loading ?
//             <Loading text="Fetching Trainer..."/>
//             :
//             <CTable hover responsive className="mb-4 border rounded">
//             <CTableHead>
//               <CTableRow className="custom-table-header">
//                 {
//                   [
//                     { key: "name", label: "Name" },
//                     { key: "email", label: "Email" },
//                     { key: "phone_number", label: "Phone" },
//                     { key: "specialization", label: "Specialization" },
//                     { key: "experience_years", label: "Experience" },
//                     { key: "bio", label: "Bio" },
//                   ].map(({ key, label }) => (
//                     <CTableHeaderCell
//                       key={key}
//                       onClick={() => handleSort(key)}
//                       style={{ cursor: "pointer" }}
//                     >
//                       {label} {getSortArrow(key)}
//                     </CTableHeaderCell>
//                   ))
//                 }
//                 <CTableHeaderCell>Actions</CTableHeaderCell>
//               </CTableRow>
//             </CTableHead>
//             <CTableBody>
//               {paginatedData.length > 0 ? (
//                 paginatedData.map((trainer) => (
//                   <CTableRow key={trainer.id}>
//                     <CTableDataCell>{trainer.user.name}</CTableDataCell>
//                     <CTableDataCell>{trainer.user.email}</CTableDataCell>
//                     <CTableDataCell>{trainer.phone_number}</CTableDataCell>
//                     <CTableDataCell>{trainer.specialization}</CTableDataCell>
//                     <CTableDataCell>{trainer.experience_years}</CTableDataCell>
//                     <CTableDataCell>{trainer.bio}</CTableDataCell>
//                     <CTableDataCell>
//                       <FaEdit
//                         className="action-icons edit"
//                         onClick={() => handleOpenUpdateModal(trainer)}
//                       />
//                       <FaTrash
//                         className="action-icons delete"
//                         onClick={() => handleOpenDeleteModal(trainer)}
//                       />
//                     </CTableDataCell>
//                   </CTableRow>
//                 ))
//               ) : (
//                 <CTableRow>
//                   <CTableDataCell colSpan={7} className="text-center text-muted">
//                     No trainers found.
//                   </CTableDataCell>
//                 </CTableRow>
//               )}
//             </CTableBody>
//           </CTable>
//           }
          
//           {/* Pagination */}
//           {totalPages > 1 && (
//             <div className="d-flex justify-content-end">
//               <CPagination>
//                 <CPaginationItem
//                   disabled={currentPage === 1}
//                   onClick={() => setCurrentPage((p) => p - 1)}
//                 >
//                   &laquo;
//                 </CPaginationItem>
//                 {Array.from({ length: totalPages }, (_, i) => (
//                   <CPaginationItem
//                     key={i}
//                     active={i + 1 === currentPage}
//                     onClick={() => setCurrentPage(i + 1)}
//                   >
//                     {i + 1}
//                   </CPaginationItem>
//                 ))}
//                 <CPaginationItem
//                   disabled={currentPage === totalPages}
//                   onClick={() => setCurrentPage((p) => p + 1)}
//                 >
//                   &raquo;
//                 </CPaginationItem>
//               </CPagination>
//             </div>
//           )}
//         </CCardBody>
//       </CCard>

//       {/* Add, Update, Delete Modals */}
//       <CModal visible={addModalVisible} onClose={handleCloseAddModel} size="lg">
//         <CModalHeader closeButton>
//           <CModalTitle>Add New Trainer</CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           <AddTrainer
//             onClose={() => setAddModalVisible(false)}
//             onSuccess={(newTrainer) => {
//               console.log("Trainer added:", newTrainer);
//             }}
//           />
//         </CModalBody>
//       </CModal>

//       <CModal
//         visible={updateModalVisible}
//         onClose={() => setUpdateModalVisible(false)}
//       >
//         <CModalHeader>
//           <CModalTitle>Update Trainer</CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           <CFormInput
//             className="mb-3"
//             value={updateForm.name || ""}
//             onChange={(e) => handleUpdateChange("name", e.target.value)}
//             label="Name"
//           />
//           <CFormInput
//             className="mb-3"
//             value={updateForm.email || ""}
//             onChange={(e) => handleUpdateChange("email", e.target.value)}
//             label="Email"
//           />
//           <CFormInput
//             className="mb-3"
//             value={updateForm.phone_number || ""}
//             onChange={(e) => handleUpdateChange("phone_number", e.target.value)}
//             label="Phone"
//           />
//           <CFormSelect
//             className="mb-3"
//             value={updateForm.specialization || ""}
//             onChange={(e) =>
//               handleUpdateChange("specialization", e.target.value)
//             }
//             label="Specialization"
//           >
//             {specializations
//               .filter((s) => s !== "All")
//               .map((spec, idx) => (
//                 <option key={idx} value={spec}>
//                   {spec}
//                 </option>
//               ))}
//           </CFormSelect>
//           <CFormInput
//             className="mb-3"
//             type="number"
//             value={updateForm.experience_years || ""}
//             onChange={(e) =>
//               handleUpdateChange("experience_years", e.target.value)
//             }
//             label="Experience (Years)"
//           />
//           <CFormInput
//             className="mb-3"
//             value={updateForm.bio || ""}
//             onChange={(e) => handleUpdateChange("bio", e.target.value)}
//             label="Bio"
//           />
//         </CModalBody>
//         <CModalFooter>
//           <CButton color="secondary" onClick={() => setUpdateModalVisible(false)}>
//             Cancel
//           </CButton>
//           <CButton
//             color="primary"
//             disabled={isUpdateDisabled}
//             onClick={handleUpdateSubmit}
//           >
//             Update
//           </CButton>
//         </CModalFooter>
//       </CModal>

//       <ConfirmationModal
//         visible={deleteModalVisible}
//         onClose={() => setDeleteModalVisible(false)}
//         onConfirm={handleDelete}
//         title="Delete Trainer"
//         message={
//           <>
//             Are you sure you want to delete{" "}
//             <strong style={{ color: "red" }}>
//               {selectedTrainer?.user?.name}
//             </strong>
//             ?
//           </>
//         }
//         confirmText="Delete"
//         cancelText="Cancel"
//         confirmColor="danger"
//       />
//     </CContainer>
//   );
// };

// export default TrainerList;



import { cilUserFollow } from "@coreui/icons";
import CIcon from "@coreui/icons-react";
import {
  CButton,
  CCard,
  CCardBody,
  CCol,
  CContainer,
  CFormInput,
  CFormSelect,
  CFormTextarea,
  CModal,
  CModalBody,
  CModalFooter,
  CModalHeader,
  CModalTitle,
  CPagination,
  CPaginationItem,
  CRow,
  CTable,
  CTableBody,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
} from "@coreui/react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import ConfirmationModal from "../../components/ConfirmationModal";
import Loading from "../../components/Loading";
import "../../scss/style.scss";
import { deleteTrainer, fetchTrainers, updateTrainer } from "../../slice/trainerSlice";
import { useToast } from "../../utils/ToastContext";
import AddTrainer from "./AddTrainerModal";

const TrainerList = () => {
  const { showToast } = useToast();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const specializations = [
    "All",
    "Strength Training",
    "Cardio Fitness",
    "Yoga",
    "CrossFit",
    "Weightlifting",
    "Pilates",
    "Zumba",
  ];

  // const [trainers, setTrainers] = useState([]);
  const {items: trainers, loading} = useSelector((state) => state.trainers)
  const [currentPage, setCurrentPage] = useState(1);

  // Search Filters
  const [filters, setFilters] = useState({
    name: "",
    email: "",
    phone_number: "",
    specialization: "All",
    experience_years: "",
    bio: "",
  });
  // console.log(filters.phone_number)
  const [appliedFilters, setAppliedFilters] = useState({ ...filters });

  // Sorting State
  const [sortConfig, setSortConfig] = useState({ key: null, direction: null });

  // Modal states
  const [updateModalVisible, setUpdateModalVisible] = useState(false);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [addModalVisible, setAddModalVisible] = useState(false);
  const [selectedTrainer, setSelectedTrainer] = useState(null);
  const [updateForm, setUpdateForm] = useState({});
  const [isUpdateDisabled, setIsUpdateDisabled] = useState(true);

  const itemsPerPage = 25;

  // Fetch trainers
  const getTrainers = useCallback(async () => {
    dispatch(fetchTrainers())
  }, [dispatch]) 

  useEffect(() => {
    getTrainers();
  }, [getTrainers]);
  
   useEffect(() => {
    const totalPages = Math.ceil(trainers.length / itemsPerPage)
    if (currentPage > totalPages) {
      setCurrentPage(totalPages || 1)
    }
  }, [trainers, itemsPerPage, currentPage])

  // Helper for Nested Sorting
  const getValue = (trainer, key) => {
    switch (key) {
      case "name":
        return trainer.user?.name?.toLowerCase() || "";
      case "email":
        return trainer.user?.email?.toLowerCase() || "";
      case "phone_number":
        return trainer.user.phone_number || "";
      case "specialization":
        return trainer.specialization || "";
      case "experience_years":
        return Number(trainer.experience_years) || 0;
      case "bio":
        return trainer.bio?.toLowerCase() || "";
      default:
        return "";
    }
  };

  const handleSort = (key) => {
    setSortConfig((prev) => {
      if (prev.key === key) {
        if (prev.direction === "asc") return { key, direction: "desc" };
        if (prev.direction === "desc") return { key: null, direction: null };
        return { key, direction: "asc" };
      }
      return { key, direction: "asc" };
    });
  };

  // Filtering + Sorting
  const filteredData = useMemo(() => {
    let data = trainers.filter((trainer) => {
      const { name, email, phone_number, specialization, experience_years, bio } =
        appliedFilters;

      return (
        (!name ||
          trainer.user?.name
            ?.toLowerCase()
            .includes(name.trim().toLowerCase())) &&
        (!email ||
          trainer.user?.email
            ?.toLowerCase()
            .includes(email.trim().toLowerCase())) &&
        (!phone_number ||
          trainer.user.phone_number?.toLowerCase().includes(phone_number.trim().toLowerCase())) &&
        (specialization === "All" ||
          trainer.specialization === specialization) &&
        (!experience_years ||
          String(trainer.experience_years) === experience_years) &&
        (!bio ||
          trainer.bio?.toLowerCase().includes(bio.trim().toLowerCase()))
      );
    });

    if (sortConfig.key && sortConfig.direction) {
      data.sort((a, b) => {
        const valA = getValue(a, sortConfig.key);
        const valB = getValue(b, sortConfig.key);
        if (valA < valB) return sortConfig.direction === "asc" ? -1 : 1;
        if (valA > valB) return sortConfig.direction === "asc" ? 1 : -1;
        return 0;
      });
    }

    return data;
  }, [trainers, appliedFilters, sortConfig]);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );
  // console.log('trainer data',JSON.stringify(paginatedData))

  // Search/Reset Handlers
  const handleSearch = () => {
    setAppliedFilters({ ...filters });
    setCurrentPage(1);
  };

  const handleReset = () => {
    const resetFilters = {
      name: "",
      email: "",
      phone_number: "",
      specialization: "All",
      experience_years: "",
      bio: "",
    };
    setFilters(resetFilters);
    setAppliedFilters(resetFilters);
    setCurrentPage(1);
  };

  const getSortArrow = (key) => {
    if (sortConfig.key !== key) return "↕"; // Neutral (not selected)
    if (!sortConfig.direction) return "↕";  // Neutral (reset state)
    return sortConfig.direction === "asc" ? "↑" : "↓";
  };


  const handleOpenUpdateModal = (trainer) => {
    setSelectedTrainer(trainer);
    setUpdateForm({
      id: trainer.id,
      bio: trainer.bio || "",
      specialization: trainer.specialization || "",
      experience_years: trainer.experience_years || "",
      name: trainer.user?.name || "",
      email: trainer.user?.email || "",
      phone_number: trainer.user.phone_number || "",
      user_id: trainer.user_id,
    });
    setIsUpdateDisabled(true);
    setUpdateModalVisible(true);
  };

  const handleUpdateChange = (field, value) => {
    setUpdateForm((prev) => {
      const newForm = { ...prev, [field]: value };
      setIsUpdateDisabled(
        JSON.stringify(newForm) === JSON.stringify(selectedTrainer)
      );
      return newForm;
    });
  };

  const handleUpdateSubmit = async () => {
  try {
    const resp = await dispatch(
      updateTrainer({ id: selectedTrainer.id, data: updateForm })
    ).unwrap(); // 🔹 unwrap() gives you the actual payload

    showToast(resp.message || "Trainer updated!", "success");
    setUpdateModalVisible(false);
  } catch (err) {
    console.error("Error updating trainer:", err);
    showToast(err || "Failed to update trainer", "danger");
  }
};




  const handleOpenDeleteModal = (trainer) => {
    setSelectedTrainer(trainer);
    setDeleteModalVisible(true);
  };

  const handleDelete = async () => {
  try {
    await dispatch(deleteTrainer(selectedTrainer.id)).unwrap();
    showToast("Trainer deleted!", "success");
    setDeleteModalVisible(false);
  } catch (err) {
    console.error("Error deleting trainer:", err);
    showToast(err || "Failed to delete trainer", "danger");
  }
};

  return (
    <CContainer className="mt-4">
      {/* 🔹 Search Filters */}
      <CCard className="mb-4 shadow-sm">
        <CCardBody>
            <CRow className="mb-3">
              <CCol md={4}>
                <CFormInput
                  label="Name"
                  placeholder="Search Name"
                  value={filters.name}
                  onChange={(e) =>
                    setFilters((prev) => ({ ...prev, name: e.target.value }))
                  }
                />
              </CCol>
              <CCol md={4}>
                <CFormInput
                  label="Email"
                  placeholder="Search Email"
                  value={filters.email}
                  onChange={(e) =>
                    setFilters((prev) => ({ ...prev, email: e.target.value }))
                  }
                />
              </CCol>
              <CCol md={4}>
                <CFormInput
                  label="Phone"
                  placeholder="Search Phone"
                  value={filters.phone_number}
                  onChange={(e) =>
                    setFilters((prev) => ({ ...prev, phone_number: e.target.value }))
                  }
                />
              </CCol>
            </CRow>
            <CRow className="mb-3">
              <CCol md={4}>
                <CFormSelect
                  label="Specialization"
                  value={filters.specialization}
                  onChange={(e) =>
                    setFilters((prev) => ({
                      ...prev,
                      specialization: e.target.value,
                    }))
                  }
                >
                  {specializations.map((spec, idx) => (
                    <option key={idx} value={spec}>
                      {spec}
                    </option>
                  ))}
                </CFormSelect>
              </CCol>
              <CCol md={4}>
                <CFormInput
                  label="Experience Years"
                  placeholder="Search Experience Year"
                  type="number"
                  value={filters.experience_years}
                  onChange={(e) =>
                    setFilters((prev) => ({
                      ...prev,
                      experience_years: e.target.value,
                    }))
                  }
                />
              </CCol>
              <CCol md={4}>
                <CFormInput
                  label="Bio"
                  placeholder="Search Bio"
                  value={filters.bio}
                  onChange={(e) =>
                    setFilters((prev) => ({ ...prev, bio: e.target.value }))
                  }
                />
              </CCol>
            </CRow>
            <CRow>
              <CCol>
                <CButton color="primary" className="me-2" onClick={handleSearch}>
                  Search
                </CButton>
                <CButton color="secondary" className="me-2" onClick={handleReset}>
                  Reset
                </CButton>
              </CCol>
              <CCol className="d-flex justify-content-end">
                <CButton
                  color="primary"
                  variant="outline"
                  onClick={() => setAddModalVisible(true)}
                >
                  <CIcon icon={cilUserFollow} className="me-2" />
                  Add Trainer
                </CButton>
              </CCol>
            </CRow>
        </CCardBody>
      </CCard>

      {/* 🔹 Table */}
      <CCard className="shadow-sm border-0">
        <CCardBody>
          {loading ?
            <Loading text="Fetching Trainer..."/>
            :
            <CTable hover responsive className="mb-4 border rounded">
            <CTableHead>
              <CTableRow className="custom-table-header">
                {
                  [
                    { key: "name", label: "Name" },
                    { key: "email", label: "Email" },
                    { key: "phone_number", label: "Phone" },
                    { key: "specialization", label: "Specialization" },
                    { key: "experience_years", label: "Experience" },
                    { key: "bio", label: "Bio" },
                  ].map(({ key, label }) => (
                    <CTableHeaderCell
                      key={key}
                      onClick={() => handleSort(key)}
                      style={{ cursor: "pointer" }}
                    >
                      {label} {getSortArrow(key)}
                    </CTableHeaderCell>
                  ))
                }
                <CTableHeaderCell>Actions</CTableHeaderCell>
              </CTableRow>
            </CTableHead>
            <CTableBody>
              {paginatedData.length > 0 ? (
                paginatedData.map((trainer) => (
                  <CTableRow key={trainer.id}>
                    <CTableDataCell>{trainer.user.name}</CTableDataCell>
                    <CTableDataCell>{trainer.user.email}</CTableDataCell>
                    <CTableDataCell>{trainer.user.phone_number}</CTableDataCell>
                    <CTableDataCell>{trainer.specialization}</CTableDataCell>
                    <CTableDataCell>{trainer.experience_years}</CTableDataCell>
                    <CTableDataCell>{trainer.bio}</CTableDataCell>
                    <CTableDataCell>
                      <FaEdit
                        className="action-icons edit"
                        onClick={() => handleOpenUpdateModal(trainer)}
                      />
                      <FaTrash
                        className="action-icons delete"
                        onClick={() => handleOpenDeleteModal(trainer)}
                      />
                    </CTableDataCell>
                  </CTableRow>
                ))
              ) : (
                <CTableRow>
                  <CTableDataCell colSpan={7} className="text-center text-muted">
                    No trainers found.
                  </CTableDataCell>
                </CTableRow>
              )}
            </CTableBody>
          </CTable>
          }
          
          {/* Pagination */}
          {totalPages > 1 && (
            <div className="d-flex justify-content-end">
              <CPagination>
                <CPaginationItem
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((p) => p - 1)}
                >
                  &laquo;
                </CPaginationItem>
                {Array.from({ length: totalPages }, (_, i) => (
                  <CPaginationItem
                    key={i}
                    active={i + 1 === currentPage}
                    onClick={() => setCurrentPage(i + 1)}
                  >
                    {i + 1}
                  </CPaginationItem>
                ))}
                <CPaginationItem
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((p) => p + 1)}
                >
                  &raquo;
                </CPaginationItem>
              </CPagination>
            </div>
          )}
        </CCardBody>
      </CCard>

      {/* Add, Update, Delete Modals */}
      <CModal visible={addModalVisible} onClose={() => setAddModalVisible(false)} size="lg">
        <CModalHeader closeButton>
          <CModalTitle>Add New Trainer</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <AddTrainer
            onClose={() => setAddModalVisible(false)}
            onSuccess={getTrainers}
          />
        </CModalBody>
      </CModal>

  <CModal
  visible={updateModalVisible}
  onClose={() => setUpdateModalVisible(false)}
  size="lg"  // Optional: Make the modal larger for better space
>
  <CModalHeader>
    <CModalTitle>Update Trainer</CModalTitle>
  </CModalHeader>
  <CModalBody>
    <CFormInput
      className="mb-3"
      value={updateForm.name || ""}
      onChange={(e) => handleUpdateChange("name", e.target.value)}
      label="Name"
    />
    <CFormInput
      className="mb-3"
      value={updateForm.email || ""}
      onChange={(e) => handleUpdateChange("email", e.target.value)}
      label="Email"
    />
    <CFormInput
      className="mb-3"
      value={updateForm.phone_number || ""}
      onChange={(e) => handleUpdateChange("phone_number", e.target.value)}
      label="Phone"
    />
    <CFormSelect
      className="mb-3"
      value={updateForm.specialization || ""}
      onChange={(e) =>
        handleUpdateChange("specialization", e.target.value)
      }
      label="Specialization"
    >
      {specializations
        .filter((s) => s !== "All")
        .map((spec, idx) => (
          <option key={idx} value={spec}>
            {spec}
          </option>
        ))}
    </CFormSelect>
    <CFormInput
      className="mb-3"
      type="number"
      value={updateForm.experience_years || ""}
      onChange={(e) =>
        handleUpdateChange("experience_years", e.target.value)
      }
      label="Experience (Years)"
    />
    
    {/* Bio field as Textarea - Bigger field */}
    <div className="mb-3">
      <label className="form-label">Bio</label>
      <CFormTextarea
        value={updateForm.bio || ""}
        onChange={(e) => handleUpdateChange("bio", e.target.value)}
        rows={6}  // Increased height
        placeholder="Enter trainer's bio or description..."
        style={{ minHeight: "120px", resize: "vertical" }}
      />
      <small className="text-muted">
        Characters: {updateForm.bio?.length || 0}
        {updateForm.bio && (
          <span className="ms-3">
            Lines: {updateForm.bio.split('\n').length}
          </span>
        )}
      </small>
    </div>
  </CModalBody>
  <CModalFooter>
    <CButton color="secondary" onClick={() => setUpdateModalVisible(false)}>
      Cancel
    </CButton>
    <CButton
      color="primary"
      disabled={isUpdateDisabled}
      onClick={handleUpdateSubmit}
    >
      Update
    </CButton>
  </CModalFooter>
</CModal>

      <ConfirmationModal
        visible={deleteModalVisible}
        onClose={() => setDeleteModalVisible(false)}
        onConfirm={handleDelete}
        title="Delete Trainer"
        message={
          <>
            Are you sure you want to delete{" "}
            <strong style={{ color: "red" }}>
              {selectedTrainer?.user?.name}
            </strong>
            ?
          </>
        }
        confirmText="Delete"
        cancelText="Cancel"
        confirmColor="danger"
      />
    </CContainer>
  );
};

export default TrainerList;

