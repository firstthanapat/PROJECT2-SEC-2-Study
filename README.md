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
- 💬 ระบบคอมเมนต์และการโต้ตอบ (Reply, Quote)

### 🔍 การค้นหาและการแนะนำเนื้อหา
- 🔎 ระบบค้นหาโพสต์หรือผู้ใช้

### 👤 โปรไฟล์ของตัวเอง (My Profile)
- 📄 หน้าข้อมูลส่วนตัว (ชื่อ, รูปโปรไฟล์, คำอธิบาย Bio)
- 🛠 การแก้ไขโปรไฟล์ (เปลี่ยนชื่อ, รูป, ปรับแต่งธีมโปรไฟล์)
- 📝 โพสต์ทั้งหมดของตัวเอง (รวมโพสต์และคอมเมนต์ที่เคยทำ)
- 👥 รายการเพื่อน / จำนวนผู้ติดตาม
- 📊 สถิติส่วนตัว (จำนวนโพสต์, ไลก์ที่ได้รับ)
- 📜 Activity Log (ดูประวัติการกระทำ เช่น ไลก์โพสต์, ตอบคอมเมนต์)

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
### 🌙 โหมดมืด (Dark Mode)
- User สามารถเปลี่ยนธีมเป็นโหมดมืดหรือโหมดสว่างได้

## ภาพรวมการแบ่งงาน
- 074 -  SignIn (save to store), SignUp, MyProfile (editable eg. firstname, lastname)
- 078 - Viewing Other Profiles, Search feature (by content post, user name), filter post(by last updated, new post)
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
│   ├── Header.vue         # คอมโพเนนต์ Header ของโปรเจกต์
│   ├── Footer.vue         # คอมโพเนนต์ Footer
│   ├── Profile.vue        # หน้าโปรไฟล์ 
│   ├── PostList.vue       # รายการโพสต์ 
│   ├── PostItem.vue       # รายการโพสต์ 
│   ├── PostForm.vue       # ฟอร์มสร้างโพสต์
│   ├── CommentSection.vue # ระบบคอมเมนต์ 
│   ├── EditPost.vue       # หน้าแก้ไขโพสต์ 
│   ├── Search.vue         # ระบบค้นหาโพสต์และผู้ใช้
│   ├── ReportProfile.vue  # หน้ารีพอร์ตโปรไฟล์
│   ├── Notification.vue   # ระบบแจ้งเตือน
│   ├── FollowButton.vue   # ปุ่มติดตาม/เลิกติดตามผู้ใช้
│   └── Setting.vue        # หน้าตั้งค่าของผู้ใช้
├── /views                 
│   ├── Home.vue           # หน้า Home 
│   ├── Login.vue          # หน้า Login
│   ├── SignUp.vue         # หน้า SignUp
│   ├── MyProfile.vue      # หน้าโปรไฟล์ของตัวเอง
│   └── OtherProfile.vue   # หน้าโปรไฟล์ของผู้ใช้อื่น
├── /router                
│   └── index.js           # config การใช้ Vue Router
├── /store                 
│   └── index.js           # LocalStorage
├── /utils                 
│   └── localStorage.js    # ฟังก์ชันจัดการข้อมูลใน LocalStorage
└── App.vue                
└── main.js    
              
```        
## Inspiration

[CTRL G](https://ctrlg.gg/) 

[Threads](https://www.threads.net/)
