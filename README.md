# PROJECT1-SEC-2-Study

## รายชื่อสมาชิก

| รหัสนักศึกษา  | ชื่อ-นามสกุล               | GitHub Username |
|----------------|----------------------------|-----------------|
| 66130500074    | Ratchapon Klinprathum      | rk-v7           |
| 66130500078    | Witchapon Kangwanpanitch    | KarnZige        |
| 66130500090    | Kandil Reemtohsun           | ONESHOEz        |
| 66130500098    | Thanawat Cauynukul          | Kan             |
| 66130500103    | Thanapat Khumpiboon         | firstthanapat   |


## รายละเอียด Project

## Study Blog
แอพพลิเคชั่นของเราเป็นแพลตฟอร์มโซเชียลที่ให้ผู้ใช้ สมัครสมาชิก, สร้างโพสต์, แก้ไขโปรไฟล์, กดไลก์, คอมเมนต์ และติดตามผู้ใช้คนอื่นได้ 

## 🚀 Features

### 🏠 ระบบผู้ใช้ (User System)
- ✅ สมัครสมาชิก / เข้าสู่ระบบ
- ✅ โปรไฟล์ผู้ใช้ (รูปโปรไฟล์, ชื่อ, Bio, ประวัติการโพสต์)
- ✅ ระบบติดตาม (Follow/Unfollow)

### 📝 ระบบโพสต์ (Post System)
- 📝 สร้างโพสต์ข้อความ รูปภาพ
- ✏️ การแก้ไข / ลบโพสต์ของตัวเอง
- 👍 ระบบ Like / Dislike
- 💬 ระบบคอมเมนต์และการโต้ตอบ (Reply)

### 🔍 การค้นหาและการแนะนำเนื้อหา
- 🔎 ระบบค้นหาโพสต์หรือผู้ใช้

### 👤 โปรไฟล์ของตัวเอง (My Profile)
- 📄 หน้าข้อมูลส่วนตัว (ชื่อ, รูปโปรไฟล์, คำอธิบาย Bio)
- 🛠 การแก้ไขโปรไฟล์ (เปลี่ยนชื่อ, รูป)
- 📝 โพสต์ทั้งหมดของตัวเอง (รวมโพสต์และคอมเมนต์ที่เคยทำ)
- 👥 จำนวนผู้ติดตาม

### 🔍 การดูโปรไฟล์ของคนอื่น (Viewing Other Profiles)
- 👀 ดูข้อมูลโปรไฟล์ของผู้ใช้คนอื่น
- 📝 ดูประวัติการโพสต์
- ➕ ปุ่ม Follow / Unfollow
- 🚨 ระบบรีพอร์ตโปรไฟล์ (Report Profile) หากมีการละเมิดกฎ

### 🔔 ระบบแจ้งเตือน
- ผู้ใช้จะได้รับการแจ้งเตือนเมื่อมีการติดตาม, ไลค์, คอมเมนต์ หรือการกล่าวถึงในโพสต์

### 🔒 โปรไฟล์สาธารณะ/ส่วนตัว
- สามารถตั้งค่า Profile เป็นสาธารณะหรือส่วนตัวได้
- โปรไฟล์สาธารณะ: ทุกคนสามารถดูโพสต์และข้อมูลโปรไฟล์ได้
- โปรไฟล์ส่วนตัว: เฉพาะผู้ติดตามที่ได้รับการอนุมัติเท่านั้นที่สามารถดูโพสต์และข้อมูลอื่นๆ ได้

### 🔒 ระบบหลังบ้าน
- 🚨 จัดการกับ post ที่ถูก report
- dashboard จัดการกับ user ที่มีทั้งหมดในระบบ (edit, delete)

## ภาพรวมการแบ่งงาน
- 074 -  SignIn (save to store), SignUp, MyProfile (editable eg. firstname, lastname), Notification (like, comment, reploy follow, request-follow), Public-Private account, responsive UI
- 078 - Viewing Other Profiles, Search modal (user name), admin dashboard(จัดการ user), follower/following system(only public profile) and modal
- 090 - like/dislike-comment ,reply-comment ,report-comment
- 098 - post editpost savepost save-Draft hashtag
- 103 - Notification user like comment or follow  , setting , follow unfollower button

## ตารางงาน
| รหัสนักศึกษา| week 2                  | week 3      | week 4      | week 5      |
| ----------|-------------------------|-------------|-------------|-------------|
| **074**   | - Add simple sign-up page | - Add sign-in sign-out modal        |  - Add fetcher lib <br>-Add auth dialog store       | - complete authentication <br>- store auth data (persist localstorage) <br>- Profile component <br>- Edit profile dialog  |
| **078**   | - Add simple NavBar, simple SearchBox component <br>- Add simple OtherProfile view page |   - Update Search page and SearchBox cpmponent<br> - Add UserSearchResult component   | - Add recent search component <br> - Add recent search to local storage|- Edit search to work with json-server<br> - Update Otherview page |
| **090**   | - Create comment component and add comment ui | - Add simple comment form and commentlist        | - Update commentmodal and commentitems ui and add like,dislike | -Add getComment,addComment,<br> editComment,deleteComment          |         |
| **098**   | - Create component posts and plan your work |  - Add Page PostList and PostForm      |    - Add Hashtag toggleTag and jsonserver db.json Fetch    | Add Editpost and removepost  |
| **103**   | - Create component for my scope of work | -add overview messages that display in notification section,follow button section, and the settings section | - update notification ui <br> -add all menu components | - update theme selection in menu and mainmenu component   |

## 📂 Project Structure

```
/src
├── /assets                
│   └── /images                    
├── /components            
│   ├── /admin              
│   │   └── AdminLogin.vue
│   ├── /dialogs            
│   │   └── tabs
│   │       └── AuthenDailog.vue
│   ├── /profile            
│   │   ├── EditProfileDialog.vue
│   │   ├── FollowModal.vue
│   │   └── Profile.vue
│   ├── /shared             
│   │   └── Avatar.vue
│   ├── CommentItem.vue     
│   ├── CommentModal.vue    
│   ├── CommentSection.vue  
│   ├── EditPost.vue        
│   ├── FeatureCard.vue     
│   ├── MainMenu.vue        
│   ├── Notification.vue   
│   ├── PostComment.vue     
│   ├── PostForm.vue        
│   ├── PostItem.vue       
│   ├── PostList.vue      
│   ├── PublicPrivateMenu.vue 
│   ├── RecentSearches.vue  
│   ├── SearchBox.vue       
│   ├── SideBar.vue         
│   ├── TrendingTopics.vue  
│   ├── UserCard.vue        
│   ├── UserProfileCard.vue 
│   └── UserSearchResults.vue 
├── /data           
│   └── avatar-list.js
├── /libs                   
│   ├── /auth               # Authentication utilities
│   ├── /fetcher            # Fetcher utilities
│   ├── Fetch.js            # Fetch API utilities
│   └── index.js            # Libs index file
├── /router                
│   └── index.js            # Vue Router configuration
├── /stores                 
│   ├── auth-data.js        # Authentication data store
│   ├── authen-dialog.js    # Authentication dialog store
│   └── index.js            # Stores index file
├── /utils                  # Utility functions
├── /views                 
│   ├── AdminDashboard.vue  # Admin dashboard view
│   ├── AdminUserDetail.vue # Admin user detail view
│   ├── HomeView.vue        # Home page
│   ├── MyProfile.vue       # My profile page
│   ├── OtherProfile.vue    # Other user's profile page
│   ├── Search.vue          # Search page
│   └── SignUp.vue          # Sign up page
├── App.vue                 # Root component
├── Layout.vue              # Layout component
└── main.js                 # Application entry point
```        
## Inspiration

[CTRL G](https://ctrlg.gg/) 

[Threads](https://www.threads.net/)

