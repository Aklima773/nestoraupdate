import AddressessIcon from "../../../public/assets/icons/navbar_icons/registerIcon/AddressessIcon";
import CartIcon from "../../../public/assets/icons/navbar_icons/registerIcon/CartIcon";
import DashboardIcon from "../../../public/assets/icons/navbar_icons/registerIcon/DashboardIcon";
import MyAccountIcon from "../../../public/assets/icons/navbar_icons/registerIcon/MyAccountIcon";
import MyPropertiesIcon from "../../../public/assets/icons/navbar_icons/registerIcon/MyPropertiesIcon";
import WishListIcon from "../../../public/assets/icons/navbar_icons/registerIcon/WishListIcon";

export const welcomeList = {      
    list: [

        {
            id:1,
            icon:DashboardIcon,
            name:"Dashboard",
            path:'/dashboard'
           
        },
         {
            id:2,
            icon:MyAccountIcon,
            name:"My Account",
             path:'/account'
           
        },
         {
            id:3,
            icon:MyPropertiesIcon,
            name:"My Properties",
             path:'/properties'
          
        },
         {
            id:4,
            icon:WishListIcon,
            name:"Wishlist",
             path:'/wishlist'
         
        },
         {
            id:5,
            icon:CartIcon,
            name:"Cart",
             path:'/cart'
           
        },
         {
            id:6,
            icon:AddressessIcon,
            name:"Addressess",
             path:'/address'
          
        },
    ],
    subList:[
       {
        id:1,
        name:"Account Settings",
        path:'/settings'
       },
       {
        id:2,
        name:"Payment methods",
        path:'/payment'
       },
       {
        id:3,
        name:"Support/Help Center",
        path:'/support'
       },
       {
        id:4,
        name:"Return & Refund Policy",
        path:'/policy'
       }
    ]
   
  }
