import LanguagesList from './views/Languages/LanguagesList'
import PromotionNotifications from './views/promotions/PromotionNotification'

// Direct imports – no React.lazy
import BannerList from './views/banner/BannerList'
import BookingList from './views/bookClasses/BookClassWrapper'
import AddClass from './views/class/addClass'
import ClassList from './views/class/ClassWrapper'
import Dashboard from './views/dashboard/Dashboard'
import AddExercise from './views/exercise/addExercise'
import ExerciseList from './views/exercise/ExerciseWrapper'
import AddGroup from './views/group/addGroup'
import GroupList from './views/group/GroupWrapper'
import LanguagesPages from './views/Languages/LanguagesPages'
import AddMember from './views/member/addMember'
import MemberList from './views/member/MemberWrapper'
import AddOrder from './views/orders/addOrder'
import OrderList from './views/orders/OrderWrapper'
import AddPackages from './views/packages/addPackages'
import PackagesList from './views/packages/PackagesWrapper'
import PackageTypeList from './views/packageType/PTypeWrapper'
import Scheduler from './views/scheduler/schedulerView'
import AddPrivacyPolicy from './views/supportpages/addPrivacypolicy'
import AddSupport from './views/supportpages/addsupport'
import AddTermCondition from './views/supportpages/addTermandConditions'
import AddTrainer from './views/trainer/addTrainer'
import TrainerList from './views/trainer/TrainerWrapper'

const routes = [
  { path: '/', exact: true, name: 'Home' },
  { path: '/dashboard', name: 'Dashboard', element: Dashboard },
  { path: '/scheduler', name: 'Scheduler', element: Scheduler },

  // Trainer
  { path: '/trainer', name: 'Trainer', element: TrainerList },
  { path: '/trainer/trainerlist', name: 'Trainer List', element: TrainerList },
  { path: '/trainer/addtrainer', name: 'Add Trainer', element: AddTrainer },

  // Member
  { path: '/member', name: 'Member', element: MemberList },
  { path: '/member/memberlist', name: 'Member List', element: MemberList },
  { path: '/member/addmember', name: 'Add Member', element: AddMember },

  // Packages
  { path: '/package', name: 'Package', element: PackagesList },
  { path: '/package/packageslist', name: 'Packages List', element: PackagesList },
  { path: '/package/addpackage', name: 'Add Package', element: AddPackages },

  // Orders
  { path: '/order', name: 'Order', element: OrderList },
  { path: '/order/orderlist', name: 'Order List', element: OrderList },
  { path: '/order/addorder', name: 'Add Order', element: AddOrder },

  // Exercise
  { path: '/exercise', name: 'Exercise', element: ExerciseList },
  { path: '/exercise/exerciselist', name: 'Exercise List', element: ExerciseList },
  { path: '/exercise/addexercise', name: 'Add Exercise', element: AddExercise },

  // Class
  { path: '/class', name: 'Class', element: ClassList },
  { path: '/class/classlist', name: 'Class List', element: ClassList },
  { path: '/class/addClass', name: 'Add Class', element: AddClass },

  // Group
  { path: '/group', name: 'Group', element: GroupList },
  { path: '/group/grouplist', name: 'Group List', element: GroupList },
  { path: '/group/addGroup', name: 'Add Group', element: AddGroup },

  // Package Type
  { path: '/ptype', name: 'Package Type', element: PackageTypeList },
  { path: '/ptype/ptypelist', name: 'Package Type List', element: PackageTypeList },

  // Booking
  { path: '/booking', name: 'Booking', element: BookingList },
  { path: '/booking/bookinglist', name: 'Booking List', element: BookingList },

  // Banner
  { path: '/banner/bannerlist', name: 'Banner List', element: BannerList },

  // Languages
  { path: '/languages', name: 'Languages', element: LanguagesList },

  // Promotion Notifications (new)
  { path: '/settings/notifications', name: 'Promotion Notifications', element: PromotionNotifications },
  { path: '/settings/languagespages', name: 'Language Pages', element: LanguagesPages },
   { path: '/settings/addtermandcondition', name: 'Add Term Pages', element: AddTermCondition },
    { path: '/settings/addprivacypolicy', name: 'Add Term Pages', element: AddPrivacyPolicy },

    { path: '/settings/addsupport', name: 'Add Term Pages', element: AddSupport },
]

export default routes