import VueRouter from 'vue-router'
 
import ChatHome from '@/views/ChatHome/index.vue'
import Video from '@/views/Video.vue'
import Listening from '@/views/Listening.vue'
import Setting from '@/views/Setting.vue'
 
export default new VueRouter({
    routes: [
        {
            path: "/",
            redirect: "/ChatHome",
          },
        {
            path: "/ChatHome",
            name: "ChatHome",
            component: ChatHome,
        },    
        {
            path: "/Video",
            name: "Video",
            component: Video
        }, 
        {
            path: "/Listening",
            name: "Listening",
            component: Listening
        },   
        {
            path: "/Setting",
            name: "Setting",
            component: Setting
        },    
    ]
})