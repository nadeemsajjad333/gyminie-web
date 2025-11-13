import React, { useState, useEffect } from 'react'
import {
    CButton,
    CCard,
    CCardBody,
    CCol,
    CForm,
    CFormInput,
    CFormTextarea,
    CFormSelect,
    CInputGroup,
    CInputGroupText,
    CRow,
} from '@coreui/react'
import { addClassApi } from '../../api/classesApi';
import { getExerciseListApi } from "../../api/exerciseApi";
import { getTrainerListApi } from "../../api/trainerApi";
import { useToast } from '../../utils/ToastContext'

const AddClass = ({ onClose, onSuccess }) => {
    const { showToast } = useToast()
    const [exercises, setExercises] = useState([]);
    const [trainers, setTrainers] = useState([]);
    const [formData, setFormData] = useState({
        exercise_id: '',
        trainer_id: '',
        name: '',
        description: '',
        date: '',
        start_time: '',
        end_time: '',
        duration: '',
        slots: '',
    })

    useEffect(() => {
        const fetchDropdownData = async () => {
            try {
                const [exerciseRes, trainerRes] = await Promise.all([
                    getExerciseListApi(),
                    getTrainerListApi(),
                ])
                setExercises(exerciseRes || [])
                setTrainers(trainerRes?.data || [])
            } catch (err) {
                console.error(err)
                showToast('Failed to fetch dropdown data', 'danger')
            }
        }

        fetchDropdownData()
    }, [showToast])


    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData({ ...formData, [name]: value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const payload = {
                ...formData,
                duration: Number(formData.duration),
                slots: Number(formData.slots),
                exercise_id: Number(formData.exercise_id),
                trainer_id: Number(formData.trainer_id),
            }
            const res = await addClassApi(payload)
            showToast(res.message || 'Class added successfully', 'success')
            if (onSuccess) onSuccess(res)
            onClose()
        } catch (err) {
            console.error(err)
            showToast(err.message || 'Error adding class', 'danger')
        }
    }

    return (
        <CRow>
            <CCol xs={12}>
                <CCard className="mb-4">
                    <CCardBody>
                        <CForm onSubmit={handleSubmit}>
                            {/* Exercise ID */}
                            <CInputGroup className="mb-3">
                                <CInputGroupText>Exercise</CInputGroupText>
                                <CFormSelect
                                    name="exercise_id" // <-- Add this
                                    value={formData.exercise_id || ""}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Select Exercise</option>
                                    {exercises.map((ex) => (
                                        <option key={ex.id} value={ex.id}>
                                            {ex.name}
                                        </option>
                                    ))}
                                </CFormSelect>



                            </CInputGroup>

                            {/* Trainer ID */}
                            <CInputGroup className="mb-3">
                                <CInputGroupText>Trainer</CInputGroupText>
                                {/* Trainer Dropdown */}
                                <CFormSelect
                                    name="trainer_id" // <-- Add this
                                    value={formData.trainer_id || ""}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Select Trainer</option>
                                    {trainers.map((tr) => (
                                        <option key={tr.id} value={tr.id}>
                                            {tr.user?.name}
                                        </option>
                                    ))}
                                </CFormSelect>

                            </CInputGroup>

                            {/* Class Name */}
                            <CInputGroup className="mb-3">
                                <CInputGroupText>Name</CInputGroupText>
                                <CFormInput
                                    placeholder="Class Name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />
                            </CInputGroup>

                            {/* Description */}
                            <CInputGroup className="mb-3">
                                <CInputGroupText>Description</CInputGroupText>
                                <CFormTextarea
                                    placeholder="Description"
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    rows={2}
                                    required
                                />
                            </CInputGroup>

                            {/* Date */}
                            <CInputGroup className="mb-3">
                                <CInputGroupText>Date</CInputGroupText>
                                <CFormInput
                                    type="date"
                                    name="date"
                                    value={formData.date}
                                    onChange={handleChange}
                                    required
                                />
                            </CInputGroup>

                            {/* Start Time */}
                            <CInputGroup className="mb-3">
                                <CInputGroupText>Start Time</CInputGroupText>
                                <CFormInput
                                    type="time"
                                    name="start_time"
                                    value={formData.start_time}
                                    onChange={handleChange}
                                    required
                                />
                            </CInputGroup>

                              {/* end Time */}
                            <CInputGroup className="mb-3">
                                <CInputGroupText>End Time</CInputGroupText>
                                <CFormInput
                                    type="time"
                                    name="end_time"
                                    value={formData.end_time}
                                    onChange={handleChange}
                                    required
                                />
                            </CInputGroup>

                            {/* Duration */}
                            <CInputGroup className="mb-3">
                                <CInputGroupText>Duration (mins)</CInputGroupText>
                                <CFormInput
                                    type="number"
                                    name="duration"
                                    value={formData.duration}
                                    onChange={handleChange}
                                    min="1"
                                    required
                                />
                            </CInputGroup>

                            {/* Slots */}
                            <CInputGroup className="mb-3">
                                <CInputGroupText>Slots</CInputGroupText>
                                <CFormInput
                                    type="number"
                                    name="slots"
                                    value={formData.slots}
                                    onChange={handleChange}
                                    min="1"
                                    required
                                />
                            </CInputGroup>

                            {/* Actions */}
                            <div className="d-flex justify-content-end">
                                <CButton color="secondary" onClick={onClose}>
                                    Cancel
                                </CButton>
                                <CButton className="ms-2" color="primary" type="submit">
                                    Add Class
                                </CButton>
                            </div>
                        </CForm>
                    </CCardBody>
                </CCard>
            </CCol>
        </CRow>
    )
}

export default AddClass
