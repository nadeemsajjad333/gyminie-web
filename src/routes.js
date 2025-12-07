import React from 'react'
import LanguagesList from './views/Languages/LanguagesList'

const Dashboard = React.lazy(() => import('./views/dashboard/Dashboard'))
const Scheduler = React.lazy(() => import('./views/scheduler/schedulerView'))
const AddTrainer = React.lazy(() => import('./views/trainer/addTrainer'))
const TrainerList = React.lazy(() => import('./views/trainer/TrainerWrapper'))
const AddMember = React.lazy(() => import('./views/member/addMember'))
const MemberList = React.lazy(() => import('./views/member/MemberWrapper'))
const AddPackages = React.lazy(() => import('./views/packages/addPackages'))
const PackagesList = React.lazy(() => import('./views/packages/PackagesWrapper'))
const AddOrder = React.lazy(() => import('./views/orders/addOrder'))
const OrderList = React.lazy(() => import('./views/orders/OrderWrapper'))
const AddExercise = React.lazy(() => import('./views/exercise/addExercise'))
const ExerciseList = React.lazy(() => import('./views/exercise/ExerciseWrapper'))
const AddClass = React.lazy(() => import('./views/class/addClass'))
const ClassList = React.lazy(() => import('./views/class/ClassWrapper'))
const AddGroup = React.lazy(() => import('./views/group/addGroup'))
const GroupList = React.lazy(() => import('./views/group/GroupWrapper'))
const PackageTypeList = React.lazy(() => import('./views/packageType/PTypeWrapper'))
const BookingList = React.lazy(() => import('./views/bookClasses/BookClassWrapper'))
const BannerList = React.lazy(() => import('./views/banner/BannerList'))

const routes = [
  { path: '/', exact: true, name: 'Home' },
  { path: '/dashboard', name: 'Dashboard', element: Dashboard },
  { path: '/scheduler', name: 'Scheduler', element: Scheduler }, 
  { path: '/trainer', name: 'Trainer', element: TrainerList},
  { path: '/trainer/trainerlist', name: 'TrainerList', element: TrainerList},
  { path: '/trainer/addtrainer', name: 'AddTrainer', element: AddTrainer},
  { path: '/member', name: 'member', element: MemberList},
  { path: '/member/memberlist', name: 'MemberList', element: MemberList},
  { path: '/member/addmember', name: 'AddMember', element: AddMember},
  { path: '/package', name: 'package', element: PackagesList},
  { path: '/package/packageslist', name: 'PackagesList', element: PackagesList},
  { path: '/package/addpackage', name: 'AddPackages', element: AddPackages},
  { path: '/order', name: 'order', element: OrderList},
  { path: '/order/orderlist', name: 'OrderList', element: OrderList},
  { path: '/order/addorder', name: 'AddOrder', element: AddOrder},
  { path: '/exercise', name: 'exercise', element: ExerciseList},
  { path: '/exercise/exerciselist', name: 'ExerciseList', element: ExerciseList},
  { path: '/exercise/addexercise', name: 'AddExercise', element: AddExercise},
  { path: '/class', name: 'class', element: ClassList},
  { path: '/class/classlist', name: 'ClassList', element: ClassList},
  { path: '/class/addClass', name: 'AddClass', element: AddClass},
  { path: '/group', name: 'group', element: GroupList},
  { path: '/group/grouplist', name: 'GroupList', element: GroupList},
  { path: '/group/addGroup', name: 'AddGroup', element: AddGroup},
  { path: '/ptype', name: 'ptype', element: PackageTypeList},
  { path: '/ptype/ptypelist', name: 'PTypeList', element: PackageTypeList},
  { path: '/booking', name: 'booking', element: BookingList},
  { path: '/booking/bookinglist', name: 'BookingList', element: BookingList},
  { path: '/banner/bannerlist', name: 'Banner List', element: BannerList },
  { path: '/languages', name: 'Languages', element: LanguagesList },
]

export default routes
