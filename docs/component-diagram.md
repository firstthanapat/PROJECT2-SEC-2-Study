# Component Diagram

## Application Structure and Data Flow

```mermaid
---
config:
  theme: neo
  layout: elk
---
flowchart LR
    %% Main Application Flow
    subgraph App["Application Flow"]
        direction TB
        A["App.vue"] --> B["Layout.vue"]
        B --> C["RouterView"]
    end

    %% Views and Their Components
    subgraph Views["Views"]
        direction TB
        C --> D["HomeView"]
        C --> E["MyProfile"]
        C --> F["OtherProfile"]
        C --> G["PostComment"]
        C --> H["AdminDashboard"]
        C --> I["AdminUserDetail"]
        C --> J["AdminReports"]
    end

    %% Home Components
    subgraph Home["Home Components"]
        direction TB
        D --> K["PostList"]
        D --> L["UserProfileCard"]
        D --> M["TrendingTopics"]
        D --> N["LoginCard"]
        D --> O["FeatureCard"]
    end

    %% Profile Components
    subgraph Profile["Profile Components"]
        direction TB
        E --> P["Profile.vue"]
        F --> P
        P --> Q["EditProfileModal"]
        P --> R["FollowModal"]
        P --> S["ReportProfileModal"]
        P --> T["SelectAvatarModal"]
    end

    %% Post Components
    subgraph Post["Post Components"]
        direction TB
        G --> U["CommentList"]
        G --> V["CommentForm"]
        G --> W["PostActions"]
    end

    %% Admin Components
    subgraph Admin["Admin Components"]
        direction TB
        H --> X["UserManagement"]
        H --> Y["SystemStats"]
        I --> Z["UserDetails"]
        I --> AA["UserActions"]
        J --> AB["ReportList"]
        J --> AC["ReportActions"]
    end

    %% Stores and Data Flow
    subgraph Stores["Data Stores"]
        direction TB
        AD["AuthDataStore"] -.-> D
        AD -.-> E
        AD -.-> F
        AD -.-> H
        AE["PostDataStore"] -.-> D
        AE -.-> G
        AF["AdminDataStore"] -.-> H
        AF -.-> I
        AF -.-> J
    end

    %% Component Styling
    classDef component fill:#f9f,stroke:#333,stroke-width:2px
    classDef store fill:#bbf,stroke:#333,stroke-width:2px
    classDef view fill:#ff9,stroke:#333,stroke-width:2px

    class A,B,C component
    class D,E,F,G,H,I,J view
    class K,L,M,N,O,P,Q,R,S,T,U,V,W,X,Y,Z,AA,AB,AC component
    class AD,AE,AF store
```

## Component Interactions and Data Flow

### Authentication Flow
1. `App.vue` → `Layout.vue` → `RouterView`
2. `AuthDataStore` manages authentication state
3. `LoginCard` component handles user login
4. Authentication state flows to all protected views

### Home View Flow
1. `HomeView` displays:
   - `PostList`: Shows posts from `PostDataStore`
   - `UserProfileCard`: Shows user info from `AuthDataStore`
   - `TrendingTopics`: Shows trending data
   - `FeatureCard`: Shows featured content

### Profile Flow
1. `Profile.vue` is shared between `MyProfile` and `OtherProfile`
2. Profile components:
   - `EditProfileModal`: Updates user profile
   - `FollowModal`: Handles follow/unfollow actions
   - `ReportProfileModal`: Handles profile reporting
   - `SelectAvatarModal`: Handles avatar selection

### Post and Comment Flow
1. `PostComment` view:
   - `CommentList`: Displays comments from `PostDataStore`
   - `CommentForm`: Adds new comments
   - `PostActions`: Handles post interactions

### Admin Flow
1. `AdminDashboard`:
   - `UserManagement`: Manages users
   - `SystemStats`: Shows system statistics
2. `AdminUserDetail`:
   - `UserDetails`: Shows user information
   - `UserActions`: Handles user management actions
3. `AdminReports`:
   - `ReportList`: Shows reported content
   - `ReportActions`: Handles report actions

## Data Store Interactions

### AuthDataStore
- Manages user authentication
- Provides user data to:
  - HomeView
  - MyProfile
  - OtherProfile
  - AdminDashboard

### PostDataStore
- Manages posts and comments
- Provides data to:
  - HomeView (posts)
  - PostComment (comments)

### AdminDataStore
- Manages admin functionality
- Provides data to:
  - AdminDashboard
  - AdminUserDetail
  - AdminReports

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
