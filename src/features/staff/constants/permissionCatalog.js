export const permissionModules = [
  {
    "id": "clinic",
    "permissions": [
      "clinic.view",
      "clinic.update"
    ]
  },
  {
    "id": "staff",
    "permissions": [
      "staff.assign_branches"
    ]
  },
  {
    "id": "visits",
    "permissions": [
      "visits.view",
      "visits.start",
      "visits.complete"
    ]
  },
  {
    "id": "vitals",
    "permissions": [
      "vitals.view",
      "vitals.write"
    ]
  },
  {
    "id": "consents",
    "permissions": [
      "consents.view",
      "consents.manage"
    ]
  },
  {
    "id": "prices",
    "permissions": [
      "prices.manage"
    ]
  },
  {
    "id": "payments",
    "permissions": [
      "payments.view",
      "payments.create"
    ]
  },
  {
    "id": "branches",
    "permissions": [
      "branches.view",
      "branches.create",
      "branches.update",
      "branches.manage_hours"
    ]
  },
  {
    "id": "patients",
    "permissions": [
      "patients.view",
      "patients.create",
      "patients.update",
      "patients.archive",
      "patients.manage_contacts"
    ]
  },
  {
    "id": "diagnostic_orders",
    "permissions": [
      "diagnostic_orders.view",
      "diagnostic_orders.write"
    ]
  },
  {
    "id": "prescriptions",
    "permissions": [
      "prescriptions.view",
      "prescriptions.write"
    ]
  },
  {
    "id": "installments",
    "permissions": [
      "installments.manage"
    ]
  },
  {
    "id": "notifications",
    "permissions": [
      "notifications.view"
    ]
  },
  {
    "id": "users",
    "permissions": [
      "users.view",
      "users.create",
      "users.update",
      "users.deactivate"
    ]
  },
  {
    "id": "appointments",
    "permissions": [
      "appointments.view",
      "appointments.create",
      "appointments.approve",
      "appointments.reschedule",
      "appointments.cancel",
      "appointments.check_in"
    ]
  },
  {
    "id": "attachments",
    "permissions": [
      "attachments.view",
      "attachments.upload"
    ]
  },
  {
    "id": "services",
    "permissions": [
      "services.view",
      "services.manage"
    ]
  },
  {
    "id": "refunds",
    "permissions": [
      "refunds.create"
    ]
  },
  {
    "id": "audit",
    "permissions": [
      "audit.view"
    ]
  },
  {
    "id": "roles",
    "permissions": [
      "roles.view",
      "roles.manage"
    ]
  },
  {
    "id": "doctors",
    "permissions": [
      "doctors.view",
      "doctors.manage",
      "doctors.manage_schedule"
    ]
  },
  {
    "id": "consultations",
    "permissions": [
      "consultations.view",
      "consultations.write"
    ]
  },
  {
    "id": "diagnoses",
    "permissions": [
      "diagnoses.view",
      "diagnoses.write"
    ]
  },
  {
    "id": "treatment_plans",
    "permissions": [
      "treatment_plans.view",
      "treatment_plans.write"
    ]
  },
  {
    "id": "invoices",
    "permissions": [
      "invoices.view",
      "invoices.create",
      "invoices.update",
      "invoices.insurance_coverage.manage"
    ]
  }
]
export const permissionColumns = [
  [
    "clinic",
    "staff",
    "visits",
    "vitals",
    "consents",
    "prices",
    "payments"
  ],
  [
    "branches",
    "patients",
    "diagnostic_orders",
    "prescriptions",
    "installments",
    "notifications"
  ],
  [
    "users",
    "appointments",
    "attachments",
    "services",
    "refunds",
    "audit"
  ],
  [
    "roles",
    "doctors",
    "consultations",
    "diagnoses",
    "treatment_plans",
    "invoices"
  ]
]
export const permissionCatalog = permissionModules.flatMap(module=>module.permissions)

