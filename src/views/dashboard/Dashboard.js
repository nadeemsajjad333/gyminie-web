// import {
//   cilAccountLogout,
//   cilBadge,
//   cilEnvelopeOpen,
//   cilPeople,
//   cilSettings,
//   cilUser
// } from '@coreui/icons'
// import CIcon from '@coreui/icons-react'
// import { CAvatar, CButton, CCard, CCardBody, CCol, CRow } from '@coreui/react'
// import { useEffect, useState } from 'react'
// import profilePic from 'src/assets/images/avatars/8.jpg'
// import { getUser } from '../../utils/auth'
// import { useHandleLogout } from '../../utils/logout'

// const Dashboard = () => {
//   const [currentTime, setCurrentTime] = useState(new Date())
//   const [adminData, setAdminData] = useState(null);
//   const logout = useHandleLogout();

//   // // Fetch Admin Info from localStorage when component mounts
//   useEffect(() => {
//     const storedAdmin = getUser()
//     if (storedAdmin) {
//       try {
//         setAdminData(storedAdmin)
//         console.log('Admin Data Stored!!')
//       } catch (error) {
//         console.error('Error parsing admin data from localStorage', error)
//       }
//     }
//   }, [])

//   // Update current time every second
//   useEffect(() => {
//     const timer = setInterval(() => setCurrentTime(new Date()), 1000)
//     return () => clearInterval(timer)
//   }, [])

//   // Action Handlers
//   const handleManageUsers = () => {
//     console.log('Go to Manage Users')
//   }

//   const handleSettings = () => {
//     console.log('Go to Settings')
//   }


//   if (!adminData) {
//     return (
//       <div className="text-center mt-5">
//         <h5>Loading Admin Info...</h5>
//       </div>
//     )
//   }

//   return (
//     <CRow className="justify-content-center mt-4">
//       <CCol xs={12} md={8} lg={6}>
//         <CCard className="shadow-sm border-0 rounded-4">
//           <CCardBody className="text-center p-5">
//             {/* Profile Avatar */}
//             <CAvatar src={profilePic} size="xl" className="mb-3 shadow" />

//             {/* Admin Name */}
//             <h3 className="fw-bold mb-1">{adminData?.name}</h3>

//             {/* Role Badge */}
//             <span className="badge bg-primary mb-3 px-3 py-2 fs-6">
//               {adminData?.role}
//             </span>

//             {/* Email */}
//             <div className="text-muted mb-3">
//               <CIcon icon={cilEnvelopeOpen} className="me-2" />
//               {adminData?.email}
//             </div>

//             {/* Current Time */}
//             <div className="fs-5 fw-semibold text-dark mb-4">
//               {currentTime.toLocaleTimeString()}
//             </div>

//             {/* Extra Info */}
//             <div className="d-flex justify-content-around border-top pt-3 mb-4">
//               <div>
//                 <CIcon icon={cilUser} className="text-primary me-1" />
//                 <small className="text-muted">ID: {adminData?.id}</small>
//               </div>
//               <div>
//                 <CIcon icon={cilBadge} className="text-success me-1" />
//                 <small className="text-muted">
//                   Verified: {adminData?.email_verified_at ? 'Yes' : 'No'}
//                 </small>
//               </div>
//             </div>

//             {/* Quick Actions */}
//             <div className="d-flex justify-content-center gap-3 flex-wrap">
//               <CButton color="info" variant="outline" onClick={handleManageUsers}>
//                 <CIcon icon={cilPeople} className="me-2" />
//                 Manage Users
//               </CButton>
//               <CButton color="secondary" variant="outline" onClick={handleSettings}>
//                 <CIcon icon={cilSettings} className="me-2" />
//                 Settings
//               </CButton>
//               <CButton color="danger" variant="outline" onClick={logout}>
//                 <CIcon icon={cilAccountLogout} className="me-2" />
//                 Logout
//               </CButton>
//             </div>
//           </CCardBody>
//         </CCard>
//       </CCol>
//     </CRow>
//   )
// }

// export default Dashboard




import { CSpinner } from '@coreui/react'
import { useEffect, useState } from 'react'

const Dashboard = () => {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // simulate short loading delay
    const timer = setTimeout(() => setLoading(false), 1000) // 1 second
    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    // only show spinner, blank page
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <CSpinner color="primary" style={{ width: '3rem', height: '3rem' }} />
      </div>
    )
  }

  // after loading, show blank page for now
  return <div></div>
}

export default Dashboard
