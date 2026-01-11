// src/views/qr/UserQrCodeData.jsx
import { CSpinner } from '@coreui/react';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
    getUserAllDetail,
    getUserBookedClassDetail,
    getUserMembershipDetail
} from '../../../api/QrDetailApi';

const UserQrCodeData = () => {
    const [searchParams] = useSearchParams();
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [qrType, setQrType] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            let userId, type, id;
            const encodedData = searchParams.get('data');

            if (encodedData) {
                try {
                    const decodedString = atob(encodedData);
                    const params = new URLSearchParams(decodedString);
                    userId = params.get('userId');
                    type = params.get('type');
                    id = params.get('id');
                } catch (e) {
                    setError('Invalid QR format');
                    setLoading(false);
                    return;
                }
            } else {
                userId = searchParams.get('userId');
                type = searchParams.get('type');
                id = searchParams.get('id');
            }

            if (!userId || !type) {
                setError('Invalid QR code - missing parameters');
                setLoading(false);
                return;
            }

            const normalizedType = type.toLowerCase();
            setQrType(normalizedType);

            try {
                let result;
                if (normalizedType === 'membership') {
                    result = await getUserMembershipDetail({ user_id: userId, order_id: id });
                } else if (normalizedType === 'class') {
                    result = await getUserBookedClassDetail({ user_id: userId, class_id: id });
                } else if (normalizedType === 'user') {
                    result = await getUserAllDetail({ user_id: userId });
                } else {
                    throw new Error('Unknown QR type');
                }

                // Since your API returns { message: "...", data: {...} }
                // and your api.js returns response.data, 
                // result here is the object containing the 'data' key.
                setData(result?.data); 
            } catch (err) {
                setError(err.message || 'Failed to load details');
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [searchParams]);

    if (loading) {
        return (
            <div className="d-flex flex-column justify-content-center align-items-center vh-100">
                <CSpinner color="primary" variant="grow" size="lg" />
                <p className="mt-3 fs-5 text-secondary">Processing QR Code...</p>
            </div>
        );
    }

    if (error || !data) {
        return (
            <div className="p-5 text-center">
                <div className="display-1 text-danger mb-3">!</div>
                <h2 className="text-danger">Error</h2>
                <p className="fs-4">{error || 'Invalid or expired QR code'}</p>
            </div>
        );
    }

    // --- LOGIC TO EXTRACT ITEMS BASED ON QR TYPE ---
    const user = data?.user;
    
    // 1. Memberships Logic
    let memberships = [];
    if (qrType === 'user') memberships = data?.orders || [];
    else if (qrType === 'membership') memberships = data?.order ? [data.order] : [];

    // 2. Classes Logic (Fixed for your Class Response)
    let bookedClasses = [];
    if (qrType === 'user') {
        bookedClasses = data?.booked_classes || [];
    } else if (qrType === 'class') {
        // In your response, 'booked_class' contains status/booking_no 
        // and 'class' contains name/date. We merge them here for the UI.
        if (data?.booked_class) {
            bookedClasses = [{
                ...data.booked_class,
                class: data.class // Inject the class details into the object
            }];
        }
    }

    const today = new Date();

    const getMembershipStatus = (order) => {
        if (order?.status !== 'active') return { text: 'INACTIVE', color: 'secondary' };
        if (order?.payment_status?.toLowerCase().includes('unpaid')) return { text: 'UNPAID', color: 'danger' };
        return new Date(order?.end_date) < today ? { text: 'EXPIRED', color: 'warning' } : { text: 'ACTIVE', color: 'success' };
    };

    const getClassStatus = (bc) => {
        if (!bc || bc.status === 'cancelled') return { text: 'CANCELLED', color: 'danger', icon: '×' };
        const c = bc.class;
        if (!c?.date) return { text: 'N/A', color: 'secondary', icon: '?' };
        
        const classDate = new Date(c.date);
        const classEnd = new Date(`${c.date}T${c.end_time || '23:59:59'}`);
        
        if (classEnd < today) return { text: 'PAST', color: 'secondary', icon: '◯' };
        if (classDate > today.setHours(0,0,0,0)) return { text: 'UPCOMING', color: 'info', icon: '→' };
        return { text: 'TODAY', color: 'success', icon: '✓' };
    };

    return (
        <div className="container-fluid p-4" style={{ maxWidth: '1000px', margin: '0 auto' }}>
            <div className="text-center mb-5">
                <h1 className="display-6 fw-bold">Member Information</h1>
                <p className="text-muted">Verification Mode: <span className="text-uppercase fw-bold text-primary">{qrType}</span></p>
            </div>

            {/* User Header */}
            <div className="card shadow-sm border-0 mb-5 bg-white text-center p-4">
                <div className="card-body">
                    <div className="rounded-circle bg-primary text-white d-inline-flex align-items-center justify-content-center mb-3" style={{width: '60px', height: '60px', fontSize: '24px'}}>
                        {user?.name?.charAt(0).toUpperCase() || 'U'}
                    </div>
                    <h2 className="fw-bold">{user?.name || 'Unknown User'}</h2>
                    <p className="text-muted mb-1">{user?.email}</p>
                    <p className="text-muted small">User ID: {user?.id}</p>
                </div>
            </div>

            {/* Memberships */}
            {memberships.length > 0 && (
                <div className="mb-5">
                    <h3 className="h4 fw-bold mb-4 border-bottom pb-2">Membership Details</h3>
                    <div className="row g-3">
                        {memberships.map((m, i) => {
                            const status = getMembershipStatus(m);
                            return (
                                <div key={i} className="col-md-6">
                                    <div className={`card h-100 border-0 shadow-sm border-top border-4 border-${status.color}`}>
                                        <div className="card-body">
                                            <div className="d-flex justify-content-between align-items-start mb-2">
                                                <h5 className="fw-bold mb-0">{m.package?.name || m.package_name || 'Membership'}</h5>
                                                <span className={`badge bg-${status.color}`}>{status.text}</span>
                                            </div>
                                            <p className="small text-muted mb-3">Order #{m.id}</p>
                                            <div className="d-flex justify-content-between small">
                                                <span>Validity:</span>
                                                <span className="fw-bold">{m.start_date} to {m.end_date}</span>
                                            </div>
                                            <div className="d-flex justify-content-between mt-1 small">
                                                <span>Price:</span>
                                                <span className="fw-bold text-primary">SAR {m.price}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* Booked Classes */}
            {bookedClasses.length > 0 && (
                <div className="mb-5">
                    <h3 className="h4 fw-bold mb-4 border-bottom pb-2">Class Details</h3>
                    <div className="row g-3">
                        {bookedClasses.map((bc, i) => {
                            const status = getClassStatus(bc);
                            return (
                                <div key={i} className="col-md-6">
                                    <div className={`card h-100 border-0 shadow-sm border-start border-4 border-${status.color}`}>
                                        <div className="card-body">
                                            <div className="d-flex justify-content-between align-items-start mb-2">
                                                <h5 className="fw-bold mb-0">{bc.class?.name || 'Gym Session'}</h5>
                                                <span className={`badge bg-${status.color}`}>{status.icon} {status.text}</span>
                                            </div>
                                            <p className="text-muted small mb-3">Ref: {bc.booking_number}</p>
                                            <div className="mb-2">
                                                <i className="bi bi-calendar-event me-2"></i><strong>Date:</strong> {bc.class?.date}
                                            </div>
                                            <div>
                                                <i className="bi bi-clock me-2"></i><strong>Time:</strong> {bc.class?.start_time} - {bc.class?.end_time}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
};

export default UserQrCodeData;