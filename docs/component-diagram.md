# Component Diagram

## Application Structure

```mermaid
---
config:
  theme: neo
  layout: elk
---
flowchart LR
 subgraph Views["Views"]
        D["HomeView"]
        C["RouterView"]
        E["MyProfile"]
        F["OtherProfile"]
        G["PostComment"]
        H["AdminDashboard"]
        I["AdminUserDetail"]
        J["AdminReports"]
  end
 subgraph HomeComponents["HomeComponents"]
        K["PostList"]
        L["UserProfileCard"]
        M["TrendingTopics"]
        N["LoginCard"]
        O["FeatureCard"]
  end
 subgraph ProfileComponents["ProfileComponents"]
        P["ProfileHeader"]
        Q["ProfileStats"]
        R["ProfileActions"]
  end
 subgraph PostComponents["PostComponents"]
        S["CommentList"]
        T["CommentForm"]
        U["PostActions"]
  end
 subgraph AdminComponents["AdminComponents"]
        V["UserManagement"]
        W["SystemStats"]
        X["UserDetails"]
        Y["UserActions"]
        Z["ReportList"]
        AA["ReportActions"]
  end
 subgraph SharedComponents["SharedComponents"]
        AB["Avatar"]
        AC["FollowModal"]
        AD["ReportProfileModal"]
        AE["Setting"]
  end
 subgraph Stores["Stores"]
        AF["AuthDataStore"]
        AG["PostDataStore"]
        AH["AdminDataStore"]
  end
    A["App"] --> B["Layout"]
    B --> C
    C --> D & E & F & G & H & I & J
    D --> K & L & M & N & O
    E --> P & Q & R
    F -.-> E
    G --> S & T & U
    H --> V & W
    I --> X & Y
    J --> Z & AA
    L --> AB & AC & AD & AE
    AF -.-> D & E & F & H
    AG -.-> D & G
    AH -.-> H & I & J
     D:::component
     C:::component
     E:::component
     F:::component
     G:::component
     H:::component
     I:::component
     J:::component
     K:::component
     L:::component
     M:::component
     N:::component
     O:::component
     P:::component
     Q:::component
     R:::component
     S:::component
     T:::component
     U:::component
     V:::component
     W:::component
     X:::component
     Y:::component
     Z:::component
     AA:::component
     AB:::component
     AC:::component
     AD:::component
     AE:::component
     AF:::store
     AG:::store
     AH:::store
     A:::component
     B:::component
    classDef component fill:#f9f,stroke:#333,stroke-width:2px
    classDef store fill:#bbf,stroke:#333,stroke-width:2px
```

## Component Descriptions

### Main Components
- **App**: Root component of the application
- **Layout**: Main layout wrapper
- **RouterView**: Handles route-based component rendering

### Views
- **HomeView**: Main home page component
- **MyProfile**: User's own profile page
- **OtherProfile**: Other users' profile pages
- **PostComment**: Post and comment viewing page
- **AdminDashboard**: Admin control panel
- **AdminUserDetail**: Detailed user management
- **AdminReports**: Report management interface

### Profile Components
- **ProfileHeader**: Profile information display
- **ProfileStats**: User statistics display
- **ProfileActions**: Profile management actions

### Post Components
- **PostList**: Reusable component for displaying posts
- **CommentList**: List of comments on a post
- **CommentForm**: Form for adding comments
- **PostActions**: Post interaction buttons

### Admin Components
- **UserManagement**: User list and management
- **SystemStats**: System statistics display
- **UserDetails**: Detailed user information
- **UserActions**: User management actions
- **ReportList**: List of reported content
- **ReportActions**: Report handling actions

### Shared Components
- **Avatar**: Reusable avatar component
- **FollowModal**: Modal for follow/unfollow actions
- **ReportProfileModal**: Modal for reporting profiles
- **Setting**: User settings component
- **TrendingTopics**: Component for displaying trending topics
- **LoginCard**: Component for login functionality
- **FeatureCard**: Component for displaying features

### Stores
- **AuthDataStore**: Manages authentication state and user data
- **PostDataStore**: Manages post and comment data
- **AdminDataStore**: Manages admin-related data and actions

## Data Flow
1. AuthDataStore manages user authentication state across all views
2. PostDataStore handles post and comment data for HomeView and PostComment
3. AdminDataStore manages admin functionality for admin views
4. Components consume data from their respective stores
5. User interactions trigger store actions which update the UI

## Props and Events
### Profile Components Props
- user: Object (required)
- isOwner: Boolean (required)
- isAdmin: Boolean (optional)
- onEditProfile: Function (required)
- followType: String (optional)

### Post Components Props
- posts: Array (required)
- comments: Array (required)
- onComment: Function (required)
- onLike: Function (required)

### Admin Components Props
- users: Array (required)
- reports: Array (required)
- onAction: Function (required)
- permissions: Array (required) 