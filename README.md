# wrms_frontend

/src
 ├── api/
 │    ├── auth.api.js
 │    ├── reports.api.js
 │    ├── fla.api.js
 │    ├── hr.api.js
 │    ├── teams.api.js
 │    └── axios.config.js
 │
 ├── assets/
 │    ├── images/
 │    ├── icons/
 │    └── logo.svg
 │
 ├── components/
 │    ├── common/
 │    │     ├── Button.jsx
 │    │     ├── Input.jsx
 │    │     ├── Select.jsx
 │    │     ├── DatePicker.jsx
 │    │     ├── Table.jsx
 │    │     ├── Modal.jsx
 │    │     └── Loader.jsx
 │    │
 │    ├── layout/
 │    │     ├── Navbar.jsx
 │    │     ├── Sidebar.jsx
 │    │     └── ProtectedRoute.jsx
 │    │
 │    └── reports/
 │          ├── CompletedActivitiesForm.jsx
 │          ├── TrainingActivitiesForm.jsx
 │          ├── NextWeekPlanForm.jsx
 │          ├── WeeklyReportCard.jsx
 │          └── ReportPDFView.jsx
 │
 ├── context/
 │    ├── AuthContext.jsx
 │    ├── RoleContext.jsx
 │    ├── ToastContext.jsx
 │    └── ThemeContext.jsx
 │
 ├── hooks/
 │    ├── useAuth.js
 │    ├── useFetch.js
 │    ├── useForm.js
 │    ├── useRole.js
 │    └── usePagination.js
 │
 ├── pages/
 │    ├── auth/
 │    │     ├── Login.jsx
 │    │     └── Register.jsx
 │    │
 │    ├── employee/
 │    │     ├── Dashboard.jsx
 │    │     ├── SubmitReport.jsx
 │    │     ├── MyReports.jsx
 │    │     └── ViewMyReport.jsx
 │    │
 │    ├── fla/
 │    │     ├── DashboardFLA.jsx
 │    │     ├── TeamReports.jsx
 │    │     ├── ViewTeamReport.jsx
 │    │     └── CommentReport.jsx
 │    │
 │    ├── hr/
 │    │     ├── DashboardHR.jsx
 │    │     ├── AuditReports.jsx
 │    │     ├── ViewAuditReport.jsx
 │    │     └── DownloadPDF.jsx
 │    │
 │    └── notfound/
 │          └── NotFound.jsx
 │
 ├── router/
 │    └── AppRouter.jsx
 │
 ├── utils/
 │    ├── dateUtils.js
 │    ├── validation.js
 │    ├── constants.js
 │    └── formatters.js
 │
 ├── styles/
 │    ├── global.css
 │    ├── variables.css
 │    └── layout.css
 │
 ├── App.jsx
 ├── main.jsx
 └── index.css
