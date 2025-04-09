[[# Detailed Component Diagram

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
        B --> F["Sidebar"]
    end

    %% Views and Their Components
    subgraph Views["Views"]
        direction TB
        C --> G["HomeView"]
        C --> H["MyProfile"]
        C --> I["OtherProfile"]
        C --> J["PostComment"]
        C --> K["AdminDashboard"]
        C --> L["AdminUserDetail"]
        C --> M["AdminReports"]
        C --> N["Settings"]
        C --> O["Notifications"]
    end

    %% Home Components
    subgraph Home["Home Components"]
        direction TB
        G --> P["PostList"]
        G --> Q["UserProfileCard"]
        G --> R["TrendingTopics"]
        G --> S["LoginCard"]
        G --> T["FeatureCard"]
        G --> V["CategoryFilter"]
        G --> W["PostFilter"]
    end

    %% Profile Components
    subgraph Profile["Profile Components"]
        direction TB
        H --> X["Profile.vue"]
        I --> X
        X --> Y["EditProfileModal"]
        X --> Z["FollowModal"]
        X --> AA["ReportProfileModal"]
        X --> AB["SelectAvatarModal"]
        X --> AD["ProfilePosts"]
        X --> AE["ProfileFollowers"]
        X --> AF["ProfileFollowing"]
    end

    %% Post Components
    subgraph Post["Post Components"]
        direction TB
        J --> AG["CommentList"]
        J --> AH["CommentForm"]
        J --> AI["PostActions"]
        J --> AJ["PostContent"]
        J --> AK["PostHeader"]
        J --> AL["PostFooter"]
        J --> AM["PostMedia"]
        J --> AN["PostTags"]
    end

    %% Admin Components
    subgraph Admin["Admin Components"]
        direction TB
        K --> AO["UserManagement"]
        K --> AQ["Dashboard"]
        M --> AU["ReportList"]
        M --> AV["ReportActions"]
        M --> AW["ReportDetails"]
    end

    %% Shared Components
    subgraph Shared["Shared Components"]
        direction TB
        AX["Avatar"]
        AY["Button"]
        AZ["Input"]
        BA["Modal"]
        BB["Loading"]
        BC["ErrorBoundary"]
        BD["Toast"]
        BE["Dropdown"]
        BF["Pagination"]
    end

    %% Stores and Data Flow
    subgraph Stores["Data Stores"]
        direction TB
        BL["AuthDataStore"]
        BM["PostDataStore"]
        BN["AdminDataStore"]
        BO["NotificationStore"]
        BP["SettingsStore"]
        BQ["ProfileStore"]
    end

    %% Component Styling
    classDef component fill:#f9f,stroke:#333,stroke-width:2px
    classDef store fill:#bbf,stroke:#333,stroke-width:2px
    classDef view fill:#ff9,stroke:#333,stroke-width:2px
    classDef modal fill:#bfb,stroke:#333,stroke-width:2px

    class A,B,C,D,E,F component
    class G,H,I,J,K,L,M,N,O view
    class P,Q,R,S,T,U,V,W,X,Y,Z,AA,AB,AC,AD,AE,AF,AG,AH,AI,AJ,AK,AL,AM,AN,AO,AP,AQ,AR,AS,AT,AU,AV,AW,AX,AY,AZ,BA,BB,BC,BD,BE,BF component
    class BL,BM,BN,BO,BP,BQ store
    class BG,BH,BI,BJ,BK modal
```

## Detailed Component Interactions and Data Flow

### Authentication Flow
1. `App.vue` → `Layout.vue` → `RouterView`
2. `AuthDataStore` manages authentication state
3. `LoginCard` component handles user login
4. Authentication state flows to all protected views
5. `Navbar` and `Sidebar` adapt based on auth state

### Home View Flow
1. `HomeView` displays:
   - `PostList`: Shows posts from `PostDataStore`
   - `UserProfileCard`: Shows user info from `AuthDataStore`
   - `TrendingTopics`: Shows trending data
   - `FeatureCard`: Shows featured content
   - `SearchBar`: Global search functionality
   - `CategoryFilter`: Filter posts by category
   - `PostFilter`: Filter posts by various criteria

### Profile Flow
1. `Profile.vue` is shared between `MyProfile` and `OtherProfile`
2. Profile components:
   - `EditProfileModal`: Updates user profile
   - `FollowModal`: Handles follow/unfollow actions
   - `ReportProfileModal`: Handles profile reporting
   - `SelectAvatarModal`: Handles avatar selection
   - `ProfileStats`: Shows user statistics
   - `ProfilePosts`: Shows user's posts
   - `ProfileFollowers`: Shows followers list
   - `ProfileFollowing`: Shows following list

### Post and Comment Flow
1. `PostComment` view:
   - `CommentList`: Displays comments from `PostDataStore`
   - `CommentForm`: Adds new comments
   - `PostActions`: Handles post interactions
   - `PostContent`: Displays post content
   - `PostHeader`: Shows post metadata
   - `PostFooter`: Shows post actions
   - `PostMedia`: Handles media content
   - `PostTags`: Shows post tags

### Admin Flow
1. `AdminDashboard`:
   - `UserManagement`: Manages users
   - `SystemStats`: Shows system statistics
   - `DashboardOverview`: Shows key metrics
2. `AdminUserDetail`:
   - `UserDetails`: Shows user information
   - `UserActions`: Handles user management actions
   - `UserHistory`: Shows user activity history
3. `AdminReports`:
   - `ReportList`: Shows reported content
   - `ReportActions`: Handles report actions
   - `ReportDetails`: Shows detailed report information

### Shared Components
1. UI Components:
   - `Avatar`: User avatar display
   - `Button`: Reusable button component
   - `Input`: Form input component
   - `Modal`: Base modal component
   - `Loading`: Loading indicator
   - `ErrorBoundary`: Error handling
   - `Toast`: Notification component
   - `Dropdown`: Dropdown menu
   - `Pagination`: Page navigation

### Global Modals
1. System-wide modals:
   - `ConfirmModal`: Confirmation dialogs
   - `AlertModal`: Alert messages
   - `ImagePreviewModal`: Image preview
   - `ShareModal`: Content sharing
   - `ReportModal`: Content reporting

## Data Store Interactions

### AuthDataStore
- Manages user authentication
- Handles login/logout
- Manages user session
- Provides user data to components

### PostDataStore
- Manages posts and comments
- Handles post creation/editing
- Manages comment threads
- Handles post interactions

### AdminDataStore
- Manages admin functionality
- Handles user management
- Manages system settings
- Handles report management

### NotificationStore
- Manages user notifications
- Handles real-time updates
- Manages notification preferences

### SettingsStore
- Manages user settings
- Handles theme preferences
- Manages privacy settings

### ProfileStore
- Manages profile data
- Handles profile updates
- Manages follow relationships

## Component Props and Events

### Profile Components
```typescript
interface ProfileProps {
  user: User;
  isOwner: boolean;
  isAdmin?: boolean;
  onEditProfile: (data: ProfileData) => void;
  followType?: 'followers' | 'following';
}
```

### Post Components
```typescript
interface PostProps {
  post: Post;
  comments: Comment[];
  onComment: (comment: Comment) => void;
  onLike: (postId: string) => void;
  onShare: (postId: string) => void;
  onReport: (postId: string, reason: string) => void;
}
```

### Admin Components
```typescript
interface AdminProps {
  users: User[];
  reports: Report[];
  onAction: (action: AdminAction) => void;
  permissions: Permission[];
  stats: SystemStats;
}
```

### Shared Components
```typescript
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

interface ButtonProps {
  variant: 'primary' | 'secondary' | 'danger';
  size: 'small' | 'medium' | 'large';
  onClick: () => void;
  disabled?: boolean;
  loading?: boolean;
}
```

## State Management

### Store Structure
```typescript
interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  token: string | null;
}

interface PostState {
  posts: Post[];
  comments: Comment[];
  loading: boolean;
  error: Error | null;
}

interface AdminState {
  users: User[];
  reports: Report[];
  stats: SystemStats;
  permissions: Permission[];
}
```

## Event Flow
1. User interactions trigger component events
2. Events are handled by store actions
3. Store actions update state
4. State changes trigger component updates
5. UI reflects new state

## Error Handling
1. Components use ErrorBoundary
2. Stores handle API errors
3. Global error handling in App.vue
4. Toast notifications for user feedback ](https://miro.com/welcomeonboard/VUZJUEdrcU93bG91SkovWklreXpQYWtqUXRuVi9aSXBpczcvd1AxSno5R2hLZVJoS2lsTU1tTUJXZlc0MDA4RHRLQlBQdHROdnhEZTJKbkh5dlZYUE9BeGxGYkloSWxEUXU3eU5vYVYzNGp2LzlERGlHUExYVDQyK2RWT3JVNXhBd044SHFHaVlWYWk0d3NxeHNmeG9BPT0hdjE=?share_link_id=23529658092)](https://miro.com/welcomeonboard/VUZJUEdrcU93bG91SkovWklreXpQYWtqUXRuVi9aSXBpczcvd1AxSno5R2hLZVJoS2lsTU1tTUJXZlc0MDA4RHRLQlBQdHROdnhEZTJKbkh5dlZYUE9BeGxGYkloSWxEUXU3eU5vYVYzNGpMZCt3M1YrUk9nRlZLNlVDUlBkRjNNakdSWkpBejJWRjJhRnhhb1UwcS9BPT0hdjE=?share_link_id=871297720450)
