# OrangeHRM Dashboard Test Plan

**Target:** https://opensource-demo.orangehrmlive.com/
**Credentials:** Admin / admin123

---

### 1. Login & Dashboard Load
**Seed:** `seed.spec.ts`
**File:** `tests/dashboard/login-and-dashboard-load.spec.ts`

1. Navigate to OrangeHRM demo site
2. Enter username "Admin"
3. Enter password "admin123"
4. Click Login
5. Verify heading "Dashboard" is visible
6. Verify URL contains /dashboard

### 2. Dashboard Widget Visibility
**Seed:** `seed.spec.ts`
**File:** `tests/dashboard/dashboard-widget-visibility.spec.ts`

1. Login
2. Verify "Time at Work" widget visible
3. Verify "My Actions" widget visible
4. Verify "Quick Launch" widget visible
5. Verify "Buzz Latest Posts" widget visible
6. Verify "Employees on Leave Today" widget visible

### 3. Quick Launch Shortcuts Navigation
**Seed:** `seed.spec.ts`
**File:** `tests/dashboard/quick-launch-shortcuts-navigation.spec.ts`

1. Login
2. Click "Assign Leave" shortcut
3. Verify URL /leave/assignLeave
4. Navigate back
5. Click "Leave List" shortcut
6. Verify URL /leave/viewLeaveList
7. Navigate back
8. Click "Timesheets" shortcut
9. Verify URL /time/viewMyTimesheet

### 4. Sidebar Navigation from Dashboard
**Seed:** `seed.spec.ts`
**File:** `tests/dashboard/sidebar-navigation-from-dashboard.spec.ts`

1. Login
2. Verify sidebar visible
3. Click PIM
4. Verify URL /pim
5. Click Dashboard
6. Verify URL /dashboard
7. Click Leave
8. Verify URL /leave

### 5. User Dropdown Menu
**Seed:** `seed.spec.ts`
**File:** `tests/dashboard/user-dropdown-menu.spec.ts`

1. Login
2. Click user dropdown
3. Verify About and Logout options
4. Click About
5. Verify About modal
6. Close modal
7. Click dropdown again
8. Click Logout
9. Verify redirect to login page

### 6. Negative — Invalid Login Credentials
**Seed:** `seed.spec.ts`
**File:** `tests/dashboard/invalid-login-credentials.spec.ts`

1. Navigate to site
2. Enter invalid username
3. Enter wrong password
4. Click Login
5. Verify "Invalid credentials" error
6. Verify URL does NOT contain /dashboard
