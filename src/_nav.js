import {
  cibDropbox,
  cilApplications,
  cilBasket,
  cilCalendar,
  cilGroup,
  cilImage,
  cilList,
  cilSettings,
  cilSpeedometer,
  cilUser,
  cilUserFollow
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
    component: CNavItem,           // ← changed: only 1 item → no dropdown
    name: 'Trainers',
    to: '/trainer/trainerlist',
    icon: <CIcon icon={cilUser} customClassName="nav-icon" />,
  },
  {
    component: CNavItem,           // ← changed: only 1 item → no dropdown
    name: 'Members',
    to: '/member/memberlist',
    icon: <CIcon icon={cilUserFollow} customClassName="nav-icon" />,
  },

  // ─────────────────────────────────────
  { component: CNavTitle, name: 'Products' },
  // ─────────────────────────────────────
  {
    component: CNavGroup,          // ← kept: has 2 items
    name: 'Packages',
    icon: <CIcon icon={cibDropbox} customClassName="nav-icon" />,
    items: [
      { component: CNavItem, name: 'Package List', to: '/package/packageslist' },
      { component: CNavItem, name: 'Package Type', to: '/ptype/ptypelist' },
    ],
  },
  {
    component: CNavItem,           // ← changed: only 1 item → no dropdown
    name: 'Orders',
    to: '/order/orderlist',
    icon: <CIcon icon={cilBasket} customClassName="nav-icon" />,
  },
  {
    component: CNavItem,           // ← changed: only 1 item → no dropdown
    name: 'Booking',
    to: '/booking/bookinglist',
    icon: <CIcon icon={cilBasket} customClassName="nav-icon" />,
  },

  // ─────────────────────────────────────
  { component: CNavTitle, name: 'Workouts' },
  // ─────────────────────────────────────
  {
    component: CNavItem,
    name: 'Exercises',
    to: '/exercise/exerciselist',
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

  // ─────────────────────────────────────
  { component: CNavTitle, name: 'Admin' },
  // ─────────────────────────────────────
  {
    component: CNavItem,           // ← changed: only 1 item → no dropdown
    name: 'Banners',
    to: '/banner/bannerlist',
    icon: <CIcon icon={cilImage} customClassName="nav-icon" />,
  },
  {
    component: CNavGroup,          // ← kept: has multiple items
    name: 'Settings',
    icon: <CIcon icon={cilSettings} customClassName="nav-icon" />,
    items: [
      { component: CNavItem, name: 'Translations', to: '/languages' },
      { component: CNavItem, name: 'Translation Pages', to: '/settings/languagespages' },
      { component: CNavItem, name: 'Add Terms', to: '/settings/addtermandcondition' },
      { component: CNavItem, name: 'Add Privacy Policy', to: '/settings/addprivacypolicy' },
      { component: CNavItem, name: 'Add Support', to: '/settings/addsupport' },
    ],
  },
]

export default _nav


// import {
//   cibDropbox,
//   cilApplications,
//   cilBasket,
//   cilCalendar,
//   cilGroup,
//   cilImage,
//   cilList,
//   cilSettings,
//   cilSpeedometer,
//   cilUser,
//   cilUserFollow
// } from '@coreui/icons'

// import CIcon from '@coreui/icons-react'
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

//   // ─────────────────────────────────────
//   { component: CNavTitle, name: 'Management' },
//   // ─────────────────────────────────────
//   {
//     component: CNavGroup,
//     name: 'Trainers',
//     icon: <CIcon icon={cilUser} customClassName="nav-icon" />,
//     items: [
//       { component: CNavItem, name: 'Trainer List', to: '/trainer/trainerlist' },
//     ],
//   },
//   {
//     component: CNavGroup,
//     name: 'Members',
//     icon: <CIcon icon={cilUserFollow} customClassName="nav-icon" />,
//     items: [
//       { component: CNavItem, name: 'Member List', to: '/member/memberlist' },
//     ],
//   },

//   // ─────────────────────────────────────
//   { component: CNavTitle, name: 'Products' },
//   // ─────────────────────────────────────
//   {
//     component: CNavGroup,
//     name: 'Packages',
//     icon: <CIcon icon={cibDropbox} customClassName="nav-icon" />,
//     items: [
//       { component: CNavItem, name: 'Package List', to: '/package/packageslist' },
//       { component: CNavItem, name: 'Package Type', to: '/ptype/ptypelist' },
//     ],
//   },
//   {
//     component: CNavGroup,
//     name: 'Orders',
//     icon: <CIcon icon={cilBasket} customClassName="nav-icon" />,
//     items: [{ component: CNavItem, name: 'Order List', to: '/order/orderlist' }],
//   },
//   {
//     component: CNavGroup,
//     name: 'Booking',
//     icon: <CIcon icon={cilBasket} customClassName="nav-icon" />,
//     items: [{ component: CNavItem, name: 'Booking List', to: '/booking/bookinglist' }],
//   },



//   // ─────────────────────────────────────
//   { component: CNavTitle, name: 'Workouts' },
//   // ─────────────────────────────────────
//   {
//     component: CNavItem,
//     name: 'Exercises',
//     to: '/exercise/exerciselist',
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


//     // ─────────────────────────────────────
//   { component: CNavTitle, name: 'Admin' },
//   // ─────────────────────────────────────
//   {
//     component: CNavGroup,
//     name: 'Banners',
//     icon: <CIcon icon={cilImage} customClassName="nav-icon" />,
//     items: [
//       {
//         component: CNavItem,
//         name: 'Banner List',
//         to: '/banner/bannerlist',
//       },
//     ],
//   },
//   {
//     component: CNavGroup,
//     name: 'Settings',
//     icon: <CIcon icon={cilSettings} customClassName="nav-icon" />,
//     items: [
//       {
//         component: CNavItem,
//         name: 'Translations',
//         to: '/languages',
//       },
     
//        {
//         component: CNavItem,
//         name: 'Translation Pages',
//         to: '/settings/languagespages',
//       },
//        {
//         component: CNavItem,
//         name: 'Add Terms',
//         to: '/settings/addtermandcondition',
//       },
//        {
//         component: CNavItem,
//         name: 'Add Privacy Policy',
//         to: '/settings/addprivacypolicy',
//       },
//        {
//         component: CNavItem,
//         name: 'Add Support',
//         to: '/settings/addsupport',
//       },

      
//     ],
//   },
// ]

// export default _nav