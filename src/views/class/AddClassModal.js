import {
    CButton,
    CCard,
    CCardBody,
    CCol,
    CForm,
    CFormInput,
    CFormSelect,
    CFormTextarea,
    CInputGroup,
    CInputGroupText,
    CRow,
} from '@coreui/react';
import { useEffect, useState } from 'react';
import { addClassApi } from '../../api/classesApi';
import { getExerciseListApi } from "../../api/exerciseApi";
import { getTrainerListApi } from "../../api/trainerApi";
import { useToast } from '../../utils/ToastContext';

const AddClass = ({ onClose, onSuccess }) => {
    const { showToast } = useToast()
    const [exercises, setExercises] = useState([]);
  const [preview, setPreview] = useState(null);
    const [trainers, setTrainers] = useState([]);
    const [formData, setFormData] = useState({
        exercise_id: '',
        trainer_id: '',
        name: '',
        description: '',
        date: '',
        start_time: '',
        duration: '',
        slots: '',
        end_time: '',
        image: null

    })
    console.log('fotmdata',formData)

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

    // Get today's date in YYYY-MM-DD format
    const getTodayDate = () => {
        return new Date().toISOString().split('T')[0];
    }

    // Get current time in HH:MM format
    const getCurrentTime = () => {
        const now = new Date();
        return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    }

    // Calculate minimum start time based on selected date
    const getMinStartTime = () => {
        const today = getTodayDate();
        if (formData.date === today) {
            // If today, set minimum time to 30 minutes from now
            const now = new Date();
            now.setMinutes(now.getMinutes() + 30);
            return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
        }
        return '00:00'; // For future dates, any time is allowed
    }

    // Calculate end time based on start time and duration
    const calculateEndTime = (startTime, duration) => {
        if (!startTime || !duration) return '';

        const [hours, minutes] = startTime.split(':').map(Number);
        const totalMinutes = hours * 60 + minutes + Number(duration);

        const endHours = Math.floor(totalMinutes / 60) % 24;
        const endMinutes = totalMinutes % 60;

        return `${String(endHours).padStart(2, '0')}:${String(endMinutes).padStart(2, '0')}`;
    }

    const handleChange = (e) => {
        const { name, value } = e.target;
        const updatedFormData = { ...formData, [name]: value };

        // Recalculate end time when start_time or duration changes
        if (name === 'start_time' || name === 'duration') {
            updatedFormData.end_time = calculateEndTime(
                name === 'start_time' ? value : formData.start_time,
                name === 'duration' ? value : formData.duration
            );
        }

        setFormData(updatedFormData);
    }

    const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const fd = new FormData();
    fd.append("exercise_id", Number(formData.exercise_id));
    fd.append("trainer_id", Number(formData.trainer_id));
    fd.append("name", formData.name);
    fd.append("description", formData.description);
    fd.append("date", formData.date);
    fd.append("start_time", formData.start_time);
    fd.append("duration", Number(formData.duration));
    fd.append("slots", Number(formData.slots));
    fd.append("end_time", formData.end_time);

    // Add image if exists
    if (formData.image) {
      fd.append("image", formData.image);
    }

    const res = await addClassApi(fd);

    showToast(res.message || "Class added successfully", "success");
    if (onSuccess) onSuccess(res);
    onClose();
  } catch (err) {
    console.error(err);
    showToast(err.message || "Error adding class", "danger");
  }
};


    return (
        <CRow>
            <CCol xs={12}>
                <CCard className="mb-4">
                    <CCardBody>
                        <CForm onSubmit={handleSubmit}>

                             {/* Image Upload */}
                                          <CInputGroup className="mb-3">
                                            <CInputGroupText>Image</CInputGroupText>
                                            <CFormInput
                                              type="file"
                                              name="image"
                                              accept="image/*"
                                              onChange={(e) => {
                                                const file = e.target.files[0];
                                                setFormData({ ...formData, image: file });
                                                if (file) {
                                                  setPreview(URL.createObjectURL(file)); // Set preview URL
                                                }
                                              }}
                                            />
                                          </CInputGroup>
                            {preview && (
                <div className="mb-3">
                  <img
                    src={preview}
                    alt="Preview"
                    style={{
                      width: "120px",
                      height: "120px",
                      borderRadius: "8px",
                      objectFit: "cover",
                      border: "1px solid #ddd",
                    }}
                  />
                </div>
              )}
                            {/* Exercise ID */}
                            <CInputGroup className="mb-3">
                                <CInputGroupText>Exercise</CInputGroupText>
                                <CFormSelect
                                    name="exercise_id"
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
                                <CFormSelect
                                    name="trainer_id"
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

                             {/* Class Name (Arabic)*/}
                            <CInputGroup className="mb-3">
                                <CInputGroupText>Name (Arabic)</CInputGroupText>
                                <CFormInput
                                    placeholder="Class Name (Arabic)"
                                    name="name"
                                    // value={formData.name}
                                    // onChange={handleChange}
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

                            {/* Description Arabic*/}
                            <CInputGroup className="mb-3">
                                <CInputGroupText>Description (Arabic)</CInputGroupText>
                                <CFormTextarea
                                    placeholder="Description (Arabic)"
                                    name="description"
                                    // value={formData.description}
                                    // onChange={handleChange}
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
                                    min={getTodayDate()} // Prevent selecting past dates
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
                                    min={formData.date === getTodayDate() ? getMinStartTime() : undefined}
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

                            {/* End Time (Read-only) */}
                            <CInputGroup className="mb-3">
                                <CInputGroupText>End Time</CInputGroupText>
                                <CFormInput
                                    type="time"
                                    name="end_time"
                                    value={formData.end_time}
                                    readOnly
                                    className="bg-light"
                                    placeholder="Calculated automatically"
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