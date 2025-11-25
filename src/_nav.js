// import React from 'react'
// import CIcon from '@coreui/icons-react'
// import {
//   cilSpeedometer,
//   cilUser,
//   cilUserFollow,
//   cibDropbox,
//   cilBasket,
//   cilGroup,
//   cilList,
//   cilApplications,
//   cilCalendar
// } from '@coreui/icons'
// import { CNavGroup, CNavItem, CNavTitle } from '@coreui/react'

// const _nav = [
//   {
//     component: CNavItem,
//     name: 'Dashboard',
//     to: '/dashboard',
//     icon: <CIcon icon={cilSpeedometer} customClassName="nav-icon" />,
//   },
//   {
//     component: CNavItem,
//     name: 'Scheduler',
//     to: '/scheduler',
//     icon: <CIcon icon={cilCalendar} customClassName="nav-icon" />,
//   },
//   {
//     component: CNavTitle,
//     name: 'Management',
//   },
//   {
//     component: CNavGroup,
//     name: 'Trainers',
//     icon: <CIcon icon={cilUser} customClassName="nav-icon" />,
//     items: [
//       {
//         component: CNavItem,
//         name: 'Trainer List',
//         to: '/trainer/trainerlist',
//       },
//     ],
//   },
//   {
//     component: CNavGroup,
//     name: 'Members',
//     icon: <CIcon icon={cilUserFollow} customClassName="nav-icon" />,
//     items: [
//       {
//         component: CNavItem,
//         name: 'Member List',
//         to: '/member/memberlist',
//       },
//     ],
//   },

//   {
//     component: CNavTitle,
//     name: 'Products',
//   },
//   {
//     component: CNavGroup,
//     name: 'Packages',
//     icon: <CIcon icon={cibDropbox} customClassName="nav-icon" />,
//     items: [
//       {
//         component: CNavItem,
//         name: 'Package List',
//         to: '/package/packageslist',
//       },
//       {
//         component: CNavItem,
//         name: 'Package Type',
//         to: '/ptype/ptypelist',
//       },
//     ],
//   },
//   {
//     component: CNavGroup,
//     name: 'Orders',
//     icon: <CIcon icon={cilBasket} customClassName="nav-icon" />,
//     items: [
//       {
//         component: CNavItem,
//         name: 'Order List',
//         to: '/order/orderlist',
//       },
//     ],
//   },
//   {
//     component: CNavGroup,
//     name: 'Booking',
//     icon: <CIcon icon={cilBasket} customClassName="nav-icon" />,
//     items: [
//       {
//         component: CNavItem,
//         name: 'Booking List',
//         to: '/booking/bookinglist',
//       },
//     ],
//   },

//   {
//     component: CNavTitle,
//     name: 'Workouts',
//   },
//   {
//     component: CNavItem,
//     name: 'Exercises',
//     to: '/exercise/exerciseList',
//     icon: <CIcon icon={cilApplications} customClassName="nav-icon" />,
//   },
//   {
//     component: CNavItem,
//     name: 'Classes',
//     to: '/class/classlist',
//     icon: <CIcon icon={cilList} customClassName="nav-icon" />,
//   },
//   {
//     component: CNavItem,
//     name: 'Groups',
//     to: '/group/grouplist',
//     icon: <CIcon icon={cilGroup} customClassName="nav-icon" />,
//   },

// ]

// export default _nav


import {
  cibDropbox,
  cilApplications,
  cilBasket,
  cilCalendar,
  cilGroup,
  cilImage,
  cilList,
  cilSpeedometer,
  cilUser,
  cilUserFollow,
} from '@coreui/icons'
import CIcon from '@coreui/icons-react'
import { CNavGroup, CNavItem, CNavTitle } from '@coreui/react'

const _nav = [
  {
    component: CNavItem,
    name: 'Dashboard',
    to: '/dashboard',
    icon: <CIcon icon={cilSpeedometer} customClassName="nav-icon" />,
  },
  {
    component: CNavItem,
    name: 'Scheduler',
    to: '/scheduler',
    icon: <CIcon icon={cilCalendar} customClassName="nav-icon" />,
  },

  // ─────────────────────────────────────
  { component: CNavTitle, name: 'Management' },
  // ─────────────────────────────────────
  {
    component: CNavGroup,
    name: 'Trainers',
    icon: <CIcon icon={cilUser} customClassName="nav-icon" />,
    items: [
      { component: CNavItem, name: 'Trainer List', to: '/trainer/trainerlist' },
    ],
  },
  {
    component: CNavGroup,
    name: 'Members',
    icon: <CIcon icon={cilUserFollow} customClassName="nav-icon" />,
    items: [
      { component: CNavItem, name: 'Member List', to: '/member/memberlist' },
    ],
  },

  // ─────────────────────────────────────
  { component: CNavTitle, name: 'Products' },
  // ─────────────────────────────────────
  {
    component: CNavGroup,
    name: 'Packages',
    icon: <CIcon icon={cibDropbox} customClassName="nav-icon" />,
    items: [
      { component: CNavItem, name: 'Package List', to: '/package/packageslist' },
      { component: CNavItem, name: 'Package Type', to: '/ptype/ptypelist' },
    ],
  },
  {
    component: CNavGroup,
    name: 'Orders',
    icon: <CIcon icon={cilBasket} customClassName="nav-icon" />,
    items: [{ component: CNavItem, name: 'Order List', to: '/order/orderlist' }],
  },
  {
    component: CNavGroup,
    name: 'Booking',
    icon: <CIcon icon={cilBasket} customClassName="nav-icon" />,
    items: [{ component: CNavItem, name: 'Booking List', to: '/booking/bookinglist' }],
  },

  // ─────────────────────────────────────
  // NEW BANNERS SECTION
  // ─────────────────────────────────────
  {
    component: CNavTitle,
    name: 'Admin',
  },
  {
    component: CNavGroup,
    name: 'Banners',
    icon: <CIcon icon={cilImage} customClassName="nav-icon" />,
    items: [
      {
        component: CNavItem,
        name: 'Banner List',
        to: '/banner/bannerlist',   // <-- matches your component route
      },
      // You can add more items later, e.g.:
      // { component: CNavItem, name: 'Add Banner', to: '/banner/add' },
    ],
  },

  // ─────────────────────────────────────
  { component: CNavTitle, name: 'Workouts' },
  // ─────────────────────────────────────
  {
    component: CNavItem,
    name: 'Exercises',
    to: '/exercise/exerciseList',
    icon: <CIcon icon={cilApplications} customClassName="nav-icon" />,
  },
  {
    component: CNavItem,
    name: 'Classes',
    to: '/class/classlist',
    icon: <CIcon icon={cilList} customClassName="nav-icon" />,
  },
  {
    component: CNavItem,
    name: 'Groups',
    to: '/group/grouplist',
    icon: <CIcon icon={cilGroup} customClassName="nav-icon" />,
  },
]

export default _nav