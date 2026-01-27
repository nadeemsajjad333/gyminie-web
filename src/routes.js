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
import MemberDetail from './views/member/MemberDetail'
import MemberList from './views/member/MemberWrapper'
import AddOrder from './views/orders/addOrder'
import OrderList from './views/orders/OrderWrapper'
import AddPackages from './views/packages/addPackages'
import PackagesList from './views/packages/PackagesWrapper'
import PackageTypeList from './views/packageType/PTypeWrapper'
import UserQrCodeData from './views/pages/qrCode/UserQrCodeData'
import Scheduler from './views/scheduler/schedulerView'
import AddPrivacyPolicy from './views/supportpages/addPrivacypolicy'
import AddSupport from './views/supportpages/addsupport'
import AddTermCondition from './views/supportpages/addTermandConditions'
import AddTrainer from './views/trainer/addTrainer'
import TrainerList from './views/trainer/TrainerWrapper'

const routes = [
  { path: '/', exact: true, name: 'Home | Gyminine Gym' },
  { path: '/dashboard', name: 'Dashboard | Gyminine Gym', element: Dashboard },
  { path: '/scheduler', name: 'Scheduler | Gyminine Gym', element: Scheduler },

  // Trainer
  { path: '/trainer', name: 'Trainer | Gyminine Gym', element: TrainerList },
  { path: '/trainer/trainerlist', name: 'Trainer List | Gyminine Gym', element: TrainerList },
  { path: '/trainer/addtrainer', name: 'Add Trainer | Gyminine Gym', element: AddTrainer },

  // Member
  { path: '/member', name: 'Member | Gyminine Gym', element: MemberList },
  { path: '/member/memberlist', name: 'Member List | Gyminine Gym', element: MemberList },
  { path: '/member/addmember', name: 'Add Member | Gyminine Gym', element: AddMember },
  { path: '/member/memberdetail/:id', name: 'Member Detail | Gyminine Gym', element: MemberDetail },

  // Packages
  { path: '/package', name: 'Package | Gyminine Gym', element: PackagesList },
  { path: '/package/packageslist', name: 'Packages List | Gyminine Gym', element: PackagesList },
  { path: '/package/addpackage', name: 'Add Package | Gyminine Gym', element: AddPackages },

  // Orders
  { path: '/order', name: 'Order | Gyminine Gym', element: OrderList },
  { path: '/order/orderlist', name: 'Order List | Gyminine Gym', element: OrderList },
  { path: '/order/addorder', name: 'Add Order | Gyminine Gym', element: AddOrder },

  // Exercise
  { path: '/exercise', name: 'Exercise | Gyminine Gym', element: ExerciseList },
  { path: '/exercise/exerciselist', name: 'Exercise List | Gyminine Gym', element: ExerciseList },
  { path: '/exercise/addexercise', name: 'Add Exercise | Gyminine Gym', element: AddExercise },

  // Class
  { path: '/class', name: 'Class | Gyminine Gym', element: ClassList },
  { path: '/class/classlist', name: 'Class List | Gyminine Gym', element: ClassList },
  { path: '/class/addClass', name: 'Add Class | Gyminine Gym', element: AddClass },

  // Group
  { path: '/group', name: 'Groups | Gyminine Gym', element: GroupList },
  { path: '/group/grouplist', name: 'Group List | Gyminine Gym', element: GroupList },
  { path: '/group/addGroup', name: 'Add Group | Gyminine Gym', element: AddGroup },

  // Package Type
  { path: '/ptype', name: 'Package Type | Gyminine Gym', element: PackageTypeList },
  { path: '/ptype/ptypelist', name: 'Package Types | Gyminine Gym', element: PackageTypeList },

  // Booking
  { path: '/booking', name: 'Bookings | Gyminine Gym', element: BookingList },
  { path: '/booking/bookinglist', name: 'Bookings List | Gyminine Gym', element: BookingList },

  // Banner
  { path: '/banner/bannerlist', name: 'Banners List | Gyminine Gym', element: BannerList },

  // Languages
  { path: '/languages', name: 'Translations | Gyminine Gym', element: LanguagesList },

  // Promotion Notifications (new)
  { path: '/settings/notifications', name: 'Promotion Notifications | Gyminine Gym', element: PromotionNotifications },
  { path: '/settings/languagespages', name: 'Translation Modules | Gyminine Gym', element: LanguagesPages },
  { path: '/settings/addtermandcondition', name: 'Add Term & Condition | Gyminine Gym', element: AddTermCondition },
  { path: '/settings/addprivacypolicy', name: 'Add Privacy | Gyminine Gym ', element: AddPrivacyPolicy },

  { path: '/settings/addsupport', name: 'Add Support | Gyminine Gym', element: AddSupport },

  {
    path: '/qr-detail',
    name: 'QR Scan Details | Gyminine Gym',
    element: UserQrCodeData,
  },
]

export default routes