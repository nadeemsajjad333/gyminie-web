// import React, { useState, useMemo, useEffect } from "react";
// import {
//   CCard,
//   CCardBody,
//   CCol,
//   CContainer,
//   CFormInput,
//   CRow,
//   CTable,
//   CTableBody,
//   CTableDataCell,
//   CTableHead,
//   CTableHeaderCell,
//   CTableRow,
//   CPagination,
//   CPaginationItem,
//   CButton,
//   CModal,
//   CModalHeader,
//   CModalTitle,
//   CModalBody,
//   CModalFooter,
//   CFormSelect,
//   CFormSwitch,
//   CForm,
// } from "@coreui/react";
// import "../../scss/style.scss";
// import { FaEdit, FaTrash } from "react-icons/fa";
// import {
//   getMemberListApi,
//   deleteMemberApi,
//   updateMemberApi,
// } from "../../api/memberApi";
// import AddMember from "./AddMemberModal";
// import { useToast } from "../../utils/ToastContext";
// import CIcon from "@coreui/icons-react";
// import { cilUserFollow } from "@coreui/icons";
// import ConfirmationModal from "../../components/ConfirmationModal";

// const MemberList = () => {
//   const { showToast } = useToast();

//   const [members, setMembers] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [sortConfig, setSortConfig] = useState({ key: null, direction: null });
//   const [currentPage, setCurrentPage] = useState(1);
//   const itemsPerPage = 5;

//   const [searchInputs, setSearchInputs] = useState({
//     name: "",
//     email: "",
//     gender: "",
//     date_of_birth: "",
//     phone_number: "",
//     address: "",
//   });

//   const [searchFields, setSearchFields] = useState({ ...searchInputs });
//   const [addModalVisible, setAddModalVisible] = useState(false);
//   const [updateModalVisible, setUpdateModalVisible] = useState(false);
//   const [deleteModalVisible, setDeleteModalVisible] = useState(false);
//   const [selectedMember, setSelectedMember] = useState(null);
//   const [updateForm, setUpdateForm] = useState({});
//   const [isUpdateDisabled, setIsUpdateDisabled] = useState(true);

//   useEffect(() => {
//     fetchMembers();
//   }, []);

//   const fetchMembers = async () => {
//     setLoading(true);
//     try {
//       const res = await getMemberListApi();
//       setMembers(res.data);
//     } catch (err) {
//       console.error("Error fetching members:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const getMemberValue = (member, key) => {
//     switch (key) {
//       case "name":
//         return member.user?.name || "";
//       case "email":
//         return member.user?.email || "";
//       case "phone_number":
//         return member.phone_number || member.user?.phone_no || "";
//       default:
//         return member[key] || "";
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

//   const filteredData = useMemo(() => {
//     let data = [...members];
//     data = data.filter((member) => {
//       return (
//         (!searchFields.name ||
//           member.user?.name
//             ?.toLowerCase()
//             .includes(searchFields.name.toLowerCase())) &&
//         (!searchFields.email ||
//           member.user?.email
//             ?.toLowerCase()
//             .includes(searchFields.email.toLowerCase())) &&
//         (!searchFields.gender ||
//           member.gender
//             ?.toLowerCase()
//             .includes(searchFields.gender.toLowerCase())) &&
//         (!searchFields.date_of_birth ||
//           member.date_of_birth
//             ?.toLowerCase()
//             .includes(searchFields.date_of_birth.toLowerCase())) &&
//         (!searchFields.phone_number ||
//           member.phone_number?.toLowerCase().includes(searchFields.phone_number.toLowerCase()) ||
//           member.user?.phone_no
//             ?.toLowerCase()
//             .includes(searchFields.phone_number.toLowerCase())) &&
//         (!searchFields.address ||
//           member.address
//             ?.toLowerCase()
//             .includes(searchFields.address.toLowerCase()))
//       );
//     });

//     if (sortConfig.key && sortConfig.direction) {
//       data.sort((a, b) => {
//         let valA = getMemberValue(a, sortConfig.key)
//           ?.toString()
//           .toLowerCase();
//         let valB = getMemberValue(b, sortConfig.key)
//           ?.toString()
//           .toLowerCase();
//         if (valA < valB) return sortConfig.direction === "asc" ? -1 : 1;
//         if (valA > valB) return sortConfig.direction === "asc" ? 1 : -1;
//         return 0;
//       });
//     }
//     return data;
//   }, [members, searchFields, sortConfig]);

//   const totalPages = Math.ceil(filteredData.length / itemsPerPage);
//   const paginatedData = filteredData.slice(
//     (currentPage - 1) * itemsPerPage,
//     currentPage * itemsPerPage
//   );

//   const getSortArrow = (key) => {
//     if (sortConfig.key !== key) return "↕";
//     return sortConfig.direction === "asc"
//       ? "↑"
//       : sortConfig.direction === "desc"
//       ? "↓"
//       : "↕";
//   };

//   const handleSearch = () => {
//     setSearchFields(searchInputs);
//     setCurrentPage(1);
//   };

//   const handleReset = () => {
//     const reset = {
//       name: "",
//       email: "",
//       gender: "",
//       date_of_birth: "",
//       phone_number: "",
//       address: "",
//     };
//     setSearchInputs(reset);
//     setSearchFields(reset);
//     setCurrentPage(1);
//   };

//   const handleToggleStatus = async (member) => {
//     try {
//       const updated = { ...member, status: member.status === 1 ? 0 : 1 };
//       const resp = await updateMemberApi(member.id, updated);
//       showToast("Status updated successfully", "success");
//       setMembers((prev) =>
//         prev.map((m) =>
//           m.id === member.id ? { ...m, status: resp.member.status } : m
//         )
//       );
//     } catch (err) {
//       console.error("Error toggling status:", err);
//       showToast("Failed to update status");
//     }
//   };

//   const handleOpenUpdateModal = (member) => {
//     setSelectedMember(member);
//     setUpdateForm({
//       name: member.user?.name || "",
//       email: member.user?.email || "",
//       date_of_birth: member.date_of_birth || "",
//       gender: member.gender || "",
//       phone_number: member.user?.phone_no || "",
//       address: member.address || "",
//       height_cm: member.height_cm || 0,
//       weight_kg: member.weight_kg || 0,
//     });
//     setIsUpdateDisabled(true);
//     setUpdateModalVisible(true);
//   };

//   const handleUpdateChange = (field, value) => {
//     setUpdateForm((prev) => {
//       const newForm = { ...prev, [field]: value };
//       setIsUpdateDisabled(
//         JSON.stringify(newForm) === JSON.stringify(selectedMember)
//       );
//       return newForm;
//     });
//   };

//   const handleUpdateSubmit = async () => {
//     try {
//       const resp = await updateMemberApi(selectedMember.id, updateForm);
//       showToast(resp.message, "success");
//       setMembers((prev) =>
//         prev.map((m) => (m.id === selectedMember.id ? resp.member : m))
//       );
//       setUpdateModalVisible(false);
//     } catch (err) {
//       console.error("Error updating member:", err);
//     }
//   };

//   const handleOpenDeleteModal = (member) => {
//     setSelectedMember(member);
//     setDeleteModalVisible(true);
//   };

//   const handleDelete = async () => {
//     try {
//       const resp = await deleteMemberApi(selectedMember.id);
//       showToast(resp.message, "success");
//       setMembers((prev) => prev.filter((m) => m.id !== selectedMember.id));
//       setDeleteModalVisible(false);
//     } catch (err) {
//       console.error("Error deleting member:", err);
//     }
//   };

//   return (
//     <CContainer className="mt-4">
//       {/* 🔍 Search Filters + Buttons */}
//       <CCard className="mb-4 shadow-sm">
//         <CCardBody>
//             <CRow className="g-3 align-items-end mb-3">
//             {Object.keys(searchInputs).map((field) => (
//               <CCol md={2} key={field}>
//                 <CFormInput
//                   label={
//                     field !== "date_of_birth"
//                       ? `${field.charAt(0).toUpperCase() + field.slice(1)}`
//                       : "Date Of Birth"
//                   }
//                   type={field === "date_of_birth" ? "date" : "text"}
//                   placeholder={
//                     field !== "date_of_birth"
//                       ? `Search ${field.replace("_", " ")}`
//                       : ""
//                   }
//                   value={searchInputs[field]}
//                   onChange={(e) =>
//                     setSearchInputs((prev) => ({
//                       ...prev,
//                       [field]: e.target.value,
//                     }))
//                   }
//                 />
//               </CCol>
//             ))}
//           </CRow>
//           <CRow className="mb-3">
//              <CCol>
//               <CButton color="primary" className="me-2" onClick={handleSearch}>
//                 Search
//               </CButton>
//               <CButton color="secondary" className="me-2" onClick={handleReset}>
//                 Reset
//               </CButton>
//               </CCol>
//               <CCol className="d-flex justify-content-end">
//               <CButton color="primary" variant="outline" onClick={() => setAddModalVisible(true)}>
//                 <CIcon icon={cilUserFollow} className="me-2" />
//                 Add Member
//               </CButton>
//             </CCol>
//           </CRow>
//         </CCardBody>
//       </CCard>

//       {/* 📋 Member Table */}
//       <CCard className="shadow-sm border-0">
//         <CCardBody>
//           <CTable hover responsive align="middle" className="table-modern">
//             <CTableHead color="light">
//               <CTableRow className="custom-table-header">
//                 {[
//                   "name",
//                   "email",
//                   "gender",
//                   "date_of_birth",
//                   "phone_number",
//                   "address",
//                 ].map((key) => (
//                   <CTableHeaderCell
//                     key={key}
//                     style={{ cursor: "pointer" }}
//                     onClick={() => handleSort(key)}
//                   >
//                     {key.charAt(0).toUpperCase() + key.slice(1)}{" "}
//                     {getSortArrow(key)}
//                   </CTableHeaderCell>
//                 ))}
//                 <CTableHeaderCell>Status</CTableHeaderCell>
//                 <CTableHeaderCell className="text-center">
//                   Actions
//                 </CTableHeaderCell>
//               </CTableRow>
//             </CTableHead>
//             <CTableBody>
//               {paginatedData.length > 0 ? (
//                 paginatedData.map((member) => (
//                   <CTableRow key={member.id}>
//                     <CTableDataCell>{member.user?.name}</CTableDataCell>
//                     <CTableDataCell>{member.user?.email}</CTableDataCell>
//                     <CTableDataCell>{member.gender}</CTableDataCell>
//                     <CTableDataCell>{member.date_of_birth}</CTableDataCell>
//                     <CTableDataCell>
//                       {member.user?.phone_no}
//                     </CTableDataCell>
//                     <CTableDataCell>{member.address}</CTableDataCell>
//                     <CTableDataCell>
//                       <CFormSwitch
//                         checked={member.status === 1}
//                         onChange={() => handleToggleStatus(member)}
//                         label={member.status === 1 ? "Active" : "Inactive"}
//                       />
//                     </CTableDataCell>
//                     <CTableDataCell className="text-center">
//                       <FaEdit
//                         className="me-3 text-primary cursor-pointer"
//                         onClick={() => handleOpenUpdateModal(member)}
//                       />
//                       <FaTrash
//                         className="text-danger cursor-pointer"
//                         onClick={() => handleOpenDeleteModal(member)}
//                       />
//                     </CTableDataCell>
//                   </CTableRow>
//                 ))
//               ) : (
//                 <CTableRow>
//                   <CTableDataCell
//                     colSpan={8}
//                     className="text-center text-muted py-4"
//                   >
//                     No members found.
//                   </CTableDataCell>
//                 </CTableRow>
//               )}
//             </CTableBody>
//           </CTable>

//           {/* Pagination */}
//           {totalPages > 1 && (
//             <div className="d-flex justify-content-end mt-3">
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

//       {/* Add Modal */}
//       <CModal
//         visible={addModalVisible}
//         onClose={() => setAddModalVisible(false)}
//         size="lg"
//       >
//         <CModalHeader>
//           <CModalTitle>Add New Member</CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           <AddMember
//             onClose={() => setAddModalVisible(false)}
//             onSuccess={fetchMembers}
//           />
//         </CModalBody>
//       </CModal>

//       {/* Update Modal */}
//       <CModal
//         visible={updateModalVisible}
//         onClose={() => setUpdateModalVisible(false)}
//         size="lg"
//       >
//         <CModalHeader>
//           <CModalTitle>Update Member</CModalTitle>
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
//             type="email"
//             value={updateForm.email || ""}
//             onChange={(e) => handleUpdateChange("email", e.target.value)}
//             label="Email"
//           />
//           <CFormInput
//             className="mb-3"
//             type="date"
//             value={updateForm.date_of_birth || ""}
//             onChange={(e) =>
//               handleUpdateChange("date_of_birth", e.target.value)
//             }
//             label="Date of Birth"
//           />
//           <CFormSelect
//             className="mb-3"
//             value={updateForm.gender || ""}
//             onChange={(e) => handleUpdateChange("gender", e.target.value)}
//             label="Gender"
//           >
//             <option value="">Select Gender</option>
//             <option value="male">Male</option>
//             <option value="female">Female</option>
//             <option value="other">Other</option>
//           </CFormSelect>
//           <CFormInput
//             className="mb-3"
//             value={updateForm.phone_number || ""}
//             onChange={(e) => handleUpdateChange("phone_number", e.target.value)}
//             label="Phone"
//           />
//           <CFormInput
//             className="mb-3"
//             value={updateForm.address || ""}
//             onChange={(e) => handleUpdateChange("address", e.target.value)}
//             label="Address"
//           />
//           <CFormInput
//             className="mb-3"
//             type="number"
//             value={updateForm.height_cm || ""}
//             onChange={(e) => handleUpdateChange("height_cm", e.target.value)}
//             label="Height (cm)"
//           />
//           <CFormInput
//             className="mb-3"
//             type="number"
//             value={updateForm.weight_kg || ""}
//             onChange={(e) => handleUpdateChange("weight_kg", e.target.value)}
//             label="Weight (kg)"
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

//       {/* Delete Modal */}
//       <ConfirmationModal
//         visible={deleteModalVisible}
//         onClose={() => setDeleteModalVisible(false)}
//         onConfirm={handleDelete}
//         title="Delete Member"
//         message={
//           <>
//             Are you sure you want to delete{" "}
//             <strong style={{ color: "red" }}>{selectedMember?.user.name}</strong>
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

// export default MemberList;



// src/pages/members/MemberList.jsx
import { cilUserFollow } from '@coreui/icons'
import CIcon from '@coreui/icons-react'
import {
  CButton,
  CCard,
  CCardBody,
  CCol,
  CContainer,
  CFormInput,
  CFormSelect,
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
  CTableRow
} from '@coreui/react'
import { useEffect, useMemo, useState } from 'react'
import { FaEdit, FaTrash } from 'react-icons/fa'
import { useDispatch, useSelector } from 'react-redux'
import ConfirmationModal from '../../components/ConfirmationModal'
import Loading from '../../components/Loading'
import '../../scss/style.scss'
import {
  deleteMember,
  fetchMembers,
  updateMember,
} from '../../slice/memberSlice'
import { useToast } from '../../utils/ToastContext'
import AddMember from './AddMemberModal'

const MemberList = () => {
  const dispatch = useDispatch()
  const { showToast } = useToast()
  const { items: members, loading } = useSelector((state) => state.members)
  console.log('members', members.length)
  const [sortConfig, setSortConfig] = useState({ key: null, direction: null })
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 25

  const [searchInputs, setSearchInputs] = useState({
    name: '',
    email: '',
    gender: '',
    date_of_birth: '',
    phone_number: '',
    address: '',
  })
  const [searchFields, setSearchFields] = useState({ ...searchInputs })
  const [addModalVisible, setAddModalVisible] = useState(false)
  const [updateModalVisible, setUpdateModalVisible] = useState(false)
  const [deleteModalVisible, setDeleteModalVisible] = useState(false)
  const [selectedMember, setSelectedMember] = useState(null)
  console.log('selected member', JSON.stringify(selectedMember))
  const [updateForm, setUpdateForm] = useState({})
  const [isUpdateDisabled, setIsUpdateDisabled] = useState(true)

  useEffect(() => {
    dispatch(fetchMembers())
  }, [dispatch])

  useEffect(() => {
    const totalPages = Math.ceil(members.length / itemsPerPage)
    if (currentPage > totalPages) {
      setCurrentPage(totalPages || 1)
    }
  }, [members, itemsPerPage, currentPage])

  const getMemberValue = (member, key) => {
    switch (key) {
      case 'name':
        return member.user?.name || ''
      case 'email':
        return member.user?.email || ''
      case 'phone_number':
        return member.phone_number || member.user?.phone_number || ''
      default:
        return member[key] || ''
    }
  }

  const filteredData = useMemo(() => {
    let data = [...members]
    data = data.filter((member) => {
      return (
        (!searchFields.name ||
          member.user?.name
            ?.toLowerCase()
            .includes(searchFields.name.toLowerCase())) &&
        (!searchFields.email ||
          member.user?.email
            ?.toLowerCase()
            .includes(searchFields.email.toLowerCase())) &&
        (!searchFields.gender ||
          member.gender
            ?.toLowerCase()
            .includes(searchFields.gender.toLowerCase())) &&
        (!searchFields.date_of_birth ||
          member.date_of_birth
            ?.toLowerCase()
            .includes(searchFields.date_of_birth.toLowerCase())) &&
        (!searchFields.phone_number ||
          member.phone_number?.toLowerCase().includes(searchFields.phone_number.toLowerCase()) ||
          member.user?.phone_number
            ?.toLowerCase()
            .includes(searchFields.phone_number.toLowerCase())) &&
        (!searchFields.address ||
          member.address
            ?.toLowerCase()
            .includes(searchFields.address.toLowerCase()))
      )
    })
    if (sortConfig.key && sortConfig.direction) {
      data.sort((a, b) => {
        let valA = getMemberValue(a, sortConfig.key)?.toString().toLowerCase()
        let valB = getMemberValue(b, sortConfig.key)?.toString().toLowerCase()
        if (valA < valB) return sortConfig.direction === 'asc' ? -1 : 1
        if (valA > valB) return sortConfig.direction === 'asc' ? 1 : -1
        return 0
      })
    }
    return data
  }, [members, searchFields, sortConfig])

  const totalPages = Math.ceil(filteredData.length / itemsPerPage)
  const paginatedData = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )
  // console.log('paginatedData',JSON.stringify(paginatedData))
  const handleSearch = () => {
    setSearchFields(searchInputs);
    setCurrentPage(1);
  };

  const handleReset = () => {
    const reset = {
      name: "",
      email: "",
      gender: "",
      date_of_birth: "",
      phone_number: "",
      address: "",
    };
    setSearchInputs(reset);
    setSearchFields(reset);
    setCurrentPage(1);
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

  const getSortArrow = (key) => {
    if (sortConfig.key !== key) return "↕";
    return sortConfig.direction === "asc"
      ? "↑"
      : sortConfig.direction === "desc"
        ? "↓"
        : "↕";
  };

  const handleToggleStatus = async (member) => {
    // console.log('membeeeer', JSON.stringify(member))

    try {
      const updated = { ...member, status: member?.user?.status === 'active' ? 'inactive' : 'active' }
      dispatch(updateMember({ id: member?.user?.id, data: updated }))
      showToast('Status updated successfully', 'success')
    } catch {
      showToast('Failed to update status')
    }
  }
  const getPageNumbers = (currentPage, totalPages) => {
    const maxPagesToShow = 3;
    const half = Math.floor(maxPagesToShow / 2);

    let start = Math.max(1, currentPage - half);
    let end = Math.min(totalPages, currentPage + half);

    // Adjust if near the start or end
    if (end - start + 1 < maxPagesToShow) {
      if (start === 1) {
        end = Math.min(totalPages, start + maxPagesToShow - 1);
      } else if (end === totalPages) {
        start = Math.max(1, end - maxPagesToShow + 1);
      }
    }

    const pages = [];
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    // Add ellipsis and first/last if needed
    const result = [];

    if (start > 1) {
      result.push(1);
      if (start > 2) result.push('...');
    }

    result.push(...pages);

    if (end < totalPages) {
      if (end < totalPages - 1) result.push('...');
      result.push(totalPages);
    }

    return result;
  };
  const handleOpenUpdateModal = (member) => {
    setSelectedMember(member);
    setUpdateForm({
      name: member.user?.name || "",
      email: member.user?.email || "",
      date_of_birth: member.date_of_birth || "",
      gender: member.gender || "",
      phone_number: member.user?.phone_number || "",
      address: member.address || "",
      height_cm: member.height_cm || 0,
      weight_kg: member.weight_kg || 0,
      status: member?.user?.status || "active",
    });
    setIsUpdateDisabled(true);
    setUpdateModalVisible(true);
  };

  const handleUpdateChange = (field, value) => {
    setUpdateForm((prev) => {
      const newForm = { ...prev, [field]: value };
      setIsUpdateDisabled(
        JSON.stringify(newForm) === JSON.stringify(selectedMember)
      );
      return newForm;
    });
  };

  const handleUpdateSubmit = async () => {
    try {
      dispatch(updateMember({ id: selectedMember.id, data: updateForm }))
      showToast("Member Successfully Updated!!", "success");
      setUpdateModalVisible(false);
    } catch (err) {
      console.error("Error updating member:", err);
    }
  };

  const handleOpenDeleteModal = (member) => {
    setSelectedMember(member);
    setDeleteModalVisible(true);
  };

  const handleDelete = async () => {
    try {
      await dispatch(deleteMember(selectedMember.id)).unwrap()
      showToast('Member deleted successfully', 'success')
      setDeleteModalVisible(false)
    } catch {
      showToast('Failed to delete member', 'danger')
    }
  }

  return (
    <CContainer className="mt-4">
      {/* 🔍 Search Filters + Buttons */}
      <CCard className="mb-4 shadow-sm">
        <CCardBody>
          <CRow className="g-3 align-items-end mb-3">
            {Object.keys(searchInputs).map((field) => (
              <CCol md={2} key={field}>
                <CFormInput
                  label={
                    field !== "date_of_birth"
                      ? `${field.charAt(0).toUpperCase() + field.slice(1)}`
                      : "Date Of Birth"
                  }
                  type={field === "date_of_birth" ? "date" : "text"}
                  placeholder={
                    field !== "date_of_birth"
                      ? `Search ${field.replace("_", " ")}`
                      : ""
                  }
                  value={searchInputs[field]}
                  onChange={(e) =>
                    setSearchInputs((prev) => ({
                      ...prev,
                      [field]: e.target.value,
                    }))
                  }
                />
              </CCol>
            ))}
          </CRow>
          <CRow className="mb-3">
            <CCol>
              <CButton color="primary" className="me-2" onClick={handleSearch}>
                Search
              </CButton>
              <CButton color="secondary" className="me-2" onClick={handleReset}>
                Reset
              </CButton>
            </CCol>
            <CCol className="d-flex justify-content-end">
              <CButton color="primary" variant="outline" onClick={() => setAddModalVisible(true)}>
                <CIcon icon={cilUserFollow} className="me-2" />
                Add Member
              </CButton>
            </CCol>
          </CRow>
        </CCardBody>
      </CCard>

      {/* Member Table */}
      <CCard className="shadow-sm border-0">
        <CCardBody>
          {loading ? (
            <Loading text='Fetcing Members...' />
          ) : (
            <CTable hover responsive align="middle" className="table-modern">
              <CTableHead color="light">
                <CTableRow className="custom-table-header">
                  {[
                    "name",
                    "email",
                    "gender",
                    "date_of_birth",
                    "phone_number",
                    "address",
                  ].map((key) => (
                    <CTableHeaderCell
                      key={key}
                      style={{ cursor: "pointer" }}
                      onClick={() => handleSort(key)}
                    >
                      {key.charAt(0).toUpperCase() + key.slice(1)}{" "}
                      {getSortArrow(key)}
                    </CTableHeaderCell>
                  ))}
                  <CTableHeaderCell>Status</CTableHeaderCell>
                  <CTableHeaderCell className="text-center">
                    Actions
                  </CTableHeaderCell>
                </CTableRow>
              </CTableHead>
              <CTableBody>
                {paginatedData.length > 0 ? (
                  paginatedData.map((member) => (
                    <CTableRow key={member.id}>
                      <CTableDataCell>{member.user?.name}</CTableDataCell>
                      <CTableDataCell>{member.user?.email}</CTableDataCell>
                      <CTableDataCell>{member.gender}</CTableDataCell>
                      <CTableDataCell>{member.date_of_birth}</CTableDataCell>
                      <CTableDataCell>
                        {member.user?.phone_number}
                      </CTableDataCell>
                      <CTableDataCell>{member.address}</CTableDataCell>
                      <CTableDataCell>
                        <CTableDataCell>{member?.user?.status}</CTableDataCell>

                      </CTableDataCell>
                      <CTableDataCell className="text-center">
                        <FaEdit
                          className="me-3 text-primary cursor-pointer"
                          onClick={() => handleOpenUpdateModal(member)}
                        />
                        <FaTrash
                          className="text-danger cursor-pointer"
                          onClick={() => handleOpenDeleteModal(member)}
                        />
                      </CTableDataCell>
                    </CTableRow>
                  ))
                ) : (
                  <CTableRow>
                    <CTableDataCell
                      colSpan={8}
                      className="text-center text-muted py-4"
                    >
                      No members found.
                    </CTableDataCell>
                  </CTableRow>
                )}
              </CTableBody>
            </CTable>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="d-flex justify-content-end mt-4">
              <CPagination className="mb-0">
                {/* First */}
                <CPaginationItem
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(1)}
                >
                  « First
                </CPaginationItem>

                {/* Previous */}
                <CPaginationItem
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((p) => p - 1)}
                >
                  ‹ Prev
                </CPaginationItem>

                {/* Page numbers */}
                {getPageNumbers(currentPage, totalPages).map((page, index) => (
                  <CPaginationItem
                    key={index}
                    active={page === currentPage}
                    disabled={page === '...'}
                    onClick={() => page !== '...' && setCurrentPage(page)}
                  >
                    {page}
                  </CPaginationItem>
                ))}

                {/* Next */}
                <CPaginationItem
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((p) => p + 1)}
                >
                  Next ›
                </CPaginationItem>

                {/* Last */}
                <CPaginationItem
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(totalPages)}
                >
                  Last »
                </CPaginationItem>
              </CPagination>
            </div>
          )}
        </CCardBody>
      </CCard>

      {/* Add Modal */}
      <CModal
        visible={addModalVisible}
        onClose={() => setAddModalVisible(false)}
        size="lg"
      >
        <CModalHeader>
          <CModalTitle>Add New Member</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <AddMember
            onClose={() => setAddModalVisible(false)}
            onSuccess={() => dispatch(fetchMembers())}
          />
        </CModalBody>
      </CModal>

      {/* Update Modal */}
      <CModal
        visible={updateModalVisible}
        onClose={() => setUpdateModalVisible(false)}
        size="lg"
      >
        <CModalHeader>
          <CModalTitle>Update Member</CModalTitle>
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
            type="email"
            value={updateForm.email || ""}
            onChange={(e) => handleUpdateChange("email", e.target.value)}
            label="Email"
          />
          <CFormInput
            className="mb-3"
            type="date"
            value={updateForm.date_of_birth || ""}
            onChange={(e) =>
              handleUpdateChange("date_of_birth", e.target.value)
            }
            label="Date of Birth"
          />
          <CFormSelect
            className="mb-3"
            value={updateForm.gender || ""}
            onChange={(e) => handleUpdateChange("gender", e.target.value)}
            label="Gender"
          >
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </CFormSelect>
          <CFormInput
            className="mb-3"
            value={updateForm.phone_number || ""}
            onChange={(e) => handleUpdateChange("phone_number", e.target.value)}
            label="Phone"
          />
          <CFormInput
            className="mb-3"
            value={updateForm.address || ""}
            onChange={(e) => handleUpdateChange("address", e.target.value)}
            label="Address"
          />

          {/* Add Status Dropdown */}
          <CFormSelect
            className="mb-3"
            value={updateForm.status || ""}
            onChange={(e) => handleUpdateChange("status", e.target.value)}
            label="Status"
          >
            <option value="active">Active</option>
            <option value="deleted">Deleted</option>
          </CFormSelect>
          <CFormInput
            className="mb-3"
            type="number"
            value={updateForm.height_cm || ""}
            onChange={(e) => handleUpdateChange("height_cm", e.target.value)}
            label="Height (cm)"
          />
          <CFormInput
            className="mb-3"
            type="number"
            value={updateForm.weight_kg || ""}
            onChange={(e) => handleUpdateChange("weight_kg", e.target.value)}
            label="Weight (kg)"
          />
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

      {/* Delete Modal */}
      <ConfirmationModal
        visible={deleteModalVisible}
        onClose={() => setDeleteModalVisible(false)}
        onConfirm={handleDelete}
        title="Delete Member"
        message={
          <>
            Are you sure you want to delete{' '}
            <strong style={{ color: 'red' }}>{selectedMember?.user.name}</strong>?
          </>
        }
        confirmText="Delete"
        cancelText="Cancel"
        confirmColor="danger"
      />
    </CContainer>
  )
}

export default MemberList
