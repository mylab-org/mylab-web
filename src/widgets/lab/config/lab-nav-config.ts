import { SideData } from '../ui/side/side-data'
import { SideManagement } from '../ui/side/side-management'
import { SideRental } from '../ui/side/side-rental'
import { SideRequest } from '../ui/side/side-request'
import DataIcon from '@/../public/icon/icon_main_data.svg'
import ManagementIcon from '@/../public/icon/icon_main_management.svg'
import PostIcon from '@/../public/icon/icon_main_post.svg'
import RentalIcon from '@/../public/icon/icon_main_rental.svg'

export const LAB_NAV = [
  {
    name: '연구 자료',
    Icon: DataIcon,
    isAdmin: false,
    content: SideData,
  },
  {
    name: '비품 관리',
    Icon: ManagementIcon,
    isAdmin: true,
    content: SideManagement,
  },
  {
    name: '비품 대여',
    Icon: RentalIcon,
    isAdmin: false,
    content: SideRental,
  },
  {
    name: '비품 신청',
    Icon: PostIcon,
    isAdmin: false,
    content: SideRequest,
  },
]
